-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 18 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000254 .. 00000000-0000-4000-c001-000000000276
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000254$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangles ABC and XY Z BC, = Y $Z = 45.$ Angles B and Y
each measure $60^\circ$, and$\frac{AB}{XY}= \frac{BC}{Y Z}$. Which additional
information is needed to prove the two triangles are
congruent?$seed$,
  $seed${"A":"$AB = XZ = 21$","B":"Angles A and X are each $90^\\circ$.","C":"Angles Z and C are each $30^\\circ$.","D":"No additional information is needed."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (No additional information is needed.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces No additional information is needed., whereas distractors like A) $AB = XZ = 21$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000255$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangle ABC, angle B measures $90^\circ$, and BD is an altitude
of the triangle. The length of AB is 24, and the length of AC is
13 greater than AB. What is the value of$\frac{BC}{BD}$?$seed$,
  $seed${"A":"$\\frac{13}{24}$","B":"$\\frac{24}{37}$","C":"$\\frac{37}{24}$","D":"$\\frac{24}{13}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{37}{24}$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $\frac{37}{24}$, whereas distractors like A) $\frac{13}{24}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000256$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$Triangle ABC is similar to triangle XY Z, where A B,, and C
correspond to X Y,, and Z, respectively. In triangle ABC,
AB = 130 and BC = 650. In triangle XY Z Y Z, = 70. What is
the length of XY?$seed$,
  $seed${"A":"14","B":"70","C":"144","D":"182"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (14) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 14, whereas distractors like B) 70 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000257$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangles P QR and W XY, angles P and W each have a
measure of $29^\circ$ and angle R has a measure of $47^\circ$. Which
additional piece of information is sufficient to prove that
triangle P QR is similar to triangle W XY?$seed$,
  $seed${"A":"$P R = (1) W Y 5$","B":"Angle X has a measure of $104^\\circ$.","C":"$P Q = (1) W X and QR = (1) XY 5 5$","D":"P Q = (1) W X and angle Y has a measure of $76^\\circ$. 5"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Angle X has a measure of $104^\circ$.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces Angle X has a measure of $104^\circ$., whereas distractors like A) $P R = (1) W Y 5$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000258$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangle P RN, side P N is 111 inches and side RN is 113
inches. Which of the following cannot be the length of P R, in
inches?$seed$,
  $seed${"A":"2","B":"3","C":"111","D":"113"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (2) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 2, whereas distractors like B) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000259$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangle ABC, the measure of angle A is $36^\circ$, the measure of degrees_{k}^\circ
angle B is 90, and the measure of angle C is(_{2}). What is the
value of k?$seed$,
  $seed${"A":"45","B":"54","C":"72","D":"108"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (108) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 108, whereas distractors like A) 45 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$medium$seed$, NULL,
  $seed$In triangles F GH and KLM, angle G and angle L each
measure $60^\circ$,GH = LM = 34, and$\frac{GH}{GF}= \frac{LM}{LK}$. Which
additional information is needed to prove that the triangles
are congruent?$seed$,
  $seed${"A":"$F G = KM = 17$","B":"Angles H and M each measure $30^\\circ$.","C":"Angles F and K each measure $90^\\circ$.","D":"No additional information is needed."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (No additional information is needed.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces No additional information is needed., whereas distractors like A) $F G = KM = 17$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$Triangles P QR and LM N are graphed in the xy-plane.
Triangle P QR has vertices P,Q, and R at(5, 2) (5, 4),, and
(7, 2), respectively. Triangle LM N has vertices L M,, and N at
(5, 2) (5, 4 +, k), and(7 +k, 2), respectively, where k is a
positive constant. If the measure of angle Q is $t^\circ$, what is the
measure of angle N?$seed$,
  $seed${"A":"$(90 - (t- k))^\\circ$","B":"$(90 - (t+ k))^\\circ$","C":"$(90 - t)^\\circ$","D":"$(90 + k)^\\circ$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($(90 - t)^\circ$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $(90 - t)^\circ$, whereas distractors like A) $(90 - (t- k))^\circ$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle ABC and triangle DEF, sides AB and DE each
have a length of 10 inches, and angles A and D each have a
measure of $40^\circ$. Which of the following additional pieces of
information is (are) sufficient to prove that triangle ABC is
congruent to triangle DEF?
I. The measures of angles B and C are equal.
II. The lengths of sides AC and DF are equal.
III. The lengths of sides BC and EF are equal.$seed$,
  $seed${"A":"I is sufficient, but II and III are not.","B":"II is sufficient, but I and III are not.","C":"III is sufficient, but I and II are not.","D":"II is sufficient and III is sufficient, but I is not."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (II is sufficient, but I and III are not.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces II is sufficient, but I and III are not., whereas distractors like A) I is sufficient, but II and III are not. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle ABC, the measure of angle A is $56^\circ$ and AC = 30.
In triangle P QR, the measure of angle P is $56^\circ$ and P $R = 90.$
Which additional piece of information is sufficient to prove
that triangle ABC is similar to triangle P QR?$seed$,
  $seed${"A":"$AB = 20 and P Q = 20.$","B":"$AB = 20 and QR = 60.$","C":"The measures of angles B and R are $48^\\circ$ and $76^\\circ$, respectively.","D":"The measures of angles B and Q are $56^\\circ$ and $48^\\circ$, respectively."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The measures of angles B and R are $48^\circ$ and $76^\circ$, respectively.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces The measures of angles B and R are $48^\circ$ and $76^\circ$, respectively., whereas distractors like A) $AB = 20 and P Q = 20.$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$A segment parallel to the base of a triangle divides a side into
lengths in the ratio 3 : 8, measured from the vertex toward the
base. The difference between the areas of the resulting
trapezoid and smaller triangle is 206. What is the area of the
original triangle?$seed$,
  $seed${"A":"244","B":"242","C":"240","D":"238"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (242) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 242, whereas distractors like A) 244 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000025f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle XY Z, the measures of angles X Y,, and Z are $x^\circ$,
$y^\circ$, and $17^\circ$, respectively. If $x > y$ > 17, which additional piece
of information is NOT sufficient to determine x and y?$seed$,
  $seed${"A":"The value of 17 - x - 3 y","B":"The value of 17 + 3 x + y","C":"The value of 17 - 3 x + 3 y","D":"The value of 17 - 3 x - 3 y"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The value of 17 - 3 x - 3 y) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces The value of 17 - 3 x - 3 y, whereas distractors like A) The value of 17 - x - 3 y arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000260$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In isosceles triangle ABC, sides AB and AC are congruent.
Point D divides side BC such that the length of BD is 4 of the
7
length of BC. Point E lies on side AB and point F lies on side
AC such that when segments DE and DF are drawn, angle
BED is congruent to angle CF D. If the length of BE is 8,
what is the length of CF?$seed$,
  $seed${"A":"6","B":"14","C":"32","D":"56"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (6) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces 6, whereas distractors like B) 14 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000261$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle ABC and triangle DEF,AB and DE are each
equal to 5 centimeters, and angles A and D each measure $35^\circ$.
Which additional piece of information is sufficient to prove
that triangle ABC is congruent to triangle DEF?$seed$,
  $seed${"A":"The lengths of sides BC and EF are equal.","B":"The lengths of sides AC and DF are equal.","C":"The measures of angles B and C are equal.","D":"No additional information is necessary."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The lengths of sides AC and DF are equal.) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces The lengths of sides AC and DF are equal., whereas distractors like A) The lengths of sides BC and EF are equal. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000262$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Lines, angles, and triangles$seed$, $seed$hard$seed$, NULL,
  $seed$In rectangle ABCD AB, = 6 and BC = 8. Point E lies on AB,
point F lies on BC, and EF is parallel to AC. The ratio of the
perimeter of triangle EBF to the perimeter of pentagon
AEF CD is 3 : 7. What is EF?$seed$,
  $seed${"A":"5","B":"$\\frac{14}{3}$","C":"$\\frac{13}{3}$","D":"4"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{14}{3}$) is correct. Applying Digital SAT Geometry and Trigonometry (Lines, angles, and triangles) principles directly to the given conditions produces $\frac{14}{3}$, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000263$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$X
29
Z Y
36
Triangle XY Z is a right triangle as shown. Which has the
same value as sin X?$seed$,
  $seed${"A":"tan X","B":"tan Y","C":"cos X","D":"cos Y"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (cos Y) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces cos Y, whereas distractors like A) tan X arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000264$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$In triangle RST,RS = ST and RT = 76 units. If tan $R = \frac{9}{38}$,
what is the area, in square units, of the triangle?$seed$,
  $seed${"A":"722","B":"684","C":"342","D":"171"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (342) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 342, whereas distractors like A) 722 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000265$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$For angle A,tan $A = \frac{3}{3}.$ Which of the following could be the
measure of angle A, in radians?
$$I.-\frac{65pi}{6}$$
$$II.\frac{119pi}{6}$$
III.$\frac{79pi}{6}$$seed$,
  $seed${"A":"I only","B":"III only","C":"I and III only","D":"I, II, and III"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (I and III only) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces I and III only, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000266$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$The measure of angle S is$\frac{9pi}{13}$radians. The measure of angle T
is 3 times the measure of angle S. Which expression
represents the measure, in degrees, of angle T?$seed$,
  $seed${"A":"$\\frac{9}{13}(90)(3)$","B":"$\\frac{9}{13}(180)(3)$","C":"$\\frac{9}{13pi}(90)(3)$","D":"$\\frac{9pi}{13}(180)(3)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{9}{13}(180)(3)$) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces $\frac{9}{13}(180)(3)$, whereas distractors like A) $\frac{9}{13}(90)(3)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000267$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$J
35
L K
In right triangle JKL, the tangent of angle L is 3. What is the
4
length of JK?$seed$,
  $seed${"A":"$\\frac{35}{16}$","B":"$\\frac{15}{4}$","C":"21","D":"28"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (21) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 21, whereas distractors like A) $\frac{35}{16}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000268$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$easy$seed$, NULL,
  $seed$Angle A measures $\frac{4pi}{7}$radians. Angle B is 18 times as large as
angle A. Which expression gives the measure of angle B in
degrees?$seed$,
  $seed${"A":"$\\frac{4pi}{7}(90)(18)$","B":"$\\frac{4pi}{7}(180)(18)$","C":"4(90)(18) 7","D":"4(180)(18) 7"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (4(180)(18) 7) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 4(180)(18) 7, whereas distractors like A) $\frac{4pi}{7}(90)(18)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000269$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$medium$seed$, NULL,
  $seed$The measure of an angle, in radians, is(99)(2)\pi . What is the
measure of the angle, in degrees?$seed$,
  $seed${"A":"(180)(99)(360)","B":"(99)(2)(360)","C":"(99)(360)","D":"$\\frac{99}{2}(360)$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ((99)(360)) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces (99)(360), whereas distractors like A) (180)(99)(360) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle JKL, the measure of angle J is $90b^\circ$, the measure
of angle K is $66a^\circ$, and the measure of angle L is $24a^\circ$, where a
and b are constants. Which of the following must be true?$seed$,
  $seed${"A":"$cos L > sin K$","B":"$cos L = sin K$","C":"$cos L < sin K$","D":"There is not enough information to compare the values of cos L and sin K."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (There is not enough information to compare the values of cos L and sin K.) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces There is not enough information to compare the values of cos L and sin K., whereas distractors like A) $cos L > sin K$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$medium$seed$, NULL,
  $seed$In right triangle XY Z, angle X is a right angle. Segment W X
is perpendicular to Y Z, with W on Y Z W X, = 531, and
W $Y = 708.$ What is tan Z?$seed$,
  $seed${"A":"4 3","B":"3 5","C":"4 5","D":"3 4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4 3) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 4 3, whereas distractors like B) 3 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$medium$seed$, NULL,
  $seed$$$RS = 504,ST = 128,T R = 520$$
The side lengths of triangle RST are given. Triangle RST is
similar to triangle U V W, where S corresponds to V and T
corresponds to W. What is tan W?$seed$,
  $seed${"A":"$\\frac{16}{65}$","B":"$\\frac{16}{63}$","C":"$\\frac{63}{65}$","D":"$\\frac{63}{16}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{63}{16}$) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces $\frac{63}{16}$, whereas distractors like A) $\frac{16}{65}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$A building stands on level ground. From point A on the
ground, the angle of elevation to its top is $25^\circ$. After a person
walks 60 meters directly toward the building to point B along
the same straight line, the angle of elevation is $40^\circ$. Which is
closest to the height of the building, in meters?$seed$,
  $seed${"A":"63","B":"71","C":"67","D":"50"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (63) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 63, whereas distractors like B) 71 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$medium$seed$, NULL,
  $seed$In right triangle ABC, angle C is $90^\circ$ and tan $A = \frac{3}{4}.$ If the
shorter leg has length 12, what is the area of the triangle?$seed$,
  $seed${"A":"96","B":"108","C":"120","D":"144"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (96) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 96, whereas distractors like B) 108 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000026f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$What is the value of the expression?
$$2 cos 60^\circ + tan 45^\circ$$$seed$,
  $seed${"A":"1 2","B":"1","C":"2","D":"3"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 2, whereas distractors like A) 1 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000270$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$In right triangle ABC, angle B is right,AB = 22, and AC =
43. What is cos A?$seed$,
  $seed${"A":"$\\frac{1}{43}$","B":"$\\frac{1}{22}$","C":"$\\frac{22}{43}$","D":"$\\frac{43}{22}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{22}{43}$) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces $\frac{22}{43}$, whereas distractors like A) $\frac{1}{43}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000271$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$$$sin x^\circ cos(90 -x)^\circ + sin(90 -x)^\circ cos x^\circ$$
If x is an acute angle measured in degrees, what is the value of the given expression?$seed$,
  $seed${"A":"0.5","B":"1","C":"2","D":"90"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (1) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 1, whereas distractors like A) 0.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000272$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$12 feet
3 ft
$$x^\circ$$
Workers use the ramp shown to move goods into a cargo container. The ramp is 12 feet long, and the container floor is 3 feet
above the ground. What is the best estimate, in degrees, of the angle of incline of the ramp?$seed$,
  $seed${"A":"75.5","B":"22.5","C":"25.0","D":"14.5"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (14.5) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 14.5, whereas distractors like A) 75.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000273$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$For two acute angles,Q and R, cos $Q = sin$ R. Their measures,
in degrees, are x + 27 and 4 x + 3, respectively. What is x?$seed$,
  $seed${"A":"8","B":"12","C":"30","D":"63"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (12) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 12, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000274$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$B
D
A C
In triangle ABC, angle A is $90^\circ$ and cot $B = 1.875.$ A semicircle
with diameter AC intersects BC at D, other than C. What is BD:
DC?$seed$,
  $seed${"A":"64 : 225","B":"15 : 8","C":"225 : 289","D":"225 : 64"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (225 : 64) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces 225 : 64, whereas distractors like A) 64 : 225 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000275$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$In triangle ABC, the measures of angles A,B, and C are 90 $b^\circ$,
$53a^\circ$, and 37 $a^\circ$, respectively, where a and b are constants.
Which statement is true?$seed$,
  $seed${"A":"$cos C < sin B$","B":"$cos C = sin B$","C":"$cos C > sin B$","D":"There is not enough information to determine the relationship."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (There is not enough information to determine the relationship.) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces There is not enough information to determine the relationship., whereas distractors like A) $cos C < sin B$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000276$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Right triangles and trigonometry$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is equal to sin $25^\circ$ cos $65^\circ + sin$ $65^\circ$ cos $25^\circ$?$seed$,
  $seed${"A":"$cos2 65^\\circ + sin2 25^\\circ$","B":"$cos2 65^\\circ + cos2 25^\\circ$","C":"$2 sin 25^\\circ cos 65^\\circ$","D":"$2 sin 25^\\circ + 2 cos 65^\\circ$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($cos2 65^\circ + cos2 25^\circ$) is correct. Applying Digital SAT Geometry and Trigonometry (Right triangles and trigonometry) principles directly to the given conditions produces $cos2 65^\circ + cos2 25^\circ$, whereas distractors like A) $cos2 65^\circ + sin2 25^\circ$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
