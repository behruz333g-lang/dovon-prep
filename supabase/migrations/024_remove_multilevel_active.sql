-- 024_remove_multilevel_active.sql
-- Removes active Multilevel (CEFR) exam content & tracks from Orbis after full local backup
-- (backups/orbis-multilevel-uz-archive.zip) so Orbis runs strictly as a US-grade SAT & IELTS platform.

BEGIN;

-- 1. Migrate any user / class preferences away from 'multilevel'
UPDATE public.profiles
SET active_exam = 'sat',
    updated_at = now()
WHERE active_exam = 'multilevel';

UPDATE public.classes
SET exam_type = 'all'
WHERE exam_type = 'multilevel';

-- 2. Remove child/test user data tied to multilevel items so FK constraints stay intact
DELETE FROM public.exam_user_answers
WHERE exam_question_id IN (
  SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel'
);

DELETE FROM public.writing_submissions
WHERE prompt_id IN (SELECT id FROM public.writing_prompts WHERE exam_type = 'multilevel');

DELETE FROM public.speaking_attempts
WHERE prompt_id IN (SELECT id FROM public.speaking_prompts WHERE exam_type = 'multilevel');

DELETE FROM public.multi_exam_attempts
WHERE exam_type = 'multilevel'
   OR mock_id IN (SELECT id FROM public.multi_exam_mocks WHERE exam_type = 'multilevel');

DELETE FROM public.contest_entries
WHERE contest_id IN (SELECT id FROM public.contests WHERE exam_type = 'multilevel');

DELETE FROM public.daily_study_plans WHERE exam_type = 'multilevel';
DELETE FROM public.daily_study_activity WHERE exam_type = 'multilevel';
DELETE FROM public.qotd_attempts WHERE exam_type = 'multilevel';
DELETE FROM public.adaptive_study_roadmaps WHERE exam_type = 'multilevel';
DELETE FROM public.feynman_sessions WHERE exam_type = 'multilevel';
DELETE FROM public.ai_usage_logs WHERE exam_type = 'multilevel';
DELETE FROM public.ai_tutor_conversations WHERE exam_type = 'multilevel';
DELETE FROM public.ai_tutor_threads WHERE exam_type = 'multilevel';
DELETE FROM public.question_reports WHERE exam_type = 'multilevel';
DELETE FROM public.question_bookmarks WHERE exam_type = 'multilevel';
DELETE FROM public.assignments WHERE exam_type = 'multilevel';
DELETE FROM public.live_sessions WHERE exam_type = 'multilevel';

-- 3. Remove active multilevel content catalog rows
DELETE FROM public.contests WHERE exam_type = 'multilevel';
DELETE FROM public.lessons WHERE exam_type = 'multilevel';
DELETE FROM public.multi_exam_mocks WHERE exam_type = 'multilevel';
DELETE FROM public.exam_questions WHERE exam_type = 'multilevel';
DELETE FROM public.writing_prompts WHERE exam_type = 'multilevel';
DELETE FROM public.speaking_prompts WHERE exam_type = 'multilevel';
DELETE FROM public.vocabulary_bank WHERE exam_type = 'multilevel';

-- 4. Tighten CHECK constraints to SAT & IELTS only
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_active_exam_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_active_exam_check
  CHECK (active_exam IN ('sat', 'ielts'));

ALTER TABLE public.classes DROP CONSTRAINT IF EXISTS classes_exam_type_check;
ALTER TABLE public.classes ADD CONSTRAINT classes_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts', 'all'));

ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_exam_type_check;
ALTER TABLE public.lessons ADD CONSTRAINT lessons_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.assignments DROP CONSTRAINT IF EXISTS assignments_exam_type_check;
ALTER TABLE public.assignments ADD CONSTRAINT assignments_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.live_sessions DROP CONSTRAINT IF EXISTS live_sessions_exam_type_check;
ALTER TABLE public.live_sessions ADD CONSTRAINT live_sessions_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.exam_questions DROP CONSTRAINT IF EXISTS exam_questions_exam_type_check;
ALTER TABLE public.exam_questions ADD CONSTRAINT exam_questions_exam_type_check
  CHECK (exam_type = 'ielts');

