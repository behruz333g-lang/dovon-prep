-- ============================================================================
-- 034: Orbis is Digital SAT only
-- IELTS now lives in its own project. Nothing is deleted here: IELTS mocks are
-- unpublished, IELTS lessons hidden, and accounts and classes moved to the SAT track.
-- Pro also gets 40 Ask AI questions per day (was 35).
-- Safe to run more than once.
-- ============================================================================
BEGIN;

-- 1. ACCOUNTS AND CLASSES
UPDATE public.profiles SET active_exam = 'sat' WHERE active_exam <> 'sat';
ALTER TABLE public.profiles ALTER COLUMN active_exam SET DEFAULT 'sat';
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_active_exam_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_active_exam_check CHECK (active_exam = 'sat');

UPDATE public.classes SET exam_type = 'sat' WHERE exam_type <> 'sat';
ALTER TABLE public.classes ALTER COLUMN exam_type SET DEFAULT 'sat';
ALTER TABLE public.classes DROP CONSTRAINT IF EXISTS classes_exam_type_check;
ALTER TABLE public.classes ADD CONSTRAINT classes_exam_type_check CHECK (exam_type = 'sat');

-- 2. CATALOGS: other tracks stay in the tables, but only admins can read them
UPDATE public.multi_exam_mocks SET is_published = false WHERE is_published;
UPDATE public.lessons SET is_published = false WHERE exam_type <> 'sat' AND is_published;

DROP POLICY IF EXISTS sat_only_read ON public.multi_exam_mocks;
CREATE POLICY sat_only_read ON public.multi_exam_mocks AS RESTRICTIVE FOR SELECT TO authenticated
  USING (private.is_admin());
DROP POLICY IF EXISTS sat_only_read ON public.exam_questions;
CREATE POLICY sat_only_read ON public.exam_questions AS RESTRICTIVE FOR SELECT TO authenticated
  USING (private.is_admin());
DROP POLICY IF EXISTS sat_only_read ON public.lessons;
CREATE POLICY sat_only_read ON public.lessons AS RESTRICTIVE FOR SELECT
  USING (exam_type = 'sat' OR private.is_admin());
DROP POLICY IF EXISTS sat_only_read ON public.contests;
CREATE POLICY sat_only_read ON public.contests AS RESTRICTIVE FOR SELECT
  USING (exam_type = 'sat' OR private.is_admin());
DROP POLICY IF EXISTS sat_only_read ON public.vocabulary_bank;
CREATE POLICY sat_only_read ON public.vocabulary_bank AS RESTRICTIVE FOR SELECT
  USING (exam_type = 'sat' OR private.is_admin());

UPDATE public.contests SET description = replace(replace(description, ' across Uzbekistan', ''), ' in Uzbekistan', '')
WHERE description LIKE '%Uzbekistan%';

