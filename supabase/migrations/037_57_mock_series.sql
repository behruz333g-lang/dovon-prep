-- ============================================================================
-- 037: 57-mock series and the 400-1600 scale
--   1. Tiers: #1-#3 free, #4-#33 Pro (Hard), #34 and up Max (Elite Hard)
--   2. Every mock is labelled 400-1600
--   3. Curved section scores: the harder Module 2 reaches 800, the easier one stops near 600
--   4. The publish gate also checks answer keys and math markup
--   5. get_mock_catalog_counts(): how many mocks each plan really has, for the pricing page
-- Finished attempts keep their scores. Safe to run more than once.
-- ============================================================================
BEGIN;

-- 1 + 2 ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.set_mock_required_plan()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.required_plan := CASE
    WHEN NEW.sort_order <= 3 THEN 'free' WHEN NEW.sort_order <= 33 THEN 'pro' ELSE 'max' END;
  NEW.is_free := NEW.required_plan = 'free';
  NEW.difficulty_tier := CASE NEW.required_plan
    WHEN 'free' THEN 'standard' WHEN 'pro' THEN 'hard' ELSE 'elite' END;
  IF TG_TABLE_NAME = 'mock_exams' THEN
    NEW.target_score_label := '400–1600';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.set_mock_required_plan() FROM PUBLIC, anon, authenticated;

-- 3 ----------------------------------------------------------------------------------
-- College Board does not publish its conversion, so this is an estimate: straight lines between
-- (share correct, score) points. Same numbers as src/lib/scoring/sat-scoring.ts.
CREATE OR REPLACE FUNCTION private.sat_section_score(p_section text, p_route text, p_correct integer, p_total integer)
RETURNS integer
LANGUAGE plpgsql IMMUTABLE SET search_path = '' AS $$
DECLARE
  share numeric := least(1, greatest(0, p_correct::numeric(40, 20) / greatest(p_total, 1)));
  xs numeric[];
  ys numeric[];
BEGIN
  IF p_route = 'hard' THEN
    xs := ARRAY[0, 0.32, 0.50, 0.62, 0.73, 0.83, 0.92, 0.96, 1];
    ys := CASE WHEN p_section = 'math' THEN ARRAY[400, 430, 520, 570, 630, 690, 740, 770, 800]
      ELSE ARRAY[400, 440, 520, 580, 630, 680, 730, 770, 800] END;
  ELSE
    xs := ARRAY[0, 0.15, 0.30, 0.50, 0.65, 0.81, 1];
    ys := CASE WHEN p_section = 'math' THEN ARRAY[200, 260, 350, 460, 530, 590, 620]
      ELSE ARRAY[200, 270, 360, 470, 540, 610, 630] END;
  END IF;
  FOR i IN 2..cardinality(xs) LOOP
    IF share <= xs[i] THEN
      RETURN (round((ys[i - 1] + (ys[i] - ys[i - 1]) * (share - xs[i - 1]) / (xs[i] - xs[i - 1])) / 10 + 0.000000001) * 10)::integer;  -- exact halves go up
    END IF;
  END LOOP;
  RETURN ys[cardinality(ys)]::integer;
END $$;
REVOKE ALL ON FUNCTION private.sat_section_score(text, text, integer, integer) FROM PUBLIC, anon, authenticated;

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

    section_score := private.sat_section_score(
      CASE WHEN a.current_module = 'rw_m2' THEN 'reading_writing' ELSE 'math' END,
      route, m1correct + correct, m1total + cardinality(ids));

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

-- 4 ----------------------------------------------------------------------------------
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

  -- Every question needs a usable key, readable text and closed $...$ math.
  SELECT count(*) INTO v_count FROM public.questions q
    WHERE q.id = ANY(ids)
      AND NOT COALESCE(CASE WHEN q.question_format = 'spr'
        THEN cardinality(q.accepted_answers) > 0
          AND NOT EXISTS (SELECT 1 FROM unnest(q.accepted_answers) x WHERE private.sat_number(x) IS NULL)
        ELSE q.options_json ?& ARRAY['A', 'B', 'C', 'D'] AND btrim(q.options_json ->> q.correct_option) <> '' END, false);
  IF v_count > 0 THEN
    RETURN format('%s questions have no usable answer key', v_count);
  END IF;
  SELECT count(*) INTO v_count FROM public.questions q
    WHERE q.id = ANY(ids) AND EXISTS (
      SELECT 1 FROM unnest(ARRAY[q.passage, q.question_text, q.explanation]
          || ARRAY(SELECT o.value FROM jsonb_each_text(q.options_json) o)) x
        WHERE x LIKE '%' || U&'\FFFD' || '%'
          OR mod(char_length(regexp_replace(replace(x, '\$', ''), '[^$]', '', 'g')), 2) = 1);
  IF v_count > 0 THEN
    RETURN format('%s questions have broken math or characters', v_count);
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
REVOKE ALL ON FUNCTION private.sat_mock_fault(public.mock_exams) FROM PUBLIC, anon, authenticated;

-- 5 ----------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_mock_catalog_counts()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT jsonb_build_object(
    'free', count(*) FILTER (WHERE required_plan = 'free'),
    'pro', count(*) FILTER (WHERE required_plan = 'pro'),
    'max', count(*) FILTER (WHERE required_plan = 'max'))
  FROM public.mock_exams WHERE is_published AND sort_order >= 1;
$$;
REVOKE ALL ON FUNCTION public.get_mock_catalog_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_mock_catalog_counts() TO anon, authenticated;

-- The tier trigger fills plan, difficulty and label; the publish gate checks every mock again.
UPDATE public.mock_exams SET sort_order = sort_order;
UPDATE public.mock_exams SET description = CASE WHEN sort_order <= 3 THEN 'Exam-realistic' ELSE 'Hard' END
    || ' full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.'
  WHERE is_published AND sort_order BETWEEN 1 AND 12;

COMMIT;
