-- =============================================================================
-- Migration 011: IELTS 30 Mocks, Grouped Passages & 20-Unit Thematic Vocabulary
-- Idempotent migration preserving all existing SAT, IELTS, Multilevel & LMS data.
-- =============================================================================

-- 1. Extend vocabulary_bank for 20-unit Collins-style IELTS vocabulary
ALTER TABLE public.vocabulary_bank
  ADD COLUMN IF NOT EXISTS unit_number integer,
  ADD COLUMN IF NOT EXISTS topic_unit text,
  ADD COLUMN IF NOT EXISTS collocations text[] NOT NULL DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS band_level text;

DO $$
DECLARE c record;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'vocabulary_bank_unit_number_check') THEN
    ALTER TABLE public.vocabulary_bank
      ADD CONSTRAINT vocabulary_bank_unit_number_check CHECK (unit_number IS NULL OR unit_number BETWEEN 1 AND 20);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'vocabulary_bank_band_level_check') THEN
    ALTER TABLE public.vocabulary_bank
      ADD CONSTRAINT vocabulary_bank_band_level_check CHECK (band_level IS NULL OR band_level IN ('band_6_7', 'band_7_8', 'band_8_9'));
  END IF;

  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.vocabulary_bank'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%part_of_speech%'
  LOOP
    EXECUTE format('ALTER TABLE public.vocabulary_bank DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;

  ALTER TABLE public.vocabulary_bank
    ADD CONSTRAINT vocabulary_bank_part_of_speech_check
    CHECK (part_of_speech IN (
      'noun', 'verb', 'adjective', 'adverb',
      'phrase', 'idiom', 'phrasal_verb', 'discourse_marker', 'preposition', 'conjunction'
    ));

  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.vocabulary_bank'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%source_tag%'
  LOOP
    EXECUTE format('ALTER TABLE public.vocabulary_bank DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;

  ALTER TABLE public.vocabulary_bank
    ADD CONSTRAINT vocabulary_bank_source_tag_check
    CHECK (source_tag IN ('user_650', 'sat_core_high', 'sat_rare_elite', 'ielts_collins_20'));
END $$;

CREATE INDEX IF NOT EXISTS idx_vocabulary_bank_exam_unit
  ON public.vocabulary_bank (exam_type, unit_number);

-- 2. Extend exam_questions for grouped Reading passages & Listening parts
ALTER TABLE public.exam_questions
  ADD COLUMN IF NOT EXISTS passage_group_id text,
  ADD COLUMN IF NOT EXISTS passage_title text;

CREATE INDEX IF NOT EXISTS idx_exam_questions_passage_group
  ON public.exam_questions (exam_type, skill, passage_group_id)
  WHERE passage_group_id IS NOT NULL;
