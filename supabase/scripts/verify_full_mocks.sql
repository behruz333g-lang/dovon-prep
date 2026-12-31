-- Proof that every published mock is complete. Read-only; run in the Supabase SQL editor.

-- 1. SAT: counts on both routes, and mocks that fall short (must be 0).
WITH m AS (
  SELECT title, cardinality(rw_m1_ids) + cardinality(rw_m2_easy_ids) AS rw_easy,
         cardinality(rw_m1_ids) + cardinality(rw_m2_hard_ids) AS rw_hard,
         cardinality(math_m1_ids) + cardinality(math_m2_easy_ids) AS math_easy,
         cardinality(math_m1_ids) + cardinality(math_m2_hard_ids) AS math_hard
  FROM public.mock_exams WHERE is_published)
SELECT count(*) AS published_sat_mocks,
       min(least(rw_easy, rw_hard)) AS min_rw, max(greatest(rw_easy, rw_hard)) AS max_rw,
       min(least(math_easy, math_hard)) AS min_math, max(greatest(math_easy, math_hard)) AS max_math,
       count(*) FILTER (WHERE least(rw_easy, rw_hard) + least(math_easy, math_hard) < 98) AS mocks_under_98
FROM m;

-- 2. SAT: questions used more than once, by id and by wording (both must be 0).
WITH u AS (
  SELECT unnest(rw_m1_ids || rw_m2_easy_ids || rw_m2_hard_ids || math_m1_ids || math_m2_easy_ids || math_m2_hard_ids) AS id
  FROM public.mock_exams WHERE is_published)
SELECT count(*) AS slots, count(*) - count(DISTINCT u.id) AS repeated_ids,
       count(*) - count(DISTINCT private.content_fingerprint(q.passage, q.question_text)) AS repeated_wordings,
       count(*) FILTER (WHERE q.id IS NULL) AS missing_questions
FROM u LEFT JOIN public.questions q ON q.id = u.id;

-- 3. IELTS: counts of published mocks, and stubs (must be 0).
SELECT count(*) AS published_ielts_mocks,
       min(cardinality(listening_question_ids)) AS min_listening, max(cardinality(listening_question_ids)) AS max_listening,
       min(cardinality(reading_question_ids)) AS min_reading, max(cardinality(reading_question_ids)) AS max_reading,
       min(cardinality(writing_prompt_ids)) AS min_writing, min(cardinality(speaking_prompt_ids)) AS min_speaking,
       count(*) FILTER (WHERE cardinality(listening_question_ids) < 40 OR cardinality(reading_question_ids) < 40) AS stubs
FROM public.multi_exam_mocks WHERE is_published AND exam_type = 'ielts';

-- 4. Every mock that is hidden, with the reason.
SELECT 'SAT' AS exam, title, COALESCE(private.sat_mock_fault(m), 'complete, not published') AS reason
FROM public.mock_exams m WHERE NOT is_published
UNION ALL
SELECT 'IELTS', title, COALESCE(private.ielts_mock_fault(m), 'complete, not published')
FROM public.multi_exam_mocks m WHERE NOT is_published
ORDER BY 1, 2;
