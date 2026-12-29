-- ============================================================================
-- Migration 015: Official Exam Ordering Metadata, In-Place Re-Assembly & Break RPC
-- ============================================================================

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS canonical_skill_rank INT NULL;

ALTER TABLE public.exam_questions
  ADD COLUMN IF NOT EXISTS order_index INT NULL;

CREATE INDEX IF NOT EXISTS idx_questions_canonical_skill_rank
  ON public.questions (section, canonical_skill_rank, difficulty);

CREATE INDEX IF NOT EXISTS idx_exam_questions_order_index
  ON public.exam_questions (exam_type, skill, part_number, order_index);

-- 1. Backfill canonical_skill_rank for ALL SAT questions (R&W 1..11, Math difficulty 1..3)
UPDATE public.questions q
SET canonical_skill_rank = CASE
  WHEN q.section = 'reading_writing' THEN
    CASE
      WHEN q.skill = 'Rhetorical Synthesis'
        OR q.passage ILIKE '%while researching a topic, a student has taken the following notes%'
        OR q.question_text ILIKE '%the student wants to%'
        THEN 11
      WHEN q.skill = 'Transitions'
        OR q.question_text ILIKE '%most logical transition%'
        THEN 10
      WHEN q.skill = 'Form, Structure, and Sense' THEN 9
      WHEN q.skill = 'Boundaries' THEN 8
      WHEN q.skill = 'Inferences'
        OR (q.domain = 'Information and Ideas' AND q.question_text ILIKE '%most logically completes%')
        THEN 7
      WHEN q.skill = 'Quantitative Evidence'
        OR (
          q.domain = 'Information and Ideas'
          AND (
            q.passage ~ '\|[^|]+\|'
            OR q.question_text ILIKE '%data from the table%'
            OR q.question_text ILIKE '%data in the table%'
            OR q.question_text ILIKE '%data from the graph%'
            OR q.question_text ILIKE '%data in the graph%'
            OR q.question_text ILIKE '%data from the chart%'
          )
        )
        THEN 6
      WHEN q.skill = 'Command of Evidence' THEN 5
      WHEN q.skill = 'Central Ideas and Details' THEN 4
      WHEN q.skill = 'Cross-Text Connections'
        OR (q.passage ILIKE '%Text 1%' AND q.passage ILIKE '%Text 2%')
        THEN 3
      WHEN q.skill = 'Text Structure and Purpose' THEN 2
      WHEN q.skill = 'Words in Context' THEN 1
      WHEN q.domain = 'Craft and Structure' THEN 2
      WHEN q.domain = 'Information and Ideas' THEN 5
      WHEN q.domain = 'Standard English Conventions' THEN 8
      WHEN q.domain = 'Expression of Ideas' THEN 10
      ELSE 99
    END
  ELSE
    CASE q.difficulty
      WHEN 'easy' THEN 1
      WHEN 'medium' THEN 2
      ELSE 3
    END
END;

-- 2. Re-order ALL 31 SAT mock_exams arrays strictly in-place (preserving mock UUIDs & attempts)
UPDATE public.mock_exams m
SET
  rw_m1_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      COALESCE(q.canonical_skill_rank, 99) ASC,
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      u.qid ASC
    )
    FROM unnest(m.rw_m1_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.rw_m1_ids),
  rw_m2_easy_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      COALESCE(q.canonical_skill_rank, 99) ASC,
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      u.qid ASC
    )
    FROM unnest(m.rw_m2_easy_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.rw_m2_easy_ids),
  rw_m2_hard_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      COALESCE(q.canonical_skill_rank, 99) ASC,
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      u.qid ASC
    )
    FROM unnest(m.rw_m2_hard_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.rw_m2_hard_ids),
  math_m1_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      CASE q.domain
        WHEN 'Algebra' THEN 1
        WHEN 'Advanced Math' THEN 2
        WHEN 'Problem-Solving and Data Analysis' THEN 3
        ELSE 4
      END ASC,
      u.qid ASC
    )
    FROM unnest(m.math_m1_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.math_m1_ids),
  math_m2_easy_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      CASE q.domain
        WHEN 'Algebra' THEN 1
        WHEN 'Advanced Math' THEN 2
        WHEN 'Problem-Solving and Data Analysis' THEN 3
        ELSE 4
      END ASC,
      u.qid ASC
    )
    FROM unnest(m.math_m2_easy_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.math_m2_easy_ids),
  math_m2_hard_ids = COALESCE((
    SELECT array_agg(u.qid ORDER BY
      CASE q.difficulty WHEN 'easy' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END ASC,
      CASE q.domain
        WHEN 'Algebra' THEN 1
        WHEN 'Advanced Math' THEN 2
        WHEN 'Problem-Solving and Data Analysis' THEN 3
        ELSE 4
      END ASC,
      u.qid ASC
    )
    FROM unnest(m.math_m2_hard_ids) AS u(qid)
    JOIN public.questions q ON q.id = u.qid
  ), m.math_m2_hard_ids);

