-- 041: Unified Digital SAT Question Bank.
-- * Every system question gets one of the 29 official skills (10 Reading & Writing, 19 Math)
--   inside the 8 official domains; the original label is kept in source_skill.
-- * New bank metadata: source_pool, required_plan (about 200 free questions), in_active_mock,
--   is_elite, is_active_in_bank and bank_difficulty (easy / medium / hard / elite).
-- * Mock spoiler protection: questions from a mock the student has not finished are hidden
--   from the bank by default, and never offered by the weakness drill.
-- * Server-side search, facets and set picking. List payloads never carry answers or
--   explanations, and Free accounts receive no question text for locked questions.
-- Idempotent: safe to run more than once.

-- 1. Canonical skills ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.canonical_sat_skill(p_domain text, p_skill text)
RETURNS text
LANGUAGE plpgsql IMMUTABLE SET search_path = '' AS $$
DECLARE s text := lower(COALESCE(p_skill, ''));
BEGIN
  CASE p_domain
  WHEN 'Craft and Structure' THEN
    IF s ~ 'cross' THEN RETURN 'Cross-Text Connections';
    ELSIF s ~ '(structure|purpose)' THEN RETURN 'Text Structure and Purpose';
    ELSE RETURN 'Words in Context'; END IF;
  WHEN 'Information and Ideas' THEN
    IF s ~ '(central|main idea|detail)' THEN RETURN 'Central Ideas and Details';
    ELSIF s ~ 'infer' THEN RETURN 'Inferences';
    ELSE RETURN 'Command of Evidence'; END IF;
  WHEN 'Standard English Conventions' THEN
    IF s ~ '(form|sense|agreement|tense|pronoun|modifier|plural|possess|verb)' THEN RETURN 'Form, Structure, and Sense';
    ELSE RETURN 'Boundaries'; END IF;
  WHEN 'Expression of Ideas' THEN
    IF s ~ 'transition' THEN RETURN 'Transitions';
    ELSE RETURN 'Rhetorical Synthesis'; END IF;
  WHEN 'Algebra' THEN
    IF s ~ 'inequalit' THEN RETURN 'Linear inequalities';
    ELSIF s ~ '(system|intersection|infinitely many)' THEN RETURN 'Systems of two linear equations';
    ELSIF s ~ 'two variables' THEN RETURN 'Linear equations in two variables';
    ELSIF s ~ '(function|slope|perpendicular|parallel|intercept|interpreting|model)' THEN RETURN 'Linear functions';
    ELSE RETURN 'Linear equations in one variable'; END IF;
  WHEN 'Advanced Math' THEN
    IF s ~ '(radical equation|exponential equation|rational equation)' THEN RETURN 'Nonlinear equations';
    ELSIF s ~ '(function|vertex|parabola|exponential|transformation|composition|inverse|intercepts|optimization|evaluation)' THEN RETURN 'Nonlinear functions';
    ELSIF s ~ '(expression|factor|exponent|radical|square root|distribut|polynomial|difference of squares|completing the square|isolat)' THEN RETURN 'Equivalent expressions';
    ELSE RETURN 'Nonlinear equations'; END IF;
  WHEN 'Problem-Solving and Data Analysis' THEN
    IF s ~ '(probab|two-way)' THEN RETURN 'Probability';
    ELSIF s ~ '(margin|inference|sampling|sample)' THEN RETURN 'Inference from sample statistics and margin of error';
    ELSIF s ~ '(evaluat|claim|experiment|observational)' THEN RETURN 'Evaluating statistical claims';
    ELSIF s ~ '(two-variable|best fit|scatter|exponential)' THEN RETURN 'Two-variable data: models and scatterplots';
    ELSIF s ~ 'percent' THEN RETURN 'Percentages';
    ELSIF s ~ '(speed|rate|ratio|unit|mixture|density|proportion)' THEN RETURN 'Ratios, rates, proportional relationships, and units';
    ELSE RETURN 'One-variable data'; END IF;
  WHEN 'Geometry and Trigonometry' THEN
    IF s ~ '(circle|arc|radian|sector|tangent)' THEN RETURN 'Circles';
    ELSIF s ~ '(trig|right tri|special right|pythag|complementary)' THEN RETURN 'Right triangles and trigonometry';
    ELSIF s ~ '(triang|angle|line|parallel|segment|coordinate)' THEN RETURN 'Lines, angles, and triangles';
    ELSE RETURN 'Area and volume'; END IF;
  ELSE
    RETURN p_skill;
  END CASE;
