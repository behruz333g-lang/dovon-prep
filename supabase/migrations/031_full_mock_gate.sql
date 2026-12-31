-- ============================================================================
-- Migration 031: only complete mocks can be published
--   1. is_published on both mock tables (new rows start hidden)
--   2. private.sat_mock_fault / private.ielts_mock_fault say what is missing
--   3. Triggers refuse to publish an incomplete mock or one that reuses a question
--   4. Hidden mocks cannot be started or assigned
-- After this migration no SAT mock is published until supabase/seeds/sat_full_mocks.sql
-- runs, so run both in one sitting. Idempotent.
-- ============================================================================

BEGIN;

ALTER TABLE public.mock_exams ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT false;
ALTER TABLE public.multi_exam_mocks ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT false;

-- 1. What a complete Digital SAT mock is -------------------------------------------
-- 27 + 27 Reading and Writing and 22 + 22 Math on every route a student can take.
CREATE OR REPLACE FUNCTION private.sat_mock_fault(e public.mock_exams)
RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  rw uuid[] := e.rw_m1_ids || e.rw_m2_easy_ids || e.rw_m2_hard_ids;
  math uuid[] := e.math_m1_ids || e.math_m2_easy_ids || e.math_m2_hard_ids;
  ids uuid[] := rw || math;
  v_count integer;
  v_other text;
BEGIN
  IF cardinality(e.rw_m1_ids) <> 27 OR cardinality(e.rw_m2_easy_ids) <> 27 OR cardinality(e.rw_m2_hard_ids) <> 27 THEN
    RETURN format('Reading and Writing modules hold %s/%s/%s questions instead of 27/27/27',
      cardinality(e.rw_m1_ids), cardinality(e.rw_m2_easy_ids), cardinality(e.rw_m2_hard_ids));
  END IF;
  IF cardinality(e.math_m1_ids) <> 22 OR cardinality(e.math_m2_easy_ids) <> 22 OR cardinality(e.math_m2_hard_ids) <> 22 THEN
    RETURN format('Math modules hold %s/%s/%s questions instead of 22/22/22',
      cardinality(e.math_m1_ids), cardinality(e.math_m2_easy_ids), cardinality(e.math_m2_hard_ids));
  END IF;

  SELECT count(*) INTO v_count FROM public.questions q
    WHERE q.id = ANY(ids)
      AND q.section = CASE WHEN q.id = ANY(rw) THEN 'reading_writing' ELSE 'math' END
      AND q.created_by IS NULL
      AND btrim(q.question_text) <> '' AND btrim(COALESCE(q.domain, '')) <> '' AND btrim(COALESCE(q.skill, '')) <> ''
      AND char_length(btrim(COALESCE(q.explanation, ''))) >= 60
      AND (q.section = 'math' OR btrim(COALESCE(q.passage, '')) <> '');
  IF v_count <> 147 THEN
    RETURN format('%s of 147 questions are missing, repeated or incomplete', 147 - v_count);
  END IF;

  -- The wording is compared without the options, so a grid-in copy counts as a repeat too.
  SELECT count(DISTINCT private.content_fingerprint(q.passage, q.question_text)) INTO v_count
    FROM public.questions q WHERE q.id = ANY(ids);
  IF v_count <> 147 THEN
    RETURN format('%s questions repeat inside the mock', 147 - v_count);
  END IF;

  SELECT o.title INTO v_other FROM public.mock_exams o
    WHERE o.is_published AND o.id <> e.id
      AND EXISTS (
        SELECT 1 FROM public.questions a JOIN public.questions b
          ON private.content_fingerprint(a.passage, a.question_text) = private.content_fingerprint(b.passage, b.question_text)
        WHERE a.id = ANY(ids)
          AND b.id = ANY(o.rw_m1_ids || o.rw_m2_easy_ids || o.rw_m2_hard_ids
                         || o.math_m1_ids || o.math_m2_easy_ids || o.math_m2_hard_ids))
    LIMIT 1;
  IF v_other IS NOT NULL THEN
    RETURN format('shares questions with %s', v_other);
  END IF;
  RETURN NULL;
END $$;

-- 2. What a complete IELTS mock is ---------------------------------------------------
CREATE OR REPLACE FUNCTION private.ielts_mock_fault(e public.multi_exam_mocks)
RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_listening integer; v_reading integer; v_writing integer; v_speaking integer;
BEGIN
  SELECT count(*) INTO v_listening FROM public.exam_questions
    WHERE id = ANY(e.listening_question_ids) AND skill = 'listening' AND exam_type = 'ielts';
  SELECT count(*) INTO v_reading FROM public.exam_questions
    WHERE id = ANY(e.reading_question_ids) AND skill = 'reading' AND exam_type = 'ielts';
  SELECT count(*) INTO v_writing FROM public.writing_prompts WHERE id = ANY(e.writing_prompt_ids);
  SELECT count(*) INTO v_speaking FROM public.speaking_prompts WHERE id = ANY(e.speaking_prompt_ids);
  IF v_listening <> 40 OR cardinality(e.listening_question_ids) <> 40
     OR v_reading <> 40 OR cardinality(e.reading_question_ids) <> 40 THEN
    RETURN format('%s Listening and %s Reading questions instead of 40 and 40', v_listening, v_reading);
  END IF;
  IF v_writing <> 2 OR v_speaking <> 2 THEN
    RETURN format('%s Writing and %s Speaking tasks instead of 2 and 2', v_writing, v_speaking);
  END IF;
  RETURN NULL;
