-- =============================================================================
-- 033: Contests that run fairly and never run out
--  1. The server starts the clock, checks the contest window and times the entry.
--  2. Answers stay locked everywhere while the caller's contest clock is running.
--  3. Accepted alternative answers count; saved results show the real rank and review.
--  4. New contests open by themselves, and first place gets its XP when one closes.
-- Idempotent.
-- =============================================================================
BEGIN;

ALTER TABLE public.contests ADD COLUMN IF NOT EXISTS settled_at timestamptz;

-- Entries are created only by start_contest_entry.
DROP POLICY IF EXISTS contest_entries_insert_own ON public.contest_entries;
REVOKE INSERT, UPDATE, DELETE ON public.contest_entries FROM PUBLIC, anon, authenticated;

UPDATE public.contests SET description = replace(description, ' against peers across Uzbekistan', '')
  WHERE description LIKE '%across Uzbekistan%';

-- 1. Answer guards ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.guard_mock_reveal(p_question_id uuid)
RETURNS void
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF (EXISTS (SELECT 1 FROM public.questions WHERE id = p_question_id AND mock_only)
      OR EXISTS (SELECT 1 FROM public.exam_questions WHERE id = p_question_id AND mock_only))
     AND p_question_id NOT IN (SELECT private.my_mock_content_ids(true)) THEN
    RAISE EXCEPTION 'This question is only available inside its mock exam' USING errcode = '42501';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.mock_attempts a JOIN public.mock_exams e ON e.id = a.mock_exam_id
    WHERE a.user_id = auth.uid() AND a.status = 'in_progress' AND a.module_deadline > now()
      AND p_question_id = ANY(e.rw_m1_ids || e.rw_m2_easy_ids || e.rw_m2_hard_ids
        || e.math_m1_ids || e.math_m2_easy_ids || e.math_m2_hard_ids)
  ) OR EXISTS (
    SELECT 1 FROM public.multi_exam_attempts a JOIN public.multi_exam_mocks m ON m.id = a.mock_id
    WHERE a.user_id = auth.uid() AND a.status = 'in_progress'
      AND (private.ielts_section_open(a.section_started_json, 'listening')
        OR private.ielts_section_open(a.section_started_json, 'reading'))
      AND p_question_id = ANY(m.listening_question_ids || m.reading_question_ids)
  ) THEN
    RAISE EXCEPTION 'This question is part of your active mock exam. Finish the mock first.'
      USING errcode = '42501';
  END IF;
END $$;

CREATE OR REPLACE FUNCTION private.guard_answer_reveal(p_question_id uuid)
RETURNS void
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  PERFORM private.guard_mock_reveal(p_question_id);
  IF EXISTS (
    SELECT 1 FROM public.contest_entries e JOIN public.contests c ON c.id = e.contest_id
    WHERE e.user_id = auth.uid() AND e.status = 'in_progress'
      AND now() <= e.started_at + make_interval(mins => c.duration_minutes + 2)
      AND p_question_id = ANY(c.question_ids)
  ) THEN
    RAISE EXCEPTION 'This question is part of your active contest. Finish the contest first.'
      USING errcode = '42501';
  END IF;
END $$;

-- 032 locked the questions of an abandoned contest forever; use the same time window.
DO $$
DECLARE
  f record;
  def text;
  old_part constant text := 'e.status = ''in_progress'' AND p_question_id = ANY(c.question_ids)';