-- 3. CONTEST SCHEDULE: SAT contests only
CREATE OR REPLACE FUNCTION public.ensure_contest_schedule()
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  s record;
  c record;
  v_winner uuid;
  v_local timestamp := now() AT TIME ZONE 'Asia/Tashkent';
  v_start timestamp;
  v_end timestamp;
  v_seed text;
  v_ids uuid[];
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Unauthorized' USING errcode = '42501'; END IF;
  -- Someone else is already doing it.
  IF NOT pg_try_advisory_xact_lock(hashtext('orbis_contest_schedule')) THEN RETURN; END IF;

  FOR c IN SELECT * FROM public.contests WHERE settled_at IS NULL
    AND ends_at + make_interval(mins => duration_minutes + 5) < now()
  LOOP
    SELECT en.user_id INTO v_winner FROM public.contest_entries en
      JOIN public.profiles p ON p.id = en.user_id AND NOT p.is_suspended
      WHERE en.contest_id = c.id AND en.status = 'submitted' AND en.score_points > 0
      ORDER BY en.score_points DESC, en.time_spent_sec, en.submitted_at LIMIT 1;
    IF v_winner IS NOT NULL THEN
      UPDATE public.profiles SET xp = xp + c.xp_reward_first WHERE id = v_winner;
    END IF;
    UPDATE public.contests SET settled_at = now() WHERE id = c.id;
  END LOOP;

  FOR s IN SELECT * FROM (VALUES
    ('sat', 'weekly_sprint', 'Digital SAT Weekly Sprint', 'A fast 20-minute mix of Reading & Writing and Math.', 20, 500, 60, true),
    ('sat', 'skill_challenge', 'SAT Hard Math Challenge', '15 hard Math questions under strict clock pressure.', 20, 400, 50, false),
    ('sat', 'monthly_olympiad', 'Digital SAT Monthly Olympiad', 'A 25-question monthly championship testing endurance, accuracy, and speed.', 35, 1000, 100, true)
  ) v(exam, kind, title, descr, mins, xp1, xp, featured)
  LOOP
    CONTINUE WHEN EXISTS (SELECT 1 FROM public.contests
      WHERE exam_type = s.exam AND contest_type = s.kind AND ends_at > now());
    IF s.kind = 'monthly_olympiad' THEN
      v_start := date_trunc('month', v_local);
      IF v_local > v_start + interval '4 days' THEN v_start := v_start + interval '1 month'; END IF;
      v_end := v_start + interval '7 days';
    ELSE
      v_start := date_trunc('week', v_local);
      v_end := v_start + interval '7 days';
      IF v_end - v_local < interval '2 days' THEN v_end := v_end + interval '7 days'; END IF;
    END IF;
    v_seed := s.exam || s.kind || v_start::date;

    SELECT array_agg(x.id ORDER BY x.section DESC, x.k) INTO v_ids FROM (
      SELECT q.id, q.section::text AS section, md5(q.id::text || v_seed) AS k,
             row_number() OVER (PARTITION BY q.section ORDER BY md5(q.id::text || v_seed)) AS n
      FROM public.questions q
      WHERE q.created_by IS NULL AND NOT q.mock_only AND q.question_format = 'mcq'
        AND (s.kind <> 'skill_challenge' OR (q.section::text = 'math' AND q.difficulty::text = 'hard'))) x
    WHERE x.n <= CASE s.kind WHEN 'weekly_sprint' THEN 8 WHEN 'skill_challenge' THEN 15
                  ELSE CASE x.section WHEN 'math' THEN 12 ELSE 13 END END;
    CONTINUE WHEN COALESCE(cardinality(v_ids), 0) < 10;

    INSERT INTO public.contests(id, exam_type, title, description, contest_type, question_source,
      question_ids, duration_minutes, starts_at, ends_at, xp_reward_first, xp_reward_participation, is_featured)
    VALUES (md5(v_seed)::uuid, s.exam,
      s.title || ' · ' || to_char(v_start, CASE WHEN s.kind = 'monthly_olympiad' THEN 'FMMonth YYYY' ELSE 'FMMon FMDD' END),
      s.descr, s.kind, 'sat_questions', v_ids, s.mins,
      v_start AT TIME ZONE 'Asia/Tashkent', v_end AT TIME ZONE 'Asia/Tashkent', s.xp1, s.xp, s.featured)
    ON CONFLICT (id) DO NOTHING;
  END LOOP;
END $$;

REVOKE ALL ON FUNCTION public.ensure_contest_schedule() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.ensure_contest_schedule() TO authenticated;

