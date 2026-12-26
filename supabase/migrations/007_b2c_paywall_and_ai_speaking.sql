-- Phase 1: B2C Student Pro Paywall + Auto B2B Full Access + Gemini AI Speaking Evaluator + Daily AI Rate Limits
-- Idempotent migration preserving all existing 001-006 tables, RLS policies, and RPCs.

-- ============================================================================
-- 1. NEW TABLES (B2C Subscriptions, Requests, AI Usage Logs)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.student_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  plan_name text NOT NULL DEFAULT 'free' CHECK (plan_name IN ('free', 'student_pro', 'student_all_access')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
  expires_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.student_subscription_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  requested_plan text NOT NULL CHECK (requested_plan IN ('student_pro', 'student_all_access')),
  telegram_username text,
  phone text,
  notes text CHECK (char_length(notes) <= 2000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ai_usage_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  feature text NOT NULL CHECK (feature IN ('writing', 'speaking')),
  exam_type text NOT NULL CHECK (exam_type IN ('ielts', 'multilevel')),
  usage_date date NOT NULL DEFAULT (now() AT TIME ZONE 'Asia/Tashkent')::date,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_logs_user_feature_date
  ON public.ai_usage_logs(user_id, feature, usage_date);

CREATE INDEX IF NOT EXISTS idx_student_sub_requests_status
  ON public.student_subscription_requests(status, created_at DESC);

-- ============================================================================
-- 2. RLS & GRANTS FOR NEW TABLES
-- ============================================================================

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['student_subscriptions', 'student_subscription_requests', 'ai_usage_logs'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
  END LOOP;
END $$;

-- student_subscriptions: student reads own; admin manages all
GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_subscriptions TO authenticated;
DROP POLICY IF EXISTS student_sub_read ON public.student_subscriptions;
CREATE POLICY student_sub_read ON public.student_subscriptions FOR SELECT TO authenticated
  USING (student_id = auth.uid() OR private.is_admin());
DROP POLICY IF EXISTS student_sub_admin ON public.student_subscriptions;
CREATE POLICY student_sub_admin ON public.student_subscriptions FOR ALL TO authenticated
  USING (private.is_admin()) WITH CHECK (private.is_admin());

-- student_subscription_requests: student reads & inserts own (status strictly server default 'pending'); admin updates
GRANT SELECT ON public.student_subscription_requests TO authenticated;
GRANT INSERT(student_id, requested_plan, telegram_username, phone, notes)
  ON public.student_subscription_requests TO authenticated;
GRANT UPDATE(status) ON public.student_subscription_requests TO authenticated;

DROP POLICY IF EXISTS student_req_read ON public.student_subscription_requests;
CREATE POLICY student_req_read ON public.student_subscription_requests FOR SELECT TO authenticated
  USING (student_id = auth.uid() OR private.is_admin());
DROP POLICY IF EXISTS student_req_insert ON public.student_subscription_requests;
CREATE POLICY student_req_insert ON public.student_subscription_requests FOR INSERT TO authenticated
  WITH CHECK (student_id = auth.uid() AND private.has_role('student') AND status = 'pending');
DROP POLICY IF EXISTS student_req_admin ON public.student_subscription_requests;
CREATE POLICY student_req_admin ON public.student_subscription_requests FOR UPDATE TO authenticated
  USING (private.is_admin()) WITH CHECK (private.is_admin());

-- ai_usage_logs: read-only for own rows / admin; inserts happen strictly inside check_and_log_ai_usage RPC
GRANT SELECT ON public.ai_usage_logs TO authenticated;
DROP POLICY IF EXISTS ai_usage_read ON public.ai_usage_logs;
CREATE POLICY ai_usage_read ON public.ai_usage_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.is_admin());

-- ============================================================================
-- 3. ALTER EXISTING TABLES (mock_exams, multi_exam_mocks, speaking_attempts)
-- ============================================================================

ALTER TABLE public.mock_exams
  ADD COLUMN IF NOT EXISTS is_free boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 1;

ALTER TABLE public.multi_exam_mocks
  ADD COLUMN IF NOT EXISTS is_free boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 1;

-- Number existing mocks deterministically and mark first 5 per exam track as free
WITH ranked_sat AS (
  SELECT id, row_number() OVER (ORDER BY created_at ASC, id ASC) AS rn
  FROM public.mock_exams
)
UPDATE public.mock_exams m
SET sort_order = r.rn,
    is_free = (r.rn <= 5)
FROM ranked_sat r
WHERE m.id = r.id;

WITH ranked_multi AS (
  SELECT id, row_number() OVER (PARTITION BY exam_type ORDER BY created_at ASC, id ASC) AS rn
  FROM public.multi_exam_mocks
)
UPDATE public.multi_exam_mocks m
SET sort_order = r.rn,
    is_free = (r.rn <= 5)
FROM ranked_multi r
WHERE m.id = r.id;

-- Add 1 Pro Mock per exam track so Pro paywall + unlocked views are immediately testable & usable
INSERT INTO public.mock_exams (
  id, title, description,
  rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids,
  math_m1_ids, math_m2_easy_ids, math_m2_hard_ids,
  is_free, sort_order
)
SELECT
  '30000000-0000-4000-8000-000000000006'::uuid,
  'Digital SAT Practice Test #5 (Pro)',
  'Full-length adaptive Digital SAT Pro exam drawn from the curated 450-question bank with Module 2 Hard/Easy routing.',
  ARRAY(SELECT id FROM public.questions WHERE section = 'reading_writing' AND difficulty IN ('easy','medium') ORDER BY id ASC LIMIT 12),
  ARRAY(SELECT id FROM public.questions WHERE section = 'reading_writing' AND difficulty = 'easy' ORDER BY id DESC LIMIT 12),
  ARRAY(SELECT id FROM public.questions WHERE section = 'reading_writing' AND difficulty = 'hard' ORDER BY id ASC LIMIT 12),
  ARRAY(SELECT id FROM public.questions WHERE section = 'math' AND difficulty IN ('easy','medium') ORDER BY id ASC LIMIT 11),
  ARRAY(SELECT id FROM public.questions WHERE section = 'math' AND difficulty = 'easy' ORDER BY id DESC LIMIT 11),
  ARRAY(SELECT id FROM public.questions WHERE section = 'math' AND difficulty = 'hard' ORDER BY id ASC LIMIT 11),
  false,
  6
WHERE EXISTS (SELECT 1 FROM public.questions WHERE section = 'reading_writing' AND difficulty = 'hard')
  AND EXISTS (SELECT 1 FROM public.questions WHERE section = 'math' AND difficulty = 'hard')
ON CONFLICT (id) DO UPDATE
SET is_free = false, sort_order = 6;

INSERT INTO public.multi_exam_mocks (
  id, exam_type, title, description,
  listening_question_ids, reading_question_ids, writing_prompt_ids, speaking_prompt_ids,
  is_free, sort_order
)
SELECT
  'c1000000-0000-4000-8000-000000000002'::uuid,
  'ielts',
  'IELTS Academic Pro Mock #2',
  'Full computer-delivered IELTS Academic Pro simulation covering Parts 1–4 Listening & Passages 1–3 Reading.',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'ielts' AND skill = 'listening' ORDER BY part_number DESC, id ASC LIMIT 20),
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'ielts' AND skill = 'reading' ORDER BY part_number DESC, id ASC LIMIT 30),
  ARRAY(SELECT id FROM public.writing_prompts WHERE exam_type = 'ielts' ORDER BY task_type DESC LIMIT 2),
  ARRAY(SELECT id FROM public.speaking_prompts WHERE exam_type = 'ielts' ORDER BY part_label DESC LIMIT 3),
  false,
  6
