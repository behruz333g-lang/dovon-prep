-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 11 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000015f .. 00000000-0000-4000-c001-000000000181
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000015f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$6x^2 + 7 x - 24 = 0$$
The two solutions of the given equation are r ands,
where $r > s.$ What is r -s?$seed$,
  $seed${"A":"$\\frac{7}{6}$","B":"$\\frac{16}{3}$","C":"$\\frac{25}{6}$","D":"$\\frac{20}{3}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{25}{6}$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $\frac{25}{6}$, whereas distractors like A) $\frac{7}{6}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000160$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$An object is launched from a height of 24 feet. Its
height after t seconds is modeled by a quadratic
function. The height is 294 feet after 9 seconds and
310 feet after 13 seconds. What is the height, in feet,
after 18 seconds?$seed$,
  $seed${"A":"96","B":"192","C":"222","D":"240"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (240) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 240, whereas distractors like A) 96 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000161$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$y = x^2 - 10x + k$$
$$y = 2 x + 2$$
The system has two solutions with positive y-
coordinates in the ratio 1 : 3. What is the value of
the constant k?$seed$,
  $seed${"A":"38","B":"29","C":"$\\frac{95}{4}$","D":"$\\frac{103}{4}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{103}{4}$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $\frac{103}{4}$, whereas distractors like A) 38 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000162$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$y = (x - 1)^2 - 6$$
$$y = -2x + 11$$
The graphs intersect at two points. What is
the greater y-coordinate minus the smaller y-
coordinate?$seed$,
  $seed${"A":"8","B":"12","C":"14","D":"16"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (16) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 16, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000163$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$y = x^2 - 6x + 8$$
$$y = -x^2 + 2 x + 2$$
The system has two real solutions. What is the product of the y-coordinates of the solutions?$seed$,
  $seed${"A":"-3","B":"-1","C":"2","D":"3"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-3) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -3, whereas distractors like B) -1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000164$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$For $f(x) = x^2$, let A be the average rate of change
from $x = 1$ to $x = 3$, and let B be the average rate of
change from $x = 3$ to $x = 5.$ Which statement is true?$seed$,
  $seed${"A":"$A = B$","B":"$A = 2 B$","C":"$B = A + 2$","D":"$B = 2 A$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($B = 2 A$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $B = 2 A$, whereas distractors like A) $A = B$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000165$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function $f(x) = x^2 + bx + c$ decreases for $x \le  6$
and increases for $x \ge  6.$ Its graph has two distinct integer x-intercepts, and the greater x-intercept is 11.
What is b+ c?$seed$,
  $seed${"A":"-25","B":"-12","C":"-1","D":"11"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-1) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -1, whereas distractors like A) -25 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000166$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$Jack is planning to build a raised garden bed in the
shape of a right triangle. The length of the longer
leg is 70 units greater than twice the length of the
shorter leg. The function a gives the area, in square
units, of the garden bed when the longer leg has a
length of x units, where $x > 70.$ Which equation defines a?$seed$,
  $seed${"A":"$a(x) = \\frac{1}{2}x^2 - 35x$","B":"$a(x) = \\frac{1}{4}x^2 - \\frac{35}{x} 2$","C":"$a(x) = x^2 + 35 x$","D":"$a(x) = \\frac{1}{4}x^2 + \\frac{35}{x} 2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($a(x) = \frac{1}{4}x^2 - \frac{35}{x} 2$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $a(x) = \frac{1}{4}x^2 - \frac{35}{x} 2$, whereas distractors like A) $a(x) = \frac{1}{2}x^2 - 35x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000167$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$y = x - 1$$
$$y = 19(x - 1)^2 - 20$$
A solution to the given system of equations is(x, y).
What is one possible value of x - 1?$seed$,
  $seed${"A":"-2","B":"$-\\frac{20}{19}$","C":"-1","D":"$-\\frac{1}{19}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-1) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -1, whereas distractors like A) -2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000168$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$(x - 9)^2 + 11(x - 9) + 24 = 0$$
The solutions to the given equation are m - 9 and
n - 6, where m and n are constants. Which of the
following could be the value of m + n?$seed$,
  $seed${"A":"-3","B":"0","C":"8","D":"22"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (22) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 22, whereas distractors like A) -3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000169$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$x - a = (x - a)(x - 14)$$
Which of the following are solutions to the given
equation, where a is a constant and $a > 15$?
I. a
II. 14
III. 15$seed$,
  $seed${"A":"I and II only","B":"I and III only","C":"II and III only","D":"I, II, and III"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (I and III only) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces I and III only, whereas distractors like A) I and II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$A quadratic function f satisfies $f(2) = 18$,$f(10) = 18$,
and $f(5) = -6$. What is the value of f(0)?$seed$,
  $seed${"A":"26","B":"34","C":"50","D":"42"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (50) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 50, whereas distractors like A) 26 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A quadratic function f has its minimum at $x = 3$
and satisfies $f(0) = 20$. The function g is defined by
$g(x) = f(x) + 8$ x and has its minimum at $x = 1.$ What
is the minimum value of g?$seed$,
  $seed${"A":"10","B":"14","C":"18","D":"20"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (18) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 18, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A quadratic function f satisfies $f(-2) = 31$,$f(1) = 4$,
and $f(4) = 31$. The function g is defined by g(x) =
f(2x - 1) + 12 x. What is the minimum value of g?$seed$,
  $seed${"A":"13","B":"10","C":"7","D":"16"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (13) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 13, whereas distractors like B) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$One side of a flat board has an area of 360 square
inches. If a pressure of 40 pounds per square inch
of area is exerted on this side of the board, what is
the total force, in pounds, exerted on this side of the
board?$seed$,
  $seed${"A":"9","B":"320","C":"400","D":"14,400"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (14,400) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 14,400, whereas distractors like A) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$If x is a positive integer, the expression 0.35x represents what percent of x?$seed$,
  $seed${"A":"35","B":"65","C":"135","D":"165"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (35) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 35, whereas distractors like B) 65 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000016f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The price to rent an event space is 1,050 dollars for
the first 3 hours and 250 dollars for each additional
hour. What is the total price, in dollars, to rent the
event space for 10 hours?$seed$,
  $seed${"A":"1,750","B":"2,800","C":"3,550","D":"4,900"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2,800) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2,800, whereas distractors like A) 1,750 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000170$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$A certain university's research farm is 1,000 acres, of
which 76 acres contain rice. What percentage of the
acres of this research farm contain rice?$seed$,
  $seed${"A":"0.76%","B":"7.6%","C":"76%","D":"760%"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (7.6%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 7.6%, whereas distractors like A) 0.76% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000171$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$If$\frac{x}{y}= 76$ and $\frac{cx}{4y}= 76$, what is the value of c?$seed$,
  $seed${"A":"4","B":"19","C":"76","D":"304"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 4, whereas distractors like B) 19 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000172$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$There is a proportional relationship between p and
t. If $p = 5$,610 when $t= 7$,480, then what is the value
of t when $p = 4$,488?$seed$,
  $seed${"A":"2,618","B":"3,366","C":"5,984","D":"6,358"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (5,984) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 5,984, whereas distractors like A) 2,618 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000173$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$medium$seed$, NULL,
  $seed$An object's average acceleration, in meters per second squared, is the change in the object's speed, in
meters per second, divided by the time during which
the change occurred, in seconds. A certain object's
speed changes by 12 meters per second in 5 seconds.
What is this object's average acceleration, in meters
per second squared, during this time period?$seed$,
  $seed${"A":"0.42","B":"2.4","C":"7","D":"17"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2.4) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2.4, whereas distractors like A) 0.42 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000174$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$Two candidates ran for the office of mayor of a town.
A total of 4,020 votes were cast, and one candidate received twice as many votes as the other. How many
votes did the winning candidate receive?$seed$,
  $seed${"A":"3,015","B":"2,680","C":"2,010","D":"1,340"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (2,680) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2,680, whereas distractors like A) 3,015 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000175$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$A number f is 180% greater than a positive number
g. A number h is 55% less than f. The number h is
how many times g?$seed$,
  $seed${"A":"0.81","B":"0.99","C":"1.26","D":"1.54"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (1.26) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 1.26, whereas distractors like A) 0.81 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000176$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$Average acceleration is the change in speed divided
by the elapsed time. An object's speed changes by 48
meters per second in 5 seconds. What is its average
acceleration, in meters per second squared?$seed$,
  $seed${"A":"0.1","B":"9.6","C":"43","D":"53"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (9.6) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 9.6, whereas distractors like A) 0.1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000177$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$An event space costs $\$1,200$ for the first 3 hours and
$\$200$ for each additional hour. What is the total price,
in dollars, for 10 hours?$seed$,
  $seed${"A":"5,000","B":"3,200","C":"2,600","D":"1,400"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2,600) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 2,600, whereas distractors like A) 5,000 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000178$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$A number f is 120% greater than a positive number
g. A number h is 10% less than the number f. The
number h is how many times the number g?$seed$,
  $seed${"A":"0.12","B":"0.22","C":"1.08","D":"1.98"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1.98) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 1.98, whereas distractors like A) 0.12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000179$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$In 2007, Elijah earned 17% more than in 2006, and in
2008 he earned 3% more than in 2007. If Elijah earned
y times as much in 2006 as in 2008, which of the following is closest to y?$seed$,
  $seed${"A":"0.1765","B":"0.5100","C":"0.8298","D":"1.2051"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (0.8298) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 0.8298, whereas distractors like A) 0.1765 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017a$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$The result of increasing the quantity x by 600% is 168.
What is the value of x?$seed$,
  $seed${"A":"24","B":"28","C":"432","D":"1,008"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (24) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 24, whereas distractors like B) 28 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017b$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$The result of increasing the quantity x by 500% is 150.
What is x?$seed$,
  $seed${"A":"25","B":"30","C":"350","D":"750"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (25) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 25, whereas distractors like B) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017c$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$easy$seed$, NULL,
  $seed$The positive number a is 220% of the number b, and
a is 70% of the number c. If c is p% of b, which of the
following is closest to the value of p?$seed$,
  $seed${"A":"154","B":"171","C":"214","D":"314"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (314) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 314, whereas distractors like A) 154 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017d$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$While the mass of an object is the same everywhere,
the weight of an object is not the same on different
planets. An object has a weight of 70.00 pounds on
Earth and a weight of 74.62 pounds on Saturn. The
object's weight on Jupiter is 252.8% of its weight on
Earth. If the object's weight on Saturn is x% of its
weight on Jupiter, which of the following is closest
to the value of x?$seed$,
  $seed${"A":"42.17","B":"69.76","C":"176.96","D":"269.48"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (42.17) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 42.17, whereas distractors like B) 69.76 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017e$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The number of muskrat in a 133-acre area is estimated to be 2,128. What is the estimated population
density, in muskrat per acre, of this area?$seed$,
  $seed${"A":"16","B":"133","C":"149","D":"2,144"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (16) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 16, whereas distractors like B) 133 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000017f$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Ratios, rates, proportional relationships, and units$seed$, $seed$easy$seed$, NULL,
  $seed$The number of deer in a 134-square mile area is estimated to be 2,278. What is the estimated population
density, in deer per square mile, of this area?$seed$,
  $seed${"A":"17","B":"134","C":"151","D":"2,295"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (17) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Ratios, rates, proportional relationships, and units) principles directly to the given conditions produces 17, whereas distractors like B) 134 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000180$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$medium$seed$, NULL,
  $seed$The positive number a is 2,800% of c, and c is 20% of
b. What is a - b in terms of c?$seed$,
  $seed${"A":"23c","B":"140 c","C":"560 c","D":"2240 c"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (23c) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 23c, whereas distractors like B) 140 c arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000181$seed$,
  $seed$math$seed$, $seed$Problem-Solving and Data Analysis$seed$, $seed$Percentages$seed$, $seed$hard$seed$, NULL,
  $seed$The value of an autographed baseball increased by
181% from the end of 2017 to the end of 2018 and then
decreased by 14% from the end of 2018 to the end of
2019. What was the net percentage increase in the
value of the autographed baseball from the end of
2017 to the end of 2019?$seed$,
  $seed${"A":"141.66%","B":"155.66%","C":"167.00%","D":"220.34%"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (141.66%) is correct. Applying Digital SAT Problem-Solving and Data Analysis (Percentages) principles directly to the given conditions produces 141.66%, whereas distractors like B) 155.66% arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