-- 3. Populate order_index on exam_questions preserving natural group order
WITH ranked_eq AS (
  SELECT id,
    ROW_NUMBER() OVER (
      PARTITION BY exam_type, skill, part_number, COALESCE(passage_group_id, id::text)
      ORDER BY created_at ASC, id ASC
    ) AS rn
  FROM public.exam_questions
)
UPDATE public.exam_questions eq
SET order_index = ranked_eq.rn
FROM ranked_eq
WHERE eq.id = ranked_eq.id AND eq.order_index IS DISTINCT FROM ranked_eq.rn;

-- 4. Update completed mock review RPCs to return questions strictly ordered via array_position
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

  SELECT COALESCE(jsonb_agg(to_jsonb(q) ORDER BY array_position(v_q_ids, q.id)), '[]'::jsonb)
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

CREATE OR REPLACE FUNCTION public.get_completed_multi_exam_review(p_attempt_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  q_ids uuid[];
  v_answers jsonb;
  v_questions jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;

  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = v_uid AND status = 'completed';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Completed attempt not found' USING errcode = '42501';
  END IF;

  SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;
  q_ids := mk.listening_question_ids || mk.reading_question_ids;

  SELECT COALESCE(jsonb_agg(to_jsonb(ua)), '[]'::jsonb)
    INTO v_answers
    FROM public.exam_user_answers ua
    WHERE ua.multi_exam_attempt_id = att.id AND ua.user_id = v_uid;

  SELECT COALESCE(jsonb_agg(to_jsonb(q) ORDER BY array_position(q_ids, q.id)), '[]'::jsonb)
    INTO v_questions
    FROM public.exam_questions q
    WHERE q.id = ANY(q_ids);

  RETURN jsonb_build_object('answers', v_answers, 'questions', v_questions);
END $$;

REVOKE ALL ON FUNCTION public.get_completed_multi_exam_review(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_completed_multi_exam_review(uuid) TO authenticated;

-- 5. Support official 10-minute intermission break between SAT R&W Module 2 and Math Module 1
CREATE OR REPLACE FUNCTION public.advance_mock_module(p_attempt_id uuid)
RETURNS public.mock_attempts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  a public.mock_attempts;
  e public.mock_exams;
  ids uuid[];
  total integer;
  correct integer;
  m1correct integer;
  m1total integer;
  route text;
  section_score integer;
  seconds integer;
  next_progress jsonb := '{}'::jsonb;
  is_entering_break boolean := false;
BEGIN
  SELECT * INTO a FROM public.mock_attempts WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attempt not found' USING errcode = '42501'; END IF;
  IF a.status <> 'in_progress' THEN RAISE EXCEPTION 'Attempt is not active'; END IF;
  SELECT * INTO STRICT e FROM public.mock_exams WHERE id = a.mock_exam_id;

  ids := CASE a.current_module
    WHEN 'rw_m1' THEN e.rw_m1_ids
    WHEN 'rw_m2' THEN CASE WHEN a.rw_route = 'hard' THEN e.rw_m2_hard_ids ELSE e.rw_m2_easy_ids END
    WHEN 'math_m1' THEN e.math_m1_ids
    ELSE CASE WHEN a.math_route = 'hard' THEN e.math_m2_hard_ids ELSE e.math_m2_easy_ids END
  END;

  SELECT count(*), count(*) FILTER (WHERE is_correct) INTO total, correct
  FROM public.user_answers
  WHERE mock_attempt_id = a.id AND question_id = ANY(ids);

  IF total < cardinality(ids) AND now() < a.module_deadline THEN
    RAISE EXCEPTION 'Answer every question or wait for the timer';
  END IF;

  IF a.current_module IN ('rw_m1', 'math_m1') THEN
    route := CASE WHEN correct::numeric / cardinality(ids) >= 0.65 THEN 'hard' ELSE 'easy' END;
    IF a.current_module = 'rw_m1' THEN
      a.rw_route := route;
      a.current_module := 'rw_m2';
      ids := CASE WHEN route = 'hard' THEN e.rw_m2_hard_ids ELSE e.rw_m2_easy_ids END;
    ELSE
      a.math_route := route;
      a.current_module := 'math_m2';
      ids := CASE WHEN route = 'hard' THEN e.math_m2_hard_ids ELSE e.math_m2_easy_ids END;
    END IF;
  ELSE
    IF a.current_module = 'rw_m2' THEN
      route := a.rw_route;
      m1total := cardinality(e.rw_m1_ids);
      SELECT count(*) INTO m1correct FROM public.user_answers WHERE mock_attempt_id = a.id AND question_id = ANY(e.rw_m1_ids) AND is_correct;
    ELSE
      route := a.math_route;
      m1total := cardinality(e.math_m1_ids);
      SELECT count(*) INTO m1correct FROM public.user_answers WHERE mock_attempt_id = a.id AND question_id = ANY(e.math_m1_ids) AND is_correct;
    END IF;

    IF route = 'easy' THEN
      section_score := least(620, greatest(200, (round((200 + 420.0 * (m1correct + correct) / (m1total + cardinality(ids))) / 10) * 10)::integer));
    ELSE
      section_score := least(800, greatest(450, (round((450 + 350.0 * (m1correct + correct) / (m1total + cardinality(ids))) / 10) * 10)::integer));
    END IF;

    IF a.current_module = 'rw_m2' THEN
      a.rw_score := section_score;
      a.current_module := 'math_m1';
      ids := e.math_m1_ids;
      is_entering_break := true;
      next_progress := jsonb_build_object(
        'onBreak', true,
        'breakDeadline', to_char((now() + interval '10 minutes') AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
      );
    ELSE
      a.math_score := section_score;
      a.total_score := a.rw_score + a.math_score;
      a.current_module := 'finished';
      a.status := 'completed';
      a.completed_at := now();
    END IF;
  END IF;

  seconds := CASE
    WHEN a.current_module LIKE 'rw_%' THEN ceil(1920.0 * cardinality(ids) / 27)::integer
    ELSE ceil(2100.0 * cardinality(ids) / 22)::integer
  END;

  UPDATE public.mock_attempts
  SET rw_route = a.rw_route,
      math_route = a.math_route,
      rw_score = a.rw_score,
      math_score = a.math_score,
      total_score = a.total_score,
      current_module = a.current_module,
      status = a.status,
      completed_at = a.completed_at,
      module_started_at = now(),
      module_deadline = CASE
        WHEN a.status = 'completed' THEN NULL
        WHEN is_entering_break THEN now() + make_interval(secs => seconds + 600)
        ELSE now() + make_interval(secs => seconds)
      END,
      progress_json = next_progress
  WHERE id = a.id
  RETURNING * INTO a;

  RETURN a;
END $$;

REVOKE ALL ON FUNCTION public.advance_mock_module(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.advance_mock_module(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.resume_sat_break(p_attempt_id uuid)
RETURNS public.mock_attempts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  a public.mock_attempts;
  e public.mock_exams;
  seconds integer;
BEGIN
  SELECT * INTO a FROM public.mock_attempts WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attempt not found' USING errcode = '42501'; END IF;
  IF a.status <> 'in_progress' OR a.current_module <> 'math_m1' THEN
    RETURN a;
  END IF;

  SELECT * INTO STRICT e FROM public.mock_exams WHERE id = a.mock_exam_id;
  seconds := ceil(2100.0 * cardinality(e.math_m1_ids) / 22)::integer;

  UPDATE public.mock_attempts
  SET module_started_at = now(),
      module_deadline = now() + make_interval(secs => seconds),
      progress_json = '{}'::jsonb
  WHERE id = a.id
  RETURNING * INTO a;

  RETURN a;
END $$;

REVOKE ALL ON FUNCTION public.resume_sat_break(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.resume_sat_break(uuid) TO authenticated;
