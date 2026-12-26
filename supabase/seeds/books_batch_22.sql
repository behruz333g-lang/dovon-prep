-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 22 (3 questions)
-- Range: 00000000-0000-4000-c001-0000000002e0 .. 00000000-0000-4000-c001-0000000002e2
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000002e0$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right circular cone-shaped container, with its vertex at the
top and base radius 3, is initially full of water. Its flexible base
is stretched downward into a hemisphere of radius 3. No
water is lost, and all the water fills the hemisphere exactly,
leaving the conical part empty. What was the initial water
depth?$seed$,
  $seed${"A":"9","B":"8","C":"7","D":"6"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (6) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 6, whereas distractors like A) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002e1$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A triangular pyramid has base side lengths 6, 6, and 8. Each of
its three lateral edges has length 9. What is the volume of the
pyramid?$seed$,
  $seed${"A":"24","B":"47","C":"49","D":"48"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (48) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 48, whereas distractors like A) 24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002e2$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right circular cylinder has radius 10 and height 35. A
segment of length 37 joins a point on the circumference of one
base to a point on the circumference of the other base. What is
the distance between the line containing this segment and the
axis of the cylinder?$seed$,
  $seed${"A":"10","B":"7","C":"9","D":"8"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (8) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 8, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
