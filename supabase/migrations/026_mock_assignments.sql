-- ============================================================================
-- Migration 026: Full mock exams as class homework
--   1. Accept assignments that link a mock instead of listing questions
--   2. Mark them completed when the student finishes that mock
-- ============================================================================

BEGIN;

ALTER TABLE public.assignments DROP CONSTRAINT IF EXISTS assignments_has_content_check;
ALTER TABLE public.assignments ADD CONSTRAINT assignments_has_content_check
  CHECK (
    assignment_kind = 'mock'
    OR cardinality(question_ids) > 0
    OR cardinality(exam_question_ids) > 0
    OR writing_prompt_id IS NOT NULL
    OR speaking_prompt_id IS NOT NULL
  );

CREATE OR REPLACE FUNCTION private.validate_question_arrays()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  ids uuid[];
  rw uuid[];
  math uuid[];
BEGIN
  IF tg_table_name = 'mock_exams' THEN
    rw := new.rw_m1_ids || new.rw_m2_easy_ids || new.rw_m2_hard_ids;
    math := new.math_m1_ids || new.math_m2_easy_ids || new.math_m2_hard_ids;
    ids := rw || math;
    IF least(
      cardinality(new.rw_m1_ids), cardinality(new.rw_m2_easy_ids), cardinality(new.rw_m2_hard_ids),
      cardinality(new.math_m1_ids), cardinality(new.math_m2_easy_ids), cardinality(new.math_m2_hard_ids)
    ) < 1 THEN
      RAISE EXCEPTION 'Every mock module needs questions';
    END IF;
    IF EXISTS (SELECT 1 FROM public.questions WHERE id = ANY(rw) AND section <> 'reading_writing')
       OR EXISTS (SELECT 1 FROM public.questions WHERE id = ANY(math) AND section <> 'math') THEN
      RAISE EXCEPTION 'Question section does not match module';
    END IF;
    IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
      RAISE EXCEPTION 'Duplicate or null question ID';
    END IF;
    IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
      RAISE EXCEPTION 'Unknown question ID';
    END IF;
  ELSIF tg_table_name = 'assignments' THEN
    IF new.assignment_kind = 'mock' THEN
      -- Checked on insert only, so a mock that was assigned can still be deleted later.
      IF tg_op = 'INSERT' AND (CASE WHEN new.exam_type = 'sat'
           THEN new.mock_exam_id ELSE new.multi_mock_id END) IS NULL THEN
        RAISE EXCEPTION 'Select a mock exam for this assignment';
      END IF;
    ELSIF COALESCE(new.exam_type, 'sat') = 'sat' THEN
      ids := new.question_ids;
      IF cardinality(ids) < 1 THEN
        RAISE EXCEPTION 'SAT assignments require at least 1 question';
      END IF;
      IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
        RAISE EXCEPTION 'Duplicate or null question ID';
      END IF;
      IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown SAT question ID';
      END IF;
    ELSE
      ids := COALESCE(new.exam_question_ids, '{}'::uuid[]);
      IF cardinality(ids) > 0 THEN
        IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
          RAISE EXCEPTION 'Duplicate or null exam question ID';
        END IF;
        IF cardinality(ids) <> (SELECT count(*) FROM public.exam_questions WHERE id = ANY(ids)) THEN
          RAISE EXCEPTION 'Unknown exam question ID';
        END IF;
      END IF;
      IF cardinality(ids) = 0 AND new.writing_prompt_id IS NULL AND new.speaking_prompt_id IS NULL THEN
        RAISE EXCEPTION 'Assignment must include questions or a writing/speaking prompt';
      END IF;
    END IF;
  ELSIF tg_table_name = 'live_sessions' THEN
    ids := new.question_ids;
    IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
      RAISE EXCEPTION 'Duplicate or null question ID';
    END IF;
    IF COALESCE(new.question_source, 'sat_questions') = 'exam_questions' THEN
      IF cardinality(ids) <> (SELECT count(*) FROM public.exam_questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown exam question ID for live session';
      END IF;
    ELSE
      IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown SAT question ID for live session';
      END IF;
    END IF;
  END IF;
  RETURN new;
END $$;

-- Counts any run of the mock finished after it was assigned. The best result is kept.
CREATE OR REPLACE FUNCTION private.complete_mock_assignments()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  is_sat boolean := TG_TABLE_NAME = 'mock_attempts';
  v_mock uuid := (to_jsonb(new)->>(CASE WHEN is_sat THEN 'mock_exam_id' ELSE 'mock_id' END))::uuid;
  e public.mock_exams;
  v_total integer;
  v_correct integer;
  v_time integer;
BEGIN
  IF is_sat THEN
    SELECT * INTO STRICT e FROM public.mock_exams WHERE id = v_mock;
    v_total := cardinality(e.rw_m1_ids) + cardinality(e.math_m1_ids)
      + cardinality(CASE WHEN new.rw_route = 'hard' THEN e.rw_m2_hard_ids ELSE e.rw_m2_easy_ids END)
      + cardinality(CASE WHEN new.math_route = 'hard' THEN e.math_m2_hard_ids ELSE e.math_m2_easy_ids END);
    SELECT count(*) FILTER (WHERE is_correct) INTO v_correct
      FROM public.user_answers WHERE mock_attempt_id = new.id;
  ELSE
    SELECT cardinality(listening_question_ids) + cardinality(reading_question_ids) INTO STRICT v_total
      FROM public.multi_exam_mocks WHERE id = v_mock;
    SELECT count(*) FILTER (WHERE is_correct) INTO v_correct
      FROM public.exam_user_answers WHERE multi_exam_attempt_id = new.id;
  END IF;
  v_time := GREATEST(0, extract(epoch FROM new.completed_at - new.started_at))::integer;

  INSERT INTO public.assignment_submissions AS s
    (assignment_id, student_id, status, score_percent, correct_count, total_count,
     total_time_sec, completed_at)
  SELECT a.id, new.user_id, 'completed', round(100.0 * v_correct / GREATEST(1, v_total), 2),
         v_correct, v_total, v_time, new.completed_at
  FROM public.assignments a
  JOIN public.class_members m ON m.class_id = a.class_id AND m.student_id = new.user_id
  WHERE a.assignment_kind = 'mock'
    AND a.created_at <= new.completed_at
    AND (CASE WHEN is_sat THEN a.mock_exam_id ELSE a.multi_mock_id END) = v_mock
  ON CONFLICT (assignment_id, student_id) DO UPDATE
    SET status = 'completed',
        score_percent = excluded.score_percent,
        correct_count = excluded.correct_count,
        total_count = excluded.total_count,
        total_time_sec = excluded.total_time_sec,
        completed_at = COALESCE(s.completed_at, excluded.completed_at)
    WHERE s.status <> 'completed' OR excluded.score_percent > COALESCE(s.score_percent, -1);
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION private.complete_mock_assignments() FROM public, anon, authenticated;

DROP TRIGGER IF EXISTS complete_mock_assignments ON public.mock_attempts;
CREATE TRIGGER complete_mock_assignments AFTER UPDATE ON public.mock_attempts
  FOR EACH ROW WHEN (new.status = 'completed' AND old.status <> 'completed')
  EXECUTE FUNCTION private.complete_mock_assignments();
DROP TRIGGER IF EXISTS complete_mock_assignments ON public.multi_exam_attempts;
CREATE TRIGGER complete_mock_assignments AFTER UPDATE ON public.multi_exam_attempts
  FOR EACH ROW WHEN (new.status = 'completed' AND old.status <> 'completed')
  EXECUTE FUNCTION private.complete_mock_assignments();

COMMIT;