ALTER TABLE public.writing_prompts DROP CONSTRAINT IF EXISTS writing_prompts_exam_type_check;
ALTER TABLE public.writing_prompts ADD CONSTRAINT writing_prompts_exam_type_check
  CHECK (exam_type = 'ielts');

ALTER TABLE public.speaking_prompts DROP CONSTRAINT IF EXISTS speaking_prompts_exam_type_check;
ALTER TABLE public.speaking_prompts ADD CONSTRAINT speaking_prompts_exam_type_check
  CHECK (exam_type = 'ielts');

ALTER TABLE public.multi_exam_mocks DROP CONSTRAINT IF EXISTS multi_exam_mocks_exam_type_check;
ALTER TABLE public.multi_exam_mocks ADD CONSTRAINT multi_exam_mocks_exam_type_check
  CHECK (exam_type = 'ielts');

ALTER TABLE public.multi_exam_attempts DROP CONSTRAINT IF EXISTS multi_exam_attempts_exam_type_check;
ALTER TABLE public.multi_exam_attempts ADD CONSTRAINT multi_exam_attempts_exam_type_check
  CHECK (exam_type = 'ielts');

ALTER TABLE public.ai_usage_logs DROP CONSTRAINT IF EXISTS ai_usage_logs_exam_type_check;
ALTER TABLE public.ai_usage_logs ADD CONSTRAINT ai_usage_logs_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.vocabulary_bank DROP CONSTRAINT IF EXISTS vocabulary_bank_exam_type_check;
ALTER TABLE public.vocabulary_bank ADD CONSTRAINT vocabulary_bank_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.vocabulary_bank DROP CONSTRAINT IF EXISTS vocabulary_bank_source_tag_check;
ALTER TABLE public.vocabulary_bank ADD CONSTRAINT vocabulary_bank_source_tag_check
  CHECK (source_tag IN ('user_650', 'sat_core_high', 'sat_rare_elite', 'ielts_collins_20'));

ALTER TABLE public.daily_study_plans DROP CONSTRAINT IF EXISTS daily_study_plans_exam_type_check;
ALTER TABLE public.daily_study_plans ADD CONSTRAINT daily_study_plans_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.ai_tutor_conversations DROP CONSTRAINT IF EXISTS ai_tutor_conversations_exam_type_check;
ALTER TABLE public.ai_tutor_conversations ADD CONSTRAINT ai_tutor_conversations_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.daily_study_activity DROP CONSTRAINT IF EXISTS daily_study_activity_exam_type_check;
ALTER TABLE public.daily_study_activity ADD CONSTRAINT daily_study_activity_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.qotd_attempts DROP CONSTRAINT IF EXISTS qotd_attempts_exam_type_check;
ALTER TABLE public.qotd_attempts ADD CONSTRAINT qotd_attempts_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.adaptive_study_roadmaps DROP CONSTRAINT IF EXISTS adaptive_study_roadmaps_exam_type_check;
ALTER TABLE public.adaptive_study_roadmaps ADD CONSTRAINT adaptive_study_roadmaps_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.feynman_sessions DROP CONSTRAINT IF EXISTS feynman_sessions_exam_type_check;
ALTER TABLE public.feynman_sessions ADD CONSTRAINT feynman_sessions_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.contests DROP CONSTRAINT IF EXISTS contests_exam_type_check;
ALTER TABLE public.contests ADD CONSTRAINT contests_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.question_reports DROP CONSTRAINT IF EXISTS question_reports_exam_type_check;
ALTER TABLE public.question_reports ADD CONSTRAINT question_reports_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.question_bookmarks DROP CONSTRAINT IF EXISTS question_bookmarks_exam_type_check;
ALTER TABLE public.question_bookmarks ADD CONSTRAINT question_bookmarks_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

ALTER TABLE public.ai_tutor_threads DROP CONSTRAINT IF EXISTS ai_tutor_threads_exam_type_check;
ALTER TABLE public.ai_tutor_threads ADD CONSTRAINT ai_tutor_threads_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts'));

-- 5. Update RPCs to validate SAT & IELTS tracks only (preserving all security & RLS behavior)

