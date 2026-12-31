-- ============================================================================
-- Migration 030: 100 calibrated mocks
--   1. Difficulty tier and target score on every mock (set from the mock number)
--   2. Student-produced responses (grid-ins) for SAT Math
--   3. Evidence quote, trap type, accepted variants, audio metadata
--   4. Mock-only content: hidden from practice and from students without the mock
--   5. Duplicate protection by content fingerprint
--   6. Answer keys cannot be fetched through practice or QOTD during a mock
--   7. Public-read bucket for exam audio
-- Idempotent. Deploy together with the matching app release.
-- ============================================================================

BEGIN;

-- 1. Mock calibration ----------------------------------------------------------
ALTER TABLE public.mock_exams
  ADD COLUMN IF NOT EXISTS difficulty_tier text NOT NULL DEFAULT 'standard',
  ADD COLUMN IF NOT EXISTS target_score_label text NOT NULL DEFAULT '';
ALTER TABLE public.multi_exam_mocks
  ADD COLUMN IF NOT EXISTS difficulty_tier text NOT NULL DEFAULT 'standard',
  ADD COLUMN IF NOT EXISTS target_score_label text NOT NULL DEFAULT '';
ALTER TABLE public.mock_exams DROP CONSTRAINT IF EXISTS mock_exams_difficulty_tier_check;
ALTER TABLE public.mock_exams ADD CONSTRAINT mock_exams_difficulty_tier_check
  CHECK (difficulty_tier IN ('standard', 'hard', 'elite'));
ALTER TABLE public.multi_exam_mocks DROP CONSTRAINT IF EXISTS multi_exam_mocks_difficulty_tier_check;
ALTER TABLE public.multi_exam_mocks ADD CONSTRAINT multi_exam_mocks_difficulty_tier_check
  CHECK (difficulty_tier IN ('standard', 'hard', 'elite'));

-- Extends 028: the mock number decides plan, tier and label.
CREATE OR REPLACE FUNCTION private.set_mock_required_plan()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.required_plan := CASE
    WHEN NEW.sort_order <= 3 THEN 'free'
    WHEN NEW.sort_order <= 35 THEN 'pro'
    ELSE 'max'
  END;
  NEW.is_free := NEW.required_plan = 'free';
  NEW.difficulty_tier := CASE
    WHEN NEW.sort_order <= 20 THEN 'standard'
    WHEN NEW.sort_order <= 35 THEN 'hard'
    ELSE 'elite'
  END;
  NEW.target_score_label := CASE
    WHEN TG_TABLE_NAME = 'mock_exams' THEN CASE NEW.difficulty_tier
      WHEN 'standard' THEN '1200–1380' WHEN 'hard' THEN '1380–1520' ELSE '1520–1600+ Elite Hard' END
    ELSE CASE NEW.difficulty_tier
      WHEN 'standard' THEN 'Band 6.5–7.5' WHEN 'hard' THEN 'Band 7.5–8.0' ELSE 'Band 8.0–9.0 Elite' END
  END;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.set_mock_required_plan() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_set_mock_required_plan ON public.mock_exams;
CREATE TRIGGER trg_set_mock_required_plan
  BEFORE INSERT OR UPDATE OF sort_order, is_free, required_plan, difficulty_tier, target_score_label
  ON public.mock_exams FOR EACH ROW EXECUTE FUNCTION private.set_mock_required_plan();
DROP TRIGGER IF EXISTS trg_set_mock_required_plan ON public.multi_exam_mocks;
CREATE TRIGGER trg_set_mock_required_plan
  BEFORE INSERT OR UPDATE OF sort_order, is_free, required_plan, difficulty_tier, target_score_label
  ON public.multi_exam_mocks FOR EACH ROW EXECUTE FUNCTION private.set_mock_required_plan();
UPDATE public.mock_exams SET sort_order = sort_order;
UPDATE public.multi_exam_mocks SET sort_order = sort_order;

-- 2 + 3. Question columns -------------------------------------------------------
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS question_format text NOT NULL DEFAULT 'mcq',
  ADD COLUMN IF NOT EXISTS accepted_answers text[],
  ADD COLUMN IF NOT EXISTS mistake_trap_type text,
  ADD COLUMN IF NOT EXISTS mock_only boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS content_hash text;
