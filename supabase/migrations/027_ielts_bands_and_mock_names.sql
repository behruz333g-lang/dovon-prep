-- ============================================================================
-- Migration 027 (safe to run again)
--   1. Recalculate IELTS mocks completed before migration 025. They used the
--      wrong raw-to-band formula. Their essays and recordings were not linked
--      to the attempt, so the overall band covers Listening and Reading only.
--   2. Stop calling our own SAT mocks "Official"
-- ============================================================================

BEGIN;

WITH counts AS (
  SELECT a.id,
         cardinality(m.listening_question_ids) AS l_total,
         cardinality(m.reading_question_ids) AS r_total,
         count(*) FILTER (WHERE u.is_correct AND u.exam_question_id = ANY(m.listening_question_ids))::integer AS l_correct,
         count(*) FILTER (WHERE u.is_correct AND u.exam_question_id = ANY(m.reading_question_ids))::integer AS r_correct
  FROM public.multi_exam_attempts a
  JOIN public.multi_exam_mocks m ON m.id = a.mock_id
  JOIN public.exam_user_answers u ON u.multi_exam_attempt_id = a.id
  WHERE a.status = 'completed'
    AND a.exam_type = 'ielts'
    AND a.section_started_json = '{}'::jsonb  -- never opened under the new rules
  GROUP BY a.id, m.id
), bands AS (
  SELECT id,
         private.ielts_raw_to_band(l_correct, l_total) AS l,
         private.ielts_raw_to_band(r_correct, r_total) AS r
  FROM counts
), overall AS (
  SELECT id, l, r, round((l + r) / 2.0 * 2) / 2 AS ov FROM bands
)
UPDATE public.multi_exam_attempts a
SET listening_score = o.l,
    reading_score = o.r,
    writing_score = NULL,
    speaking_score = NULL,
    overall_score = o.ov,
    cefr_level = CASE
      WHEN o.ov >= 8.5 THEN 'C2' WHEN o.ov >= 7.0 THEN 'C1'
      WHEN o.ov >= 5.5 THEN 'B2' WHEN o.ov >= 4.0 THEN 'B1' ELSE 'A2' END
FROM overall o
WHERE a.id = o.id;

UPDATE public.mock_exams
SET description = replace(description,
  'Official Digital SAT Adaptive Practice Test',
  'Full-length adaptive practice test for the Digital SAT')
WHERE description LIKE '%Official Digital SAT Adaptive Practice Test%';

COMMIT;
