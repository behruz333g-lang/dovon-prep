-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 19 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000277 .. 00000000-0000-4000-c001-000000000299
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000277$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$A circle in the xy-plane has its center at (-3, -4). Line k is
tangent to this circle at the point (-8, -5). What is the slope of
line k?$seed$,
  $seed${"A":"-5","B":"-1 5","C":"1 5","D":"5"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-5) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces -5, whereas distractors like B) -1 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000278$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$The equation $x^2 + y^2 - 10$ x + 8 y+ $c= 0$, where c is a constant,
defines a circle in the xy-plane. The circle is tangent to the line
$y= 3.$ What is c?$seed$,
  $seed${"A":"-49","B":"-8","C":"8","D":"90"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (-8) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces -8, whereas distractors like A) -49 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000279$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$Circle A: (x - 7)2 + (y- $p)^2$ = 21
Circle B: (x + 7)2 + (y- $p)^2$ = 21
In the given equations,p is a positive constant. Which
statement correctly compares the graphs of circles A and B in
the xy-plane?$seed$,
  $seed${"A":"Circle B is the reflection of circle A across the x-axis.","B":"Circle B is the reflection of circle A across the y-axis.","C":"Circle B is the translation of circle A 14 units up.","D":"Circle B is the translation of circle A 14 units to the right."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Circle B is the reflection of circle A across the y-axis.) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces Circle B is the reflection of circle A across the y-axis., whereas distractors like A) Circle B is the reflection of circle A across the x-axis. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$A circle in the xy-plane has its center at (-2, 2). Line tis
tangent to this circle at the point (7, -5). Which of the
following points also lies on line t?$seed$,
  $seed${"A":"$(0,\\frac{9}{7})$","B":"(5, 11)","C":"(14, 4)","D":"(16, 2)"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ((14, 4)) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces (14, 4), whereas distractors like A) $(0,\frac{9}{7})$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle in the xy-plane has its center at (-5, -6) and
intersects the line $y= a$ at exactly one point, where a is a
positive constant. Which equation defines this circle?$seed$,
  $seed${"A":"$(x - 5)2 + (y- 6)2 = (a - 6)2$","B":"$(x - 5)2 + (y- 6)2 = (a + 6)2$","C":"$(x + 5)2 + (y+ 6)2 = (a - 6)2$","D":"$(x + 5)2 + (y+ 6)2 = (a + 6)2$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(x + 5)2 + (y+ 6)2 = (a + 6)2$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x + 5)2 + (y+ 6)2 = (a + 6)2$, whereas distractors like A) $(x - 5)2 + (y- 6)2 = (a - 6)2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle in the xy-plane has its center at (9, -2). Line tis
tangent to this circle at the point (16,k), where k is a constant.
The slope of line tis 7. What is the value of k?
8$seed$,
  $seed${"A":"-10","B":"$-\\frac{65}{8}$","C":"$\\frac{33}{8}$","D":"6"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-10) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces -10, whereas distractors like B) $-\frac{65}{8}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$A circle in the xy-plane has its center at (-5, 3) and the point