ALTER TABLE public.exam_questions
  ADD COLUMN IF NOT EXISTS accepted_answers text[],
  ADD COLUMN IF NOT EXISTS evidence_quote text,
  ADD COLUMN IF NOT EXISTS mistake_trap_type text,
  ADD COLUMN IF NOT EXISTS transcript_segments jsonb,
  ADD COLUMN IF NOT EXISTS mock_only boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS content_hash text;
ALTER TABLE public.speaking_prompts
  ADD COLUMN IF NOT EXISTS audio_url text,
  ADD COLUMN IF NOT EXISTS transcript_segments jsonb,
  ADD COLUMN IF NOT EXISTS mock_only boolean NOT NULL DEFAULT false;
ALTER TABLE public.writing_prompts
  ADD COLUMN IF NOT EXISTS mock_only boolean NOT NULL DEFAULT false;
ALTER TABLE public.user_answers ADD COLUMN IF NOT EXISTS submitted_answer text;

ALTER TABLE public.user_answers DROP CONSTRAINT IF EXISTS user_answers_submitted_answer_check;
ALTER TABLE public.user_answers ADD CONSTRAINT user_answers_submitted_answer_check
  CHECK (char_length(submitted_answer) <= 20);
ALTER TABLE public.exam_questions DROP CONSTRAINT IF EXISTS exam_questions_transcript_segments_check;
ALTER TABLE public.exam_questions ADD CONSTRAINT exam_questions_transcript_segments_check
  CHECK (transcript_segments IS NULL OR jsonb_typeof(transcript_segments) = 'array');

