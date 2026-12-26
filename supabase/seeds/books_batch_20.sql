-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 20 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000029a .. 00000000-0000-4000-c001-0000000002bc
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000029a$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has a length that is 60 times its width. The
function $y= (60$ w)(w) represents this situation, where y is the
area, in square feet, of the rectangle and $y> 0.$ Which of the
following is the best interpretation of 60 w in this context?$seed$,
  $seed${"A":"The length of the rectangle, in feet","B":"The area of the rectangle, in square feet","C":"The difference between the length and the width of the rectangle, in feet","D":"The width of the rectangle, in feet"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The length of the rectangle, in feet) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces The length of the rectangle, in feet, whereas distractors like B) The area of the rectangle, in square feet arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000029b$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A square has a side length of 47 inches. What is the area, in
square inches, of the square?$seed$,
  $seed${"A":"2,209","B":"188","C":"94","D":"47"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (2,209) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 2,209, whereas distractors like B) 188 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000029c$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right circular cylinder has height 59 inches and base
circumference 590 inches. Which expression represents its
total surface area, in square inches?$seed$,
  $seed${"A":"(59)(590)","B":"$\\pi \\frac{295}{\\pi }^2(59)$","C":"$(59)(590) +\\pi \\frac{295}{\\pi }^2$","D":"$(59)(590) + 2pi\\frac{295}{\\pi }^2$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(59)(590) + 2pi\frac{295}{\pi }^2$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $(59)(590) + 2pi\frac{295}{\pi }^2$, whereas distractors like A) (59)(590) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000029d$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The length of a side of square X is 8 centimeters. The area of
rectangle Y is 45 square centimeters. What is the total area, in
square centimeters, of square X and rectangle Y?$seed$,
  $seed${"A":"154","B":"109","C":"106","D":"64"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (109) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 109, whereas distractors like A) 154 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000029e$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has length 11 and width 5. What is its perimeter?$seed$,
  $seed${"A":"10","B":"22","C":"32","D":"44"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (32) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 32, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000029f$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A cube has edge length 45 inches. What is its volume, in cubic
inches?$seed$,
  $seed${"A":"180","B":"2,025","C":"12,150","D":"91,125"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (91,125) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 91,125, whereas distractors like A) 180 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a0$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The width of a rectangle is 16 inches less than twice its length.
Its area is 130 square inches. What is its width, in inches?$seed$,
  $seed${"A":"5","B":"10","C":"13","D":"18"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (10) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 10, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a1$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has a perimeter of 36 inches. If the sum of the
lengths of three sides of the rectangle is 24 inches, what is the
length, in inches, of the fourth side?$seed$,
  $seed${"A":"6","B":"12","C":"36","D":"60"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (12) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 12, whereas distractors like A) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a2$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right square prism has a height of 16 units. The volume of
the prism is 144 cubic units. What is the length, in units, of an
edge of the base?$seed$,
  $seed${"A":"3","B":"9","C":"12","D":"16"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 3, whereas distractors like B) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a3$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right rectangular prism has base area 32 t square centimeters. The base has length$\frac{16}{3}$centimeters, and the prism has height 3
centimeters. Which expression represents its surface area, in square centimeters?$seed$,
  $seed${"A":"64t+ 64","B":"100 t+ 32","C":"1,088 t+ 32","D":"96t"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (100 t+ 32) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 100 t+ 32, whereas distractors like A) 64t+ 64 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a4$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The area of a rectangle is 60 square inches. The length of the longest side of the rectangle is 15 inches. What is the length, in
inches, of the shortest side of this rectangle?$seed$,
  $seed${"A":"4","B":"15","C":"30","D":"45"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 4, whereas distractors like B) 15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a5$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has a width of x meters and a length of (x + 5) meters. If the rectangle has an area of 104 square meters, what is x?$seed$,
  $seed${"A":"5","B":"8","C":"10","D":"13"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (8) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 8, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a6$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A right rectangular prism has a base area of 20 t square centimeters (cm2). The length of the base of the rectangular prism is$\frac{10}{3}$
cm, and the height of the rectangular prism is 12 cm. Which expression represents the surface area, in cm2, of the right
rectangular prism?$seed$,
  $seed${"A":"40t+ 160","B":"184 t+ 80","C":"1,640 t+ 80","D":"240 t"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (184 t+ 80) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 184 t+ 80, whereas distractors like A) 40t+ 160 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a7$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$Square A has side lengths 82 times those of square B. The area
of A is k times the area of B. What is k?$seed$,
  $seed${"A":"41","B":"82","C":"164","D":"6,724"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (6,724) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 6,724, whereas distractors like A) 41 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a8$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The height of a right circular cylinder is 21 inches, and the
circumference of its base is 210 inches. Which expression
represents the total surface area, in square inches, of the
cylinder?$seed$,
  $seed${"A":"$(21)(210) + 2pi\\frac{105}{\\pi }^2$","B":"$(21)(210) +\\pi \\frac{105}{\\pi }^2$","C":"$\\pi \\frac{105}{\\pi }^2(21)$","D":"(21)(210)"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($(21)(210) + 2pi\frac{105}{\pi }^2$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $(21)(210) + 2pi\frac{105}{\pi }^2$, whereas distractors like B) $(21)(210) +\pi \frac{105}{\pi }^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002a9$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$l
w w
l
The figure shows a rectangle with a length of l centimeters
(cm) and a width of w cm. The rectangle has a perimeter of
134 cm. Which equation gives the perimeter in terms of l and
w?$seed$,
  $seed${"A":"$134 = 2 l+ 2 w$","B":"$134 = 2 l- 2 w$","C":"$134 =l+ w$","D":"$134 =l- w$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($134 = 2 l+ 2 w$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $134 = 2 l+ 2 w$, whereas distractors like B) $134 = 2 l- 2 w$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002aa$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$Cylinder A and cylinder B are similar. The radius of cylinder A
is 6 inches, and the height of cylinder A is 15 inches. The
radius of cylinder B is 4 inches. The cylinders are stacked
vertically with their circular bases parallel. What is the total
height, in inches, of the two stacked cylinders?$seed$,
  $seed${"A":"10","B":"15","C":"25","D":"30"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (25) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 25, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ab$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangle has a length of 29 meters and a width of 37
meters. What is the area, in square meters, of the rectangle?$seed$,
  $seed${"A":"8","B":"66","C":"528","D":"1,073"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,073) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 1,073, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ac$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right square pyramid has a base edge length of 12 inches.
Each lateral edge, the segment connecting the apex to a vertex
of the base, has length 10 inches. A plane parallel to the base
cuts the pyramid, creating a smaller square pyramid at the top
whose volume is$\frac{1}{8}$of the volume of the original pyramid.
What is the total surface area, in square inches, of the
frustum, the portion of the original pyramid below the cut?$seed$,
  $seed${"A":"288","B":"300","C":"324","D":"360"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (324) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 324, whereas distractors like A) 288 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ad$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$For each of two rectangles, the ratio of the rectangle's length
to its width is 10 to 5. The width of rectangle X is 16.2 times the
width of rectangle Y. How does the length of rectangle X
compare to the length of rectangle Y?$seed$,
  $seed${"A":"The length of rectangle X is 0.5 times the length of rectangle Y.","B":"The length of rectangle X is 2 times the length of rectangle Y.","C":"The length of rectangle X is 16.2 times the length of rectangle Y.","D":"The length of rectangle X is 32.4 times the length of rectangle Y."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The length of rectangle X is 16.2 times the length of rectangle Y.) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces The length of rectangle X is 16.2 times the length of rectangle Y., whereas distractors like A) The length of rectangle X is 0.5 times the length of rectangle Y. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ae$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right rectangular prism has a height of 24 inches. The
length of its base is x inches, which is 10 inches more than the
width of its base. Which function V gives the volume, in cubic
inches, in terms of x?$seed$,
  $seed${"A":"$V(x) =x(x + 24)(x + 10)$","B":"$V(x) =x(x + 24)(x - 10)$","C":"$V(x) = 24 x(x + 10)$","D":"$V(x) = 24 x(x - 10)$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($V(x) = 24 x(x - 10)$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $V(x) = 24 x(x - 10)$, whereas distractors like A) $V(x) =x(x + 24)(x + 10)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002af$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right circular cone has a volume of 4,800pi cubic
centimeters, and the area of its base is 1,600pi square
centimeters. What is its slant height, in centimeters?$seed$,
  $seed${"A":"3","B":"9","C":"40","D":"41"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (41) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 41, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b0$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$Cylinder A has radius r, height h, and volume V. Cylinder B has
volume 256 V. Which pair could be the radius R and height H
of cylinder B?$seed$,
  $seed${"A":"$R = 4 r,H = 8 h$","B":"$R = 8 r,H = 4 h$","C":"$R = 2 r,H = 128 h$","D":"$R = 4 r,H = 64 h$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($R = 8 r,H = 4 h$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $R = 8 r,H = 4 h$, whereas distractors like A) $R = 4 r,H = 8 h$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b1$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$Hassan put up wire fencing along each edge of a rectangular
garden with a length of x feet and a width of y feet. Hassan put
up a total length of 44 feet of wire fencing. Which equation
represents this situation?$seed$,
  $seed${"A":"$2x + 2 y= 44$","B":"$x + y= 44$","C":"$2xy= 44$","D":"$xy= 44$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($2x + 2 y= 44$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $2x + 2 y= 44$, whereas distractors like B) $x + y= 44$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b2$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A right circular cylinder has a volume of 6,591pi cubic inches.
The height of the cylinder is 3 times its radius. What is the
radius, in inches, of the cylinder?$seed$,
  $seed${"A":"13","B":"39","C":"169","D":"507"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (13) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 13, whereas distractors like B) 39 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b3$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A cube has an edge length of 82 inches. A solid sphere with a
radius of 41 inches is inside the cube, such that the sphere
touches the center of each face of the cube. To the nearest
cubic inch, what is the volume of the space in the cube not
taken up by the sphere?$seed$,
  $seed${"A":"262,672","B":"288,532","C":"334,846","D":"546,087"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (262,672) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 262,672, whereas distractors like B) 288,532 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b4$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangular garden measures 3.5 meters by 8.4 meters.
Stakes are placed at equal distances around its boundary, with
a stake at every corner. What is the minimum number of
stakes needed?$seed$,
  $seed${"A":"32","B":"33","C":"34","D":"35"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (34) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 34, whereas distractors like A) 32 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b5$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The height of a right circular cylinder is 6 inches longer than
its radius, and the surface area of the cylinder is 1,080pi
square inches. What is the radius, in inches, of the cylinder?$seed$,
  $seed${"A":"15","B":"18","C":"21","D":"24"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (15) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 15, whereas distractors like B) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b6$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$easy$seed$, NULL,
  $seed$The volume of a right rectangular prism with a square base is
539 cubic centimeters. If the area of each of the four lateral
faces is 77 square centimeters, what is the height, in
centimeters, of the prism?$seed$,
  $seed${"A":"77","B":"49","C":"11","D":"7"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (11) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 11, whereas distractors like A) 77 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b7$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$Two identical rectangular prisms each have a height of 90
centimeters. The base of each prism is a square, and the
surface area of each prism is K square centimeters. If the two
prisms are glued together along a square base, the resulting
prism has a surface area of$\frac{92}{47}$K square centimeters. What is
the side length, in centimeters, of each square base?$seed$,
  $seed${"A":"4","B":"8","C":"9","D":"16"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (8) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 8, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b8$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A right square pyramid has a height of 11 centimeters (cm). A
second right square pyramid has a height of 22 centimeters.
The area of the base of each of the two pyramids is 100 cm2.
Which of the following is closest to the difference between the
surface area of the second pyramid and the surface area of the
first pyramid, in cm2?$seed$,
  $seed${"A":"209","B":"220","C":"367","D":"551"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (209) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 209, whereas distractors like B) 220 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002b9$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A sphere of radius r inside a cube touches all six faces of the
cube. What is the volume of the cube, in terms of r?$seed$,
  $seed${"A":"$r^3$","B":"$2r^3$","C":"$4r^3$","D":"$8r^3$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($8r^3$) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces $8r^3$, whereas distractors like A) $r^3$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002ba$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$hard$seed$, NULL,
  $seed$A cylindrical drinking glass is 12 inches tall and has an inside diameter of 4 inches. Initially, water fills the glass to a height of 6
inches. A rock is placed in the glass and is completely submerged. The water rises to a height of 9.5 inches. What is the
approximate volume of the rock, in cubic inches?$seed$,
  $seed${"A":"31.4","B":"44.0","C":"62.8","D":"175.9"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (44.0) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 44.0, whereas distractors like A) 31.4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002bb$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A rectangular sheet of paper measures 90 centimeters by 126 centimeters. It is divided into identical squares with side length a
centimeters, without any leftover pieces. What is the sum of all possible positive integer values of a?$seed$,
  $seed${"A":"40","B":"39","C":"38","D":"37"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (39) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 39, whereas distractors like A) 40 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000002bc$seed$,
  $seed$math$seed$, $seed$Geometry and Trigonometry$seed$, $seed$Area and volume$seed$, $seed$medium$seed$, NULL,
  $seed$A hemisphere is half of a sphere. If a hemisphere has radius
50 inches, which is closest to its volume, in cubic inches?$seed$,
  $seed${"A":"5,200","B":"20,900","C":"196,300","D":"261,800"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (261,800) is correct. Applying Digital SAT Geometry and Trigonometry (Area and volume) principles directly to the given conditions produces 261,800, whereas distractors like A) 5,200 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
