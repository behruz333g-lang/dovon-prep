-- Drill questions for the Orbis 1500+ library. Built by scripts/populate_book_drills.py. Run after books_orbis.sql.
DO $drills$
DECLARE v_ch uuid; v_short text;
BEGIN
  DELETE FROM public.sat_book_chapter_questions WHERE chapter_id IN (
    SELECT c.id FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug IN ('math-volume-1', 'math-volume-2', 'english-volume-1', 'english-volume-2', 'essential-lexicon'));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'linear-equations-and-word-problems';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'linear-equations-and-word-problems')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(linear equations in one|^linear equations$|interpreting linear|isolating|linear modeling|linear inequalit)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(linear equations in one|^linear equations$|interpreting linear|isolating|linear modeling|linear inequalit)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'linear-equations-and-word-problems') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Algebra') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'linear-equations-and-word-problems') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'systems-and-parameter-traps';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'systems-and-parameter-traps')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(system|infinitely many|intersection of lines)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(system|infinitely many|intersection of lines)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'systems-and-parameter-traps') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Algebra') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'systems-and-parameter-traps') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'linear-functions-and-transformations';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'linear-functions-and-transformations')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(linear function|function transformation|function composition|^functions$|inverse function)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(linear function|function transformation|function composition|^functions$|inverse function)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'linear-functions-and-transformations') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Algebra') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'linear-functions-and-transformations') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'ratios-rates-and-percentages';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'ratios-rates-and-percentages')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(ratio|rate|percent|unit|proportion|density)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(ratio|rate|percent|unit|proportion|density)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'ratios-rates-and-percentages') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Problem-Solving and Data Analysis') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'ratios-rates-and-percentages') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'scatterplots-models-and-data-tables';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'scatterplots-models-and-data-tables')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(two-variable|scatter|probability|conditional|table|model)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(two-variable|scatter|probability|conditional|table|model)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'scatterplots-models-and-data-tables') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Problem-Solving and Data Analysis') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'scatterplots-models-and-data-tables') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'statistics-and-sampling';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'statistics-and-sampling')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(inference from sample|evaluating statistical|statistic|mean|median|deviation|margin|distribution|one-variable)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(inference from sample|evaluating statistical|statistic|mean|median|deviation|margin|distribution|one-variable)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'statistics-and-sampling') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Problem-Solving and Data Analysis') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'statistics-and-sampling') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'quadratics-deep-dive';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'quadratics-deep-dive')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(quadratic|factoring|vertex)' OR q.question_text ~* '(parabola|quadratic)')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(quadratic|factoring|vertex)' OR q.question_text ~* '(parabola|quadratic)')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'quadratics-deep-dive') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Advanced Math') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'quadratics-deep-dive') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'discriminant-and-nonlinear-systems';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'discriminant-and-nonlinear-systems')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(discriminant|nonlinear equations|nonlinear system)' OR q.question_text ~* 'exactly one (real )?solution')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(discriminant|nonlinear equations|nonlinear system)' OR q.question_text ~* 'exactly one (real )?solution')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'discriminant-and-nonlinear-systems') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Advanced Math') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'discriminant-and-nonlinear-systems') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'polynomials-rational-and-radical-equations';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'polynomials-rational-and-radical-equations')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(polynomial|rational|radical|equivalent expressions|extraneous|remainder|higher-degree)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(polynomial|rational|radical|equivalent expressions|extraneous|remainder|higher-degree)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'polynomials-rational-and-radical-equations') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Advanced Math') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'polynomials-rational-and-radical-equations') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'exponentials-growth-and-decay';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'exponentials-growth-and-decay')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* 'exponent' OR q.question_text ~* '(half-life|doubles|decay|growth factor)')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* 'exponent' OR q.question_text ~* '(half-life|doubles|decay|growth factor)')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'exponentials-growth-and-decay') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Advanced Math') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'exponentials-growth-and-decay') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'triangles-similarity-and-scaling';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'triangles-similarity-and-scaling')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(triangle|lines, angles|angle|similar|congruen|area and volume|volume|area|perimeter)' AND q.skill !~* '(trig|right tri)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(triangle|lines, angles|angle|similar|congruen|area and volume|volume|area|perimeter)' AND q.skill !~* '(trig|right tri)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'triangles-similarity-and-scaling') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Geometry and Trigonometry') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'triangles-similarity-and-scaling') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'circles-and-coordinate-geometry';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'circles-and-coordinate-geometry')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(circle|arc|sector|radian|coordinate)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(circle|arc|sector|radian|coordinate)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'circles-and-coordinate-geometry') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Geometry and Trigonometry') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'circles-and-coordinate-geometry') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'trigonometry-and-complementary-angles';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'trigonometry-and-complementary-angles')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(trig|right tri|radian)' OR q.question_text ~* '\y(sin|cos|tan)\y')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND (q.skill ~* '(trig|right tri|radian)' OR q.question_text ~* '\y(sin|cos|tan)\y')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'trigonometry-and-complementary-angles') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Geometry and Trigonometry') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'trigonometry-and-complementary-angles') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'sentence-boundaries';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'sentence-boundaries')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Boundaries' AND q.options_json::text ~ '[;:.]') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Boundaries' AND q.options_json::text ~ '[;:.]') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'sentence-boundaries') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Boundaries') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'sentence-boundaries') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'commas-modifiers-and-appositives';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'commas-modifiers-and-appositives')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Boundaries') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Boundaries') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'commas-modifiers-and-appositives') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Standard English Conventions') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'commas-modifiers-and-appositives') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'subject-verb-agreement';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'subject-verb-agreement')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(agree|singular|plural)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(agree|singular|plural)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'subject-verb-agreement') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'subject-verb-agreement') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'verb-tense-mood-and-parallelism';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'verb-tense-mood-and-parallelism')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(tense|parallel|perfect|would|finite|infinitive|participle)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(tense|parallel|perfect|would|finite|infinitive|participle)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'verb-tense-mood-and-parallelism') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'verb-tense-mood-and-parallelism') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'pronouns-possessives-and-modifiers';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'pronouns-possessives-and-modifiers')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(pronoun|possessive|modif|apostrophe|antecedent)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Form, Structure, and Sense' AND q.explanation ~* '(pronoun|possessive|modif|apostrophe|antecedent)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'pronouns-possessives-and-modifiers') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Standard English Conventions') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'pronouns-possessives-and-modifiers') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'transitions-contrast-and-concession';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'transitions-contrast-and-concession')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Transitions' AND q.options_json::text ~* '(however|nevertheless|nonetheless|still|by contrast|conversely|instead|rather|admittedly|granted)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Transitions' AND q.options_json::text ~* '(however|nevertheless|nonetheless|still|by contrast|conversely|instead|rather|admittedly|granted)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'transitions-contrast-and-concession') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Transitions') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'transitions-contrast-and-concession') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'transitions-cause-continuation-and-restatement';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'transitions-cause-continuation-and-restatement')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Transitions') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Transitions') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'transitions-cause-continuation-and-restatement') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Expression of Ideas') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'transitions-cause-continuation-and-restatement') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-1' AND c.slug = 'rhetorical-synthesis';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'rhetorical-synthesis')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Rhetorical Synthesis') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Rhetorical Synthesis') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'rhetorical-synthesis') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Expression of Ideas') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'rhetorical-synthesis') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'words-in-context';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'words-in-context')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'words-in-context') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Craft and Structure') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'words-in-context') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'text-structure-and-purpose';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'text-structure-and-purpose')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Text Structure and Purpose') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Text Structure and Purpose') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'text-structure-and-purpose') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Craft and Structure') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'text-structure-and-purpose') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'cross-text-connections';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'cross-text-connections')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Cross-Text Connections') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Cross-Text Connections') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'cross-text-connections') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Craft and Structure') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'cross-text-connections') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'central-ideas-and-details';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'central-ideas-and-details')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Central Ideas and Details') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Central Ideas and Details') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'central-ideas-and-details') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Information and Ideas') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'central-ideas-and-details') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'command-of-textual-evidence';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'command-of-textual-evidence')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Command of Evidence' AND coalesce(q.passage, '') !~ '\|') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Command of Evidence' AND coalesce(q.passage, '') !~ '\|') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'command-of-textual-evidence') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Information and Ideas') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'command-of-textual-evidence') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'command-of-quantitative-evidence';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'command-of-quantitative-evidence')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND (q.skill = 'Quantitative Evidence' OR (q.skill = 'Command of Evidence' AND coalesce(q.passage, '') ~ '\|'))) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND (q.skill = 'Quantitative Evidence' OR (q.skill = 'Command of Evidence' AND coalesce(q.passage, '') ~ '\|'))) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'command-of-quantitative-evidence') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Command of Evidence') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'command-of-quantitative-evidence') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'english-volume-2' AND c.slug = 'inferences-and-hard-module-two';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'inferences-and-hard-module-two')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Inferences') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Inferences') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'inferences-and-hard-module-two') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Information and Ideas') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'inferences-and-hard-module-two') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'academic-verbs-evidence-and-argument';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'academic-verbs-evidence-and-argument')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'academic-verbs-evidence-and-argument') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'academic-verbs-evidence-and-argument') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'academic-verbs-change-and-causation';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'academic-verbs-change-and-causation')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'academic-verbs-change-and-causation') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'academic-verbs-change-and-causation') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'certainty-evidence-and-ambiguity';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'certainty-evidence-and-ambiguity')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'certainty-evidence-and-ambiguity') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'certainty-evidence-and-ambiguity') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'change-time-scope-and-ubiquity';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'change-time-scope-and-ubiquity')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'change-time-scope-and-ubiquity') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'change-time-scope-and-ubiquity') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'agreement-conflict-attitude-and-tone';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'agreement-conflict-attitude-and-tone')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'agreement-conflict-attitude-and-tone') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'agreement-conflict-attitude-and-tone') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'near-synonym-nuance-matrix';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'near-synonym-nuance-matrix')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'near-synonym-nuance-matrix') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'near-synonym-nuance-matrix') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'latin-and-greek-roots';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'latin-and-greek-roots')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'latin-and-greek-roots') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'latin-and-greek-roots') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'the-digital-sat-math-system';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'the-digital-sat-math-system')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(system|intersection)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.skill ~* '(system|intersection)') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'the-digital-sat-math-system') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain = 'Algebra') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'the-digital-sat-math-system') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-1' AND c.slug = 'volume-one-mastery-checkpoint';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'volume-one-mastery-checkpoint')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain IN ('Algebra', 'Problem-Solving and Data Analysis') AND q.difficulty = 'hard') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain IN ('Algebra', 'Problem-Solving and Data Analysis') AND q.difficulty = 'hard') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'volume-one-mastery-checkpoint') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.domain IN ('Algebra', 'Problem-Solving and Data Analysis')) AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'volume-one-mastery-checkpoint') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'math-volume-2' AND c.slug = 'hard-module-two-and-grid-in-playbook';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'hard-module-two-and-grid-in-playbook')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.difficulty = 'hard' AND q.question_format = 'spr') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.difficulty = 'hard' AND q.question_format = 'spr') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'hard-module-two-and-grid-in-playbook') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'math' AND q.difficulty = 'hard') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'hard-module-two-and-grid-in-playbook') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = 'essential-lexicon' AND c.slug = 'master-lexicon-gauntlet';
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END AS slot,
      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || 'master-lexicon-gauntlet')) AS rn
    FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)) s
  WHERE s.rn <= 4;
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.skill = 'Words in Context') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'master-lexicon-gauntlet') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)
  SELECT v_ch, q.id, 0, CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END FROM public.questions q WHERE NOT q.mock_only AND q.created_by IS NULL AND (q.section = 'reading_writing' AND q.domain = 'Craft and Structure') AND NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)
  ORDER BY md5(q.id::text || 'master-lexicon-gauntlet') LIMIT GREATEST(0, 12 - (SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch));
  -- Easy first, then medium, then hard.
  UPDATE public.sat_book_chapter_questions t SET sort_order = r.rn FROM (
    SELECT x.id, row_number() OVER (PARTITION BY x.chapter_id ORDER BY
      CASE x.difficulty_slot WHEN 'foundation' THEN 1 WHEN 'exam_standard' THEN 2 ELSE 3 END, md5(x.question_id::text)) AS rn
    FROM public.sat_book_chapter_questions x) r WHERE r.id = t.id;
  SELECT string_agg(b.slug || '/' || c.slug || ' ' || coalesce(n.k, 0), ', ') INTO v_short
  FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id
  LEFT JOIN (SELECT chapter_id, count(*) AS k FROM public.sat_book_chapter_questions GROUP BY 1) n ON n.chapter_id = c.id
  WHERE b.slug IN ('math-volume-1', 'math-volume-2', 'english-volume-1', 'english-volume-2', 'essential-lexicon') AND coalesce(n.k, 0) < 10;
  IF v_short IS NOT NULL THEN
    RAISE EXCEPTION 'Chapters with fewer than 10 drill questions: %', v_short;
  END IF;
END $drills$;