WHERE EXISTS (SELECT 1 FROM public.exam_questions WHERE exam_type = 'ielts' AND skill = 'reading')
ON CONFLICT (id) DO UPDATE
SET is_free = false, sort_order = 6;

INSERT INTO public.multi_exam_mocks (
  id, exam_type, title, description,
  listening_question_ids, reading_question_ids, writing_prompt_ids, speaking_prompt_ids,
  is_free, sort_order
)
SELECT
  'c2000000-0000-4000-8000-000000000002'::uuid,
  'multilevel',
  'Multilevel (CEFR) Pro Mock #2',
  'Full Uzbekistan Multilevel CEFR Pro simulation (0–75 scale) covering Listening Parts 1–6 and Reading Parts 1–5.',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel' AND skill = 'listening' ORDER BY part_number DESC, id ASC LIMIT 20),
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel' AND skill = 'reading' ORDER BY part_number DESC, id ASC LIMIT 30),
  ARRAY(SELECT id FROM public.writing_prompts WHERE exam_type = 'multilevel' ORDER BY task_type DESC LIMIT 3),
  ARRAY(SELECT id FROM public.speaking_prompts WHERE exam_type = 'multilevel' ORDER BY part_label DESC LIMIT 3),
  false,
  6
WHERE EXISTS (SELECT 1 FROM public.exam_questions WHERE exam_type = 'multilevel' AND skill = 'reading')
ON CONFLICT (id) DO UPDATE
SET is_free = false, sort_order = 6;

