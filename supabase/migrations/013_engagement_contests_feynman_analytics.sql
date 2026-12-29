-- =============================================================================
-- Migration 013: Engagement, Gamification, Feynman AI, Contests & Analytics
-- Idempotent migration preserving all 001-012 tables, policies, and RPCs.
-- =============================================================================

-- ============================================================================
-- 1. NEW TABLES & RLS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.daily_study_activity (
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  activity_date date NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Tashkent')::date,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  seconds_spent integer NOT NULL DEFAULT 0 CHECK (seconds_spent >= 0),
  questions_answered integer NOT NULL DEFAULT 0 CHECK (questions_answered >= 0),
  PRIMARY KEY (user_id, activity_date, exam_type)
);

CREATE INDEX IF NOT EXISTS idx_daily_study_activity_user_date
  ON public.daily_study_activity(user_id, activity_date DESC);

CREATE TABLE IF NOT EXISTS public.qotd_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  qotd_date date NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Tashkent')::date,
  slot text NOT NULL CHECK (slot IN ('slot_1', 'slot_2')),
  question_id uuid NOT NULL,
  selected_answer text NOT NULL DEFAULT '',
  is_correct boolean NOT NULL DEFAULT false,
  xp_awarded integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, exam_type, qotd_date, slot)
);

CREATE INDEX IF NOT EXISTS idx_qotd_attempts_user_date
  ON public.qotd_attempts(user_id, exam_type, qotd_date DESC);

CREATE TABLE IF NOT EXISTS public.adaptive_study_roadmaps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  exam_date date NOT NULL,
  target_score numeric(6,1) NOT NULL,
  minutes_per_day integer NOT NULL DEFAULT 60 CHECK (minutes_per_day BETWEEN 15 AND 360),
  study_days_per_week integer NOT NULL DEFAULT 5 CHECK (study_days_per_week BETWEEN 1 AND 7),
  focus_areas jsonb NOT NULL DEFAULT '[]'::jsonb,
  roadmap_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  completed_item_ids text[] NOT NULL DEFAULT '{}'::text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, exam_type)
);

CREATE TABLE IF NOT EXISTS public.feynman_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  topic_title text NOT NULL,
  source_question_id uuid,
  messages_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  mastery_score integer CHECK (mastery_score IS NULL OR mastery_score BETWEEN 0 AND 100),
  clarity_score integer CHECK (clarity_score IS NULL OR clarity_score BETWEEN 0 AND 100),
  accuracy_score integer CHECK (accuracy_score IS NULL OR accuracy_score BETWEEN 0 AND 100),
  gaps_json jsonb,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  xp_awarded integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_feynman_sessions_user_exam
  ON public.feynman_sessions(user_id, exam_type, updated_at DESC);

CREATE TABLE IF NOT EXISTS public.contests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  contest_type text NOT NULL CHECK (contest_type IN ('weekly_sprint', 'monthly_olympiad', 'skill_challenge')),
  question_source text NOT NULL CHECK (question_source IN ('sat_questions', 'exam_questions')),
  question_ids uuid[] NOT NULL DEFAULT '{}'::uuid[],
  duration_minutes integer NOT NULL DEFAULT 20 CHECK (duration_minutes BETWEEN 5 AND 180),
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  xp_reward_first integer NOT NULL DEFAULT 500,
  xp_reward_participation integer NOT NULL DEFAULT 50,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contests_exam_dates
  ON public.contests(exam_type, starts_at, ends_at);

