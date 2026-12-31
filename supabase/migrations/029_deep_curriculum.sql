-- 029: Textbook lessons with a mastery check.
--   * lesson text and quiz answers are readable only through RPCs that check the plan
--   * progress lives in user_lesson_progress and is written only by submit_lesson_quiz
--   * lessons that existed before this migration are kept but unpublished
-- Lesson rows come from scripts/seed_deep_curriculum.ts (or supabase/seeds/deep_curriculum.sql).
BEGIN;

-- ============================================================================
-- 1. LESSON COLUMNS
-- ============================================================================
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS slug text,
  ADD COLUMN IF NOT EXISTS track text,
  ADD COLUMN IF NOT EXISTS summary text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS required_plan text NOT NULL DEFAULT 'pro',
  ADD COLUMN IF NOT EXISTS reading_minutes integer NOT NULL DEFAULT 5,
  ADD COLUMN IF NOT EXISTS outline text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS lessons_slug_key ON public.lessons (slug);

ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_required_plan_check;
ALTER TABLE public.lessons ADD CONSTRAINT lessons_required_plan_check
  CHECK (required_plan IN ('free', 'pro', 'max'));
ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_track_check;
ALTER TABLE public.lessons ADD CONSTRAINT lessons_track_check
  CHECK (track IN ('sat_grammar', 'sat_reading', 'sat_math', 'ielts'));
ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_published_complete_check;
ALTER TABLE public.lessons ADD CONSTRAINT lessons_published_complete_check
  CHECK (NOT is_published OR (slug IS NOT NULL AND track IS NOT NULL));

-- Clients may list lessons, but content_markdown is served only by get_lesson().
REVOKE SELECT ON public.lessons FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, exam_type, section, domain, title, order_index, slug, track, summary,
              required_plan, reading_minutes, outline, is_published)
  ON public.lessons TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lessons TO service_role;

-- ============================================================================
-- 2. QUIZ KEYS AND PROGRESS
-- ============================================================================
-- questions: [{"prompt": text, "options": [4 x text], "answer": 0-3, "explanation": text}] x 5
CREATE TABLE IF NOT EXISTS public.lesson_quizzes (
  lesson_id uuid PRIMARY KEY REFERENCES public.lessons(id) ON DELETE CASCADE,
  questions jsonb NOT NULL CHECK (jsonb_typeof(questions) = 'array' AND jsonb_array_length(questions) = 5)
);
ALTER TABLE public.lesson_quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_quizzes FORCE ROW LEVEL SECURITY;
REVOKE ALL ON public.lesson_quizzes FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lesson_quizzes TO service_role;
DROP POLICY IF EXISTS lesson_quizzes_admin ON public.lesson_quizzes;
CREATE POLICY lesson_quizzes_admin ON public.lesson_quizzes FOR ALL TO authenticated
  USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE TABLE IF NOT EXISTS public.user_lesson_progress (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  last_score integer NOT NULL DEFAULT 0 CHECK (last_score BETWEEN 0 AND 5),
  best_score integer NOT NULL DEFAULT 0 CHECK (best_score BETWEEN 0 AND 5),
  xp_awarded integer NOT NULL DEFAULT 0,
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id)
);
CREATE INDEX IF NOT EXISTS user_lesson_progress_lesson_idx ON public.user_lesson_progress (lesson_id);
ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_lesson_progress FORCE ROW LEVEL SECURITY;
REVOKE ALL ON public.user_lesson_progress FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.user_lesson_progress TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_lesson_progress TO service_role;
DROP POLICY IF EXISTS user_lesson_progress_read ON public.user_lesson_progress;
CREATE POLICY user_lesson_progress_read ON public.user_lesson_progress FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.teaches(user_id) OR private.is_admin());

