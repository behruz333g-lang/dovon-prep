-- ============================================================================
-- Migration 010: All-in-One Study Ecosystem (Sprint 1 of 4)
-- Adds exam countdown dates on profiles, extended ai_usage_logs ('ask_ai' + 'sat'),
-- daily_study_plans, ai_tutor_conversations, get_student_weakness_profile,
-- complete_daily_study_task, and updated get_student_access_status / check_and_log_ai_usage.
-- ============================================================================

-- 1. ALTER profiles WITH EXAM COUNTDOWN DATES
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS sat_exam_date date,
  ADD COLUMN IF NOT EXISTS ielts_exam_date date,
  ADD COLUMN IF NOT EXISTS multilevel_exam_date date;

GRANT UPDATE (
  full_name,
  username,
  avatar_url,
  bio,
  country,
  target_score,
  active_exam,
  target_ielts_band,
  target_multilevel_score,
  sat_exam_date,
  ielts_exam_date,
  multilevel_exam_date
) ON public.profiles TO authenticated;

-- 2. EXTEND ai_usage_logs FOR 'ask_ai' AND 'sat'
DO $$
DECLARE
  c record;
BEGIN
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.ai_usage_logs'::regclass
      AND contype = 'c'
      AND (
        pg_get_constraintdef(oid) LIKE '%feature%'
        OR pg_get_constraintdef(oid) LIKE '%exam_type%'
      )
  LOOP
    EXECUTE format('ALTER TABLE public.ai_usage_logs DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE public.ai_usage_logs
  ADD CONSTRAINT ai_usage_logs_feature_check
    CHECK (feature IN ('writing', 'speaking', 'ask_ai')),
  ADD CONSTRAINT ai_usage_logs_exam_type_check
    CHECK (exam_type IN ('sat', 'ielts', 'multilevel'));

-- 3. NEW TABLES: daily_study_plans & ai_tutor_conversations
CREATE TABLE IF NOT EXISTS public.daily_study_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  plan_date date NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Tashkent')::date,
  tasks_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  completed_count integer NOT NULL DEFAULT 0 CHECK (completed_count >= 0),
  total_count integer NOT NULL DEFAULT 0 CHECK (total_count >= 0),
  bonus_xp_claimed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, exam_type, plan_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_study_plans_user_exam_date
  ON public.daily_study_plans(user_id, exam_type, plan_date DESC);

CREATE TABLE IF NOT EXISTS public.ai_tutor_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  context_type text NOT NULL DEFAULT 'general'
    CHECK (context_type IN ('general', 'sat_question', 'exam_question', 'writing')),
  context_id uuid,
  title text NOT NULL DEFAULT '',
  messages_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ai_tutor_conversations_user_exam
  ON public.ai_tutor_conversations(user_id, exam_type, updated_at DESC);

-- RLS & Grants
ALTER TABLE public.daily_study_plans ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.daily_study_plans FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.daily_study_plans TO service_role;
GRANT SELECT ON public.daily_study_plans TO authenticated;
GRANT INSERT (user_id, exam_type, plan_date, tasks_json, completed_count, total_count)
  ON public.daily_study_plans TO authenticated;

DROP POLICY IF EXISTS daily_study_plans_select_own ON public.daily_study_plans;
CREATE POLICY daily_study_plans_select_own
  ON public.daily_study_plans
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR private.is_admin());

DROP POLICY IF EXISTS daily_study_plans_insert_own ON public.daily_study_plans;
CREATE POLICY daily_study_plans_insert_own
  ON public.daily_study_plans
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

ALTER TABLE public.ai_tutor_conversations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ai_tutor_conversations FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.ai_tutor_conversations TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ai_tutor_conversations TO authenticated;

DROP POLICY IF EXISTS ai_tutor_conversations_select_own ON public.ai_tutor_conversations;
CREATE POLICY ai_tutor_conversations_select_own
  ON public.ai_tutor_conversations
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR private.is_admin());

DROP POLICY IF EXISTS ai_tutor_conversations_insert_own ON public.ai_tutor_conversations;
CREATE POLICY ai_tutor_conversations_insert_own
  ON public.ai_tutor_conversations
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS ai_tutor_conversations_update_own ON public.ai_tutor_conversations;
CREATE POLICY ai_tutor_conversations_update_own
  ON public.ai_tutor_conversations
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS ai_tutor_conversations_delete_own ON public.ai_tutor_conversations;
CREATE POLICY ai_tutor_conversations_delete_own
  ON public.ai_tutor_conversations
  FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- ============================================================================
