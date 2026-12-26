-- =============================================================================
-- Migration 009: Official SAT Vocabulary Bank & User Mastery Progress
-- Preserves existing saved_words, SAT, IELTS, Multilevel & Teacher LMS schemas.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.vocabulary_bank (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL DEFAULT 'sat' CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  word text NOT NULL,
  part_of_speech text NOT NULL CHECK (part_of_speech IN ('noun', 'verb', 'adjective', 'adverb')),
  frequency_tier text NOT NULL CHECK (frequency_tier IN ('high_frequency', 'medium_frequency', 'rare_elite')),
  definition text NOT NULL,
  uzbek_translation text NOT NULL,
  russian_translation text,
  context_sentence text NOT NULL,
  synonyms text[] NOT NULL DEFAULT '{}',
  antonyms text[] NOT NULL DEFAULT '{}',
  source_tag text NOT NULL DEFAULT 'user_650' CHECK (source_tag IN ('user_650', 'sat_core_high', 'sat_rare_elite')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_vocabulary_bank_exam_word
  ON public.vocabulary_bank (exam_type, lower(word));

CREATE INDEX IF NOT EXISTS idx_vocabulary_bank_exam_tier
  ON public.vocabulary_bank (exam_type, frequency_tier);

CREATE INDEX IF NOT EXISTS idx_vocabulary_bank_exam_word_lookup
  ON public.vocabulary_bank (exam_type, lower(word));

CREATE TABLE IF NOT EXISTS public.user_vocab_progress (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  vocab_id uuid NOT NULL REFERENCES public.vocabulary_bank(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'learning', 'mastered')),
  times_reviewed int NOT NULL DEFAULT 0,
  last_reviewed_at timestamptz,
  PRIMARY KEY (user_id, vocab_id)
);

CREATE INDEX IF NOT EXISTS idx_user_vocab_progress_user_status
  ON public.user_vocab_progress (user_id, status);

-- =============================================================================
-- Row Level Security & Grants
-- =============================================================================

ALTER TABLE public.vocabulary_bank ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_vocab_progress ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.vocabulary_bank FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.vocabulary_bank TO authenticated;

REVOKE ALL ON public.user_vocab_progress FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.user_vocab_progress TO authenticated;

DROP POLICY IF EXISTS "vocabulary_bank_select_authenticated" ON public.vocabulary_bank;
CREATE POLICY "vocabulary_bank_select_authenticated"
  ON public.vocabulary_bank
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "vocabulary_bank_admin_manage" ON public.vocabulary_bank;
CREATE POLICY "vocabulary_bank_admin_manage"
  ON public.vocabulary_bank
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

DROP POLICY IF EXISTS "user_vocab_progress_select_own" ON public.user_vocab_progress;
CREATE POLICY "user_vocab_progress_select_own"
  ON public.user_vocab_progress
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "user_vocab_progress_insert_own" ON public.user_vocab_progress;
CREATE POLICY "user_vocab_progress_insert_own"
  ON public.user_vocab_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "user_vocab_progress_update_own" ON public.user_vocab_progress;
CREATE POLICY "user_vocab_progress_update_own"
  ON public.user_vocab_progress
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- =============================================================================
-- SECURITY DEFINER RPCs: Vocab Review & Quiz XP + Tashkent Streak
-- =============================================================================

CREATE OR REPLACE FUNCTION public.record_vocab_review(
  p_vocab_id uuid,
  p_status text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_prev_status text;
  v_times_reviewed int;
  v_award int := 0;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  IF p_status NOT IN ('new', 'learning', 'mastered') THEN
    RAISE EXCEPTION 'Invalid status: %', p_status USING ERRCODE = '22023';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.vocabulary_bank WHERE id = p_vocab_id) THEN
    RAISE EXCEPTION 'Vocabulary entry not found' USING ERRCODE = 'P0002';
  END IF;

  SELECT status INTO v_prev_status
  FROM public.user_vocab_progress
  WHERE user_id = v_user_id AND vocab_id = p_vocab_id;

  INSERT INTO public.user_vocab_progress (user_id, vocab_id, status, times_reviewed, last_reviewed_at)
  VALUES (v_user_id, p_vocab_id, p_status, 1, now())
  ON CONFLICT (user_id, vocab_id) DO UPDATE SET
    status = EXCLUDED.status,
    times_reviewed = public.user_vocab_progress.times_reviewed + 1,
    last_reviewed_at = now()
  RETURNING times_reviewed INTO v_times_reviewed;

  IF p_status = 'mastered' AND COALESCE(v_prev_status, 'new') <> 'mastered' THEN
    v_award := 5;
  END IF;

  UPDATE public.profiles
  SET
    xp = xp + v_award,
    streak_days = CASE
      WHEN last_active_date = v_today THEN streak_days
      WHEN last_active_date = v_today - 1 THEN streak_days + 1
      ELSE 1
    END,
    last_active_date = v_today
  WHERE id = v_user_id;

  RETURN jsonb_build_object(
    'status', p_status,
    'times_reviewed', v_times_reviewed,
    'xp_awarded', v_award
  );
END;
$$;

REVOKE ALL ON FUNCTION public.record_vocab_review(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_vocab_review(uuid, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.record_vocab_quiz_completion(
  p_correct_count int
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_clamped int := LEAST(GREATEST(COALESCE(p_correct_count, 0), 0), 20);
  v_award int := LEAST(GREATEST(COALESCE(p_correct_count, 0), 0), 20) * 5;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING ERRCODE = '42501';
  END IF;

  UPDATE public.profiles
  SET
    xp = xp + v_award,
    streak_days = CASE
      WHEN last_active_date = v_today THEN streak_days
      WHEN last_active_date = v_today - 1 THEN streak_days + 1
      ELSE 1
    END,
    last_active_date = v_today
  WHERE id = v_user_id;

  RETURN jsonb_build_object(
    'correct_count', v_clamped,
    'xp_awarded', v_award
  );
END;
$$;

REVOKE ALL ON FUNCTION public.record_vocab_quiz_completion(int) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.record_vocab_quiz_completion(int) TO authenticated;