-- Extend speaking_attempts with AI evaluation columns
ALTER TABLE public.speaking_attempts
  ADD COLUMN IF NOT EXISTS ai_score numeric(4,1),
  ADD COLUMN IF NOT EXISTS ai_cefr_level text,
  ADD COLUMN IF NOT EXISTS ai_feedback_json jsonb,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'submitted';

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'speaking_attempts_status_check') THEN
    ALTER TABLE public.speaking_attempts
      ADD CONSTRAINT speaking_attempts_status_check
      CHECK (status IN ('submitted', 'ai_graded', 'teacher_graded'));
  END IF;
END $$;

GRANT UPDATE(
  teacher_score, teacher_feedback, notes, self_score,
  ai_score, ai_cefr_level, ai_feedback_json, status
) ON public.speaking_attempts TO authenticated;

-- ============================================================================
-- 4. UNIFIED ACCESS STATUS & DAILY AI RATE LIMIT SECURITY DEFINER RPCs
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
  v_lifetime_total integer := 0;
  v_writing_limit integer := 2;
  v_speaking_limit integer := 2;
  v_writing_rem integer := 2;
  v_speaking_rem integer := 2;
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
    COALESCE(COUNT(*), 0)::integer
  INTO v_writing_today, v_speaking_today, v_lifetime_total
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  IF v_has_full_access THEN
    v_writing_limit := 5;
    v_speaking_limit := 5;
    v_writing_rem := GREATEST(0, 5 - v_writing_today);
    v_speaking_rem := GREATEST(0, 5 - v_speaking_today);
  ELSE
    v_writing_limit := 2;
    v_speaking_limit := 2;
    v_writing_rem := GREATEST(0, 2 - v_lifetime_total);
    v_speaking_rem := GREATEST(0, 2 - v_lifetime_total);
  END IF;

  RETURN jsonb_build_object(
    'has_full_access', v_has_full_access,
    'access_source', v_access_source,
    'plan_name', v_plan_name,
    'expires_at', v_expires_at,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_total_lifetime_used', v_lifetime_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_writing_remaining', v_writing_rem,
    'ai_speaking_remaining', v_speaking_rem
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_student_access_status(uuid) FROM public;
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

  IF p_feature NOT IN ('writing', 'speaking') THEN
    RAISE EXCEPTION 'Invalid AI feature: %', p_feature;
  END IF;

  IF p_exam_type NOT IN ('ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
  END IF;

  -- Serialize concurrent quota checks for the same user
  PERFORM pg_advisory_xact_lock(hashtext(v_uid::text || ':ai_usage'));

  v_status := public.get_student_access_status(v_uid);
  v_has_full := COALESCE((v_status->>'has_full_access')::boolean, false);
  v_source := COALESCE(v_status->>'access_source', 'free');

  IF v_has_full THEN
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

REVOKE ALL ON FUNCTION public.check_and_log_ai_usage(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.check_and_log_ai_usage(text, text) TO authenticated;

-- ============================================================================
-- 5. SERVER-ENFORCED PAYWALL ON MOCK ATTEMPT INSERTS
-- ============================================================================

CREATE OR REPLACE FUNCTION public.enforce_sat_mock_access()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_is_free boolean;
  v_status jsonb;
BEGIN
  SELECT is_free INTO v_is_free FROM public.mock_exams WHERE id = NEW.mock_exam_id;
  IF COALESCE(v_is_free, false) = false THEN
    v_status := public.get_student_access_status(NEW.user_id);
    IF NOT COALESCE((v_status->>'has_full_access')::boolean, false) THEN
      RAISE EXCEPTION 'PRO_ACCESS_REQUIRED';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_sat_mock_access ON public.mock_attempts;
CREATE TRIGGER trg_enforce_sat_mock_access
  BEFORE INSERT ON public.mock_attempts
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_sat_mock_access();

CREATE OR REPLACE FUNCTION public.enforce_multi_mock_access()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_is_free boolean;
  v_status jsonb;
BEGIN
  SELECT is_free INTO v_is_free FROM public.multi_exam_mocks WHERE id = NEW.mock_id;
  IF COALESCE(v_is_free, false) = false THEN
    v_status := public.get_student_access_status(NEW.user_id);
    IF NOT COALESCE((v_status->>'has_full_access')::boolean, false) THEN
      RAISE EXCEPTION 'PRO_ACCESS_REQUIRED';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_multi_mock_access ON public.multi_exam_attempts;
CREATE TRIGGER trg_enforce_multi_mock_access
  BEFORE INSERT ON public.multi_exam_attempts
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_multi_mock_access();