-- 4. UPGRADED get_student_access_status & check_and_log_ai_usage ('ask_ai')
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_student_access_status(p_user_id uuid DEFAULT auth.uid())
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := COALESCE(p_user_id, auth.uid());
  v_caller uuid := auth.uid();
  v_role text;
  v_sub record;
  v_b2b_active boolean := false;
  v_has_full_access boolean := false;
  v_access_source text := 'free';
  v_plan_name text := 'free';
  v_expires_at timestamptz := null;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_writing_today integer := 0;
  v_speaking_today integer := 0;
  v_ask_today integer := 0;
  v_lifetime_total integer := 0;
  v_writing_limit integer := 2;
  v_speaking_limit integer := 2;
  v_ask_limit integer := 5;
  v_writing_rem integer := 2;
  v_speaking_rem integer := 2;
  v_ask_rem integer := 5;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  IF v_caller IS NOT NULL AND v_uid <> v_caller AND NOT private.is_admin() THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;

  SELECT plan_name, status, expires_at
  INTO v_sub
  FROM public.student_subscriptions
  WHERE student_id = v_uid
  LIMIT 1;

  IF v_role IN ('teacher', 'admin') THEN
    v_has_full_access := true;
    v_access_source := 'b2c_pro';
    v_plan_name := v_role;
  ELSIF v_sub.plan_name IN ('student_pro', 'student_all_access')
    AND v_sub.status = 'active'
    AND (v_sub.expires_at IS NULL OR v_sub.expires_at > now())
  THEN
    v_has_full_access := true;
    v_access_source := 'b2c_pro';
    v_plan_name := v_sub.plan_name;
    v_expires_at := v_sub.expires_at;
  ELSE
    SELECT EXISTS(
      SELECT 1
      FROM public.class_members cm
      JOIN public.classes c ON c.id = cm.class_id
      JOIN public.subscriptions s ON s.teacher_id = c.teacher_id
      WHERE cm.student_id = v_uid
        AND c.is_active = true
        AND s.status = 'active'
        AND s.expires_at > now()
    ) INTO v_b2b_active;

    IF v_b2b_active THEN
      v_has_full_access := true;
      v_access_source := 'b2b_class';
      v_plan_name := 'b2b_class';
    END IF;
  END IF;

  SELECT
    COALESCE(COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature = 'ask_ai' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature IN ('writing', 'speaking')), 0)::integer
  INTO v_writing_today, v_speaking_today, v_ask_today, v_lifetime_total
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  IF v_has_full_access THEN
    v_writing_limit := 5;
    v_speaking_limit := 5;
    v_ask_limit := 25;
    v_writing_rem := GREATEST(0, 5 - v_writing_today);
    v_speaking_rem := GREATEST(0, 5 - v_speaking_today);
    v_ask_rem := GREATEST(0, 25 - v_ask_today);
  ELSE
    v_writing_limit := 2;
    v_speaking_limit := 2;
    v_ask_limit := 5;
    v_writing_rem := GREATEST(0, 2 - v_lifetime_total);
    v_speaking_rem := GREATEST(0, 2 - v_lifetime_total);
    v_ask_rem := GREATEST(0, 5 - v_ask_today);
  END IF;

  RETURN jsonb_build_object(
    'has_full_access', v_has_full_access,
    'access_source', v_access_source,
    'plan_name', v_plan_name,
    'expires_at', v_expires_at,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_ask_used_today', v_ask_today,
    'ai_total_lifetime_used', v_lifetime_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_ask_limit', v_ask_limit,
    'ai_writing_remaining', v_writing_rem,
    'ai_speaking_remaining', v_speaking_rem,
    'ai_ask_remaining', v_ask_rem
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_student_access_status(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_student_access_status(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.check_and_log_ai_usage(p_feature text, p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_status jsonb;
  v_has_full boolean;
  v_source text;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_used integer;
  v_limit integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  IF p_feature NOT IN ('writing', 'speaking', 'ask_ai') THEN
    RAISE EXCEPTION 'Invalid AI feature: %', p_feature;
  END IF;

  IF p_feature = 'ask_ai' THEN
    IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
      RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
    END IF;
  ELSE
    IF p_exam_type NOT IN ('ielts', 'multilevel') THEN
      RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
    END IF;
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext(v_uid::text || ':ai_usage'));

  v_status := public.get_student_access_status(v_uid);
  v_has_full := COALESCE((v_status->>'has_full_access')::boolean, false);
  v_source := COALESCE(v_status->>'access_source', 'free');

  IF p_feature = 'ask_ai' THEN
    v_limit := CASE WHEN v_has_full THEN 25 ELSE 5 END;
    v_used := COALESCE((v_status->>'ai_ask_used_today')::integer, 0);

    IF v_used >= v_limit THEN
      RETURN jsonb_build_object(
        'allowed', false,
        'reason', CASE WHEN v_has_full THEN 'limit_reached' ELSE 'upgrade_required' END,
        'remaining', 0,
        'has_full_access', v_has_full,
        'access_source', v_source
      );
    END IF;
  ELSIF v_has_full THEN
    v_limit := 5;
    IF p_feature = 'writing' THEN
      v_used := COALESCE((v_status->>'ai_writing_used_today')::integer, 0);
    ELSE
      v_used := COALESCE((v_status->>'ai_speaking_used_today')::integer, 0);
    END IF;

    IF v_used >= v_limit THEN
      RETURN jsonb_build_object(
        'allowed', false,
        'reason', 'limit_reached',
        'remaining', 0,
        'has_full_access', true,
        'access_source', v_source
      );
    END IF;
  ELSE
    v_limit := 2;
    v_used := COALESCE((v_status->>'ai_total_lifetime_used')::integer, 0);

    IF v_used >= v_limit THEN
      RETURN jsonb_build_object(
        'allowed', false,
        'reason', 'upgrade_required',
        'remaining', 0,
        'has_full_access', false,
        'access_source', 'free'
      );
    END IF;
  END IF;

  INSERT INTO public.ai_usage_logs(user_id, feature, exam_type, usage_date)
  VALUES (v_uid, p_feature, p_exam_type, v_today);

  RETURN jsonb_build_object(
    'allowed', true,
    'reason', null,
    'remaining', GREATEST(0, v_limit - v_used - 1),
    'has_full_access', v_has_full,
    'access_source', v_source
  );
END;
$$;

REVOKE ALL ON FUNCTION public.check_and_log_ai_usage(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_and_log_ai_usage(text, text) TO authenticated;

-- ============================================================================
-- 5. WEAKNESS PROFILE & DAILY STUDY PLAN RPCs
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_student_weakness_profile(
  p_exam_type text,
  p_user_id uuid DEFAULT auth.uid()
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := COALESCE(p_user_id, auth.uid());
  v_caller uuid := auth.uid();
  v_is_teacher boolean := false;
  v_topics jsonb := '[]'::jsonb;
  v_weakest jsonb := '[]'::jsonb;
  v_drill_ids uuid[] := '{}'::uuid[];
BEGIN
  IF v_caller IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type USING ERRCODE = '22023';
  END IF;

  IF v_uid <> v_caller AND NOT private.is_admin() THEN
    SELECT EXISTS(
      SELECT 1
      FROM public.class_members cm
      JOIN public.classes c ON c.id = cm.class_id
      WHERE cm.student_id = v_uid
        AND c.teacher_id = v_caller
    ) INTO v_is_teacher;
    IF NOT v_is_teacher THEN
      RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
    END IF;
  END IF;

  IF p_exam_type = 'sat' THEN
    WITH topic_pool AS (
      SELECT
        q.section,
        q.domain,
        COALESCE(NULLIF(trim(q.skill), ''), q.domain) AS skill,
        COUNT(DISTINCT q.id)::integer AS bank_count
      FROM public.questions q
      WHERE q.created_by IS NULL
      GROUP BY q.section, q.domain, COALESCE(NULLIF(trim(q.skill), ''), q.domain)
    ),
    attempts AS (
      SELECT
        q.section,
        q.domain,
        COALESCE(NULLIF(trim(q.skill), ''), q.domain) AS skill,
        COUNT(*)::integer AS total_attempts,
        COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct_count
      FROM public.user_answers ua
      JOIN public.questions q ON q.id = ua.question_id
      WHERE ua.user_id = v_uid
      GROUP BY q.section, q.domain, COALESCE(NULLIF(trim(q.skill), ''), q.domain)
    ),
    merged AS (
      SELECT
        tp.section,
        tp.domain,
        tp.skill,
        tp.bank_count,
        COALESCE(a.total_attempts, 0)::integer AS total_attempts,
        COALESCE(a.correct_count, 0)::integer AS correct_count,
        CASE
          WHEN COALESCE(a.total_attempts, 0) > 0
            THEN ROUND((a.correct_count::numeric / a.total_attempts::numeric) * 100)::integer
          ELSE NULL
        END AS accuracy_pct
      FROM topic_pool tp
      LEFT JOIN attempts a
        ON a.section = tp.section AND a.domain = tp.domain AND a.skill = tp.skill
    ),
    ranked AS (
      SELECT
        *,
        ROW_NUMBER() OVER (
          ORDER BY
            CASE WHEN total_attempts >= 2 THEN 0 ELSE 1 END ASC,
            COALESCE(accuracy_pct, 101) ASC,
            total_attempts DESC,
            bank_count DESC,
            domain ASC,
            skill ASC
        ) AS weakness_rank
      FROM merged
    )
    SELECT
      COALESCE(jsonb_agg(to_jsonb(r) ORDER BY r.weakness_rank), '[]'::jsonb),
      COALESCE((
        SELECT jsonb_agg(to_jsonb(w) ORDER BY w.weakness_rank)
        FROM (SELECT * FROM ranked ORDER BY weakness_rank LIMIT 5) w
      ), '[]'::jsonb)
    INTO v_topics, v_weakest
    FROM ranked r;

    WITH top_weak AS (
      SELECT elem->>'domain' AS domain, elem->>'skill' AS skill
      FROM jsonb_array_elements(v_weakest) AS elem
      LIMIT 3
    ),
    candidate_qs AS (
      SELECT
        q.id,
        EXISTS(SELECT 1 FROM top_weak tw WHERE tw.domain = q.domain AND tw.skill = COALESCE(NULLIF(trim(q.skill), ''), q.domain)) AS is_weak_skill,
        EXISTS(SELECT 1 FROM top_weak tw WHERE tw.domain = q.domain) AS is_weak_domain,
        EXISTS(SELECT 1 FROM public.mistake_bank mb WHERE mb.user_id = v_uid AND mb.question_id = q.id AND mb.is_mastered = false) AS is_mistake,
        EXISTS(SELECT 1 FROM public.user_answers ua WHERE ua.user_id = v_uid AND ua.question_id = q.id) AS already_tried
      FROM public.questions q
      WHERE q.created_by IS NULL
    )
    SELECT COALESCE(ARRAY(
      SELECT id
      FROM candidate_qs
      ORDER BY
        is_weak_skill DESC,
        is_weak_domain DESC,
        is_mistake DESC,
        already_tried ASC,
        id ASC
      LIMIT 15
    ), '{}'::uuid[])
    INTO v_drill_ids;

  ELSE
    WITH topic_pool AS (
      SELECT
        eq.skill AS section,
        initcap(eq.skill) || ' · Part ' || eq.part_number::text AS domain,
        upper(eq.question_type) AS skill,
        eq.skill AS raw_skill,
        eq.part_number,
        eq.question_type,
        COUNT(DISTINCT eq.id)::integer AS bank_count
      FROM public.exam_questions eq
      WHERE eq.exam_type = p_exam_type
        AND eq.created_by IS NULL
      GROUP BY eq.skill, eq.part_number, eq.question_type
    ),
    attempts AS (
      SELECT
        eq.skill AS raw_skill,
        eq.part_number,
        eq.question_type,
        COUNT(*)::integer AS total_attempts,
        COUNT(*) FILTER (WHERE eua.is_correct)::integer AS correct_count
      FROM public.exam_user_answers eua
      JOIN public.exam_questions eq ON eq.id = eua.exam_question_id
      WHERE eua.user_id = v_uid
        AND eq.exam_type = p_exam_type
      GROUP BY eq.skill, eq.part_number, eq.question_type
    ),
    merged AS (
      SELECT
        tp.section,
        tp.domain,
        tp.skill,
        tp.raw_skill,
        tp.part_number,
        tp.question_type,
        tp.bank_count,
        COALESCE(a.total_attempts, 0)::integer AS total_attempts,
        COALESCE(a.correct_count, 0)::integer AS correct_count,
        CASE
          WHEN COALESCE(a.total_attempts, 0) > 0
            THEN ROUND((a.correct_count::numeric / a.total_attempts::numeric) * 100)::integer
          ELSE NULL
        END AS accuracy_pct
      FROM topic_pool tp
      LEFT JOIN attempts a
        ON a.raw_skill = tp.raw_skill
       AND a.part_number = tp.part_number
       AND a.question_type = tp.question_type
    ),
    ranked AS (
      SELECT
        section,
        domain,
        skill,
        raw_skill,
        part_number,
        question_type,
        bank_count,
        total_attempts,
        correct_count,
        accuracy_pct,
        ROW_NUMBER() OVER (
          ORDER BY
            CASE WHEN total_attempts >= 2 THEN 0 ELSE 1 END ASC,
            COALESCE(accuracy_pct, 101) ASC,
            total_attempts DESC,
            bank_count DESC,
            raw_skill ASC,
            part_number ASC
        ) AS weakness_rank
      FROM merged
    )
    SELECT
      COALESCE(jsonb_agg(to_jsonb(r) ORDER BY r.weakness_rank), '[]'::jsonb),
      COALESCE((
        SELECT jsonb_agg(to_jsonb(w) ORDER BY w.weakness_rank)
        FROM (SELECT * FROM ranked ORDER BY weakness_rank LIMIT 5) w
      ), '[]'::jsonb)
    INTO v_topics, v_weakest
    FROM ranked r;

    WITH top_weak AS (
      SELECT
        elem->>'raw_skill' AS raw_skill,
        (elem->>'part_number')::integer AS part_number,
        elem->>'question_type' AS question_type
      FROM jsonb_array_elements(v_weakest) AS elem
      LIMIT 3
    ),
    candidate_qs AS (
      SELECT
        eq.id,
        EXISTS(
          SELECT 1 FROM top_weak tw
          WHERE tw.raw_skill = eq.skill AND tw.part_number = eq.part_number AND tw.question_type = eq.question_type
        ) AS is_exact_weak,
        EXISTS(
          SELECT 1 FROM top_weak tw
          WHERE tw.raw_skill = eq.skill
        ) AS is_weak_skill,
        EXISTS(
          SELECT 1 FROM public.exam_user_answers eua
          WHERE eua.user_id = v_uid AND eua.exam_question_id = eq.id
        ) AS already_tried
      FROM public.exam_questions eq
      WHERE eq.exam_type = p_exam_type
        AND eq.created_by IS NULL
    )
    SELECT COALESCE(ARRAY(
      SELECT id
      FROM candidate_qs
      ORDER BY
        is_exact_weak DESC,
        is_weak_skill DESC,
        already_tried ASC,
        id ASC
      LIMIT 15
    ), '{}'::uuid[])
    INTO v_drill_ids;
  END IF;

  RETURN jsonb_build_object(
    'exam_type', p_exam_type,
    'topics', v_topics,
    'weakest_topics', v_weakest,
    'recommended_question_ids', to_jsonb(v_drill_ids)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_student_weakness_profile(text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_student_weakness_profile(text, uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.complete_daily_study_task(
  p_exam_type text,
  p_task_id text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_plan public.daily_study_plans%ROWTYPE;
  v_updated_tasks jsonb := '[]'::jsonb;
  v_completed integer := 0;
  v_total integer := 0;
  v_xp_awarded integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_plan
  FROM public.daily_study_plans
  WHERE user_id = v_uid
    AND exam_type = p_exam_type
    AND plan_date = v_today
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Daily study plan not found for today' USING ERRCODE = 'P0002';
  END IF;

  SELECT COALESCE(
    jsonb_agg(
      CASE
        WHEN elem->>'id' = p_task_id
          THEN elem || jsonb_build_object('completed', true)
        ELSE elem
      END
    ),
    '[]'::jsonb
  )
  INTO v_updated_tasks
  FROM jsonb_array_elements(v_plan.tasks_json) AS elem;

  SELECT
    COUNT(*) FILTER (WHERE COALESCE((elem->>'completed')::boolean, false))::integer,
    COUNT(*)::integer
  INTO v_completed, v_total
  FROM jsonb_array_elements(v_updated_tasks) AS elem;

  IF v_total > 0 AND v_completed >= v_total AND NOT v_plan.bonus_xp_claimed THEN
    v_xp_awarded := 25;
  END IF;

  UPDATE public.daily_study_plans
  SET
    tasks_json = v_updated_tasks,
    completed_count = v_completed,
    total_count = v_total,
    bonus_xp_claimed = v_plan.bonus_xp_claimed OR (v_xp_awarded > 0)
  WHERE id = v_plan.id;

  IF v_xp_awarded > 0 THEN
    UPDATE public.profiles
    SET
      xp = xp + v_xp_awarded,
      streak_days = CASE
        WHEN last_active_date = v_today THEN streak_days
        WHEN last_active_date = v_today - 1 THEN streak_days + 1
        ELSE 1
      END,
      last_active_date = v_today
    WHERE id = v_uid;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'tasks_json', v_updated_tasks,
    'completed_count', v_completed,
    'total_count', v_total,
    'bonus_xp_claimed', v_plan.bonus_xp_claimed OR (v_xp_awarded > 0),
    'xp_awarded', v_xp_awarded
  );
END;
$$;

REVOKE ALL ON FUNCTION public.complete_daily_study_task(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.complete_daily_study_task(text, text) TO authenticated;
