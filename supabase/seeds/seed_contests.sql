-- =============================================================================
-- Seed 9 Real Playable Contests (3 SAT, 3 IELTS, 3 Multilevel)
-- Pulls real verified question UUIDs directly from questions & exam_questions.
-- =============================================================================

INSERT INTO public.contests (
  id, exam_type, title, description, contest_type, question_source,
  question_ids, duration_minutes, starts_at, ends_at,
  xp_reward_first, xp_reward_participation, is_featured
)
VALUES
(
  'a1000000-0000-4000-8000-000000000001'::uuid,
  'sat',
  'Digital SAT Weekly Sprint #1',
  'Fast-paced 20-minute mixed Reading & Writing + Math sprint against peers across Uzbekistan.',
  'weekly_sprint',
  'sat_questions',
  ARRAY(
    (SELECT id FROM public.questions WHERE section = 'reading_writing' AND created_by IS NULL ORDER BY id LIMIT 8)
    UNION ALL
    (SELECT id FROM public.questions WHERE section = 'math' AND created_by IS NULL ORDER BY id LIMIT 8)
  )::uuid[],
  20,
  now() - interval '2 days',
  now() + interval '5 days',
  500,
  60,
  true
),
(
  'a1000000-0000-4000-8000-000000000002'::uuid,
  'sat',
  'SAT Hard Math Speedrun Challenge',
  '15 high-difficulty Algebra, Advanced Math, and Geometry problems under strict clock pressure.',
  'skill_challenge',
  'sat_questions',
  ARRAY(SELECT id FROM public.questions WHERE section = 'math' AND difficulty = 'hard' AND created_by IS NULL ORDER BY id LIMIT 15)::uuid[],
  20,
  now() - interval '1 day',
  now() + interval '10 days',
  400,
  50,
  false
),
(
  'a1000000-0000-4000-8000-000000000003'::uuid,
  'sat',
  'Digital SAT Monthly Olympiad',
  'Full 25-question monthly championship testing endurance, accuracy, and speed bonus.',
  'monthly_olympiad',
  'sat_questions',
  ARRAY(SELECT id FROM public.questions WHERE created_by IS NULL ORDER BY id DESC LIMIT 25)::uuid[],
  35,
  now() + interval '7 days',
  now() + interval '14 days',
  1000,
  100,
  true
),
(
  'a2000000-0000-4000-8000-000000000001'::uuid,
  'ielts',
  'IELTS Academic Weekly Sprint #1',
  '20-minute Reading & Listening precision challenge drawn from authentic Band 8–9 passages.',
  'weekly_sprint',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'ielts' AND skill = 'reading' AND created_by IS NULL ORDER BY id LIMIT 15)::uuid[],
  20,
  now() - interval '2 days',
  now() + interval '5 days',
  500,
  60,
  true
),
(
  'a2000000-0000-4000-8000-000000000002'::uuid,
  'ielts',
  'IELTS TFNG & Inference Master Challenge',
  '15 tricky True/False/Not Given and academic inference questions to sharpen Band 8+ accuracy.',
  'skill_challenge',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'ielts' AND skill = 'reading' AND question_type = 'tfng' AND created_by IS NULL ORDER BY id LIMIT 15)::uuid[],
  18,
  now() - interval '1 day',
  now() + interval '10 days',
  400,
  50,
  false
),
(
  'a2000000-0000-4000-8000-000000000003'::uuid,
  'ielts',
  'IELTS Academic Monthly Olympiad',
  '25-question Reading & Listening championship for top Uzbekistan IELTS contenders.',
  'monthly_olympiad',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'ielts' AND created_by IS NULL ORDER BY id DESC LIMIT 25)::uuid[],
  35,
  now() + interval '7 days',
  now() + interval '14 days',
  1000,
  100,
  true
),
(
  'a3000000-0000-4000-8000-000000000001'::uuid,
  'multilevel',
  'Multilevel (CEFR) Weekly Sprint #1',
  '18-question B1–C1 Reading & Listening sprint modeled on the official BBA/DTM format.',
  'weekly_sprint',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel' AND skill = 'reading' AND created_by IS NULL ORDER BY id LIMIT 18)::uuid[],
  20,
  now() - interval '2 days',
  now() + interval '5 days',
  500,
  60,
  true
),
(
  'a3000000-0000-4000-8000-000000000002'::uuid,
  'multilevel',
  'Multilevel Part 1–4 Blitz Challenge',
  '15 targeted Multilevel Reading Part 1–4 questions testing cloze, matching, and TFNI.',
  'skill_challenge',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel' AND skill = 'reading' AND part_number <= 4 AND created_by IS NULL ORDER BY id DESC LIMIT 15)::uuid[],
  18,
  now() - interval '1 day',
  now() + interval '10 days',
  400,
  50,
  false
),
(
  'a3000000-0000-4000-8000-000000000003'::uuid,
  'multilevel',
  'Multilevel CEFR Monthly Olympiad',
  '25-question national Multilevel championship across B1, B2, and C1 tasks.',
  'monthly_olympiad',
  'exam_questions',
  ARRAY(SELECT id FROM public.exam_questions WHERE exam_type = 'multilevel' AND created_by IS NULL ORDER BY id DESC LIMIT 25)::uuid[],
  35,
  now() + interval '7 days',
  now() + interval '14 days',
  1000,
  100,
  true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  question_ids = EXCLUDED.question_ids,
  starts_at = EXCLUDED.starts_at,
  ends_at = EXCLUDED.ends_at,
  is_featured = EXCLUDED.is_featured;
