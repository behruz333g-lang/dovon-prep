-- ============================================================================
-- Migration 021: Fix integer overflow in get_question_of_the_day
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_question_of_the_day(p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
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
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN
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