-- 4. ACCESS STATUS: Pro has 40 Ask AI questions per day
CREATE OR REPLACE FUNCTION public.get_student_access_status(p_user_id uuid DEFAULT auth.uid())
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  -- Shown as "Unlimited" by the app; keep equal to UNLIMITED_QUOTA in src/lib/access/types.ts.
  c_unlimited constant integer := 999999;
  v_uid uuid := COALESCE(p_user_id, auth.uid());
  v_caller uuid := auth.uid();
  v_role text;
  v_suspended boolean := false;
  v_tier text := 'free';
  v_source text := 'free';
  v_plan_name text := 'free';
  v_expires_at timestamptz := null;
  v_class_name text := null;
  v_paid boolean := false;
  v_best record;
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_month date := date_trunc('month', now() AT TIME ZONE 'UTC')::date;
  v_writing_today integer; v_writing_month integer; v_writing_total integer;
  v_speaking_today integer; v_speaking_month integer; v_speaking_total integer;
  v_ask_today integer; v_feynman_today integer;
  v_writing_limit integer; v_speaking_limit integer; v_ask_limit integer; v_feynman_limit integer;
  v_writing_used integer; v_speaking_used integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF v_caller IS NOT NULL AND v_uid <> v_caller AND NOT private.is_admin() THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;

  SELECT role, is_suspended INTO v_role, v_suspended FROM public.profiles WHERE id = v_uid;

  SELECT EXISTS (
    SELECT 1 FROM public.billing_subscriptions b
    WHERE b.user_id = v_uid AND b.access_until > now()
  ) INTO v_paid;

  IF COALESCE(v_suspended, false) THEN
    v_plan_name := 'suspended';
  ELSIF v_role IN ('teacher', 'admin') THEN
    v_tier := 'max';
    v_source := 'b2c_pro';
    v_plan_name := v_role;
  ELSE
    -- The best plan wins: a paid subscription, an admin grant, or an active teacher's class.
    SELECT x.* INTO v_best FROM (
      SELECT b.plan, 'b2c_pro'::text AS source, b.access_until AS expires_at, null::text AS class_name, 1 AS pref
      FROM public.billing_subscriptions b
      WHERE b.user_id = v_uid AND b.plan IN ('pro', 'max') AND b.access_until > now()
      UNION ALL
      SELECT s.plan_name, 'b2c_pro', s.expires_at, null, 2
      FROM public.student_subscriptions s
      WHERE s.student_id = v_uid AND s.plan_name IN ('pro', 'max') AND s.status = 'active'
        AND (s.expires_at IS NULL OR s.expires_at > now())
      UNION ALL
      SELECT 'pro', 'b2b_class', null, c.name, 3
      FROM public.class_members cm
      JOIN public.classes c ON c.id = cm.class_id
      JOIN public.subscriptions s ON s.teacher_id = c.teacher_id
      WHERE cm.student_id = v_uid AND c.is_active = true
        AND s.status = 'active' AND s.expires_at > now()
    ) x
    ORDER BY private.plan_rank(x.plan) DESC, x.pref, x.expires_at DESC NULLS FIRST
    LIMIT 1;

    IF FOUND THEN
      v_tier := v_best.plan;
      v_source := v_best.source;
      v_plan_name := CASE WHEN v_best.source = 'b2b_class' THEN 'b2b_class' ELSE v_best.plan END;
      v_expires_at := v_best.expires_at;
      v_class_name := v_best.class_name;
    END IF;
  END IF;

  SELECT
    COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date >= v_month),
    COUNT(*) FILTER (WHERE feature = 'writing'),
    COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date >= v_month),
    COUNT(*) FILTER (WHERE feature = 'speaking'),
    COUNT(*) FILTER (WHERE feature = 'ask_ai' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'feynman' AND usage_date = v_today)
  INTO v_writing_today, v_writing_month, v_writing_total,
       v_speaking_today, v_speaking_month, v_speaking_total,
       v_ask_today, v_feynman_today
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  -- Free: 2 writing + 2 speaking trials in total. Pro: per calendar month. Ask AI and Feynman: per UTC day.
  IF v_tier = 'max' THEN
    v_writing_limit := c_unlimited; v_speaking_limit := c_unlimited;
    v_ask_limit := c_unlimited; v_feynman_limit := c_unlimited;
    v_writing_used := 0; v_speaking_used := 0;
  ELSIF v_tier = 'pro' THEN
    v_writing_limit := 15; v_speaking_limit := 10; v_ask_limit := 40; v_feynman_limit := 10;
    v_writing_used := v_writing_month; v_speaking_used := v_speaking_month;
  ELSE
    v_writing_limit := 2; v_speaking_limit := 2; v_ask_limit := 5; v_feynman_limit := 2;
    v_writing_used := v_writing_total; v_speaking_used := v_speaking_total;
  END IF;

  RETURN jsonb_build_object(
    'tier', v_tier,
    'has_full_access', v_tier <> 'free',
    'access_source', v_source,
    'plan_name', v_plan_name,
    'b2b_class_name', v_class_name,
    'expires_at', v_expires_at,
    'has_paid_subscription', v_paid,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_ask_used_today', v_ask_today,
    'ai_feynman_used_today', v_feynman_today,
    'ai_total_lifetime_used', v_writing_total + v_speaking_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_ask_limit', v_ask_limit,
    'ai_feynman_limit', v_feynman_limit,
    'ai_writing_remaining', GREATEST(0, v_writing_limit - v_writing_used),
    'ai_speaking_remaining', GREATEST(0, v_speaking_limit - v_speaking_used),
    'ai_ask_remaining', CASE WHEN v_tier = 'max' THEN c_unlimited ELSE GREATEST(0, v_ask_limit - v_ask_today) END,
    'ai_feynman_remaining', CASE WHEN v_tier = 'max' THEN c_unlimited ELSE GREATEST(0, v_feynman_limit - v_feynman_today) END
  );
END;
$$;
REVOKE ALL ON FUNCTION public.get_student_access_status(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_student_access_status(uuid) TO authenticated;

COMMIT;