-- Grid-ins have no options and no letter key; every other question keeps the old rule.
ALTER TABLE public.questions ALTER COLUMN correct_option DROP NOT NULL;
DO $$
DECLARE c record;
BEGIN
  FOR c IN SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.questions'::regclass AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%options_json%'
  LOOP
    EXECUTE format('ALTER TABLE public.questions DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;
ALTER TABLE public.questions ADD CONSTRAINT questions_answer_format_check CHECK (
  CASE question_format
    WHEN 'mcq' THEN correct_option IS NOT NULL AND accepted_answers IS NULL
      AND jsonb_typeof(options_json) = 'object' AND options_json ?& array['A','B','C','D']
      AND (options_json - 'A' - 'B' - 'C' - 'D') = '{}'::jsonb
      AND jsonb_typeof(options_json->'A') = 'string' AND jsonb_typeof(options_json->'B') = 'string'
      AND jsonb_typeof(options_json->'C') = 'string' AND jsonb_typeof(options_json->'D') = 'string'
    WHEN 'spr' THEN section = 'math' AND correct_option IS NULL AND options_json = '{}'::jsonb
      AND COALESCE(cardinality(accepted_answers), 0) > 0
    ELSE false
  END
);

-- Answer-bearing columns (accepted_answers, evidence_quote, mistake_trap_type,
-- transcript_segments, content_hash) are deliberately not granted.
GRANT SELECT (question_format, mock_only) ON public.questions TO authenticated;
GRANT SELECT (mock_only) ON public.exam_questions TO authenticated;
GRANT INSERT (submitted_answer) ON public.user_answers TO authenticated;

-- Parses "3/4", "-.5", "12.5". Anything else is null.
CREATE OR REPLACE FUNCTION private.sat_number(p text)
RETURNS numeric
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT CASE
    WHEN t ~ '^-?(\d+\.?\d*|\.\d+)$' THEN t::numeric
    WHEN t ~ '^-?\d+/\d+$' AND split_part(t, '/', 2)::numeric <> 0
      THEN split_part(t, '/', 1)::numeric(40, 20) / split_part(t, '/', 2)::numeric(40, 20)
  END
  FROM (SELECT left(regexp_replace(COALESCE(p, ''), '\s', '', 'g'), 20) AS t) s
$$;

-- Digital SAT rule: the exact value, or a decimal that fills the 5-character entry
-- box (.6667, 0.667, 3.166) and is the correct value rounded or truncated.
CREATE OR REPLACE FUNCTION private.sat_spr_correct(p_submitted text, p_accepted text[])
RETURNS boolean
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT COALESCE(bool_or(
    abs(s.v - k.v) < 0.000000001
    OR (s.t ~ '\.' AND char_length(replace(s.t, '-', '')) >= 5
        AND s.v IN (round(k.v, s.d), trunc(k.v, s.d)))
  ), false)
  FROM (SELECT t, private.sat_number(t) AS v, char_length(split_part(t, '.', 2)) AS d
        FROM (SELECT regexp_replace(COALESCE(p_submitted, ''), '\s', '', 'g') AS t) r) s
  CROSS JOIN LATERAL (SELECT private.sat_number(a) AS v FROM unnest(p_accepted) a) k
$$;

-- 4. Mock-only content ----------------------------------------------------------
-- Everything inside mocks the caller has started. Starting is plan-gated by 028.
CREATE OR REPLACE FUNCTION private.my_mock_content_ids(p_completed_only boolean DEFAULT false)
RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT unnest(e.rw_m1_ids || e.rw_m2_easy_ids || e.rw_m2_hard_ids
             || e.math_m1_ids || e.math_m2_easy_ids || e.math_m2_hard_ids)
    FROM public.mock_exams e
    WHERE e.id IN (SELECT a.mock_exam_id FROM public.mock_attempts a
      WHERE a.user_id = auth.uid() AND (a.status = 'completed' OR NOT p_completed_only))
  UNION ALL
  SELECT unnest(m.listening_question_ids || m.reading_question_ids
             || m.writing_prompt_ids || m.speaking_prompt_ids)
    FROM public.multi_exam_mocks m
    WHERE m.id IN (SELECT a.mock_id FROM public.multi_exam_attempts a
      WHERE a.user_id = auth.uid() AND (a.status = 'completed' OR NOT p_completed_only))
$$;
REVOKE ALL ON FUNCTION private.my_mock_content_ids(boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.my_mock_content_ids(boolean) TO authenticated;

DROP POLICY IF EXISTS questions_read ON public.questions;
CREATE POLICY questions_read ON public.questions FOR SELECT TO authenticated
  USING (NOT mock_only OR id IN (SELECT private.my_mock_content_ids()));
DROP POLICY IF EXISTS exam_questions_read ON public.exam_questions;
CREATE POLICY exam_questions_read ON public.exam_questions FOR SELECT TO authenticated
  USING (NOT mock_only OR id IN (SELECT private.my_mock_content_ids()));
DROP POLICY IF EXISTS content_read ON public.writing_prompts;
CREATE POLICY content_read ON public.writing_prompts FOR SELECT TO authenticated
  USING (NOT mock_only OR id IN (SELECT private.my_mock_content_ids()));
DROP POLICY IF EXISTS content_read ON public.speaking_prompts;
CREATE POLICY content_read ON public.speaking_prompts FOR SELECT TO authenticated
  USING (NOT mock_only OR id IN (SELECT private.my_mock_content_ids()));

-- Every picker over the shared bank (daily question, weakness drill, ...) skips mock-only content.
DO $$
DECLARE f record; def text;
BEGIN
  FOR f IN
    SELECT p.oid FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.prokind = 'f'
      AND p.prosrc LIKE '%questions%' AND p.prosrc LIKE '%created_by IS NULL%'
  LOOP
    def := pg_get_functiondef(f.oid);
    IF def LIKE '%created_by IS NULL%' AND def NOT LIKE '%mock_only%' THEN
      EXECUTE replace(def, 'created_by IS NULL', 'created_by IS NULL AND NOT mock_only');
    END IF;
  END LOOP;
END $$;

-- 5. Duplicate protection ---------------------------------------------------------
CREATE OR REPLACE FUNCTION private.content_fingerprint(VARIADIC p_parts text[])
RETURNS text
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT encode(sha256(convert_to(
    regexp_replace(lower(array_to_string(p_parts, '|', '')), '[^a-z0-9|+*/=<>^.-]+', '', 'g'), 'UTF8')), 'hex')
$$;

-- Older content that repeats keeps a null hash; new mock content that repeats is refused.
CREATE OR REPLACE FUNCTION private.set_content_hash()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_taken boolean;
BEGIN
  IF NEW.created_by IS NOT NULL THEN
    NEW.content_hash := NULL;
    RETURN NEW;
  END IF;
  IF TG_TABLE_NAME = 'questions' THEN
    NEW.content_hash := private.content_fingerprint(NEW.passage, NEW.question_text, NEW.options_json::text);
    SELECT EXISTS (SELECT 1 FROM public.questions
      WHERE content_hash = NEW.content_hash AND id <> NEW.id) INTO v_taken;
  ELSE
    NEW.content_hash := private.content_fingerprint(
      NEW.passage_or_transcript, NEW.question_text, NEW.options_json::text);
    SELECT EXISTS (SELECT 1 FROM public.exam_questions
      WHERE content_hash = NEW.content_hash AND id <> NEW.id) INTO v_taken;
  END IF;
  IF v_taken AND NOT NEW.mock_only THEN NEW.content_hash := NULL; END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION private.set_content_hash() FROM PUBLIC, anon, authenticated;

CREATE UNIQUE INDEX IF NOT EXISTS uq_questions_content_hash ON public.questions(content_hash);
CREATE UNIQUE INDEX IF NOT EXISTS uq_exam_questions_content_hash ON public.exam_questions(content_hash);

UPDATE public.questions q SET content_hash = h.fp
  FROM (SELECT id, fp, row_number() OVER (PARTITION BY fp ORDER BY id) AS rn
        FROM (SELECT id, private.content_fingerprint(passage, question_text, options_json::text) AS fp
              FROM public.questions WHERE created_by IS NULL) x) h
  WHERE q.id = h.id AND h.rn = 1 AND q.content_hash IS NULL
    AND NOT EXISTS (SELECT 1 FROM public.questions o WHERE o.content_hash = h.fp);
UPDATE public.exam_questions q SET content_hash = h.fp
  FROM (SELECT id, fp, row_number() OVER (PARTITION BY fp ORDER BY id) AS rn
        FROM (SELECT id, private.content_fingerprint(passage_or_transcript, question_text, options_json::text) AS fp
              FROM public.exam_questions WHERE created_by IS NULL) x) h
  WHERE q.id = h.id AND h.rn = 1 AND q.content_hash IS NULL
    AND NOT EXISTS (SELECT 1 FROM public.exam_questions o WHERE o.content_hash = h.fp);

DROP TRIGGER IF EXISTS set_content_hash ON public.questions;
CREATE TRIGGER set_content_hash
  BEFORE INSERT OR UPDATE OF passage, question_text, options_json, content_hash, mock_only, created_by
  ON public.questions FOR EACH ROW EXECUTE FUNCTION private.set_content_hash();
DROP TRIGGER IF EXISTS set_content_hash ON public.exam_questions;
CREATE TRIGGER set_content_hash
  BEFORE INSERT OR UPDATE OF passage_or_transcript, question_text, options_json, content_hash, mock_only, created_by
  ON public.exam_questions FOR EACH ROW EXECUTE FUNCTION private.set_content_hash();

-- 6. Answer keys stay closed during a mock ----------------------------------------
-- Practice and QOTD return the key, so they refuse (a) mock-only questions the
-- student has not finished and (b) questions of a mock whose clock is running.
CREATE OR REPLACE FUNCTION private.guard_answer_reveal(p_question_id uuid)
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
REVOKE ALL ON FUNCTION private.guard_answer_reveal(uuid) FROM PUBLIC, anon, authenticated;

DO $$
DECLARE def text := pg_get_functiondef('public.submit_qotd_answer(text,text,uuid,text)'::regprocedure);
BEGIN
  IF def NOT LIKE '%guard_answer_reveal%' THEN
    def := regexp_replace(def, '\mBEGIN\M', E'BEGIN\n  PERFORM private.guard_answer_reveal(p_question_id);');
    IF def NOT LIKE '%guard_answer_reveal%' THEN RAISE EXCEPTION 'QOTD guard was not applied'; END IF;
    EXECUTE def;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION private.grade_user_answer()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  q public.questions;
  a public.assignments;
  attempt public.mock_attempts;
  exam public.mock_exams;
  module_ids uuid[];
  submission public.assignment_submissions;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = new.user_id AND role = 'student') THEN
    RAISE EXCEPTION 'Student required' USING errcode = '42501';
  END IF;
  SELECT * INTO STRICT q FROM public.questions WHERE id = new.question_id;
  IF q.question_format = 'spr' THEN
    new.selected_option := NULL;
    new.submitted_answer := NULLIF(trim(new.submitted_answer), '');
    new.is_correct := private.sat_spr_correct(new.submitted_answer, q.accepted_answers);
  ELSE
    new.submitted_answer := NULL;
    new.is_correct := COALESCE(new.selected_option = q.correct_option, false);
  END IF;
  new.created_at := now();
  IF new.assignment_id IS NOT NULL THEN
    SELECT * INTO STRICT a FROM public.assignments WHERE id = new.assignment_id;
    IF NOT private.in_class(a.class_id, new.user_id) OR NOT EXISTS (
      SELECT 1 FROM public.class_members WHERE class_id = a.class_id AND student_id = new.user_id
    ) THEN
      RAISE EXCEPTION 'Not enrolled in this assignment' USING errcode = '42501';
    END IF;
    IF NOT new.question_id = ANY(a.question_ids) THEN
      RAISE EXCEPTION 'Question is not in assignment' USING errcode = '42501';
    END IF;
    IF a.deadline IS NOT NULL AND a.deadline < now() THEN RAISE EXCEPTION 'Assignment deadline passed'; END IF;
    INSERT INTO public.assignment_submissions(assignment_id, student_id)
      VALUES (a.id, new.user_id) ON CONFLICT DO NOTHING;
    SELECT * INTO submission FROM public.assignment_submissions
      WHERE assignment_id = a.id AND student_id = new.user_id FOR UPDATE;
    IF submission.status = 'completed' THEN RAISE EXCEPTION 'Assignment already submitted'; END IF;
  ELSIF new.mock_attempt_id IS NOT NULL THEN
    SELECT * INTO STRICT attempt FROM public.mock_attempts WHERE id = new.mock_attempt_id FOR UPDATE;
    IF attempt.user_id <> new.user_id OR attempt.status <> 'in_progress' THEN
      RAISE EXCEPTION 'Invalid mock attempt' USING errcode = '42501';
    END IF;
    IF attempt.module_deadline IS NOT NULL AND now() > attempt.module_deadline THEN
      RAISE EXCEPTION 'Module time expired';
    END IF;
    SELECT * INTO STRICT exam FROM public.mock_exams WHERE id = attempt.mock_exam_id;
    module_ids := CASE attempt.current_module
      WHEN 'rw_m1' THEN exam.rw_m1_ids
      WHEN 'rw_m2' THEN CASE WHEN attempt.rw_route = 'hard' THEN exam.rw_m2_hard_ids ELSE exam.rw_m2_easy_ids END
      WHEN 'math_m1' THEN exam.math_m1_ids
      WHEN 'math_m2' THEN CASE WHEN attempt.math_route = 'hard' THEN exam.math_m2_hard_ids ELSE exam.math_m2_easy_ids END
      ELSE '{}'::uuid[] END;
    IF NOT new.question_id = ANY(module_ids) THEN
      RAISE EXCEPTION 'Question is not in current module' USING errcode = '42501';
    END IF;
  ELSE
    PERFORM private.guard_answer_reveal(new.question_id);
  END IF;
  RETURN new;
END $$;
REVOKE ALL ON FUNCTION private.grade_user_answer() FROM PUBLIC, anon, authenticated;

-- Same signature as before; grid-ins send the typed number in p_selected_option.
CREATE OR REPLACE FUNCTION public.submit_practice_answer(
  p_question_id uuid, p_selected_option text, p_time_spent_sec integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
  q public.questions;
  v_is_correct boolean;
BEGIN
  IF v_uid IS NULL OR NOT private.has_role('student') THEN
    RAISE EXCEPTION 'Student authentication required' USING errcode = '42501';
  END IF;
  SELECT * INTO STRICT q FROM public.questions WHERE id = p_question_id;
  IF q.question_format = 'mcq' AND COALESCE(p_selected_option, '') NOT IN ('A', 'B', 'C', 'D') THEN
    RAISE EXCEPTION 'Invalid answer option' USING errcode = '22023';
  END IF;
  INSERT INTO public.user_answers (user_id, question_id, selected_option, submitted_answer, time_spent_sec)
  VALUES (
    v_uid, p_question_id,
    CASE WHEN q.question_format = 'mcq' THEN p_selected_option END,
    CASE WHEN q.question_format = 'spr' THEN left(p_selected_option, 20) END,
    LEAST(86400, GREATEST(0, COALESCE(p_time_spent_sec, 0)))
  )
  RETURNING is_correct INTO v_is_correct;
  RETURN jsonb_build_object(
    'is_correct', v_is_correct,
    'correct_option', COALESCE(q.correct_option, array_to_string(q.accepted_answers, ' or ')),
    'explanation', q.explanation
  );
END $$;
REVOKE ALL ON FUNCTION public.submit_practice_answer(uuid, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_practice_answer(uuid, text, integer) TO authenticated;

-- 006 grading plus accepted variants ("10" / "ten") and the reveal guard.
CREATE OR REPLACE FUNCTION private.grade_exam_user_answer()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  q public.exam_questions;
  a public.assignments;
  att public.multi_exam_attempts;
  sub public.assignment_submissions;
  norm_sub text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = new.user_id AND role = 'student') THEN
    RAISE EXCEPTION 'Student required' USING errcode = '42501';
  END IF;
  SELECT * INTO STRICT q FROM public.exam_questions WHERE id = new.exam_question_id;
  norm_sub := lower(regexp_replace(trim(COALESCE(new.submitted_answer, '')), '\s+', ' ', 'g'));
  new.is_correct := norm_sub <> '' AND EXISTS (
    SELECT 1 FROM unnest(q.correct_answer || COALESCE(q.accepted_answers, '{}'::text[])) k
    WHERE lower(regexp_replace(trim(k), '\s+', ' ', 'g')) = norm_sub
  );
  new.created_at := now();

  IF new.assignment_id IS NOT NULL THEN
    SELECT * INTO STRICT a FROM public.assignments WHERE id = new.assignment_id;
    IF NOT EXISTS (SELECT 1 FROM public.class_members WHERE class_id = a.class_id AND student_id = new.user_id) THEN
      RAISE EXCEPTION 'Not enrolled in this assignment' USING errcode = '42501';
    END IF;
    IF NOT new.exam_question_id = ANY(a.exam_question_ids) THEN
      RAISE EXCEPTION 'Question is not in assignment' USING errcode = '42501';
    END IF;
    IF a.deadline IS NOT NULL AND a.deadline < now() THEN RAISE EXCEPTION 'Assignment deadline passed'; END IF;
    INSERT INTO public.assignment_submissions(assignment_id, student_id)
      VALUES (a.id, new.user_id) ON CONFLICT DO NOTHING;
    SELECT * INTO sub FROM public.assignment_submissions
      WHERE assignment_id = a.id AND student_id = new.user_id FOR UPDATE;
    IF sub.status = 'completed' THEN RAISE EXCEPTION 'Assignment already submitted'; END IF;
  ELSIF new.multi_exam_attempt_id IS NOT NULL THEN
    SELECT * INTO STRICT att FROM public.multi_exam_attempts WHERE id = new.multi_exam_attempt_id FOR UPDATE;
    IF att.user_id <> new.user_id OR att.status <> 'in_progress' THEN
      RAISE EXCEPTION 'Invalid multi-exam attempt' USING errcode = '42501';
    END IF;
  ELSE
    PERFORM private.guard_answer_reveal(new.exam_question_id);
  END IF;
  RETURN new;
END $$;
REVOKE ALL ON FUNCTION private.grade_exam_user_answer() FROM PUBLIC, anon, authenticated;

-- A class gives students Pro, so a Max mock would be homework they cannot open.
CREATE OR REPLACE FUNCTION private.refuse_max_mock_homework()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.mock_exams WHERE id = NEW.mock_exam_id AND required_plan = 'max')
     OR EXISTS (SELECT 1 FROM public.multi_exam_mocks WHERE id = NEW.multi_mock_id AND required_plan = 'max') THEN
    RAISE EXCEPTION 'Elite mocks need the Max plan and cannot be assigned to a class';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION private.refuse_max_mock_homework() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS refuse_max_mock_homework ON public.assignments;
CREATE TRIGGER refuse_max_mock_homework BEFORE INSERT OR UPDATE OF mock_exam_id, multi_mock_id
  ON public.assignments FOR EACH ROW EXECUTE FUNCTION private.refuse_max_mock_homework();

-- 7. Exam audio -------------------------------------------------------------------
-- Public read through the CDN; only admins and the service role can write.
INSERT INTO storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
VALUES ('exam-audio', 'exam-audio', true, 26214400, ARRAY['audio/mpeg', 'audio/mp4', 'audio/ogg'])
ON CONFLICT (id) DO UPDATE SET public = excluded.public,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
DROP POLICY IF EXISTS exam_audio_admin ON storage.objects;
CREATE POLICY exam_audio_admin ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'exam-audio' AND private.is_admin())
  WITH CHECK (bucket_id = 'exam-audio' AND private.is_admin());

REVOKE ALL ON FUNCTION private.sat_number(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.sat_spr_correct(text, text[]) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.content_fingerprint(text[]) FROM PUBLIC, anon, authenticated;

COMMIT;
