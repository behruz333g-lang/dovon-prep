-- =============================================================================
-- Migration 012: Multilevel (CEFR / BBA) 30 Mocks, Visual Maps, TFNI & 20-Unit Vocab
-- Idempotent migration preserving all existing SAT, IELTS, Multilevel & LMS data.
-- =============================================================================

-- 1. Extend vocabulary_bank with cefr_level and multilevel_cefr_20 source_tag
ALTER TABLE public.vocabulary_bank
  ADD COLUMN IF NOT EXISTS cefr_level text;

DO $$
DECLARE c record;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'vocabulary_bank_cefr_level_check') THEN
    ALTER TABLE public.vocabulary_bank
      ADD CONSTRAINT vocabulary_bank_cefr_level_check
      CHECK (cefr_level IS NULL OR cefr_level IN ('B1', 'B2', 'C1'));
  END IF;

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
    CHECK (source_tag IN ('user_650', 'sat_core_high', 'sat_rare_elite', 'ielts_collins_20', 'multilevel_cefr_20'));
END $$;

CREATE INDEX IF NOT EXISTS idx_vocabulary_bank_exam_cefr_unit
  ON public.vocabulary_bank (exam_type, cefr_level, unit_number);

-- 2. Extend exam_questions with visual_map_json and tfni question_type
ALTER TABLE public.exam_questions
  ADD COLUMN IF NOT EXISTS visual_map_json jsonb;

DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.exam_questions'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%question_type%'
  LOOP
    EXECUTE format('ALTER TABLE public.exam_questions DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;

  ALTER TABLE public.exam_questions
    ADD CONSTRAINT exam_questions_question_type_check
    CHECK (question_type IN ('mcq', 'tfng', 'tfni', 'gap_fill', 'matching'));
END $$;

-- 3. Extend speaking_prompts with part_data_json for Part 1.2 dual scenes & Part 3 Pros/Cons
ALTER TABLE public.speaking_prompts
  ADD COLUMN IF NOT EXISTS part_data_json jsonb;
