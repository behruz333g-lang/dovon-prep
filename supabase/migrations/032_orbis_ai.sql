-- ============================================================================
-- Migration 032: Orbis AI
--   1. get_tutor_question: question context for the tutor. The key is included
--      only after the student has answered, never during a mock or contest.
--   2. speaking_sessions: full 3-part speaking exams.
--   3. writing_idea_banks: one generated idea bank per prompt, shared by everyone.
-- Safe to run more than once.
-- ============================================================================

-- 1. Tutor context -------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_tutor_question(p_kind text, p_question_id uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_submitted text;
  v_correct boolean;
  v_unlocked boolean := false;
  v_out jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;
  IF p_kind NOT IN ('sat', 'exam') THEN
    RAISE EXCEPTION 'Invalid question kind' USING errcode = '22023';
  END IF;

  -- Refuses questions of a running mock and mock-only questions not finished yet.
  PERFORM private.guard_answer_reveal(p_question_id);
  IF EXISTS (
    SELECT 1 FROM public.contest_entries e JOIN public.contests c ON c.id = e.contest_id
    WHERE e.user_id = v_uid AND e.status = 'in_progress' AND p_question_id = ANY(c.question_ids)
  ) THEN
    RAISE EXCEPTION 'This question is part of your active contest. Finish the contest first.'
      USING errcode = '42501';
  END IF;

  IF p_kind = 'sat' THEN
    SELECT COALESCE(a.selected_option, a.submitted_answer), a.is_correct, true
      INTO v_submitted, v_correct, v_unlocked
      FROM public.user_answers a
      WHERE a.user_id = v_uid AND a.question_id = p_question_id
      ORDER BY a.created_at DESC LIMIT 1;
  ELSE
    SELECT a.submitted_answer, a.is_correct, true
      INTO v_submitted, v_correct, v_unlocked
      FROM public.exam_user_answers a
      WHERE a.user_id = v_uid AND a.exam_question_id = p_question_id
      ORDER BY a.created_at DESC LIMIT 1;
  END IF;
  IF v_unlocked IS NOT TRUE THEN
    SELECT a.selected_answer, a.is_correct, true INTO v_submitted, v_correct, v_unlocked
      FROM public.qotd_attempts a
      WHERE a.user_id = v_uid AND a.question_id = p_question_id
      ORDER BY a.created_at DESC LIMIT 1;
  END IF;
  -- Questions left blank in a finished mock have no answer row.
  v_unlocked := COALESCE(v_unlocked, false)
    OR p_question_id IN (SELECT private.my_mock_content_ids(true));

  IF p_kind = 'sat' THEN
    SELECT jsonb_build_object(
        'section', q.section, 'domain', q.domain, 'skill', q.skill,
        'passage', q.passage, 'question', q.question_text, 'options', q.options_json,
        'format', q.question_format)
      || CASE WHEN v_unlocked THEN jsonb_build_object(
        'answer', COALESCE(q.correct_option, array_to_string(q.accepted_answers, ' or ')),
        'explanation', q.explanation, 'trap', q.mistake_trap_type)
        ELSE '{}'::jsonb END
      INTO v_out FROM public.questions q
      WHERE q.id = p_question_id AND (q.created_by IS NULL OR v_unlocked);
  ELSE
    SELECT jsonb_build_object(
        'section', q.skill, 'domain', 'Part ' || q.part_number, 'skill', q.question_type,
        -- Before answering, a listening script would be the answer itself.
        'passage', CASE WHEN q.skill = 'reading' OR v_unlocked THEN q.passage_or_transcript END,
        'question', q.question_text, 'options', q.options_json, 'format', q.question_type)
      || CASE WHEN v_unlocked THEN jsonb_build_object(
        'answer', q.correct_answer, 'explanation', q.explanation,
        'evidence', q.evidence_quote, 'trap', q.mistake_trap_type,
        -- Stored on the first question of a recording only.
        'transcript', CASE WHEN q.skill = 'listening' THEN (
          SELECT t.transcript_segments FROM public.exam_questions t
          WHERE t.transcript_segments IS NOT NULL
            AND (t.id = q.id OR t.passage_group_id = q.passage_group_id)
          ORDER BY t.id = q.id DESC LIMIT 1) END)
        ELSE '{}'::jsonb END
      INTO v_out FROM public.exam_questions q
      WHERE q.id = p_question_id AND (q.created_by IS NULL OR v_unlocked);
  END IF;

  IF v_out IS NULL THEN
    RETURN NULL;
  END IF;
  RETURN v_out || jsonb_build_object(
    'unlocked', v_unlocked, 'submitted', v_submitted, 'is_correct', v_correct);
END $$;
REVOKE ALL ON FUNCTION public.get_tutor_question(text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_tutor_question(text, uuid) TO authenticated;

-- 2. Speaking exams --------------------------------------------------------------
-- Written only by the server (service role), so a student cannot forge a report
-- or reset `charged` / `follow_ups`.
CREATE TABLE IF NOT EXISTS public.speaking_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  part1_prompt_id uuid REFERENCES public.speaking_prompts(id) ON DELETE SET NULL,
  part2_prompt_id uuid REFERENCES public.speaking_prompts(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  charged boolean NOT NULL DEFAULT false,
  follow_ups jsonb NOT NULL DEFAULT '[]'::jsonb,
  turns jsonb NOT NULL DEFAULT '[]'::jsonb,
  report jsonb,
  overall_band numeric(3,1) CHECK (overall_band BETWEEN 1 AND 9),
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE INDEX IF NOT EXISTS idx_speaking_sessions_user
  ON public.speaking_sessions(user_id, created_at DESC);
ALTER TABLE public.speaking_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.speaking_sessions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.speaking_sessions TO authenticated;
GRANT ALL ON public.speaking_sessions TO service_role;
DROP POLICY IF EXISTS speaking_sessions_read ON public.speaking_sessions;
CREATE POLICY speaking_sessions_read ON public.speaking_sessions FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.teaches(user_id) OR private.is_admin());

-- 3. Idea banks --------------------------------------------------------------------
-- No policy on purpose: only the server reads it, after its anti-cheat check.
CREATE TABLE IF NOT EXISTS public.writing_idea_banks (
  prompt_id uuid PRIMARY KEY REFERENCES public.writing_prompts(id) ON DELETE CASCADE,
  content jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.writing_idea_banks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.writing_idea_banks FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.writing_idea_banks TO service_role;