(-9, 6) lies on the circle. Which equation represents this
circle?$seed$,
  $seed${"A":"$(x - 5)2 + (y+ 3)2 = 5$","B":"$(x + 5)2 + (y- 3)2 = 5$","C":"$(x - 5)2 + (y+ 3)2 = 25$","D":"$(x + 5)2 + (y- 3)2 = 25$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(x + 5)2 + (y- 3)2 = 25$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x + 5)2 + (y- 3)2 = 25$, whereas distractors like A) $(x - 5)2 + (y+ 3)2 = 5$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$Circle A has equation (x - 7)2 + (y+ 3)2 = 1. In the xy-plane,
circle B is obtained by translating circle A to the right 4 units.
Which equation represents circle B?$seed$,
  $seed${"A":"$(x - 7)2 + (y+ 7)2 = 1$","B":"$(x - 3)2 + (y+ 3)2 = 1$","C":"$(x - 11)2 + (y+ 3)2 = 1$","D":"$(x - 7)2 + (y- 1)2 = 1$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($(x - 11)2 + (y+ 3)2 = 1$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 11)2 + (y+ 3)2 = 1$, whereas distractors like A) $(x - 7)2 + (y+ 7)2 = 1$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000027f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$A circle in the xy-plane has center (-7, 2), and the point (1, -2)
lies on the circle. Which equation represents the circle?$seed$,
  $seed${"A":"$(x + 7)2 + (y- 2)2 = 80$","B":"$(x + 7)2 + (y- 2)2 = 36$","C":"$(x - 7)2 + (y+ 2)2 = 80$","D":"$(x - 7)2 + (y+ 2)2 = 36$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($(x + 7)2 + (y- 2)2 = 80$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x + 7)2 + (y- 2)2 = 80$, whereas distractors like B) $(x + 7)2 + (y- 2)2 = 36$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000280$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$Which of the following is a possible equation for a circle that is tangent to both the x-axis and the line $x = 4$?$seed$,
  $seed${"A":"$(x + 2)2 + (y+ 2)2 = 4$","B":"$(x + 2)2 + (y- 2)2 = 4$","C":"$(x - 2)2 + (y+ 4)2 = 4$","D":"$(x - 6)2 + (y- 2)2 = 4$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(x - 6)2 + (y- 2)2 = 4$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 6)2 + (y- 2)2 = 4$, whereas distractors like A) $(x + 2)2 + (y+ 2)2 = 4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000281$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$easy$seed$, NULL,
  $seed$Circle A has equation (x - 2)2 + (y- 7)2 = 25. Circle B has the
same center as A and a radius twice that of A. Which equation
represents circle B?$seed$,
  $seed${"A":"$(x - 2)2 + (y- 7)2 = 50$","B":"$(x - 2)2 + (y- 7)2 = 100$","C":"$(x - 2)2 + (y- 7)2 = 250$","D":"$(x - 2)2 + (y- 7)2 = 625$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($(x - 2)2 + (y- 7)2 = 100$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 2)2 + (y- 7)2 = 100$, whereas distractors like A) $(x - 2)2 + (y- 7)2 = 50$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000282$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle is inscribed in a square whose sides are parallel to the
coordinate axes. The lower-left vertex of the square is (-3, 2),
and the circle passes through (1, 4). The radius of the circle is
greater than 4. Which equation defines the circle?$seed$,
  $seed${"A":"$(x + 3)2 + (y- 2)2 = 100$","B":"$(x - 7)2 + (y- 12)2 = 100$","C":"$(x + 1)2 + (y- 4)2 = 4$","D":"$(x - 7)2 + (y- 12)2 = 20$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($(x - 7)2 + (y- 12)2 = 100$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 7)2 + (y- 12)2 = 100$, whereas distractors like A) $(x + 3)2 + (y- 2)2 = 100$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000283$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle in the xy-plane has a diameter with endpoints (2, 6)
and (12, 16). Which equation represents this circle?$seed$,
  $seed${"A":"$(x + 7)2 + (y+ 11)2 = 200$","B":"$(x - 7)2 + (y- 11)2 = 200$","C":"$(x + 7)2 + (y+ 11)2 = 50$","D":"$(x - 7)2 + (y- 11)2 = 50$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(x - 7)2 + (y- 11)2 = 50$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 7)2 + (y- 11)2 = 50$, whereas distractors like A) $(x + 7)2 + (y+ 11)2 = 200$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000284$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$$$x^2 - 4 x + y^2 - 8 y- 80 = 0$$
The circle defined by the given equation is inscribed in a
square. What is the perimeter of the square?$seed$,
  $seed${"A":"20","B":"40","C":"80","D":"100"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (80) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 80, whereas distractors like A) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000285$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle has center G and radius 247 millimeters. Segments
HM and HN are tangent to the circle at M and N. The
perimeter of quadrilateral GMHN is 5,174 millimeters. What is
the distance from G to H?$seed$,
  $seed${"A":"2340","B":"2353","C":"2470","D":"2587"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2353) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 2353, whereas distractors like A) 2340 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000286$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$$$2x^2 + 2 y^2 - 20 x + 16 y- k = 0$$
The given equation defines a circle in the xy-plane, where k is
a constant. If the radius is 8, what is k?$seed$,
  $seed${"A":"23","B":"46","C":"82","D":"92"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (46) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 46, whereas distractors like A) 23 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000287$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$$$(x - 9)2 + (y+ 6)2 = 81$$
What is the center of the circle defined by the given equation?$seed$,
  $seed${"A":"(-9, -6)","B":"(-9, 6)","C":"(9, -6)","D":"(9, 6)"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ((9, -6)) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces (9, -6), whereas distractors like A) (-9, -6) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000288$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle is circumscribed about a right triangle whose
hypotenuse has length 26. What is the radius of the circle?$seed$,
  $seed${"A":"6.5","B":"13","C":"26","D":"52"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (13) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 13, whereas distractors like A) 6.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000289$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A circle has a diameter with endpoints (a, 11) and (a,d) and
equation (x - $a)^2 + (y- 17)2$ = $r^2$, where $r> 0.$ What is d?$seed$,
  $seed${"A":"5","B":"12","C":"17","D":"23"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (23) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 23, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$A right triangle has side lengths 5, 12, and 13. A circle is
inscribed in the triangle. What is its radius?$seed$,
  $seed${"A":"1","B":"2","C":"3","D":"4"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 2, whereas distractors like A) 1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$Circle A is represented by (x + 8)2 + (y- 8)2 = 64 and
intersects the x-axis at (r,s). Circle B has center (r,s) and the
same radius as circle A. Which equation represents circle B?$seed$,
  $seed${"A":"$x^2 + (y+ 8)2 = 64$","B":"$x^2 + (y- 8)2 = 64$","C":"$(x + 8)2 + y^2 = 64$","D":"$(x - 8)2 + y^2 = 64$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($(x + 8)2 + y^2 = 64$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x + 8)2 + y^2 = 64$, whereas distractors like A) $x^2 + (y+ 8)2 = 64$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$$$(x - 20)2 + (y- 30)2 = 2$$
In the xy-plane, the circle defined by the given equation is
translated 50 units downward and 50 units to the right. Its
radius is then doubled. Which equation defines the resulting
circle?$seed$,
  $seed${"A":"$(x + 20)2 + (y+ 20)2 = 4$","B":"$(x - 70)2 + (y+ 20)2 = 4$","C":"$(x + 20)2 + (y+ 20)2 = 8$","D":"$(x - 70)2 + (y+ 20)2 = 8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(x - 70)2 + (y+ 20)2 = 8$) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces $(x - 70)2 + (y+ 20)2 = 8$, whereas distractors like A) $(x + 20)2 + (y+ 20)2 = 4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$medium$seed$, NULL,
  $seed$M N
P
Points M,N, and P lie on the circle. Minor arc MN has length
39 centimeters and major arc MPN has length 195 centimeters.
What is the circumference, in centimeters?$seed$,
  $seed${"A":"39","B":"156","C":"195","D":"234"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (234) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 234, whereas distractors like A) 39 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A garden has boundary $x^2 + y^2 - 6$ x + 4 y- 12 = 0. A straight
road is modeled by 3 x - 4 y+ 43 = 0. What is the shortest
distance between the garden and the road?$seed$,
  $seed${"A":"5","B":"6","C":"7","D":"8"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (7) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 7, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000028f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle is inscribed in a right triangle whose legs have lengths
20 and 21. What is the radius of the circle?$seed$,
  $seed${"A":"5","B":"6","C":"7","D":"10"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (6) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 6, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000290$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$4 y
2
x
$$-2 0 2 4 6$$
$$(x - 1)2 + (y+ 1)2 = 25,y= 2$$
The circle and the line represented by the given equations are
shown. What is the distance between their two points of
intersection?$seed$,
  $seed${"A":"8","B":"5","C":"10","D":"4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 8, whereas distractors like B) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000291$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, the line $y= 2$ x + k is tangent to the circle (x -
$3)^2 + (y+ 1)2$ = 20 for exactly two values of k. What is the sum
of these values?$seed$,
  $seed${"A":"-20","B":"-14","C":"14","D":"20"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (-14) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces -14, whereas distractors like A) -20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000292$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$4 y
2
x
0 2 4 6
$$(x - 3)2 + y^2 = 10,y= 1x + 1$$
2
The circle and line represented by the given equations are
shown. What is the product of the y-coordinates of the two
points of intersection?$seed$,
  $seed${"A":"1","B":"2","C":"3","D":"4"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 3, whereas distractors like A) 1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000293$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle in the xy-plane has equation (x - 17)2 + (y- $k)^2$ = 36.
Which choice gives the center and radius of the circle?$seed$,
  $seed${"A":"Center (17,k); radius 6.","B":"Center (k, 17); radius 6.","C":"Center (17,k); radius 36.","D":"Center (k, 17); radius 36."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Center (17,k); radius 6.) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces Center (17,k); radius 6., whereas distractors like B) Center (k, 17); radius 6. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000294$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle has center O, and points A and B lie on it. Minor arc
AB measures $45^\circ$ and has length 3 inches. What is the
circumference, in inches?$seed$,
  $seed${"A":"3","B":"6","C":"9","D":"24"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (24) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 24, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000295$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A chord of a circle is 8 units from the center, measured along a
perpendicular. The circle has radius 17 units. What is the
length of the chord?$seed$,
  $seed${"A":"15","B":"16","C":"30","D":"34"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (30) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 30, whereas distractors like A) 15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000296$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle has center O, and A and B lie on the circle. Arc AB
measures $20^\circ$ and has length 4 inches. What is the
circumference, in inches, of the circle?$seed$,
  $seed${"A":"4","B":"8","C":"16","D":"72"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (72) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 72, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000297$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$$$x^2 - 2 ax + y^2 - 6 y- 14 a = 40$$
The equation shown defines a circle, where a is real and a \neq
-7. Which expression gives its radius?$seed$,
  $seed${"A":"a - 7","B":"a + 7","C":"|a + 7|","D":"(a + 7)2"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (|a + 7|) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces |a + 7|, whereas distractors like A) a - 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000298$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Circles$seed$, $seed$hard$seed$, NULL,
  $seed$A circle in the xy-plane has center (24, 5) and y-intercepts (0,
-27) and (0, 37). What is the radius of this circle?$seed$,
  $seed${"A":"40","B":"37","C":"32","D":"27"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (40) is correct. Applying Digital SAT Geometry and Trigonometry (Circles) principles directly to the given conditions produces 40, whereas distractors like B) 37 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000299$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$Square A has side lengths that are 72 times the side lengths of
square B. The area of square A is k times the area of square B.
What is the value of k?$seed$,
  $seed${"A":"36","B":"72","C":"144","D":"5,184"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (5,184) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 5,184, whereas distractors like A) 36 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