CREATE TABLE IF NOT EXISTS public.contest_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contest_id uuid NOT NULL REFERENCES public.contests(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  submitted_at timestamptz,
  answers_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  correct_count integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  score_points integer NOT NULL DEFAULT 0,
  accuracy_pct numeric(5,2) NOT NULL DEFAULT 0,
  time_spent_sec integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
  UNIQUE (contest_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_contest_entries_contest_score
  ON public.contest_entries(contest_id, status, score_points DESC, time_spent_sec ASC);

-- RLS & Grants
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'daily_study_activity',
    'qotd_attempts',
    'adaptive_study_roadmaps',
    'feynman_sessions',
    'contests',
    'contest_entries'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
  END LOOP;
END $$;

-- daily_study_activity: read own; writes via log_study_heartbeat RPC
GRANT SELECT ON public.daily_study_activity TO authenticated;
DROP POLICY IF EXISTS daily_study_activity_select_own ON public.daily_study_activity;
CREATE POLICY daily_study_activity_select_own ON public.daily_study_activity
  FOR SELECT TO authenticated USING (user_id = auth.uid() OR private.is_admin());

-- qotd_attempts: read own; writes via submit_qotd_answer RPC
GRANT SELECT ON public.qotd_attempts TO authenticated;
DROP POLICY IF EXISTS qotd_attempts_select_own ON public.qotd_attempts;
CREATE POLICY qotd_attempts_select_own ON public.qotd_attempts
  FOR SELECT TO authenticated USING (user_id = auth.uid() OR private.is_admin());

-- adaptive_study_roadmaps: full own CRUD
GRANT SELECT, INSERT, UPDATE, DELETE ON public.adaptive_study_roadmaps TO authenticated;
DROP POLICY IF EXISTS adaptive_roadmaps_own ON public.adaptive_study_roadmaps;
CREATE POLICY adaptive_roadmaps_own ON public.adaptive_study_roadmaps
  FOR ALL TO authenticated
  USING (user_id = auth.uid() OR private.is_admin())
  WITH CHECK (user_id = auth.uid());

-- feynman_sessions: full own CRUD
GRANT SELECT, INSERT, UPDATE, DELETE ON public.feynman_sessions TO authenticated;
DROP POLICY IF EXISTS feynman_sessions_own ON public.feynman_sessions;
CREATE POLICY feynman_sessions_own ON public.feynman_sessions
  FOR ALL TO authenticated
  USING (user_id = auth.uid() OR private.is_admin())
  WITH CHECK (user_id = auth.uid());

-- contests: authenticated read; admin manage
GRANT SELECT ON public.contests TO authenticated;
DROP POLICY IF EXISTS contests_select_auth ON public.contests;
CREATE POLICY contests_select_auth ON public.contests
  FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS contests_admin_all ON public.contests;
CREATE POLICY contests_admin_all ON public.contests
  FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

-- contest_entries: own read + insert; grading strictly inside submit_contest_entry RPC
GRANT SELECT, INSERT ON public.contest_entries TO authenticated;
DROP POLICY IF EXISTS contest_entries_select_own ON public.contest_entries;
CREATE POLICY contest_entries_select_own ON public.contest_entries
  FOR SELECT TO authenticated USING (user_id = auth.uid() OR private.is_admin());
DROP POLICY IF EXISTS contest_entries_insert_own ON public.contest_entries;
CREATE POLICY contest_entries_insert_own ON public.contest_entries
  FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid() AND status = 'in_progress');

-- ============================================================================
-- 2. EXTEND ai_usage_logs & ACCESS STATUS RPC FOR 'feynman'
-- ============================================================================

DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.ai_usage_logs'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%feature%'
  LOOP
    EXECUTE format('ALTER TABLE public.ai_usage_logs DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE public.ai_usage_logs
  ADD CONSTRAINT ai_usage_logs_feature_check
  CHECK (feature IN ('writing', 'speaking', 'ask_ai', 'feynman'));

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
  v_feynman_today integer := 0;
  v_lifetime_total integer := 0;
  v_writing_limit integer := 2;
  v_speaking_limit integer := 2;
  v_ask_limit integer := 5;
  v_feynman_limit integer := 3;
  v_writing_rem integer := 2;
  v_speaking_rem integer := 2;
  v_ask_rem integer := 5;
  v_feynman_rem integer := 3;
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
    COALESCE(COUNT(*) FILTER (WHERE feature = 'feynman' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature IN ('writing', 'speaking')), 0)::integer
  INTO v_writing_today, v_speaking_today, v_ask_today, v_feynman_today, v_lifetime_total
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  IF v_has_full_access THEN
    v_writing_limit := 5;
    v_speaking_limit := 5;
    v_ask_limit := 25;
    v_feynman_limit := 20;
    v_writing_rem := GREATEST(0, 5 - v_writing_today);
    v_speaking_rem := GREATEST(0, 5 - v_speaking_today);
    v_ask_rem := GREATEST(0, 25 - v_ask_today);
    v_feynman_rem := GREATEST(0, 20 - v_feynman_today);
  ELSE
    v_writing_limit := 2;
    v_speaking_limit := 2;
    v_ask_limit := 5;
    v_feynman_limit := 3;
    v_writing_rem := GREATEST(0, 2 - v_lifetime_total);
    v_speaking_rem := GREATEST(0, 2 - v_lifetime_total);
    v_ask_rem := GREATEST(0, 5 - v_ask_today);
    v_feynman_rem := GREATEST(0, 3 - v_feynman_today);
  END IF;

  RETURN jsonb_build_object(
    'has_full_access', v_has_full_access,
    'access_source', v_access_source,
    'plan_name', v_plan_name,
    'expires_at', v_expires_at,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_ask_used_today', v_ask_today,
    'ai_feynman_used_today', v_feynman_today,
    'ai_total_lifetime_used', v_lifetime_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_ask_limit', v_ask_limit,
    'ai_feynman_limit', v_feynman_limit,
    'ai_writing_remaining', v_writing_rem,
    'ai_speaking_remaining', v_speaking_rem,
    'ai_ask_remaining', v_ask_rem,
    'ai_feynman_remaining', v_feynman_rem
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

  IF p_feature NOT IN ('writing', 'speaking', 'ask_ai', 'feynman') THEN
    RAISE EXCEPTION 'Invalid AI feature: %', p_feature;
  END IF;

  IF p_feature IN ('ask_ai', 'feynman') THEN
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
$$;

REVOKE ALL ON FUNCTION public.check_and_log_ai_usage(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_and_log_ai_usage(text, text) TO authenticated;

-- ============================================================================
-- 3. STUDY HEARTBEAT & CALENDAR RPCs
-- ============================================================================

CREATE OR REPLACE FUNCTION public.log_study_heartbeat(
  p_seconds integer,
  p_exam_type text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_clamped integer := LEAST(GREATEST(COALESCE(p_seconds, 60), 1), 180);
  v_total_today integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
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
$$;

REVOKE ALL ON FUNCTION public.log_study_heartbeat(integer, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.log_study_heartbeat(integer, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_study_calendar(
  p_year integer,
  p_month integer,
  p_exam_type text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_start date := make_date(p_year, p_month, 1);
  v_end date := (make_date(p_year, p_month, 1) + interval '1 month - 1 day')::date;
  v_today_seconds integer := 0;
  v_month_seconds integer := 0;
  v_active_dates text[];
  v_breakdown jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  SELECT COALESCE(SUM(seconds_spent), 0)::integer
  INTO v_today_seconds
  FROM public.daily_study_activity
  WHERE user_id = v_uid
    AND activity_date = v_today
    AND (p_exam_type IS NULL OR exam_type = p_exam_type);

  SELECT COALESCE(SUM(seconds_spent), 0)::integer
  INTO v_month_seconds
  FROM public.daily_study_activity
  WHERE user_id = v_uid
    AND activity_date BETWEEN v_start AND v_end
    AND (p_exam_type IS NULL OR exam_type = p_exam_type);

  SELECT
    COALESCE(array_agg(to_char(activity_date, 'YYYY-MM-DD') ORDER BY activity_date), '{}'::text[]),
    COALESCE(jsonb_agg(jsonb_build_object('date', to_char(activity_date, 'YYYY-MM-DD'), 'seconds', day_secs) ORDER BY activity_date), '[]'::jsonb)
  INTO v_active_dates, v_breakdown
  FROM (
    SELECT activity_date, SUM(seconds_spent)::integer AS day_secs
    FROM public.daily_study_activity
    WHERE user_id = v_uid
      AND activity_date BETWEEN v_start AND v_end
      AND (p_exam_type IS NULL OR exam_type = p_exam_type)
    GROUP BY activity_date
    HAVING SUM(seconds_spent) > 0
  ) sub;

  RETURN jsonb_build_object(
    'today_seconds', v_today_seconds,
    'month_seconds', v_month_seconds,
    'active_dates', v_active_dates,
    'daily_breakdown', v_breakdown
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_study_calendar(integer, integer, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_study_calendar(integer, integer, text) TO authenticated;

-- ============================================================================
-- 4. DUAL QUESTION OF THE DAY (QOTD) RPCs
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_question_of_the_day(p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_seed integer;
  v_cnt1 integer;
  v_cnt2 integer;
  v_off1 integer;
  v_off2 integer;
  v_q1 jsonb := null;
  v_q2 jsonb := null;
  v_att1 jsonb := null;
  v_att2 jsonb := null;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
  END IF;

  v_seed := abs(hashtext(p_exam_type || ':' || v_today::text));

  IF p_exam_type = 'sat' THEN
    SELECT count(*) INTO v_cnt1 FROM public.questions WHERE section = 'reading_writing' AND created_by IS NULL;
    SELECT count(*) INTO v_cnt2 FROM public.questions WHERE section = 'math' AND created_by IS NULL;
    v_off1 := CASE WHEN v_cnt1 > 0 THEN v_seed % v_cnt1 ELSE 0 END;
    v_off2 := CASE WHEN v_cnt2 > 0 THEN (v_seed * 7 + 3) % v_cnt2 ELSE 0 END;

    SELECT jsonb_build_object(
      'slot', 'slot_1',
      'source', 'sat_questions',
      'id', id,
      'section', section,
      'domain', domain,
      'difficulty', difficulty,
      'passage', passage,
      'question_text', question_text,
      'options_json', options_json,
      'is_math', is_math
    ) INTO v_q1
    FROM public.questions
    WHERE section = 'reading_writing' AND created_by IS NULL
    ORDER BY id
    OFFSET v_off1 LIMIT 1;

    SELECT jsonb_build_object(
      'slot', 'slot_2',
      'source', 'sat_questions',
      'id', id,
      'section', section,
      'domain', domain,
      'difficulty', difficulty,
      'passage', passage,
      'question_text', question_text,
      'options_json', options_json,
      'is_math', is_math
    ) INTO v_q2
    FROM public.questions
    WHERE section = 'math' AND created_by IS NULL
    ORDER BY id
    OFFSET v_off2 LIMIT 1;
  ELSE
    SELECT count(*) INTO v_cnt1 FROM public.exam_questions WHERE exam_type = p_exam_type AND skill = 'reading' AND created_by IS NULL;
    SELECT count(*) INTO v_cnt2 FROM public.exam_questions WHERE exam_type = p_exam_type AND skill = 'listening' AND created_by IS NULL;
    v_off1 := CASE WHEN v_cnt1 > 0 THEN v_seed % v_cnt1 ELSE 0 END;
    v_off2 := CASE WHEN v_cnt2 > 0 THEN (v_seed * 7 + 3) % v_cnt2 ELSE 0 END;

    SELECT jsonb_build_object(
      'slot', 'slot_1',
      'source', 'exam_questions',
      'id', id,
      'skill', skill,
      'part_number', part_number,
      'question_type', question_type,
      'difficulty', difficulty,
      'passage_or_transcript', passage_or_transcript,
      'question_text', question_text,
      'options_json', options_json
    ) INTO v_q1
    FROM public.exam_questions
    WHERE exam_type = p_exam_type AND skill = 'reading' AND created_by IS NULL
    ORDER BY id
    OFFSET v_off1 LIMIT 1;

    SELECT jsonb_build_object(
      'slot', 'slot_2',
      'source', 'exam_questions',
      'id', id,
      'skill', skill,
      'part_number', part_number,
      'question_type', question_type,
      'difficulty', difficulty,
      'passage_or_transcript', passage_or_transcript,
      'question_text', question_text,
      'options_json', options_json
    ) INTO v_q2
    FROM public.exam_questions
    WHERE exam_type = p_exam_type AND skill = 'listening' AND created_by IS NULL
    ORDER BY id
    OFFSET v_off2 LIMIT 1;
  END IF;

  SELECT jsonb_build_object(
    'selected_answer', selected_answer,
    'is_correct', is_correct,
    'xp_awarded', xp_awarded
  ) INTO v_att1
  FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = 'slot_1';

  SELECT jsonb_build_object(
    'selected_answer', selected_answer,
    'is_correct', is_correct,
    'xp_awarded', xp_awarded
  ) INTO v_att2
  FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = 'slot_2';

  RETURN jsonb_build_object(
    'qotd_date', v_today::text,
    'slot_1', v_q1,
    'slot_2', v_q2,
    'attempt_1', v_att1,
    'attempt_2', v_att2
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_question_of_the_day(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_question_of_the_day(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.submit_qotd_answer(
  p_exam_type text,
  p_slot text,
  p_question_id uuid,
  p_answer text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_correct_ans text;
  v_explanation text;
  v_is_correct boolean := false;
  v_xp integer := 0;
  v_existing record;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type';
  END IF;
  IF p_slot NOT IN ('slot_1', 'slot_2') THEN
    RAISE EXCEPTION 'Invalid slot';
  END IF;

  IF p_exam_type = 'sat' THEN
    SELECT correct_option, explanation INTO v_correct_ans, v_explanation
    FROM public.questions WHERE id = p_question_id;
  ELSE
    SELECT correct_answer, explanation INTO v_correct_ans, v_explanation
    FROM public.exam_questions WHERE id = p_question_id;
  END IF;

  IF v_correct_ans IS NULL THEN
    RAISE EXCEPTION 'Question not found';
  END IF;

  SELECT * INTO v_existing
  FROM public.qotd_attempts
  WHERE user_id = v_uid AND exam_type = p_exam_type AND qotd_date = v_today AND slot = p_slot;

  IF v_existing.id IS NOT NULL THEN
    RETURN jsonb_build_object(
      'is_correct', v_existing.is_correct,
      'correct_answer', v_correct_ans,
      'explanation', COALESCE(v_explanation, ''),
      'xp_awarded', 0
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
    'is_correct', v_is_correct,
    'correct_answer', v_correct_ans,
    'explanation', COALESCE(v_explanation, ''),
    'xp_awarded', v_xp
  );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_qotd_answer(text, text, uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_qotd_answer(text, text, uuid, text) TO authenticated;

-- ============================================================================
-- 5. CONTESTS GRADING & RANKINGS RPCs
-- ============================================================================

CREATE OR REPLACE FUNCTION public.submit_contest_entry(
  p_contest_id uuid,
  p_answers jsonb,
  p_time_spent_sec integer
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_contest record;
  v_existing record;
  v_qid uuid;
  v_user_ans text;
  v_corr_ans text;
  v_expl text;
  v_is_ok boolean;
  v_correct integer := 0;
  v_total integer := 0;
  v_speed_bonus integer := 0;
  v_score integer := 0;
  v_acc numeric(5,2) := 0;
  v_time integer := GREATEST(0, COALESCE(p_time_spent_sec, 0));
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_breakdown jsonb := '[]'::jsonb;
  v_rank integer := 1;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  SELECT * INTO v_contest FROM public.contests WHERE id = p_contest_id;
  IF v_contest.id IS NULL THEN
    RAISE EXCEPTION 'Contest not found';
  END IF;

  SELECT * INTO v_existing
  FROM public.contest_entries
  WHERE contest_id = p_contest_id AND user_id = v_uid;

  IF v_existing.status = 'submitted' THEN
    RAISE EXCEPTION 'CONTEST_ALREADY_SUBMITTED';
  END IF;

  v_total := COALESCE(cardinality(v_contest.question_ids), 0);

  FOREACH v_qid IN ARRAY v_contest.question_ids LOOP
    v_user_ans := COALESCE(p_answers ->> v_qid::text, '');
    IF v_contest.question_source = 'sat_questions' THEN
      SELECT correct_option, explanation INTO v_corr_ans, v_expl
      FROM public.questions WHERE id = v_qid;
    ELSE
      SELECT correct_answer, explanation INTO v_corr_ans, v_expl
      FROM public.exam_questions WHERE id = v_qid;
    END IF;

    v_is_ok := v_corr_ans IS NOT NULL AND lower(trim(v_user_ans)) = lower(trim(v_corr_ans));
    IF v_is_ok THEN
      v_correct := v_correct + 1;
    END IF;

    v_breakdown := v_breakdown || jsonb_build_object(
      'question_id', v_qid,
      'submitted_answer', v_user_ans,
      'correct_answer', COALESCE(v_corr_ans, ''),
      'is_correct', v_is_ok,
      'explanation', COALESCE(v_expl, '')
    );
  END LOOP;

  IF v_total > 0 THEN
    v_acc := round((v_correct::numeric / v_total::numeric) * 100.0, 2);
  END IF;
  v_speed_bonus := GREATEST(0, LEAST(100, (v_contest.duration_minutes * 60 - v_time) / 15));
  IF v_correct = 0 THEN
    v_speed_bonus := 0;
  END IF;
  v_score := v_correct * 100 + v_speed_bonus;

  INSERT INTO public.contest_entries(
    contest_id, user_id, started_at, submitted_at, answers_json,
    correct_count, total_questions, score_points, accuracy_pct, time_spent_sec, status
  ) VALUES (
    p_contest_id, v_uid, now(), now(), COALESCE(p_answers, '{}'::jsonb),
    v_correct, v_total, v_score, v_acc, v_time, 'submitted'
  )
  ON CONFLICT (contest_id, user_id) DO UPDATE SET
    submitted_at = now(),
    answers_json = EXCLUDED.answers_json,
    correct_count = EXCLUDED.correct_count,
    total_questions = EXCLUDED.total_questions,
    score_points = EXCLUDED.score_points,
    accuracy_pct = EXCLUDED.accuracy_pct,
    time_spent_sec = EXCLUDED.time_spent_sec,
    status = 'submitted';

  UPDATE public.profiles
  SET
    xp = xp + v_contest.xp_reward_participation,
    streak_days = CASE
      WHEN last_active_date = v_today THEN streak_days
      WHEN last_active_date = v_today - 1 THEN streak_days + 1
      ELSE 1
    END,
    last_active_date = v_today
  WHERE id = v_uid;

  SELECT (COUNT(*) + 1)::integer INTO v_rank
  FROM public.contest_entries
  WHERE contest_id = p_contest_id
    AND status = 'submitted'
    AND (score_points > v_score OR (score_points = v_score AND time_spent_sec < v_time));

  RETURN jsonb_build_object(
    'correct_count', v_correct,
    'total_questions', v_total,
    'score_points', v_score,
    'speed_bonus', v_speed_bonus,
    'accuracy_pct', v_acc,
    'time_spent_sec', v_time,
    'xp_awarded', v_contest.xp_reward_participation,
    'rank', v_rank,
    'breakdown', v_breakdown
  );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_contest_entry(uuid, jsonb, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_contest_entry(uuid, jsonb, integer) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_contest_rankings(
  p_contest_id uuid DEFAULT NULL,
  p_exam_type text DEFAULT 'sat',
  p_limit integer DEFAULT 50
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_rows jsonb;
  v_lim integer := LEAST(GREATEST(COALESCE(p_limit, 50), 1), 100);
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  IF p_contest_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb) INTO v_rows
    FROM (
      SELECT
        row_number() OVER (ORDER BY ce.score_points DESC, ce.time_spent_sec ASC, ce.submitted_at ASC)::integer AS rank,
        p.id AS user_id,
        COALESCE(NULLIF(p.username, ''), split_part(p.full_name, ' ', 1)) AS display_name,
        p.country,
        p.avatar_url,
        ce.score_points,
        ce.correct_count,
        ce.total_questions,
        ce.accuracy_pct,
        ce.time_spent_sec,
        1::integer AS contests_played
      FROM public.contest_entries ce
      JOIN public.profiles p ON p.id = ce.user_id
      WHERE ce.contest_id = p_contest_id AND ce.status = 'submitted'
      ORDER BY ce.score_points DESC, ce.time_spent_sec ASC, ce.submitted_at ASC
      LIMIT v_lim
    ) t;
  ELSE
    SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb) INTO v_rows
    FROM (
      SELECT
        row_number() OVER (ORDER BY SUM(ce.score_points) DESC, AVG(ce.accuracy_pct) DESC)::integer AS rank,
        p.id AS user_id,
        COALESCE(NULLIF(p.username, ''), split_part(p.full_name, ' ', 1)) AS display_name,
        p.country,
        p.avatar_url,
        SUM(ce.score_points)::integer AS score_points,
        SUM(ce.correct_count)::integer AS correct_count,
        SUM(ce.total_questions)::integer AS total_questions,
        round(AVG(ce.accuracy_pct), 1) AS accuracy_pct,
        SUM(ce.time_spent_sec)::integer AS time_spent_sec,
        COUNT(*)::integer AS contests_played
      FROM public.contest_entries ce
      JOIN public.contests c ON c.id = ce.contest_id
      JOIN public.profiles p ON p.id = ce.user_id
      WHERE ce.status = 'submitted'
        AND c.exam_type = p_exam_type
      GROUP BY p.id, p.username, p.full_name, p.country, p.avatar_url
      ORDER BY SUM(ce.score_points) DESC, AVG(ce.accuracy_pct) DESC
      LIMIT v_lim
    ) t;
  END IF;

  RETURN v_rows;
END;
$$;

REVOKE ALL ON FUNCTION public.get_contest_rankings(uuid, text, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_contest_rankings(uuid, text, integer) TO authenticated;

-- ============================================================================
-- 6. GLOBAL & CLASS LEADERBOARDS RPC
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_global_leaderboards(
  p_exam_type text,
  p_period text,
  p_metric text,
  p_scope text DEFAULT 'global'
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_since date;
  v_my_country text;
  v_rows jsonb;
  v_me jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type';
  END IF;

  SELECT country INTO v_my_country FROM public.profiles WHERE id = v_uid;

  v_since := CASE
    WHEN p_period = 'weekly' THEN v_today - 7
    WHEN p_period = 'monthly' THEN v_today - 30
    ELSE date '2020-01-01'
  END;

  WITH eligible_users AS (
    SELECT p.id, p.username, p.full_name, p.country, p.avatar_url, p.xp, p.streak_days
    FROM public.profiles p
    WHERE p.role = 'student'
      AND (
        p_scope = 'global'
        OR (p_scope = 'country' AND lower(COALESCE(p.country, '')) = lower(COALESCE(NULLIF(v_my_country, ''), 'Uzbekistan')))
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
      eu.country,
      eu.avatar_url,
      eu.xp,
      eu.streak_days,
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
    SELECT
      row_number() OVER (ORDER BY metric_value DESC, xp DESC, user_id ASC)::integer AS rank,
      *
    FROM scored
  )
  SELECT
    COALESCE((SELECT jsonb_agg(row_to_json(r)) FROM (SELECT * FROM ranked ORDER BY rank LIMIT 50) r), '[]'::jsonb),
    (SELECT row_to_json(r)::jsonb FROM ranked r WHERE r.user_id = v_uid LIMIT 1)
  INTO v_rows, v_me;

  RETURN jsonb_build_object(
    'entries', v_rows,
    'me', v_me
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_global_leaderboards(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_global_leaderboards(text, text, text, text) TO authenticated;

-- ============================================================================
-- 7. DEEP STUDENT ANALYTICS RPC
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_student_deep_analytics(p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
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
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type';
  END IF;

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
    SELECT
      COUNT(*)::integer,
      COUNT(*) FILTER (WHERE is_correct)::integer,
      COALESCE(round(AVG(time_spent_sec)::numeric, 1), 0)
    INTO v_total_answered, v_total_correct, v_avg_time_sec
    FROM public.user_answers
    WHERE user_id = v_uid;

    SELECT COALESCE(jsonb_agg(row_to_json(d) ORDER BY d.accuracy_pct ASC), '[]'::jsonb)
    INTO v_domains
    FROM (
      SELECT
        q.domain,
        COUNT(*)::integer AS total,
        COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.user_answers ua
      JOIN public.questions q ON q.id = ua.question_id
      WHERE ua.user_id = v_uid
      GROUP BY q.domain
    ) d;

    SELECT COALESCE(jsonb_agg(row_to_json(df)), '[]'::jsonb)
    INTO v_difficulties
    FROM (
      SELECT
        q.difficulty,
        COUNT(*)::integer AS total,
        COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.user_answers ua
      JOIN public.questions q ON q.id = ua.question_id
      WHERE ua.user_id = v_uid
      GROUP BY q.difficulty
    ) df;

    SELECT COALESCE(jsonb_agg(row_to_json(m) ORDER BY m.completed_at ASC), '[]'::jsonb)
    INTO v_mocks
    FROM (
      SELECT
        ma.id,
        me.title,
        ma.rw_score AS section_1_score,
        ma.math_score AS section_2_score,
        ma.total_score AS overall_score,
        ma.completed_at
      FROM public.mock_attempts ma
      JOIN public.mock_exams me ON me.id = ma.mock_exam_id
      WHERE ma.user_id = v_uid AND ma.status = 'completed'
      ORDER BY ma.completed_at ASC
      LIMIT 30
    ) m;
  ELSE
    SELECT
      COUNT(*)::integer,
      COUNT(*) FILTER (WHERE ua.is_correct)::integer,
      COALESCE(round(AVG(ua.time_spent_sec)::numeric, 1), 0)
    INTO v_total_answered, v_total_correct, v_avg_time_sec
    FROM public.exam_user_answers ua
    JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
    WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type;

    SELECT COALESCE(jsonb_agg(row_to_json(d) ORDER BY d.accuracy_pct ASC), '[]'::jsonb)
    INTO v_domains
    FROM (
      SELECT
        (initcap(eq.skill) || ' Part ' || eq.part_number::text) AS domain,
        COUNT(*)::integer AS total,
        COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.exam_user_answers ua
      JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
      WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type
      GROUP BY eq.skill, eq.part_number
    ) d;

    SELECT COALESCE(jsonb_agg(row_to_json(df)), '[]'::jsonb)
    INTO v_difficulties
    FROM (
      SELECT
        eq.difficulty,
        COUNT(*)::integer AS total,
        COUNT(*) FILTER (WHERE ua.is_correct)::integer AS correct,
        round((COUNT(*) FILTER (WHERE ua.is_correct)::numeric / COUNT(*)::numeric) * 100.0, 1) AS accuracy_pct
      FROM public.exam_user_answers ua
      JOIN public.exam_questions eq ON eq.id = ua.exam_question_id
      WHERE ua.user_id = v_uid AND eq.exam_type = p_exam_type
      GROUP BY eq.difficulty
    ) df;

    SELECT COALESCE(jsonb_agg(row_to_json(m) ORDER BY m.completed_at ASC), '[]'::jsonb)
    INTO v_mocks
    FROM (
      SELECT
        ma.id,
        mm.title,
        ma.listening_score AS section_1_score,
        ma.reading_score AS section_2_score,
        ma.overall_score,
        ma.cefr_level,
        ma.completed_at
      FROM public.multi_exam_attempts ma
      JOIN public.multi_exam_mocks mm ON mm.id = ma.mock_id
      WHERE ma.user_id = v_uid AND ma.exam_type = p_exam_type AND ma.status = 'completed'
      ORDER BY ma.completed_at ASC
      LIMIT 30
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
$$;

REVOKE ALL ON FUNCTION public.get_student_deep_analytics(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_student_deep_analytics(text) TO authenticated;
