-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 21 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000002bd .. 00000000-0000-4000-c001-0000000002df
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000002bd$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A sphere has radius$\frac{13}{5}$feet. What is its volume, in cubic feet?$seed$,
  $seed${"A":"8,788\\pi 375","B":"$\\frac{28pi}{5}$","C":"$\\frac{52pi}{15}$","D":"$\\frac{5pi}{13}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8,788\pi 375) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 8,788\pi 375, whereas distractors like B) $\frac{28pi}{5}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002be$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$Square P has side length x inches. The perimeter of square Q is
32 inches greater than that of P. Which function f gives the
area, in square inches, of Q?$seed$,
  $seed${"A":"$f(x) = (x + 8)2$","B":"$f(x) = (x + 32)2$","C":"$f(x) = (32x + 8)2$","D":"$f(x) = (32x + 32)2$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($f(x) = (x + 8)2$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $f(x) = (x + 8)2$, whereas distractors like B) $f(x) = (x + 32)2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002bf$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$Point A is the tip of a cone and point B is on its circular rim.
The distance AB is 85 cm, and the cone has height 77 cm. Its
volume is kpi $cm^3$. What is k, rounded to the nearest whole
number?$seed$,
  $seed${"A":"33,264","B":"36,720","C":"99,792","D":"167,988"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (33,264) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 33,264, whereas distractors like B) 36,720 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c0$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A rectangular pyramid has height p, length p + 9, and width
48, all in inches, where $p > 0.$ Which expression gives its
volume, in cubic inches?$seed$,
  $seed${"A":"$\\frac{1}{3}p(p + 9)(48)$","B":"$\\frac{1}{3}p(p - 9)(48)$","C":"1p(p - 9)(p + 48) 3","D":"1p(p + 9)(p + 48) 3"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($\frac{1}{3}p(p + 9)(48)$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $\frac{1}{3}p(p + 9)(48)$, whereas distractors like B) $\frac{1}{3}p(p - 9)(48)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c1$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$To install flooring, a contractor charges8.75 per square foot
plus100 for labor. A kitchen floor is a square with side length
13 feet. What is the total charge, in dollars, for installing the
flooring?$seed$,
  $seed${"A":"213.75","B":"277.75","C":"1,308.75","D":"1,578.75"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,578.75) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 1,578.75, whereas distractors like A) 213.75 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c2$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$The longer leg of a right triangle is x units and is 70 units
more than twice the shorter leg, where $x > 70.$ Which function
gives its area?$seed$,
  $seed${"A":"$a(x) =\\frac{1}{2}x^2 - 35 x$","B":"$a(x) =\\frac{1}{4}x^2 - \\frac{35}{2}x$","C":"$a(x) =x^2 + 35 x$","D":"$a(x) =\\frac{1}{4}x^2 + \\frac{35}{2}x$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($a(x) =\frac{1}{4}x^2 - \frac{35}{2}x$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $a(x) =\frac{1}{4}x^2 - \frac{35}{2}x$, whereas distractors like A) $a(x) =\frac{1}{2}x^2 - 35 x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c3$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$The volume of a square pyramid is $V = 1(2x)(79)$ cubic units,
3
where 2x is its height and 79 is the area of its base. If the
height is increased by 1 unit while the base area remains
unchanged, by how many cubic units does the volume
increase?$seed$,
  $seed${"A":"1 3","B":"$\\frac{79}{3}$","C":"79","D":"158"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{79}{3}$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $\frac{79}{3}$, whereas distractors like A) 1 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c4$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right square pyramid has a height of 24 centimeters (cm). A
second right square pyramid has a height of 48 centimeters.
The area of the base of each pyramid is 400 square
centimeters. Which of the following is closest to the difference
between the surface areas of the second pyramid and the first
pyramid, in square centimeters?$seed$,
  $seed${"A":"704","B":"921","C":"327","D":"2,024"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (921) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 921, whereas distractors like A) 704 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c5$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A rectangle has a perimeter of 166 centimeters and a length of
48 centimeters. What is the area, in square centimeters, of the
rectangle?$seed$,
  $seed${"A":"5,664","B":"2,304","C":"83","D":"1,680"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,680) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 1,680, whereas distractors like A) 5,664 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c6$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A cylinder of radius r and height 12 centimeters initially
contains water to a depth of x centimeters. A watertight cone
of the same radius and height is inserted with its vertex at the
center of the bottom and its base coinciding with the top of
the cylinder. The water reaches a depth of 6 centimeters
without spilling. What is x?$seed$,
  $seed${"A":"3","B":"4","C":"4.5","D":"5.5"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (5.5) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 5.5, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c7$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$Parallelogram ABCD is similar to parallelogram PQRS. The
length of each side of parallelogram PQRS is 2 times the length
of its corresponding side of parallelogram ABCD. The area of
parallelogram ABCD is 30 square centimeters. What is the
area, in square centimeters, of parallelogram PQRS?$seed$,
  $seed${"A":"32","B":"60","C":"120","D":"900"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (120) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 120, whereas distractors like A) 32 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c8$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A rectangular piece of cardboard measures 35 centimeters by
91 centimeters. As many of the largest possible squares as
possible are cut from it. The same process is repeated on the
remaining rectangle until no cardboard remains. How many
squares are obtained?$seed$,
  $seed${"A":"6","B":"9","C":"12","D":"15"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (6) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 6, whereas distractors like B) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002c9$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A rectangular garden measures 72 meters by 126 meters. It is
divided into identical square plots. What is the minimum
possible number of plots?$seed$,
  $seed${"A":"28","B":"30","C":"32","D":"34"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (28) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 28, whereas distractors like B) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ca$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A cylindrical concrete pipe has an outside diameter of 150
centimeters, a wall thickness of 10 centimeters, and a height of
300 centimeters. The density of the concrete is 2.40 grams per
cubic centimeter. Which choice gives both the volume of the
pipe's wall, in cubic centimeters, and its mass, in kilograms?$seed$,
  $seed${"A":"Volume: 420,000pi; mass: 1,008,000pi","B":"Volume: 42,000pi; mass: 100.8pi","C":"Volume: 420,000pi; mass: 1,008pi","D":"Volume: 1,687,500pi; mass: 4,050pi"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Volume: 420,000pi; mass: 1,008pi) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces Volume: 420,000pi; mass: 1,008pi, whereas distractors like A) Volume: 420,000pi; mass: 1,008,000pi arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002cb$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right circular cylinder has radius 13 and height 10. A plane
parallel to the axis of the cylinder is 5 units from the axis.
What is the area of the cross-section made by this plane?$seed$,
  $seed${"A":"250","B":"230","C":"120","D":"240"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (240) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 240, whereas distractors like A) 250 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002cc$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right circular cylinder has height 8 and radius 5. A plane
parallel to the axis cuts the cylinder in a square. What is the
distance from a diagonal of this square to the parallel plane
through the axis of the cylinder?$seed$,
  $seed${"A":"3","B":"5","C":"2","D":"4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3, whereas distractors like B) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002cd$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A segment parallel to the base of a triangle divides one side
into lengths in the ratio 3 : 8, measured from the vertex
toward the base. The smaller triangle above the segment has
area S_{1}, and the remaining trapezoid has area S_{2}. If S_{2} - S_{1}=
206, what is S_{2}?$seed$,
  $seed${"A":"224","B":"336","C":"112","D":"206"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (224) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 224, whereas distractors like B) 336 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ce$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A steel pipe has an outside diameter of 64 inches, a wall
thickness of 9 inches, and a height of 304 inches. Which of the
following is closest to the volume, in cubic inches, of the wall
of this pipe?$seed$,
  $seed${"A":"150,480","B":"472,747","C":"505,227","D":"977,974"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (472,747) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 472,747, whereas distractors like A) 150,480 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002cf$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$Identical rectangular boxes measure 5 centimeters by 6
centimeters by 10 centimeters. They are arranged in aligned
rows and layers, with corresponding edges parallel, to form a
cube. What is the minimum number of boxes needed?$seed$,
  $seed${"A":"90","B":"105","C":"120","D":"135"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (90) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 90, whereas distractors like B) 105 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d0$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$The base of a right prism is a trapezoid with perimeter 58. The
areas of the two parallel lateral faces are 96 and 264. The areas
of the other two lateral faces are 156 and 180. What is the
volume of the prism?$seed$,
  $seed${"A":"1,080","B":"2,160","C":"2,260","D":"2,060"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2,160) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 2,160, whereas distractors like A) 1,080 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d1$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right square pyramid is inscribed in a sphere. A plane
through the center of the sphere, parallel to the base of the
pyramid, divides the height into segments of lengths 5 and 4,
measured from the vertex toward the base. What is the
volume of the pyramid?$seed$,
  $seed${"A":"55","B":"27","C":"54","D":"53"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (54) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 54, whereas distractors like A) 55 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d2$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$Alma fills a cylindrical glass that is 6 inches tall and 3 inches
in diameter with water. She pours all the water into a larger
cylindrical glass that is 8 inches tall and 4 inches in diameter.
If no water is spilled, how many inches high will the water
reach in the larger glass?$seed$,
  $seed${"A":"1.5","B":"2.25","C":"3.375","D":"6.0"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3.375) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3.375, whereas distractors like A) 1.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d3$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A rectangle has side lengths 4 and 6. It is rotated once about a
side of length 4 to form one solid, and then about a side of
length 6 to form another solid. What is the ratio of the volume
of the first solid to the volume of the second?$seed$,
  $seed${"A":"3 2","B":"4 3","C":"2","D":"$\\frac{5}{4}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3 2) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3 2, whereas distractors like B) 4 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d4$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A rectangular container has a base measuring 16 centimeters
by 24 centimeters. A cube with edge length 12 centimeters is
placed on the bottom. The water then reaches half the height
of the cube without spilling. What was the initial depth of the
water, in centimeters?$seed$,
  $seed${"A":"2.75","B":"6","C":"3.75","D":"2.25"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3.75) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3.75, whereas distractors like A) 2.75 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d5$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$Parallelogram ABCD is similar to parallelogram PQRS. The length of each side of PQRS is 2 times the length of its corresponding
side of ABCD. The area of ABCD is 5 square centimeters. What is the area, in square centimeters, of PQRS?$seed$,
  $seed${"A":"7","B":"10","C":"20","D":"25"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (20) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 20, whereas distractors like A) 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d6$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$x
13 ft Pool_{x}
21 ft
Rectangular pool measuring 21 ft by 13 ft surrounded by a
concrete path of uniform width x ft.
The figure shows a rectangular pool surrounded by a concrete
path that is x feet wide on all sides. The pool is 21 feet long and
13 feet wide. The area of the concrete path is 240 square feet.
What is x?$seed$,
  $seed${"A":"3","B":"6","C":"20","D":"40"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3, whereas distractors like B) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d7$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$The floor of a business office has an area of 1,575 square
meters. An architect creates a scale model in which the length
of each side is$\frac{1}{15}$of the length of the corresponding side of the
actual floor. What is the area, in square meters, of the scale
model?$seed$,
  $seed${"A":"7","B":"15","C":"105","D":"175"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (7) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 7, whereas distractors like B) 15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d8$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$The edge length of cube Y is$\frac{3}{64}$of the edge length of cube X.
The surface area of Y is n times the surface area of X. What is
n?$seed$,
  $seed${"A":"9 4,096","B":"27 2,048","C":"$\\frac{3}{64}$","D":"$\\frac{9}{32}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (9 4,096) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 9 4,096, whereas distractors like B) 27 2,048 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002d9$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$The axial cross-section of a right circular cylinder is a
rectangle with height 5 and diagonal 13. What is the radius of
the cylinder?$seed$,
  $seed${"A":"5","B":"6","C":"8","D":"7"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (6) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 6, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002da$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right circular cone has a volume of 2,700pi cubic
centimeters and a base area of 225pi square centimeters. What
is its slant height, in centimeters?$seed$,
  $seed${"A":"12","B":"15","C":"36","D":"39"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (39) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 39, whereas distractors like A) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002db$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A hemisphere is half of a sphere. A hemisphere has radius 80
inches. Which of the following is closest to its volume, in cubic
inches?$seed$,
  $seed${"A":"256,000","B":"512,000","C":"804,248","D":"1,072,330"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,072,330) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 1,072,330, whereas distractors like A) 256,000 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002dc$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A plane through the midpoint of the height of a right circular
cone is parallel to its base. It separates a smaller cone at the
vertex. What is the ratio of the volume of the original cone to
the volume of the smaller cone?$seed$,
  $seed${"A":"8","B":"4","C":"1 8","D":"7 8"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 8, whereas distractors like B) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002dd$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A frustum of a right square pyramid has lateral edges of
length 13 and slant height 12. What is the difference between
the side lengths of its two square bases?$seed$,
  $seed${"A":"12","B":"20","C":"5","D":"10"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (10) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 10, whereas distractors like A) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002de$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$The function $f(w) = 6$ $w^2$ gives the area of a rectangle, in
square feet, if its width is w feet and its length is 6 times its
width. Which statement is the best interpretation of f(13) =
1,014?$seed$,
  $seed${"A":"If the width of the rectangle is 13 feet, then its area is 1,014 square feet.","B":"If the width of the rectangle is 13 feet, then its length is 1,014 feet.","C":"If the width of the rectangle is 1,014 feet, then its length is 13 feet.","D":"If the width of the rectangle is 1,014 feet, then its area is 13 square feet."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (If the width of the rectangle is 13 feet, then its area is 1,014 square feet.) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces If the width of the rectangle is 13 feet, then its area is 1,014 square feet., whereas distractors like B) If the width of the rectangle is 13 feet, then its length is 1,014 feet. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002df$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A rectangular prism has one vertex at O(0, 0, 0) and the three
adjacent vertices at A(3, 0, 0),B(0, 4, 0), and C(0, 0, 5). What is
the total surface area of the prism?$seed$,
  $seed${"A":"94","B":"95","C":"93","D":"47"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (94) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 94, whereas distractors like B) 95 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