END $$;
REVOKE ALL ON FUNCTION private.canonical_sat_skill(text, text) FROM PUBLIC, anon, authenticated;

-- 2. Bank columns ---------------------------------------------------------------------------
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS source_skill text,
  ADD COLUMN IF NOT EXISTS source_pool text NOT NULL DEFAULT 'orbis_bank',
  ADD COLUMN IF NOT EXISTS required_plan text NOT NULL DEFAULT 'pro',
  ADD COLUMN IF NOT EXISTS in_active_mock boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_elite boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_active_in_bank boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS import_batch text;
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS bank_difficulty text
  GENERATED ALWAYS AS (CASE WHEN is_elite THEN 'elite' ELSE difficulty END) STORED;

-- Backfill the pools before the checks go on.
UPDATE public.questions SET source_pool = 'teacher' WHERE created_by IS NOT NULL AND source_pool <> 'teacher';
UPDATE public.questions SET source_pool = 'mock_exam'
  WHERE created_by IS NULL AND mock_only AND source_pool = 'orbis_bank';

-- Canonical skills, keeping the original label once.
UPDATE public.questions
  SET source_skill = COALESCE(source_skill, skill),
      skill = private.canonical_sat_skill(domain, skill)
  WHERE created_by IS NULL
    AND skill IS DISTINCT FROM private.canonical_sat_skill(domain, skill);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'questions_source_pool_check') THEN
    ALTER TABLE public.questions ADD CONSTRAINT questions_source_pool_check
      CHECK (source_pool IN ('orbis_bank', 'mock_exam', 'imported', 'teacher'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'questions_required_plan_check') THEN
    ALTER TABLE public.questions ADD CONSTRAINT questions_required_plan_check
      CHECK (required_plan IN ('free', 'pro'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'questions_official_taxonomy_check') THEN
    ALTER TABLE public.questions ADD CONSTRAINT questions_official_taxonomy_check CHECK (
      created_by IS NOT NULL OR (
        (section = 'reading_writing' AND domain IN ('Craft and Structure', 'Information and Ideas',
          'Standard English Conventions', 'Expression of Ideas')
         AND skill IN ('Words in Context', 'Text Structure and Purpose', 'Cross-Text Connections',
          'Central Ideas and Details', 'Command of Evidence', 'Inferences', 'Boundaries',
          'Form, Structure, and Sense', 'Transitions', 'Rhetorical Synthesis'))
        OR
        (section = 'math' AND domain IN ('Algebra', 'Advanced Math', 'Problem-Solving and Data Analysis',
          'Geometry and Trigonometry')
         AND skill IN ('Linear equations in one variable', 'Linear equations in two variables', 'Linear functions',
          'Systems of two linear equations', 'Linear inequalities', 'Equivalent expressions', 'Nonlinear equations',
          'Nonlinear functions', 'Ratios, rates, proportional relationships, and units', 'Percentages',
          'One-variable data', 'Two-variable data: models and scatterplots', 'Probability',
          'Inference from sample statistics and margin of error', 'Evaluating statistical claims',
          'Area and volume', 'Lines, angles, and triangles', 'Right triangles and trigonometry', 'Circles'))
      )) NOT VALID;
    ALTER TABLE public.questions VALIDATE CONSTRAINT questions_official_taxonomy_check;
  END IF;
END $$;

-- New system questions are filed under an official skill and the right pool automatically.
CREATE OR REPLACE FUNCTION private.normalize_bank_question()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.created_by IS NOT NULL THEN
    NEW.source_pool := 'teacher';
    NEW.required_plan := 'pro';
    RETURN NEW;
  END IF;
  IF NEW.skill IS DISTINCT FROM private.canonical_sat_skill(NEW.domain, NEW.skill) THEN
    NEW.source_skill := COALESCE(NEW.source_skill, NEW.skill);
    NEW.skill := private.canonical_sat_skill(NEW.domain, NEW.skill);
  END IF;
  IF NEW.mock_only AND NEW.source_pool = 'orbis_bank' THEN NEW.source_pool := 'mock_exam'; END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION private.normalize_bank_question() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS normalize_bank_question ON public.questions;
CREATE TRIGGER normalize_bank_question
  BEFORE INSERT OR UPDATE OF domain, skill, mock_only, created_by, source_pool ON public.questions
  FOR EACH ROW EXECUTE FUNCTION private.normalize_bank_question();

-- 3. Duplicates stay out of the bank (the same passage and stem filed twice) --------------------
UPDATE public.questions q SET is_active_in_bank = false
  WHERE q.created_by IS NULL AND NOT q.mock_only AND q.is_active_in_bank
    AND EXISTS (
      SELECT 1 FROM public.questions o
      WHERE o.created_by IS NULL AND NOT o.mock_only AND o.id < q.id
        AND lower(regexp_replace(COALESCE(o.passage, '') || o.question_text, '\s+', '', 'g'))
          = lower(regexp_replace(COALESCE(q.passage, '') || q.question_text, '\s+', '', 'g')));

-- 4. Mock flags -------------------------------------------------------------------------------
-- in_active_mock: used by a published mock. is_elite: a Module 2 hard question of a Max Elite mock.
CREATE OR REPLACE FUNCTION private.refresh_bank_mock_flags()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  WITH live AS (
    SELECT DISTINCT unnest(e.rw_m1_ids || e.rw_m2_easy_ids || e.rw_m2_hard_ids
                        || e.math_m1_ids || e.math_m2_easy_ids || e.math_m2_hard_ids) AS id
    FROM public.mock_exams e WHERE e.is_published
  ), elite AS (
    SELECT DISTINCT unnest(e.rw_m2_hard_ids || e.math_m2_hard_ids) AS id
    FROM public.mock_exams e WHERE e.is_published AND e.required_plan = 'max'
  )
  UPDATE public.questions q
    SET in_active_mock = (q.id IN (SELECT id FROM live)),
        is_elite = (q.id IN (SELECT id FROM elite) AND q.difficulty = 'hard')
    WHERE q.created_by IS NULL
      AND (q.in_active_mock IS DISTINCT FROM (q.id IN (SELECT id FROM live))
        OR q.is_elite IS DISTINCT FROM (q.id IN (SELECT id FROM elite) AND q.difficulty = 'hard'));
  RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION private.refresh_bank_mock_flags() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS refresh_bank_mock_flags ON public.mock_exams;
CREATE TRIGGER refresh_bank_mock_flags
  AFTER INSERT OR UPDATE OR DELETE ON public.mock_exams
  FOR EACH STATEMENT EXECUTE FUNCTION private.refresh_bank_mock_flags();
-- Run it once now: a statement-level trigger fires even when no row changes.
UPDATE public.mock_exams SET is_published = is_published WHERE false;

-- 5. The free preview set: chapter-1 book drills plus up to seven questions per skill ------------
-- Questions outside every mock come first, so the free preview never spoils a mock. Rows that are
-- already free keep their place: running it again only tops up skills that gained questions.
CREATE OR REPLACE FUNCTION private.top_up_free_bank(p_per_skill integer DEFAULT 7)
RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_count integer;
BEGIN
  UPDATE public.questions q SET required_plan = 'free'
    WHERE q.created_by IS NULL AND NOT q.mock_only AND q.is_active_in_bank AND q.required_plan <> 'free'
      AND q.id IN (SELECT l.question_id FROM public.sat_book_chapter_questions l
                   JOIN public.sat_book_chapters c ON c.id = l.chapter_id WHERE c.is_free_preview);
  WITH ranked AS (
    SELECT q.id, q.required_plan, row_number() OVER (PARTITION BY q.section, q.skill
             ORDER BY (q.required_plan = 'free') DESC, q.in_active_mock, (q.difficulty = 'hard'),
                      md5(q.id::text || 'orbis-free')) AS rn
    FROM public.questions q
    WHERE q.created_by IS NULL AND NOT q.mock_only AND q.is_active_in_bank
  )
  UPDATE public.questions q SET required_plan = 'free'
    FROM ranked r WHERE r.id = q.id AND r.rn <= p_per_skill AND r.required_plan <> 'free';
  SELECT count(*) INTO v_count FROM public.questions WHERE required_plan = 'free';
  RETURN v_count;
END $$;
REVOKE ALL ON FUNCTION private.top_up_free_bank(integer) FROM PUBLIC, anon, authenticated;
SELECT private.top_up_free_bank(7);

-- 6. Indexes ----------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_questions_bank_browse
  ON public.questions (section, domain, skill, bank_difficulty)
  WHERE created_by IS NULL AND is_active_in_bank;
CREATE INDEX IF NOT EXISTS idx_questions_bank_plan
  ON public.questions (required_plan, section)
  WHERE created_by IS NULL AND is_active_in_bank;
CREATE INDEX IF NOT EXISTS idx_questions_bank_pool
  ON public.questions (source_pool)
  WHERE created_by IS NULL;
CREATE INDEX IF NOT EXISTS idx_user_answers_user_latest
  ON public.user_answers (user_id, question_id, created_at DESC);

GRANT SELECT (source_pool, required_plan, in_active_mock, is_elite, is_active_in_bank, bank_difficulty)
  ON public.questions TO authenticated;

-- 7. Spoiler sets -----------------------------------------------------------------------------
-- Questions of published mocks the caller has not finished.
CREATE OR REPLACE FUNCTION private.my_mock_spoiler_ids()
RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT DISTINCT unnest(e.rw_m1_ids || e.rw_m2_easy_ids || e.rw_m2_hard_ids
                      || e.math_m1_ids || e.math_m2_easy_ids || e.math_m2_hard_ids)
    FROM public.mock_exams e
    WHERE e.is_published
      AND NOT EXISTS (SELECT 1 FROM public.mock_attempts a
        WHERE a.mock_exam_id = e.id AND a.user_id = auth.uid() AND a.status = 'completed')
$$;
REVOKE ALL ON FUNCTION private.my_mock_spoiler_ids() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.my_mock_spoiler_ids() TO authenticated;

-- What the caller may see in the bank, before the search filters.
CREATE OR REPLACE FUNCTION private.bank_base(p_hide_mock boolean, p_pool text)
RETURNS SETOF public.questions
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT q.* FROM public.questions q
  WHERE q.created_by IS NULL AND q.is_active_in_bank
    AND (NOT q.mock_only OR q.id IN (SELECT private.my_mock_content_ids(true)))
    AND (NOT COALESCE(p_hide_mock, true) OR q.id NOT IN (SELECT private.my_mock_spoiler_ids()))
    AND CASE COALESCE(p_pool, 'all')
      WHEN 'bank' THEN q.source_pool = 'orbis_bank'
      WHEN 'book' THEN EXISTS (SELECT 1 FROM public.sat_book_chapter_questions b WHERE b.question_id = q.id)
      WHEN 'mock' THEN q.id IN (SELECT private.my_mock_content_ids(true))
      WHEN 'imported' THEN q.source_pool = 'imported'
      ELSE true END
$$;
REVOKE ALL ON FUNCTION private.bank_base(boolean, text) FROM PUBLIC, anon, authenticated;

-- 8. Facets: counts per skill (with the caller's progress), difficulty and format ----------------
CREATE OR REPLACE FUNCTION public.question_bank_facets(p_hide_mock boolean DEFAULT true, p_pool text DEFAULT 'all')
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_uid uuid := auth.uid(); v_out jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING errcode = '42501'; END IF;
  WITH b AS (SELECT * FROM private.bank_base(p_hide_mock, p_pool)),
  ans AS (
    SELECT DISTINCT ON (a.question_id) a.question_id, a.is_correct
    FROM public.user_answers a WHERE a.user_id = v_uid
    ORDER BY a.question_id, a.created_at DESC
  )
  SELECT jsonb_build_object(
    'full_access', private.has_book_access(),
    'skills', COALESCE((SELECT jsonb_agg(jsonb_build_object('section', s.section, 'domain', s.domain,
        'skill', s.skill, 'n', s.n, 'free', s.free, 'done', s.done, 'correct', s.correct)
        ORDER BY s.section, s.domain, s.skill)
      FROM (SELECT b.section, b.domain, b.skill, count(*) AS n,
              count(*) FILTER (WHERE b.required_plan = 'free') AS free,
              count(a.question_id) AS done, count(*) FILTER (WHERE a.is_correct) AS correct
            FROM b LEFT JOIN ans a ON a.question_id = b.id GROUP BY 1, 2, 3) s), '[]'::jsonb),
    'difficulty', COALESCE((SELECT jsonb_agg(jsonb_build_object('section', d.section, 'value', d.v, 'n', d.n))
      FROM (SELECT b.section, b.bank_difficulty AS v, count(*) AS n FROM b GROUP BY 1, 2) d), '[]'::jsonb),
    'format', COALESCE((SELECT jsonb_agg(jsonb_build_object('section', f.section, 'value', f.v, 'n', f.n))
      FROM (SELECT b.section, b.question_format AS v, count(*) AS n FROM b GROUP BY 1, 2) f), '[]'::jsonb)
  ) INTO v_out;
  RETURN v_out;
END $$;
REVOKE ALL ON FUNCTION public.question_bank_facets(boolean, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.question_bank_facets(boolean, text) TO authenticated;

-- 9. Search (one page of 25) and set picking ----------------------------------------------------
CREATE OR REPLACE FUNCTION private.bank_filtered(
  p_section text, p_domains text[], p_skills text[], p_difficulties text[], p_format text,
  p_status text, p_pool text, p_search text, p_hide_mock boolean)
RETURNS TABLE (q public.questions, status text, in_book boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  WITH ans AS (
    SELECT DISTINCT ON (a.question_id) a.question_id, a.is_correct
    FROM public.user_answers a WHERE a.user_id = auth.uid()
    ORDER BY a.question_id, a.created_at DESC
  ), term AS (
    SELECT NULLIF(btrim(COALESCE(p_search, '')), '') AS t
  )
  SELECT b, CASE WHEN a.question_id IS NULL THEN 'unsolved' WHEN a.is_correct THEN 'correct' ELSE 'missed' END,
         EXISTS (SELECT 1 FROM public.sat_book_chapter_questions l WHERE l.question_id = b.id)
  FROM private.bank_base(p_hide_mock, p_pool) b
  LEFT JOIN ans a ON a.question_id = b.id
  CROSS JOIN term
  WHERE (p_section IS NULL OR b.section = p_section)
    AND ((COALESCE(cardinality(p_domains), 0) = 0 AND COALESCE(cardinality(p_skills), 0) = 0)
      OR b.domain = ANY(p_domains) OR b.skill = ANY(p_skills))
    AND (COALESCE(cardinality(p_difficulties), 0) = 0 OR b.bank_difficulty = ANY(p_difficulties))
    AND (p_format IS NULL OR b.question_format = p_format)
    AND (p_status IS NULL
      OR (p_status = 'unsolved' AND a.question_id IS NULL)
      OR (p_status = 'correct' AND a.is_correct)
      OR (p_status = 'missed' AND a.question_id IS NOT NULL AND NOT a.is_correct))
    AND (term.t IS NULL OR char_length(term.t) < 2
      OR strpos(lower(b.question_text || ' ' || COALESCE(b.passage, '') || ' ' || COALESCE(b.skill, '')),
                lower(left(term.t, 80))) > 0)
$$;
REVOKE ALL ON FUNCTION private.bank_filtered(text, text[], text[], text[], text, text, text, text, boolean)
  FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.bank_item(p_q public.questions, p_status text, p_in_book boolean, p_locked boolean)
RETURNS jsonb
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT jsonb_build_object(
    'id', p_q.id, 'section', p_q.section, 'domain', p_q.domain, 'skill', p_q.skill,
    'difficulty', p_q.bank_difficulty, 'format', p_q.question_format, 'status', p_status,
    'in_mock', p_q.in_active_mock, 'in_book', p_in_book, 'pool', p_q.source_pool,
    'free', p_q.required_plan = 'free', 'locked', p_locked)
  || CASE WHEN p_locked THEN '{}'::jsonb ELSE jsonb_build_object(
    'passage', p_q.passage, 'question_text', p_q.question_text,
    'options_json', p_q.options_json, 'is_math', p_q.is_math) END
$$;
REVOKE ALL ON FUNCTION private.bank_item(public.questions, text, boolean, boolean) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.question_bank_search(
  p_section text DEFAULT NULL, p_domains text[] DEFAULT NULL, p_skills text[] DEFAULT NULL,
  p_difficulties text[] DEFAULT NULL, p_format text DEFAULT NULL, p_status text DEFAULT NULL,
  p_pool text DEFAULT 'all', p_search text DEFAULT NULL, p_hide_mock boolean DEFAULT true,
  p_page integer DEFAULT 1, p_page_size integer DEFAULT 25)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_full boolean;
  v_size integer := LEAST(GREATEST(COALESCE(p_page_size, 25), 1), 50);
  v_page integer := GREATEST(COALESCE(p_page, 1), 1);
  v_total integer;
  v_items jsonb;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING errcode = '42501'; END IF;
  v_full := private.has_book_access();
  SELECT count(*) INTO v_total FROM private.bank_filtered(p_section, p_domains, p_skills, p_difficulties,
    p_format, p_status, p_pool, p_search, p_hide_mock);
  SELECT COALESCE(jsonb_agg(x.item ORDER BY x.ord), '[]'::jsonb) INTO v_items FROM (
    SELECT private.bank_item(f.q, f.status, f.in_book, NOT v_full AND (f.q).required_plan <> 'free') AS item,
           row_number() OVER (ORDER BY (NOT v_full AND (f.q).required_plan <> 'free'), (f.q).section, (f.q).domain,
             (f.q).skill, array_position(ARRAY['easy', 'medium', 'hard', 'elite'], (f.q).bank_difficulty), (f.q).id) AS ord
    FROM private.bank_filtered(p_section, p_domains, p_skills, p_difficulties,
      p_format, p_status, p_pool, p_search, p_hide_mock) f
    ORDER BY ord
    OFFSET (v_page - 1) * v_size LIMIT v_size) x;
  RETURN jsonb_build_object('total', v_total, 'page', v_page, 'page_size', v_size,
    'full_access', v_full, 'items', v_items);
END $$;
REVOKE ALL ON FUNCTION public.question_bank_search(text, text[], text[], text[], text, text, text, text, boolean, integer, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.question_bank_search(text, text[], text[], text[], text, text, text, text, boolean, integer, integer) TO authenticated;

-- A random practice set of questions the caller may open, unsolved ones first.
CREATE OR REPLACE FUNCTION public.question_bank_pick(
  p_section text DEFAULT NULL, p_domains text[] DEFAULT NULL, p_skills text[] DEFAULT NULL,
  p_difficulties text[] DEFAULT NULL, p_format text DEFAULT NULL, p_status text DEFAULT NULL,
  p_pool text DEFAULT 'all', p_search text DEFAULT NULL, p_hide_mock boolean DEFAULT true,
  p_count integer DEFAULT 10)
RETURNS jsonb
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_full boolean; v_items jsonb;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated' USING errcode = '42501'; END IF;
  v_full := private.has_book_access();
  SELECT COALESCE(jsonb_agg(x.item), '[]'::jsonb) INTO v_items FROM (
    SELECT private.bank_item(f.q, f.status, f.in_book, false) AS item
    FROM private.bank_filtered(p_section, p_domains, p_skills, p_difficulties,
      p_format, p_status, p_pool, p_search, p_hide_mock) f
    WHERE v_full OR (f.q).required_plan = 'free'
    ORDER BY (f.status <> 'unsolved'), random()
    LIMIT LEAST(GREATEST(COALESCE(p_count, 10), 1), 30)) x;
  RETURN v_items;
END $$;
REVOKE ALL ON FUNCTION public.question_bank_pick(text, text[], text[], text[], text, text, text, text, boolean, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.question_bank_pick(text, text[], text[], text[], text, text, text, text, boolean, integer) TO authenticated;

-- 10. The weakness drill never offers questions from a mock the student has not finished ----------
DO $$
DECLARE def text;
BEGIN
  SELECT pg_get_functiondef('public.get_student_weakness_profile'::regproc) INTO def;
  IF def NOT LIKE '%my_mock_spoiler_ids%' THEN
    def := replace(def, 'WHERE q.created_by IS NULL AND NOT mock_only',
      'WHERE q.created_by IS NULL AND NOT mock_only AND q.is_active_in_bank'
      || ' AND q.id NOT IN (SELECT private.my_mock_spoiler_ids())');
    EXECUTE def;
  END IF;
END $$;