BEGIN
  FOR f IN SELECT p.oid FROM pg_proc p WHERE p.pronamespace IN ('public'::regnamespace, 'private'::regnamespace)
    AND p.prokind = 'f' AND position(old_part IN p.prosrc) > 0
  LOOP
    def := pg_get_functiondef(f.oid);
    EXECUTE replace(def, old_part, 'e.status = ''in_progress''
      AND now() <= e.started_at + make_interval(mins => c.duration_minutes + 2)
      AND p_question_id = ANY(c.question_ids)');
  END LOOP;
END $$;

-- 2. Scorecard -------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.contest_result(p_contest_id uuid, p_user_id uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  c public.contests;
  e public.contest_entries;
  v_qid uuid;
  v_ans text;
  v_key text;
  v_expl text;
  v_accepted text[];
  v_spr boolean;
  v_ok boolean;
  v_breakdown jsonb := '[]'::jsonb;
  v_rank integer;
BEGIN
  SELECT * INTO STRICT c FROM public.contests WHERE id = p_contest_id;
  SELECT * INTO e FROM public.contest_entries
    WHERE contest_id = p_contest_id AND user_id = p_user_id AND status = 'submitted';
  IF e.id IS NULL THEN RETURN NULL; END IF;

  FOREACH v_qid IN ARRAY c.question_ids LOOP
    v_ans := COALESCE(e.answers_json ->> v_qid::text, '');
    v_key := NULL; v_expl := NULL; v_accepted := NULL; v_spr := false;
    IF c.question_source = 'sat_questions' THEN
      SELECT q.question_format = 'spr', COALESCE(q.correct_option::text, q.accepted_answers[1]),
             q.accepted_answers, q.explanation
        INTO v_spr, v_key, v_accepted, v_expl FROM public.questions q WHERE q.id = v_qid;
    ELSE
      SELECT q.correct_answer, q.accepted_answers, q.explanation
        INTO v_key, v_accepted, v_expl FROM public.exam_questions q WHERE q.id = v_qid;
    END IF;
    v_ok := private.contest_answer_ok(v_ans, v_key, v_accepted, COALESCE(v_spr, false),
                                      c.question_source = 'exam_questions');
    BEGIN
      PERFORM private.guard_mock_reveal(v_qid);
    EXCEPTION WHEN insufficient_privilege THEN
      v_key := ''; v_ok := false; v_expl := 'Hidden until you finish your active mock exam.';
    END;
    v_breakdown := v_breakdown || jsonb_build_object(
      'question_id', v_qid, 'submitted_answer', v_ans, 'correct_answer', COALESCE(v_key, ''),
      'is_correct', v_ok, 'explanation', COALESCE(v_expl, ''));
  END LOOP;

  SELECT count(*)::integer + 1 INTO v_rank FROM public.contest_entries o
    WHERE o.contest_id = p_contest_id AND o.status = 'submitted' AND o.id <> e.id
      AND (o.score_points > e.score_points
        OR (o.score_points = e.score_points AND o.time_spent_sec < e.time_spent_sec));

  RETURN jsonb_build_object(
    'correct_count', e.correct_count, 'total_questions', e.total_questions,
    'score_points', e.score_points,
    'speed_bonus', GREATEST(0, e.score_points - e.correct_count * 100),
    'accuracy_pct', e.accuracy_pct, 'time_spent_sec', e.time_spent_sec,
    'xp_awarded', c.xp_reward_participation, 'rank', v_rank,
    'late', e.time_spent_sec > c.duration_minutes * 60 + 120,
    'breakdown', v_breakdown);
END $$;

CREATE OR REPLACE FUNCTION private.contest_answer_ok(
  p_answer text, p_key text, p_accepted text[], p_spr boolean, p_use_accepted boolean)
RETURNS boolean
LANGUAGE sql STABLE SET search_path = '' AS $$
  SELECT CASE
    WHEN trim(COALESCE(p_answer, '')) = '' THEN false
    WHEN p_spr THEN private.sat_spr_correct(p_answer, p_accepted)
    ELSE EXISTS (
      SELECT 1 FROM unnest(ARRAY[p_key]
        || CASE WHEN p_use_accepted THEN COALESCE(p_accepted, '{}'::text[]) ELSE '{}'::text[] END) k
      WHERE lower(regexp_replace(trim(k), '\s+', ' ', 'g'))
          = lower(regexp_replace(trim(p_answer), '\s+', ' ', 'g')))
  END
$$;

CREATE OR REPLACE FUNCTION public.get_contest_result(p_contest_id uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Unauthorized' USING errcode = '42501'; END IF;
  RETURN private.contest_result(p_contest_id, auth.uid());
END $$;

-- 3. Start and submit --------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.start_contest_entry(p_contest_id uuid)
RETURNS timestamptz
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  c public.contests;
  v_started timestamptz;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles
                 WHERE id = auth.uid() AND role = 'student' AND NOT is_suspended) THEN
    RAISE EXCEPTION 'Student required' USING errcode = '42501';
  END IF;
  SELECT * INTO c FROM public.contests WHERE id = p_contest_id;
  IF c.id IS NULL THEN RAISE EXCEPTION 'Contest not found'; END IF;
  SELECT started_at INTO v_started FROM public.contest_entries
    WHERE contest_id = c.id AND user_id = auth.uid();
  IF v_started IS NOT NULL THEN RETURN v_started; END IF;
  IF now() < c.starts_at THEN RAISE EXCEPTION 'This contest has not started yet'; END IF;
  IF now() > c.ends_at THEN RAISE EXCEPTION 'This contest has ended'; END IF;
  INSERT INTO public.contest_entries(contest_id, user_id, total_questions)
    VALUES (c.id, auth.uid(), cardinality(c.question_ids)) ON CONFLICT DO NOTHING;
  SELECT started_at INTO STRICT v_started FROM public.contest_entries
    WHERE contest_id = c.id AND user_id = auth.uid();
  RETURN v_started;
END $$;

-- p_time_spent_sec is kept for the signature only: the server measures the time.
CREATE OR REPLACE FUNCTION public.submit_contest_entry(
  p_contest_id uuid, p_answers jsonb, p_time_spent_sec integer)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
  c public.contests;
  e public.contest_entries;
  v_answers jsonb := '{}'::jsonb;
  v_correct integer := 0;
  v_total integer;
  v_time integer;
  v_score integer := 0;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized' USING errcode = '42501'; END IF;
  SELECT * INTO c FROM public.contests WHERE id = p_contest_id;
  IF c.id IS NULL THEN RAISE EXCEPTION 'Contest not found'; END IF;
  SELECT * INTO e FROM public.contest_entries
    WHERE contest_id = p_contest_id AND user_id = v_uid FOR UPDATE;
  IF e.id IS NULL THEN RAISE EXCEPTION 'Start the contest first'; END IF;
  IF e.status = 'submitted' THEN RETURN private.contest_result(p_contest_id, v_uid); END IF;

  -- Keep only this contest's questions, with a length cap.
  IF jsonb_typeof(p_answers) = 'object' THEN
    SELECT COALESCE(jsonb_object_agg(q::text, left(p_answers ->> q::text, 200)), '{}'::jsonb)
      INTO v_answers FROM unnest(c.question_ids) q WHERE p_answers ->> q::text IS NOT NULL;
  END IF;

  v_total := cardinality(c.question_ids);
  IF c.question_source = 'sat_questions' THEN
    SELECT count(*) INTO v_correct FROM public.questions q
      WHERE q.id = ANY(c.question_ids) AND private.contest_answer_ok(
        v_answers ->> q.id::text, COALESCE(q.correct_option::text, q.accepted_answers[1]),
        q.accepted_answers, q.question_format = 'spr', false);
  ELSE
    SELECT count(*) INTO v_correct FROM public.exam_questions q
      WHERE q.id = ANY(c.question_ids) AND private.contest_answer_ok(
        v_answers ->> q.id::text, q.correct_answer, q.accepted_answers, false, true);
  END IF;

  v_time := GREATEST(0, extract(epoch FROM now() - e.started_at))::integer;
  -- An entry handed in after time (2 minutes of grace) is graded for review but earns no points.
  IF v_correct > 0 AND v_time <= c.duration_minutes * 60 + 120 THEN
    v_score := v_correct * 100 + GREATEST(0, LEAST(100, (c.duration_minutes * 60 - v_time) / 15));
  END IF;

  UPDATE public.contest_entries SET
    submitted_at = now(), answers_json = v_answers, correct_count = v_correct,
    total_questions = v_total, score_points = v_score,
    accuracy_pct = CASE WHEN v_total > 0 THEN round(v_correct * 100.0 / v_total, 2) ELSE 0 END,
    time_spent_sec = v_time, status = 'submitted'
  WHERE id = e.id;

  UPDATE public.profiles SET
    xp = xp + c.xp_reward_participation,
    streak_days = CASE WHEN last_active_date = v_today THEN streak_days
                       WHEN last_active_date = v_today - 1 THEN streak_days + 1 ELSE 1 END,
    last_active_date = v_today
  WHERE id = v_uid;

  RETURN private.contest_result(p_contest_id, v_uid);
END $$;

-- 4. Schedule ----------------------------------------------------------------------
-- Deterministic and safe for any signed-in caller: it only opens what is missing.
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
    ('sat', 'monthly_olympiad', 'Digital SAT Monthly Olympiad', 'A 25-question monthly championship testing endurance, accuracy, and speed.', 35, 1000, 100, true),
    ('ielts', 'weekly_sprint', 'IELTS Academic Weekly Sprint', 'A 20-minute Academic Reading precision challenge.', 20, 500, 60, true),
    ('ielts', 'skill_challenge', 'IELTS True/False/Not Given Challenge', '15 True/False/Not Given questions to sharpen your inference skills.', 18, 400, 50, false),
    ('ielts', 'monthly_olympiad', 'IELTS Academic Monthly Olympiad', 'A 25-question monthly Academic Reading championship.', 35, 1000, 100, true)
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

    IF s.exam = 'ielts' THEN
      -- Whole passages stay together.
      SELECT array_agg(x.id ORDER BY x.k, x.id) INTO v_ids FROM (
        SELECT q.id, md5(q.passage_or_transcript || v_seed) AS k FROM public.exam_questions q
        WHERE q.exam_type = 'ielts' AND q.skill = 'reading' AND q.created_by IS NULL AND NOT q.mock_only
          AND (s.kind <> 'skill_challenge' OR q.question_type = 'tfng')
        ORDER BY k, q.id LIMIT CASE WHEN s.kind = 'monthly_olympiad' THEN 25 ELSE 15 END) x;
    ELSE
      SELECT array_agg(x.id ORDER BY x.section DESC, x.k) INTO v_ids FROM (
        SELECT q.id, q.section::text AS section, md5(q.id::text || v_seed) AS k,
               row_number() OVER (PARTITION BY q.section ORDER BY md5(q.id::text || v_seed)) AS n
        FROM public.questions q
        WHERE q.created_by IS NULL AND NOT q.mock_only AND q.question_format = 'mcq'
          AND (s.kind <> 'skill_challenge' OR (q.section::text = 'math' AND q.difficulty::text = 'hard'))) x
      WHERE x.n <= CASE s.kind WHEN 'weekly_sprint' THEN 8 WHEN 'skill_challenge' THEN 15
                    ELSE CASE x.section WHEN 'math' THEN 12 ELSE 13 END END;
    END IF;
    CONTINUE WHEN COALESCE(cardinality(v_ids), 0) < 10;

    INSERT INTO public.contests(id, exam_type, title, description, contest_type, question_source,
      question_ids, duration_minutes, starts_at, ends_at, xp_reward_first, xp_reward_participation, is_featured)
    VALUES (md5(v_seed)::uuid, s.exam,
      s.title || ' · ' || to_char(v_start, CASE WHEN s.kind = 'monthly_olympiad' THEN 'FMMonth YYYY' ELSE 'FMMon FMDD' END),
      s.descr, s.kind, CASE s.exam WHEN 'sat' THEN 'sat_questions' ELSE 'exam_questions' END, v_ids, s.mins,
      v_start AT TIME ZONE 'Asia/Tashkent', v_end AT TIME ZONE 'Asia/Tashkent', s.xp1, s.xp, s.featured)
    ON CONFLICT (id) DO NOTHING;
  END LOOP;
END $$;

REVOKE ALL ON FUNCTION private.guard_mock_reveal(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.guard_answer_reveal(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.contest_result(uuid, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.contest_answer_ok(text, text, text[], boolean, boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_contest_result(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.start_contest_entry(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_contest_entry(uuid, jsonb, integer) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.ensure_contest_schedule() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_contest_result(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.start_contest_entry(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_contest_entry(uuid, jsonb, integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.ensure_contest_schedule() TO authenticated;

COMMIT;
