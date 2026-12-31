-- ============================================================================
-- Migration 025: IELTS mock integrity
--   1. Server-owned section clocks (reloading no longer resets the timer)
--   2. Official raw -> band conversion and a true four-skill overall
--   3. Writing / Speaking homework is marked completed on submission
--   4. AI scores can only be written by the server
-- Deploy together with the matching app release: browsers can no longer write
-- multi_exam_attempts.progress_json or mock exam_user_answers directly.
-- ============================================================================

BEGIN;

-- 1. Schema -------------------------------------------------------------------
ALTER TABLE public.multi_exam_attempts
  ADD COLUMN IF NOT EXISTS section_started_json jsonb NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.writing_submissions
  ADD COLUMN IF NOT EXISTS multi_exam_attempt_id uuid
    REFERENCES public.multi_exam_attempts(id) ON DELETE SET NULL;
ALTER TABLE public.speaking_attempts
  ADD COLUMN IF NOT EXISTS multi_exam_attempt_id uuid
    REFERENCES public.multi_exam_attempts(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_writing_submissions_mock
  ON public.writing_submissions(multi_exam_attempt_id) WHERE multi_exam_attempt_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_speaking_attempts_mock
  ON public.speaking_attempts(multi_exam_attempt_id) WHERE multi_exam_attempt_id IS NOT NULL;

GRANT INSERT(multi_exam_attempt_id) ON public.writing_submissions TO authenticated;
GRANT INSERT(multi_exam_attempt_id) ON public.speaking_attempts TO authenticated;

-- 2. Section clocks -----------------------------------------------------------
-- Keep in sync with IELTS_SECTION_SECONDS in src/lib/scoring/ielts-scoring.ts
CREATE OR REPLACE FUNCTION private.ielts_section_seconds(p_section text)
RETURNS integer LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT CASE p_section
    WHEN 'listening' THEN 1920 -- 30 min audio + 2 min answer check
    WHEN 'reading' THEN 3600
    WHEN 'writing' THEN 3600
    WHEN 'speaking' THEN 900
  END
$$;

-- Open = started and not past its deadline (15 s grace for the final autosave).
CREATE OR REPLACE FUNCTION private.ielts_section_open(p_started jsonb, p_section text)
RETURNS boolean LANGUAGE sql STABLE SET search_path = '' AS $$
  SELECT COALESCE(
    now() <= (p_started->>p_section)::timestamptz
      + make_interval(secs => private.ielts_section_seconds(p_section) + 15),
    false
  )
$$;

CREATE OR REPLACE FUNCTION public.start_multi_exam_section(p_attempt_id uuid, p_section text)
RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  att public.multi_exam_attempts;
BEGIN
  IF private.ielts_section_seconds(p_section) IS NULL THEN
    RAISE EXCEPTION 'Unknown exam section' USING errcode = '22023';
  END IF;
  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attempt not found' USING errcode = '42501'; END IF;
  IF att.status <> 'in_progress' THEN RAISE EXCEPTION 'Attempt is not active'; END IF;

  IF NOT att.section_started_json ? p_section THEN
    UPDATE public.multi_exam_attempts
      SET section_started_json = section_started_json || jsonb_build_object(p_section, now())
      WHERE id = att.id
      RETURNING * INTO att;
  END IF;

  -- Seconds left, so the browser never depends on its own clock being right.
  RETURN GREATEST(0, floor(extract(epoch FROM
    (att.section_started_json->>p_section)::timestamptz
      + make_interval(secs => private.ielts_section_seconds(p_section)) - now()))::integer);
END $$;

-- Merges answers for sections that are still open; late changes are ignored.
CREATE OR REPLACE FUNCTION public.save_multi_exam_progress(
  p_attempt_id uuid, p_answers jsonb, p_writing jsonb DEFAULT '{}'::jsonb
)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  v_ids uuid[] := '{}';
  v_answers jsonb;
  v_writing jsonb := '{}'::jsonb;
BEGIN
  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attempt not found' USING errcode = '42501'; END IF;
  IF att.status <> 'in_progress' THEN RETURN; END IF;
  SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;

  IF private.ielts_section_open(att.section_started_json, 'listening') THEN
    v_ids := v_ids || mk.listening_question_ids;
  END IF;
  IF private.ielts_section_open(att.section_started_json, 'reading') THEN
    v_ids := v_ids || mk.reading_question_ids;
  END IF;

  SELECT COALESCE(jsonb_object_agg(e.key, left(e.value, 500)), '{}'::jsonb) INTO v_answers
    FROM jsonb_each_text(COALESCE(p_answers, '{}'::jsonb)) e
    WHERE e.key = ANY(v_ids::text[]);

  IF private.ielts_section_open(att.section_started_json, 'writing') THEN
    SELECT COALESCE(jsonb_object_agg(e.key, left(e.value, 25000)), '{}'::jsonb) INTO v_writing
      FROM jsonb_each_text(COALESCE(p_writing, '{}'::jsonb)) e
      WHERE e.key = ANY(mk.writing_prompt_ids::text[]);
  END IF;

  UPDATE public.multi_exam_attempts
    SET progress_json = progress_json || jsonb_build_object(
      'answers', COALESCE(progress_json->'answers', '{}'::jsonb) || v_answers,
      'writingTexts', COALESCE(progress_json->'writingTexts', '{}'::jsonb) || v_writing
    )
    WHERE id = att.id;
END $$;

REVOKE UPDATE(progress_json) ON public.multi_exam_attempts FROM authenticated;

-- Mock answers now enter only through complete_multi_exam_attempt.
DROP POLICY IF EXISTS exam_answer_insert ON public.exam_user_answers;
CREATE POLICY exam_answer_insert ON public.exam_user_answers FOR INSERT TO authenticated
  WITH CHECK (
    user_id = auth.uid() AND private.has_role('student') AND multi_exam_attempt_id IS NULL
  );

-- 3. Scoring ------------------------------------------------------------------
-- Keep in sync with rawToIeltsBand in src/lib/scoring/ielts-scoring.ts
CREATE OR REPLACE FUNCTION private.ielts_raw_to_band(p_correct integer, p_total integer)
RETURNS numeric LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT CASE
    WHEN COALESCE(p_total, 0) <= 0 THEN 1.0
    WHEN s >= 39 THEN 9.0 WHEN s >= 37 THEN 8.5 WHEN s >= 35 THEN 8.0
    WHEN s >= 32 THEN 7.5 WHEN s >= 30 THEN 7.0 WHEN s >= 26 THEN 6.5
    WHEN s >= 23 THEN 6.0 WHEN s >= 18 THEN 5.5 WHEN s >= 16 THEN 5.0
    WHEN s >= 13 THEN 4.5 WHEN s >= 10 THEN 4.0 WHEN s >= 7 THEN 3.5
    WHEN s >= 5 THEN 3.0 WHEN s >= 3 THEN 2.5 WHEN s >= 1 THEN 2.0
    ELSE 1.0
  END
  FROM (SELECT round(40.0 * GREATEST(0, COALESCE(p_correct, 0)) / NULLIF(p_total, 0)) AS s) x
$$;

CREATE OR REPLACE FUNCTION public.complete_multi_exam_attempt(p_attempt_id uuid)
RETURNS public.multi_exam_attempts
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  l_correct integer;
  r_correct integer;
  l_score numeric;
  r_score numeric;
  w_score numeric;
  s_score numeric;
  ov numeric;
BEGIN
  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Attempt not found' USING errcode = '42501'; END IF;
  IF att.status = 'completed' THEN RETURN att; END IF;
  SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;

  -- Grade exactly what was saved while each section was open.
  INSERT INTO public.exam_user_answers
    (user_id, exam_question_id, multi_exam_attempt_id, submitted_answer, time_spent_sec)
  SELECT att.user_id, q.id, att.id,
         trim(COALESCE(att.progress_json->'answers'->>(q.id::text), '')), 30
  FROM unnest(mk.listening_question_ids || mk.reading_question_ids) AS q(id)
  ON CONFLICT DO NOTHING;

  SELECT count(*) FILTER (WHERE is_correct AND exam_question_id = ANY(mk.listening_question_ids)),
         count(*) FILTER (WHERE is_correct AND exam_question_id = ANY(mk.reading_question_ids))
    INTO l_correct, r_correct
    FROM public.exam_user_answers WHERE multi_exam_attempt_id = att.id;

  l_score := private.ielts_raw_to_band(l_correct, cardinality(mk.listening_question_ids));
  r_score := private.ielts_raw_to_band(r_correct, cardinality(mk.reading_question_ids));

  -- Latest graded response per prompt. A skill counts only when every prompt is graded.
  SELECT CASE WHEN count(*) > 0 AND count(*) = cardinality(mk.writing_prompt_ids)
           THEN round(sum(g.band * g.weight) / sum(g.weight) * 2) / 2 END
    INTO w_score
    FROM (
      SELECT DISTINCT ON (ws.prompt_id)
        COALESCE(ws.teacher_score, ws.ai_score) AS band,
        CASE WHEN wp.task_type = 'ielts_t2' THEN 2 ELSE 1 END AS weight
      FROM public.writing_submissions ws
      JOIN public.writing_prompts wp ON wp.id = ws.prompt_id
      WHERE ws.multi_exam_attempt_id = att.id
        AND COALESCE(ws.teacher_score, ws.ai_score) IS NOT NULL
      ORDER BY ws.prompt_id, ws.created_at DESC
    ) g;

  SELECT CASE WHEN count(*) > 0 AND count(*) = cardinality(mk.speaking_prompt_ids)
           THEN round(avg(g.band) * 2) / 2 END
    INTO s_score
    FROM (
      SELECT DISTINCT ON (sa.prompt_id) COALESCE(sa.teacher_score, sa.ai_score) AS band
      FROM public.speaking_attempts sa
      WHERE sa.multi_exam_attempt_id = att.id
        AND COALESCE(sa.teacher_score, sa.ai_score) IS NOT NULL
      ORDER BY sa.prompt_id, sa.created_at DESC
    ) g;

  -- Four-skill overall when everything is graded; otherwise Listening + Reading only.
  ov := CASE WHEN w_score IS NOT NULL AND s_score IS NOT NULL
          THEN (l_score + r_score + w_score + s_score) / 4.0
          ELSE (l_score + r_score) / 2.0 END;
  ov := round(ov * 2) / 2;

  UPDATE public.multi_exam_attempts
  SET listening_score = l_score,
      reading_score = r_score,
      writing_score = w_score,
      speaking_score = s_score,
      overall_score = ov,
      cefr_level = CASE
        WHEN ov >= 8.5 THEN 'C2' WHEN ov >= 7.0 THEN 'C1'
        WHEN ov >= 5.5 THEN 'B2' WHEN ov >= 4.0 THEN 'B1' ELSE 'A2' END,
      status = 'completed',
      completed_at = now()
  WHERE id = att.id
  RETURNING * INTO att;
  RETURN att;
END $$;

-- 4. Writing / Speaking submissions -------------------------------------------
CREATE OR REPLACE FUNCTION private.validate_ws_submission()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  is_writing boolean := TG_TABLE_NAME = 'writing_submissions';
  a public.assignments;
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  v_saved text;
BEGIN
  IF new.assignment_id IS NOT NULL THEN
    SELECT * INTO STRICT a FROM public.assignments WHERE id = new.assignment_id;
    IF NOT EXISTS (SELECT 1 FROM public.class_members
                   WHERE class_id = a.class_id AND student_id = new.user_id) THEN
      RAISE EXCEPTION 'Not enrolled in this assignment' USING errcode = '42501';
    END IF;
    IF new.prompt_id IS DISTINCT FROM
       (CASE WHEN is_writing THEN a.writing_prompt_id ELSE a.speaking_prompt_id END) THEN
      RAISE EXCEPTION 'Prompt is not in assignment' USING errcode = '42501';
    END IF;
    IF a.deadline IS NOT NULL AND a.deadline < now() THEN
      RAISE EXCEPTION 'Assignment deadline passed';
    END IF;
  END IF;

  IF new.multi_exam_attempt_id IS NOT NULL THEN
    SELECT * INTO att FROM public.multi_exam_attempts WHERE id = new.multi_exam_attempt_id;
    IF NOT FOUND OR att.user_id <> new.user_id OR att.status <> 'in_progress' THEN
      RAISE EXCEPTION 'Invalid mock attempt' USING errcode = '42501';
    END IF;
    SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;
    IF NOT new.prompt_id = ANY(CASE WHEN is_writing THEN mk.writing_prompt_ids
                                    ELSE mk.speaking_prompt_ids END) THEN
      RAISE EXCEPTION 'Prompt is not in this mock' USING errcode = '42501';
    END IF;
    -- After time is up only the essay saved before the deadline can be submitted.
    IF is_writing AND NOT private.ielts_section_open(att.section_started_json, 'writing') THEN
      v_saved := trim(COALESCE(att.progress_json->'writingTexts'->>(new.prompt_id::text), ''));
      IF v_saved = '' THEN RAISE EXCEPTION 'Writing time is over'; END IF;
      new.essay_text := v_saved;
      new.word_count := cardinality(regexp_split_to_array(v_saved, '\s+'));
    END IF;
  END IF;
  RETURN new;
END $$;

-- score_percent stays NULL: an essay handed in is not "100% correct".
DO $$
DECLARE c record;
BEGIN
  FOR c IN SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.assignment_submissions'::regclass AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%completed_at%'
  LOOP
    EXECUTE format('ALTER TABLE public.assignment_submissions DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;
ALTER TABLE public.assignment_submissions
  ADD CONSTRAINT assignment_submissions_completed_check
  CHECK (status <> 'completed' OR completed_at IS NOT NULL);

CREATE OR REPLACE FUNCTION private.complete_ws_assignment()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  INSERT INTO public.assignment_submissions AS s
    (assignment_id, student_id, status, completed_at, total_time_sec)
  VALUES (new.assignment_id, new.user_id, 'completed', now(),
          COALESCE((to_jsonb(new)->>'time_spent_sec')::integer, 0))
  ON CONFLICT (assignment_id, student_id) DO UPDATE
    SET status = 'completed', completed_at = now(), total_time_sec = excluded.total_time_sec
    WHERE s.status <> 'completed';
  RETURN NULL;
END $$;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['writing_submissions', 'speaking_attempts'] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS validate_ws_submission ON public.%I', t);
    EXECUTE format('CREATE TRIGGER validate_ws_submission BEFORE INSERT ON public.%I
      FOR EACH ROW EXECUTE FUNCTION private.validate_ws_submission()', t);
    EXECUTE format('DROP TRIGGER IF EXISTS complete_ws_assignment ON public.%I', t);
    EXECUTE format('CREATE TRIGGER complete_ws_assignment AFTER INSERT ON public.%I
      FOR EACH ROW WHEN (new.assignment_id IS NOT NULL)
      EXECUTE FUNCTION private.complete_ws_assignment()', t);
  END LOOP;
END $$;

-- 5. Score tampering ----------------------------------------------------------
-- AI scores now feed the mock overall, so only the service role may write them.
REVOKE UPDATE(ai_score, ai_cefr_level, ai_feedback_json) ON public.writing_submissions FROM authenticated;
REVOKE UPDATE(ai_score, ai_cefr_level, ai_feedback_json) ON public.speaking_attempts FROM authenticated;

-- Migration 020 read only the legacy request.jwt.claim.role setting. Where PostgREST
-- sends request.jwt.claims instead, that is empty and the guard let everyone through.
CREATE OR REPLACE FUNCTION public.prevent_student_grade_tampering()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  -- Migrations and the service role carry no user id.
  IF v_uid IS NULL
     OR EXISTS (SELECT 1 FROM public.profiles WHERE id = v_uid AND role IN ('teacher', 'admin')) THEN
    RETURN NEW;
  END IF;

  IF NEW.teacher_score IS DISTINCT FROM OLD.teacher_score
     OR NEW.teacher_feedback IS DISTINCT FROM OLD.teacher_feedback
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.prompt_id IS DISTINCT FROM OLD.prompt_id
     OR NEW.assignment_id IS DISTINCT FROM OLD.assignment_id
     OR NEW.status IS DISTINCT FROM OLD.status
     OR to_jsonb(NEW)->'rubric_scores_json' IS DISTINCT FROM to_jsonb(OLD)->'rubric_scores_json'
  THEN
    RAISE EXCEPTION 'Only teachers or admins may set or modify grades' USING errcode = '42501';
  END IF;
  RETURN NEW;
END $$;

-- 6. Execution rights ---------------------------------------------------------
REVOKE ALL ON FUNCTION private.ielts_section_seconds(text) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION private.ielts_section_open(jsonb, text) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION private.ielts_raw_to_band(integer, integer) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION private.validate_ws_submission() FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION private.complete_ws_assignment() FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.prevent_student_grade_tampering() FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.start_multi_exam_section(uuid, text) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.save_multi_exam_progress(uuid, jsonb, jsonb) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.complete_multi_exam_attempt(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_multi_exam_section(uuid, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.save_multi_exam_progress(uuid, jsonb, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_multi_exam_attempt(uuid) TO authenticated;

COMMIT;