CREATE OR REPLACE FUNCTION public.set_active_exam(p_exam text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;
  IF p_exam NOT IN ('sat', 'ielts') THEN
    RAISE EXCEPTION 'Invalid exam track' USING errcode = '22023';
  END IF;
  UPDATE public.profiles SET active_exam = p_exam WHERE id = auth.uid();
END
$function$;

CREATE OR REPLACE FUNCTION public.check_and_log_ai_usage(p_feature text, p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_status jsonb;
  v_has_full boolean;
  v_source text;
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_used integer;
  v_limit integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  IF p_feature NOT IN ('writing', 'speaking', 'ask_ai', 'feynman') THEN
    RAISE EXCEPTION 'Invalid AI feature: %', p_feature;
  END IF;

  IF p_feature IN ('ask_ai', 'feynman') THEN
    IF p_exam_type NOT IN ('sat', 'ielts') THEN
      RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
    END IF;
  ELSE
    IF p_exam_type <> 'ielts' THEN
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
  ELSIF p_feature = 'feynman' THEN
    v_limit := CASE WHEN v_has_full THEN 20 ELSE 3 END;
    v_used := COALESCE((v_status->>'ai_feynman_used_today')::integer, 0);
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
    v_used := CASE WHEN p_feature = 'writing'
      THEN COALESCE((v_status->>'ai_writing_used_today')::integer, 0)
      ELSE COALESCE((v_status->>'ai_speaking_used_today')::integer, 0)
    END;
    IF v_used >= v_limit THEN
      RETURN jsonb_build_object(
        'allowed', false, 'reason', 'limit_reached', 'remaining', 0,
        'has_full_access', true, 'access_source', v_source
      );
    END IF;
  ELSE
    v_limit := 2;
    v_used := COALESCE((v_status->>'ai_total_lifetime_used')::integer, 0);
    IF v_used >= v_limit THEN
      RETURN jsonb_build_object(
        'allowed', false, 'reason', 'upgrade_required', 'remaining', 0,
        'has_full_access', false, 'access_source', 'free'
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
$function$;

CREATE OR REPLACE FUNCTION public.complete_daily_study_task(p_exam_type text, p_task_id text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_plan public.daily_study_plans%ROWTYPE;
  v_updated_tasks jsonb := '[]'::jsonb;
  v_completed integer := 0;
  v_total integer := 0;
  v_xp_awarded integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  IF p_exam_type NOT IN ('sat', 'ielts') THEN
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
$function$;

CREATE OR REPLACE FUNCTION public.complete_onboarding(
  p_role text,
  p_username text,
  p_full_name text,
  p_country text DEFAULT NULL::text,
  p_bio text DEFAULT ''::text,
  p_target_score integer DEFAULT 1200,
  p_active_exam text DEFAULT 'sat'::text,
  p_target_ielts_band numeric DEFAULT 7.5,
  p_target_multilevel_score integer DEFAULT 65
)
RETURNS profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  p public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode='42501';
  END IF;
  IF p_role NOT IN ('student', 'teacher') OR p_role IS NULL THEN
    RAISE EXCEPTION 'Choose student or teacher' USING errcode='22023';
  END IF;
  IF p_active_exam NOT IN ('sat', 'ielts') THEN
    RAISE EXCEPTION 'Invalid exam track' USING errcode='22023';
  END IF;

  SELECT * INTO p FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
  IF NOT FOUND OR p.onboarding_completed_at IS NOT NULL THEN
    RAISE EXCEPTION 'Onboarding already completed' USING errcode='42501';
  END IF;

  UPDATE public.profiles
  SET role = p_role,
      username = lower(trim(p_username)),
      full_name = trim(p_full_name),
      country = p_country,
      bio = COALESCE(p_bio, ''),
      target_score = LEAST(1600, GREATEST(800, (ROUND(COALESCE(p_target_score, 1200) / 10.0) * 10)::integer)),
      active_exam = p_active_exam,
      target_ielts_band = LEAST(9.0, GREATEST(1.0, ROUND(COALESCE(p_target_ielts_band, 7.5) * 2) / 2.0)),
      onboarding_completed_at = now(),
      updated_at = now()
  WHERE id = auth.uid()
  RETURNING * INTO p;

  IF p_role = 'teacher' THEN
    INSERT INTO public.subscriptions(teacher_id, plan_name, max_students, status, expires_at)
    VALUES (auth.uid(), 'trial', 10, 'active', now() + interval '7 days')
    ON CONFLICT (teacher_id) DO NOTHING;
  END IF;

  RETURN p;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_classroom_leaderboard(p_class_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_allowed boolean;
  v_total_assigns integer;
  v_rows jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  SELECT (
    private.owns_class(p_class_id)
    OR private.in_class(p_class_id)
    OR private.is_admin()
  ) INTO v_allowed;

  IF NOT COALESCE(v_allowed, false) THEN
    RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
  END IF;

  SELECT count(*)::integer INTO v_total_assigns
  FROM public.assignments
  WHERE class_id = p_class_id;

  WITH members AS (
    SELECT
      p.id,
      p.public_id,
      p.full_name,
      p.avatar_url,
      p.xp,
      p.streak_days,
      cm.joined_at
    FROM public.class_members cm
    JOIN public.profiles p ON p.id = cm.student_id
    WHERE cm.class_id = p_class_id
      AND COALESCE(p.is_suspended, false) = false
  ),
  sat_stats AS (
    SELECT
      ma.user_id,
      count(*) FILTER (WHERE ma.status = 'completed')::integer AS cnt,
      avg(round(((ma.total_score - 400)::numeric / 1200.0) * 100.0, 1))
        FILTER (WHERE ma.status = 'completed' AND ma.total_score IS NOT NULL) AS avg_pct,
      max(ma.completed_at) AS last_at
    FROM public.mock_attempts ma
    JOIN members m ON m.id = ma.user_id
    GROUP BY ma.user_id
  ),
  multi_stats AS (
    SELECT
      mea.user_id,
      count(*) FILTER (WHERE mea.status = 'completed')::integer AS cnt,
      avg(
        CASE
          WHEN mea.exam_type = 'ielts' AND mea.overall_score IS NOT NULL THEN round((mea.overall_score / 9.0) * 100.0, 1)
          ELSE NULL
        END
      ) FILTER (WHERE mea.status = 'completed') AS avg_pct,
      max(mea.completed_at) AS last_at
    FROM public.multi_exam_attempts mea
    JOIN members m ON m.id = mea.user_id
    GROUP BY mea.user_id
  ),
  assign_stats AS (
    SELECT
      asub.student_id AS user_id,
      count(*) FILTER (WHERE asub.status = 'completed')::integer AS done_cnt,
      max(asub.completed_at) AS last_at
    FROM public.assignment_submissions asub
    JOIN public.assignments a ON a.id = asub.assignment_id
    WHERE a.class_id = p_class_id
    GROUP BY asub.student_id
  )
  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'student_id', m.id,
      'public_id', m.public_id,
      'full_name', m.full_name,
      'avatar_url', m.avatar_url,
      'xp', m.xp,
      'streak_days', m.streak_days,
      'joined_at', m.joined_at,
      'mocks_done', COALESCE(s.cnt, 0) + COALESCE(ms.cnt, 0),
      'avg_mock_pct', COALESCE(
        round(
          (
            COALESCE(s.avg_pct * NULLIF(s.cnt, 0), 0) +
            COALESCE(ms.avg_pct * NULLIF(ms.cnt, 0), 0)
          ) / NULLIF(
            (CASE WHEN s.avg_pct IS NOT NULL THEN s.cnt ELSE 0 END) +
            (CASE WHEN ms.avg_pct IS NOT NULL THEN ms.cnt ELSE 0 END),
            0
          ),
          1
        ),
        0
      ),
      'assignments_done', COALESCE(ast.done_cnt, 0),
      'total_assignments', v_total_assigns,
      'last_active_at', GREATEST(s.last_at, ms.last_at, ast.last_at, m.joined_at)
    )
    ORDER BY m.xp DESC, COALESCE(s.cnt, 0) + COALESCE(ms.cnt, 0) DESC
  ), '[]'::jsonb) INTO v_rows
  FROM members m
  LEFT JOIN sat_stats s ON s.user_id = m.id
  LEFT JOIN multi_stats ms ON ms.user_id = m.id
  LEFT JOIN assign_stats ast ON ast.user_id = m.id;

  RETURN v_rows;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_global_leaderboards(p_exam_type text, p_period text, p_metric text, p_scope text DEFAULT 'global'::text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_since date;
  v_my_country text;
  v_rows jsonb;
  v_me jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_exam_type NOT IN ('sat', 'ielts') THEN RAISE EXCEPTION 'Invalid exam_type'; END IF;

  SELECT country INTO v_my_country FROM public.profiles WHERE id = v_uid;
  v_since := CASE
    WHEN p_period = 'weekly' THEN v_today - 7
    WHEN p_period = 'monthly' THEN v_today - 30
    ELSE date '2020-01-01'
  END;

  WITH eligible_users AS (
    SELECT p.id, p.username, p.full_name, p.country, p.avatar_url, p.xp, p.streak_days
    FROM public.profiles p
    JOIN auth.users au ON au.id = p.id
    WHERE p.role = 'student'
      AND p.is_suspended = false
      AND COALESCE(au.is_anonymous, false) = false
      AND (
        p_scope = 'global'
        OR (p_scope = 'country' AND lower(COALESCE(p.country, '')) = lower(COALESCE(NULLIF(v_my_country, ''), 'United States')))
        OR (p_scope = 'my_class' AND (
          p.id = v_uid OR EXISTS (
            SELECT 1 FROM public.class_members cm1
            JOIN public.class_members cm2 ON cm1.class_id = cm2.class_id
            WHERE cm1.student_id = v_uid AND cm2.student_id = p.id
          )
        ))
      )
  ),
  study_agg AS (
    SELECT user_id, COALESCE(SUM(seconds_spent), 0)::integer AS study_secs
    FROM public.daily_study_activity
    WHERE exam_type = p_exam_type AND activity_date >= v_since
    GROUP BY user_id
  ),
  best_mock AS (
    SELECT user_id, MAX(score_val)::numeric(6,1) AS best_score
    FROM (
      SELECT user_id, total_score::numeric AS score_val
      FROM public.mock_attempts
      WHERE p_exam_type = 'sat' AND status = 'completed' AND completed_at >= v_since::timestamptz
      UNION ALL
      SELECT user_id, overall_score::numeric AS score_val
      FROM public.multi_exam_attempts
      WHERE exam_type = p_exam_type AND status = 'completed' AND completed_at >= v_since::timestamptz
    ) s
    GROUP BY user_id
  ),
  scored AS (
    SELECT
      eu.id AS user_id,
      COALESCE(NULLIF(eu.username, ''), split_part(eu.full_name, ' ', 1)) AS display_name,
      eu.country, eu.avatar_url, eu.xp, eu.streak_days,
      COALESCE(sa.study_secs, 0) AS study_seconds,
      COALESCE(bm.best_score, 0) AS best_score,
      CASE
        WHEN p_metric = 'study_time' THEN COALESCE(sa.study_secs, 0)::numeric
        WHEN p_metric = 'best_score' THEN COALESCE(bm.best_score, 0)::numeric
        WHEN p_metric = 'streak' THEN eu.streak_days::numeric
        ELSE eu.xp::numeric
      END AS metric_value
    FROM eligible_users eu
    LEFT JOIN study_agg sa ON sa.user_id = eu.id
    LEFT JOIN best_mock bm ON bm.user_id = eu.id
  ),
  ranked AS (
    SELECT row_number() OVER (ORDER BY metric_value DESC, xp DESC, user_id ASC)::integer AS rank, *
    FROM scored
  )
  SELECT
    COALESCE((SELECT jsonb_agg(row_to_json(r)) FROM (SELECT * FROM ranked ORDER BY rank LIMIT 50) r), '[]'::jsonb),
    (SELECT row_to_json(r)::jsonb FROM ranked r WHERE r.user_id = v_uid LIMIT 1)
  INTO v_rows, v_me;

  RETURN jsonb_build_object('entries', v_rows, 'me', v_me);
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_question_of_the_day(p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_seed bigint;
  v_cnt1 bigint;
  v_cnt2 bigint;
  v_off1 bigint;
  v_off2 bigint;
  v_q1 jsonb := null;
  v_q2 jsonb := null;
  v_att1 jsonb := null;
  v_att2 jsonb := null;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
  END IF;

  v_seed := abs(hashtext(p_exam_type || ':' || v_today::text)::bigint);

  IF p_exam_type = 'sat' THEN
    SELECT count(*) INTO v_cnt1 FROM public.questions WHERE section = 'reading_writing' AND created_by IS NULL;
    SELECT count(*) INTO v_cnt2 FROM public.questions WHERE section = 'math' AND created_by IS NULL;
    v_off1 := CASE WHEN v_cnt1 > 0 THEN v_seed % v_cnt1 ELSE 0 END;
    v_off2 := CASE WHEN v_cnt2 > 0 THEN (v_seed * 7 + 3) % v_cnt2 ELSE 0 END;

    SELECT jsonb_build_object(
      'slot', 'slot_1', 'source', 'sat_questions', 'id', id, 'section', section,
      'domain', domain, 'difficulty', difficulty, 'passage', passage,
      'question_text', question_text, 'options_json', options_json, 'is_math', is_math
    ) INTO v_q1
    FROM public.questions
    WHERE section = 'reading_writing' AND created_by IS NULL
    ORDER BY id OFFSET v_off1 LIMIT 1;

    SELECT jsonb_build_object(
      'slot', 'slot_2', 'source', 'sat_questions', 'id', id, 'section', section,
      'domain', domain, 'difficulty', difficulty, 'passage', passage,
      'question_text', question_text, 'options_json', options_json, 'is_math', is_math
    ) INTO v_q2
    FROM public.questions
    WHERE section = 'math' AND created_by IS NULL
    ORDER BY id OFFSET v_off2 LIMIT 1;
  ELSE
    SELECT count(*) INTO v_cnt1 FROM public.exam_questions WHERE exam_type = p_exam_type AND skill = 'reading' AND created_by IS NULL;
    SELECT count(*) INTO v_cnt2 FROM public.exam_questions WHERE exam_type = p_exam_type AND skill = 'listening' AND created_by IS NULL;
    v_off1 := CASE WHEN v_cnt1 > 0 THEN v_seed % v_cnt1 ELSE 0 END;
    v_off2 := CASE WHEN v_cnt2 > 0 THEN (v_seed * 7 + 3) % v_cnt2 ELSE 0 END;

    SELECT jsonb_build_object(
      'slot', 'slot_1', 'source', 'exam_questions', 'id', id, 'skill', skill,
      'part_number', part_number, 'question_type', question_type, 'difficulty', difficulty,
      'passage_or_transcript', passage_or_transcript, 'question_text', question_text, 'options_json', options_json
    ) INTO v_q1
    FROM public.exam_questions
    WHERE exam_type = p_exam_type AND skill = 'reading' AND created_by IS NULL
    ORDER BY id OFFSET v_off1 LIMIT 1;

    SELECT jsonb_build_object(
      'slot', 'slot_2', 'source', 'exam_questions', 'id', id, 'skill', skill,
      'part_number', part_number, 'question_type', question_type, 'difficulty', difficulty,
      'passage_or_transcript', passage_or_transcript, 'question_text', question_text, 'options_json', options_json
    ) INTO v_q2
    FROM public.exam_questions
    WHERE exam_type = p_exam_type AND skill = 'listening' AND created_by IS NULL
    ORDER BY id OFFSET v_off2 LIMIT 1;
  END IF;

  SELECT jsonb_build_object('selected_answer', selected_answer, 'is_correct', is_correct, 'xp_awarded', xp_awarded)
  INTO v_att1
  FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = 'slot_1';

  SELECT jsonb_build_object('selected_answer', selected_answer, 'is_correct', is_correct, 'xp_awarded', xp_awarded)
  INTO v_att2
  FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = 'slot_2';

  RETURN jsonb_build_object(
    'qotd_date', v_today::text, 'slot_1', v_q1, 'slot_2', v_q2,
    'attempt_1', v_att1, 'attempt_2', v_att2
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_student_deep_analytics(p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_total_answered integer := 0;
  v_total_correct integer := 0;
  v_avg_time_sec numeric(6,1) := 0;
  v_total_study_sec integer := 0;
  v_streak integer := 0;
  v_domains jsonb := '[]'::jsonb;
  v_difficulties jsonb := '[]'::jsonb;
  v_mocks jsonb := '[]'::jsonb;
  v_study_30d jsonb := '[]'::jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_exam_type NOT IN ('sat', 'ielts') THEN RAISE EXCEPTION 'Invalid exam_type'; END IF;

  SELECT COALESCE(streak_days, 0) INTO v_streak FROM public.profiles WHERE id = v_uid;

  SELECT COALESCE(SUM(seconds_spent), 0)::integer
  INTO v_total_study_sec
  FROM public.daily_study_activity
  WHERE user_id = v_uid AND exam_type = p_exam_type;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'date', to_char(d, 'MM-DD'),
    'minutes', COALESCE(a.secs, 0) / 60
  ) ORDER BY d), '[]'::jsonb)
  INTO v_study_30d
  FROM generate_series(v_today - 29, v_today, interval '1 day') AS d
  LEFT JOIN (
    SELECT activity_date, SUM(seconds_spent)::integer AS secs
    FROM public.daily_study_activity
    WHERE user_id = v_uid AND exam_type = p_exam_type AND activity_date >= v_today - 29
    GROUP BY activity_date
  ) a ON a.activity_date = d::date;

  IF p_exam_type = 'sat' THEN
    SELECT COUNT(*)::integer, COUNT(*) FILTER (WHERE is_correct)::integer, COALESCE(round(AVG(time_spent_sec)::numeric, 1), 0)
    INTO v_total_answered, v_total_correct, v_avg_time_sec
    FROM public.user_answers WHERE user_id = v_uid;

    SELECT COALESCE(jsonb_agg(row_to_json(d) ORDER BY d.accuracy_pct ASC), '[]'::jsonb)
    INTO v_domains
    FROM (
      SELECT q.domain, COUNT(*)::integer AS total, COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.user_answers ua JOIN public.questions q ON q.id = ua.question_id
      WHERE ua.user_id = v_uid GROUP BY q.domain
    ) d;

    SELECT COALESCE(jsonb_agg(row_to_json(df)), '[]'::jsonb)
    INTO v_difficulties
    FROM (
      SELECT q.difficulty, COUNT(*)::integer AS total, COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.user_answers ua JOIN public.questions q ON q.id = ua.question_id
      WHERE ua.user_id = v_uid GROUP BY q.difficulty
    ) df;

    SELECT COALESCE(jsonb_agg(row_to_json(m) ORDER BY m.completed_at ASC), '[]'::jsonb)
    INTO v_mocks
    FROM (
      SELECT ma.id, me.title, ma.rw_score AS section_1_score, ma.math_score AS section_2_score,
        ma.total_score AS overall_score, ma.completed_at
      FROM public.mock_attempts ma JOIN public.mock_exams me ON me.id = ma.mock_exam_id
      WHERE ma.user_id = v_uid AND ma.status = 'completed'
      ORDER BY ma.completed_at ASC LIMIT 30
    ) m;
  ELSE
    SELECT COUNT(*)::integer, COUNT(*) FILTER (WHERE ua.is_correct)::integer, COALESCE(round(AVG(ua.time_spent_sec)::numeric, 1), 0)
    INTO v_total_answered, v_total_correct, v_avg_time_sec
    FROM public.exam_user_answers ua JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
    WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type;

    SELECT COALESCE(jsonb_agg(row_to_json(d) ORDER BY d.accuracy_pct ASC), '[]'::jsonb)
    INTO v_domains
    FROM (
      SELECT (initcap(eq.skill) || ' Part ' || eq.part_number::text) AS domain,
        COUNT(*)::integer AS total, COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.exam_user_answers ua JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
      WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type GROUP BY eq.skill, eq.part_number
    ) d;

    SELECT COALESCE(jsonb_agg(row_to_json(df)), '[]'::jsonb)
    INTO v_difficulties
    FROM (
      SELECT eq.difficulty, COUNT(*)::integer AS total, COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.exam_user_answers ua JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
      WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type GROUP BY eq.difficulty
    ) df;

    SELECT COALESCE(jsonb_agg(row_to_json(m) ORDER BY m.completed_at ASC), '[]'::jsonb)
    INTO v_mocks
    FROM (
      SELECT ma.id, mm.title, ma.listening_score AS section_1_score, ma.reading_score AS section_2_score,
        ma.overall_score, ma.cefr_level, ma.completed_at
      FROM public.multi_exam_attempts ma JOIN public.multi_exam_mocks mm ON mm.id = ma.mock_id
      WHERE ma.user_id = v_uid AND ma.exam_type = p_exam_type AND ma.status = 'completed'
      ORDER BY ma.completed_at ASC LIMIT 30
    ) m;
  END IF;

  RETURN jsonb_build_object(
    'total_answered', v_total_answered,
    'total_correct', v_total_correct,
    'overall_accuracy', CASE WHEN v_total_answered > 0 THEN round((v_total_correct::numeric / v_total_answered::numeric) * 100.0, 1) ELSE 0 END,
    'avg_time_sec', v_avg_time_sec,
    'total_study_sec', v_total_study_sec,
    'streak_days', v_streak,
    'domains', v_domains,
    'difficulties', v_difficulties,
    'mocks', v_mocks,
    'study_30d', v_study_30d
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_student_weakness_profile(p_exam_type text, p_user_id uuid DEFAULT auth.uid())
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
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

  IF p_exam_type NOT IN ('sat', 'ielts') THEN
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
$function$;

CREATE OR REPLACE FUNCTION public.log_study_heartbeat(p_seconds integer, p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_clamped integer := LEAST(GREATEST(COALESCE(p_seconds, 60), 1), 180);
  v_total_today integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
  END IF;

  INSERT INTO public.daily_study_activity(user_id, activity_date, exam_type, seconds_spent)
  VALUES (v_uid, v_today, p_exam_type, v_clamped)
  ON CONFLICT (user_id, activity_date, exam_type) DO UPDATE SET
    seconds_spent = public.daily_study_activity.seconds_spent + EXCLUDED.seconds_spent;

  SELECT COALESCE(SUM(seconds_spent), 0)::integer
  INTO v_total_today
  FROM public.daily_study_activity
  WHERE user_id = v_uid AND activity_date = v_today;

  UPDATE public.profiles
  SET
    streak_days = CASE
      WHEN last_active_date = v_today THEN streak_days
      WHEN last_active_date = v_today - 1 THEN streak_days + 1
      ELSE 1
    END,
    last_active_date = v_today
  WHERE id = v_uid;

  RETURN jsonb_build_object(
    'today_seconds', v_total_today,
    'logged_seconds', v_clamped
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.submit_qotd_answer(p_exam_type text, p_slot text, p_question_id uuid, p_answer text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_correct_ans text;
  v_explanation text;
  v_is_correct boolean := false;
  v_xp integer := 0;
  v_existing record;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_exam_type NOT IN ('sat', 'ielts') THEN RAISE EXCEPTION 'Invalid exam_type'; END IF;
  IF p_slot NOT IN ('slot_1', 'slot_2') THEN RAISE EXCEPTION 'Invalid slot'; END IF;

  IF p_exam_type = 'sat' THEN
    SELECT correct_option, explanation INTO v_correct_ans, v_explanation FROM public.questions WHERE id = p_question_id;
  ELSE
    SELECT correct_answer, explanation INTO v_correct_ans, v_explanation FROM public.exam_questions WHERE id = p_question_id;
  END IF;

  IF v_correct_ans IS NULL THEN RAISE EXCEPTION 'Question not found'; END IF;

  SELECT * INTO v_existing FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = p_slot;

  IF v_existing.id IS NOT NULL THEN
    RETURN jsonb_build_object(
      'is_correct', v_existing.is_correct, 'correct_answer', v_correct_ans,
      'explanation', COALESCE(v_explanation, ''), 'xp_awarded', 0
    );
  END IF;

  v_is_correct := lower(trim(COALESCE(p_answer, ''))) = lower(trim(v_correct_ans));
  v_xp := CASE WHEN v_is_correct THEN 15 ELSE 5 END;

  INSERT INTO public.qotd_attempts(
    user_id, exam_type, qotd_date, slot, question_id, selected_answer, is_correct, xp_awarded
  ) VALUES (
    v_uid, p_exam_type, v_today, p_slot, p_question_id, COALESCE(p_answer, ''), v_is_correct, v_xp
  );

  UPDATE public.profiles
  SET
    xp = xp + v_xp,
    streak_days = CASE
      WHEN last_active_date = v_today THEN streak_days
      WHEN last_active_date = v_today - 1 THEN streak_days + 1
      ELSE 1
    END,
    last_active_date = v_today
  WHERE id = v_uid;

  RETURN jsonb_build_object(
    'is_correct', v_is_correct, 'correct_answer', v_correct_ans,
    'explanation', COALESCE(v_explanation, ''), 'xp_awarded', v_xp
  );
END;
$function$;

COMMIT;
