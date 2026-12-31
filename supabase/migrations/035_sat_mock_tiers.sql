-- ============================================================================
-- 035: Mock tiers for the 12 full mocks from the question bank
-- #1-#3 free, #4-#8 Pro, #9-#12 Max (Elite). Later mocks: #13-#35 Pro, #36 and up Max.
-- Run supabase/seeds/original_math.sql before and supabase/seeds/sat_full_mocks.sql after this file.
-- Safe to run more than once.
-- ============================================================================
BEGIN;

CREATE OR REPLACE FUNCTION private.set_mock_required_plan()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.required_plan := CASE
    WHEN NEW.sort_order <= 3 THEN 'free'
    WHEN NEW.sort_order BETWEEN 9 AND 12 OR NEW.sort_order >= 36 THEN 'max'
    ELSE 'pro'
  END;
  NEW.is_free := NEW.required_plan = 'free';
  NEW.difficulty_tier := CASE
    WHEN NEW.sort_order BETWEEN 9 AND 12 OR NEW.sort_order >= 36 THEN 'elite'
    WHEN NEW.sort_order BETWEEN 5 AND 8 OR NEW.sort_order >= 21 THEN 'hard'
    ELSE 'standard'
  END;
  IF TG_TABLE_NAME = 'mock_exams' THEN
    NEW.target_score_label := CASE NEW.difficulty_tier
      WHEN 'standard' THEN '1200–1380' WHEN 'hard' THEN '1380–1520' ELSE '1520–1600 Elite Hard' END;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.set_mock_required_plan() FROM PUBLIC, anon, authenticated;

UPDATE public.mock_exams SET sort_order = sort_order;

COMMIT;
