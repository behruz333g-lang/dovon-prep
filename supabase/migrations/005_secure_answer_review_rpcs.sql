-- Secure SECURITY DEFINER RPCs for grading practice answers and reading review keys
-- after submission/completion or for class teachers, without requiring service_role key
-- at runtime while keeping `correct_option` and `explanation` hidden from direct table SELECTs.

CREATE OR REPLACE FUNCTION public.submit_practice_answer(
  p_question_id uuid,
  p_selected_option text,
  p_time_spent_sec integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_is_correct boolean;
  v_correct text;
  v_explanation text;
BEGIN
  IF v_uid IS NULL OR NOT private.has_role('student') THEN
    RAISE EXCEPTION 'Student authentication required' USING errcode = '42501';
  END IF;

  IF p_selected_option NOT IN ('A', 'B', 'C', 'D') THEN
    RAISE EXCEPTION 'Invalid answer option' USING errcode = '22023';
  END IF;

  INSERT INTO public.user_answers (user_id, question_id, selected_option, time_spent_sec)
  VALUES (
    v_uid,
    p_question_id,
    p_selected_option,
    LEAST(86400, GREATEST(0, COALESCE(p_time_spent_sec, 0)))
  )
  RETURNING is_correct INTO v_is_correct;

  SELECT correct_option, explanation
    INTO STRICT v_correct, v_explanation
    FROM public.questions
    WHERE id = p_question_id;

  RETURN jsonb_build_object(
    'is_correct', v_is_correct,
    'correct_option', v_correct,
    'explanation', v_explanation
  );
END $$;

REVOKE ALL ON FUNCTION public.submit_practice_answer(uuid, text, integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_practice_answer(uuid, text, integer) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_completed_mock_review(p_attempt_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_attempt public.mock_attempts;
  v_exam public.mock_exams;
  v_q_ids uuid[];
  v_answers jsonb;
  v_questions jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;

  SELECT * INTO v_attempt
    FROM public.mock_attempts
    WHERE id = p_attempt_id
      AND user_id = v_uid
      AND status = 'completed';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Completed mock attempt not found' USING errcode = '42501';
  END IF;

  SELECT * INTO STRICT v_exam
    FROM public.mock_exams
    WHERE id = v_attempt.mock_exam_id;

  v_q_ids := v_exam.rw_m1_ids
    || (CASE WHEN v_attempt.rw_route = 'hard' THEN v_exam.rw_m2_hard_ids ELSE v_exam.rw_m2_easy_ids END)
    || v_exam.math_m1_ids
    || (CASE WHEN v_attempt.math_route = 'hard' THEN v_exam.math_m2_hard_ids ELSE v_exam.math_m2_easy_ids END);

  SELECT COALESCE(jsonb_agg(to_jsonb(ua)), '[]'::jsonb)
    INTO v_answers
    FROM public.user_answers ua
    WHERE ua.mock_attempt_id = v_attempt.id
      AND ua.user_id = v_uid;

  SELECT COALESCE(jsonb_agg(to_jsonb(q)), '[]'::jsonb)
    INTO v_questions
    FROM public.questions q
    WHERE q.id = ANY(v_q_ids);

  RETURN jsonb_build_object(
    'answers', v_answers,
    'questions', v_questions
  );
END $$;

REVOKE ALL ON FUNCTION public.get_completed_mock_review(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_completed_mock_review(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_class_question_keys(
  p_class_id uuid,
  p_question_ids uuid[]
)
RETURNS SETOF public.questions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT private.owns_class(p_class_id) THEN
    RAISE EXCEPTION 'Class teacher access required' USING errcode = '42501';
  END IF;

  RETURN QUERY
    SELECT q.*
    FROM public.questions q
    WHERE q.id = ANY(COALESCE(p_question_ids, '{}'::uuid[]))
      AND EXISTS (
        SELECT 1
        FROM public.assignments a
        JOIN public.user_answers ua ON ua.assignment_id = a.id
        WHERE a.class_id = p_class_id
          AND ua.question_id = q.id
      );
END $$;

REVOKE ALL ON FUNCTION public.get_class_question_keys(uuid, uuid[]) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_class_question_keys(uuid, uuid[]) TO authenticated;