-- ============================================================================
-- 3. READING A LESSON
-- ============================================================================
CREATE OR REPLACE FUNCTION public.get_lesson(p_slug text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_lesson public.lessons%ROWTYPE;
  v_locked boolean;
  v_quiz jsonb := '[]'::jsonb;
  v_progress jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;

  SELECT * INTO v_lesson FROM public.lessons WHERE slug = p_slug AND is_published;
  IF NOT FOUND THEN RETURN NULL; END IF;

  v_locked := private.plan_rank(v_lesson.required_plan)
    > private.plan_rank(public.get_student_access_status(v_uid)->>'tier');

  IF NOT v_locked THEN
    -- The answer and explanation are left out on purpose.
    SELECT COALESCE(jsonb_agg(jsonb_build_object('prompt', q.item->'prompt', 'options', q.item->'options')
                              ORDER BY q.ord), '[]'::jsonb)
      INTO v_quiz
      FROM public.lesson_quizzes lq
      CROSS JOIN LATERAL jsonb_array_elements(lq.questions) WITH ORDINALITY AS q(item, ord)
      WHERE lq.lesson_id = v_lesson.id;
  END IF;

  SELECT jsonb_build_object('attempts', p.attempts, 'best_score', p.best_score, 'completed_at', p.completed_at)
    INTO v_progress
    FROM public.user_lesson_progress p
    WHERE p.user_id = v_uid AND p.lesson_id = v_lesson.id;

  RETURN jsonb_build_object(
    'id', v_lesson.id, 'slug', v_lesson.slug, 'exam_type', v_lesson.exam_type, 'track', v_lesson.track,
    'domain', v_lesson.domain, 'title', v_lesson.title, 'summary', v_lesson.summary,
    'order_index', v_lesson.order_index, 'required_plan', v_lesson.required_plan,
    'reading_minutes', v_lesson.reading_minutes, 'outline', to_jsonb(v_lesson.outline),
    'locked', v_locked,
    'content_markdown', CASE WHEN v_locked THEN NULL ELSE v_lesson.content_markdown END,
    'quiz', v_quiz, 'progress', v_progress
  );
END;
$$;
REVOKE ALL ON FUNCTION public.get_lesson(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_lesson(text) TO authenticated;

-- ============================================================================
-- 4. MASTERY CHECK: 4 of 5 completes the lesson and pays XP once
-- ============================================================================
CREATE OR REPLACE FUNCTION public.submit_lesson_quiz(p_lesson_id uuid, p_answers integer[])
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  c_pass_score constant integer := 4;
  c_xp constant integer := 40;
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_required text;
  v_questions jsonb;
  v_score integer;
  v_passed boolean;
  v_row public.user_lesson_progress%ROWTYPE;
  v_xp integer := 0;
  v_reveal boolean;
  v_results jsonb;
BEGIN
  IF v_uid IS NULL OR NOT private.has_role('student') THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_answers IS NULL OR cardinality(p_answers) <> 5 OR array_ndims(p_answers) <> 1
     OR array_position(p_answers, NULL) IS NOT NULL
     OR 0 > ANY (p_answers) OR 3 < ANY (p_answers) THEN
    RAISE EXCEPTION 'Answer all five questions';
  END IF;

  SELECT l.required_plan, lq.questions INTO v_required, v_questions
    FROM public.lessons l JOIN public.lesson_quizzes lq ON lq.lesson_id = l.id
    WHERE l.id = p_lesson_id AND l.is_published;
  IF NOT FOUND THEN RAISE EXCEPTION 'Lesson not found'; END IF;
  IF private.plan_rank(v_required) > private.plan_rank(public.get_student_access_status(v_uid)->>'tier') THEN
    RAISE EXCEPTION '%', CASE WHEN v_required = 'max' THEN 'MAX_ACCESS_REQUIRED' ELSE 'PRO_ACCESS_REQUIRED' END;
  END IF;

  SELECT count(*) INTO v_score
    FROM jsonb_array_elements(v_questions) WITH ORDINALITY AS q(item, ord)
    WHERE (q.item->>'answer')::integer = p_answers[q.ord::integer];
  v_passed := v_score >= c_pass_score;

  INSERT INTO public.user_lesson_progress(user_id, lesson_id) VALUES (v_uid, p_lesson_id)
    ON CONFLICT (user_id, lesson_id) DO NOTHING;
  -- The row lock makes two submissions at once pay XP a single time.
  SELECT * INTO v_row FROM public.user_lesson_progress
    WHERE user_id = v_uid AND lesson_id = p_lesson_id FOR UPDATE;

  IF v_passed AND v_row.completed_at IS NULL THEN v_xp := c_xp; END IF;
  -- Keys stay hidden until the student passes or has made three real attempts.
  v_reveal := v_passed OR v_row.completed_at IS NOT NULL OR v_row.attempts + 1 >= 3;

  UPDATE public.user_lesson_progress SET
    attempts = v_row.attempts + 1,
    last_score = v_score,
    best_score = GREATEST(v_row.best_score, v_score),
    xp_awarded = v_row.xp_awarded + v_xp,
    completed_at = CASE WHEN v_passed THEN COALESCE(v_row.completed_at, now()) ELSE v_row.completed_at END,
    updated_at = now()
  WHERE user_id = v_uid AND lesson_id = p_lesson_id;

  IF v_xp > 0 THEN
    UPDATE public.profiles SET
      xp = xp + v_xp,
      streak_days = CASE
        WHEN last_active_date = v_today THEN streak_days
        WHEN last_active_date = v_today - 1 THEN streak_days + 1
        ELSE 1
      END,
      last_active_date = v_today
    WHERE id = v_uid;
  END IF;

  SELECT jsonb_agg(jsonb_build_object(
      'is_correct', (q.item->>'answer')::integer = p_answers[q.ord::integer],
      'answer', CASE WHEN v_reveal OR (q.item->>'answer')::integer = p_answers[q.ord::integer]
                     THEN q.item->'answer' END,
      'explanation', CASE WHEN v_reveal OR (q.item->>'answer')::integer = p_answers[q.ord::integer]
                          THEN q.item->'explanation' END
    ) ORDER BY q.ord)
    INTO v_results
    FROM jsonb_array_elements(v_questions) WITH ORDINALITY AS q(item, ord);

  RETURN jsonb_build_object('score', v_score, 'passed', v_passed, 'xp_awarded', v_xp,
    'completed', v_passed OR v_row.completed_at IS NOT NULL, 'attempts', v_row.attempts + 1, 'results', v_results);
END;
$$;
REVOKE ALL ON FUNCTION public.submit_lesson_quiz(uuid, integer[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_lesson_quiz(uuid, integer[]) TO authenticated;

COMMIT;
