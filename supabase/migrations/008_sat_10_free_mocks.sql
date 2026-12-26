-- =============================================================================
-- Migration 008: Expand Free Digital SAT Mock Tier to First 10 Full Mocks
-- Preserves existing mocks & user attempts; #1-#10 (plus Mini Mock) are free,
-- #11+ require Student Pro / All-Access or B2B Class membership.
-- =============================================================================

UPDATE public.mock_exams
SET is_free = (sort_order <= 10);