END $$;

-- 3. The gate --------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.check_mock_published()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_fault text;
BEGIN
  IF NEW.is_published THEN
    IF TG_TABLE_NAME = 'mock_exams' THEN
      -- One publish at a time, so two mocks cannot both claim the same question.
      PERFORM pg_advisory_xact_lock(hashtext('publish_sat_mock'));
      v_fault := private.sat_mock_fault(NEW);
    ELSE
      v_fault := private.ielts_mock_fault(NEW);
    END IF;
    IF v_fault IS NOT NULL THEN
      RAISE EXCEPTION '% cannot be published: %', NEW.title, v_fault USING ERRCODE = '23514';
    END IF;
  END IF;
  RETURN NEW;
END $$;

REVOKE ALL ON FUNCTION private.sat_mock_fault(public.mock_exams) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.ielts_mock_fault(public.multi_exam_mocks) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.check_mock_published() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS zz_check_mock_published ON public.mock_exams;
CREATE TRIGGER zz_check_mock_published
  BEFORE INSERT OR UPDATE ON public.mock_exams
  FOR EACH ROW EXECUTE FUNCTION private.check_mock_published();
DROP TRIGGER IF EXISTS zz_check_mock_published ON public.multi_exam_mocks;
CREATE TRIGGER zz_check_mock_published
  BEFORE INSERT OR UPDATE ON public.multi_exam_mocks
  FOR EACH ROW EXECUTE FUNCTION private.check_mock_published();

-- Deleting a question hides the mocks that used it.
CREATE OR REPLACE FUNCTION private.hide_mocks_without_question()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_TABLE_NAME = 'questions' THEN
    UPDATE public.mock_exams SET is_published = false
      WHERE is_published AND OLD.id = ANY(rw_m1_ids || rw_m2_easy_ids || rw_m2_hard_ids
                                          || math_m1_ids || math_m2_easy_ids || math_m2_hard_ids);
  ELSE
    UPDATE public.multi_exam_mocks SET is_published = false
      WHERE is_published AND OLD.id = ANY(listening_question_ids || reading_question_ids);
  END IF;
  RETURN OLD;
END $$;
REVOKE ALL ON FUNCTION private.hide_mocks_without_question() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS hide_mocks_without_question ON public.questions;
CREATE TRIGGER hide_mocks_without_question
  BEFORE DELETE ON public.questions
  FOR EACH ROW EXECUTE FUNCTION private.hide_mocks_without_question();
DROP TRIGGER IF EXISTS hide_mocks_without_question ON public.exam_questions;
CREATE TRIGGER hide_mocks_without_question
  BEFORE DELETE ON public.exam_questions
  FOR EACH ROW EXECUTE FUNCTION private.hide_mocks_without_question();

-- 4. Hidden mocks cannot be started or assigned ------------------------------------------
-- Homework that was assigned before its mock was hidden can still be done.
CREATE OR REPLACE FUNCTION private.require_published_mock()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_open boolean := true;
BEGIN
  IF TG_TABLE_NAME = 'mock_attempts' THEN
    SELECT m.is_published OR EXISTS (
        SELECT 1 FROM public.assignments a JOIN public.class_members c ON c.class_id = a.class_id
        WHERE a.mock_exam_id = m.id AND c.student_id = NEW.user_id)
      INTO v_open FROM public.mock_exams m WHERE m.id = NEW.mock_exam_id;
  ELSIF TG_TABLE_NAME = 'multi_exam_attempts' THEN
    SELECT m.is_published OR EXISTS (
        SELECT 1 FROM public.assignments a JOIN public.class_members c ON c.class_id = a.class_id
        WHERE a.multi_mock_id = m.id AND c.student_id = NEW.user_id)
      INTO v_open FROM public.multi_exam_mocks m WHERE m.id = NEW.mock_id;
  ELSIF NEW.mock_exam_id IS NOT NULL THEN
    SELECT is_published INTO v_open FROM public.mock_exams WHERE id = NEW.mock_exam_id;
  ELSIF NEW.multi_mock_id IS NOT NULL THEN
    SELECT is_published INTO v_open FROM public.multi_exam_mocks WHERE id = NEW.multi_mock_id;
  END IF;
  IF v_open IS NOT TRUE THEN
    RAISE EXCEPTION 'This mock test is not available' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION private.require_published_mock() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS require_published_mock ON public.mock_attempts;
CREATE TRIGGER require_published_mock
  BEFORE INSERT ON public.mock_attempts
  FOR EACH ROW EXECUTE FUNCTION private.require_published_mock();
DROP TRIGGER IF EXISTS require_published_mock ON public.multi_exam_attempts;
CREATE TRIGGER require_published_mock
  BEFORE INSERT ON public.multi_exam_attempts
  FOR EACH ROW EXECUTE FUNCTION private.require_published_mock();
DROP TRIGGER IF EXISTS require_published_mock ON public.assignments;
CREATE TRIGGER require_published_mock
  BEFORE INSERT ON public.assignments
  FOR EACH ROW EXECUTE FUNCTION private.require_published_mock();

-- 5. Publish every IELTS mock that is complete ---------------------------------------------
UPDATE public.multi_exam_mocks m SET is_published = true
  WHERE NOT is_published AND exam_type = 'ielts' AND private.ielts_mock_fault(m) IS NULL;

COMMIT;
