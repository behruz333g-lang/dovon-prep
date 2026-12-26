-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 7 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000000d3 .. 00000000-0000-4000-c001-0000000000f5
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000000d3$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$Which expressions have a factor of the form 4x + 7 b
for some nonpositive integer b?
$$I. 16x^2 - 49$$
$$II. 16x^2 + 56 x + 49$$
III. $64x^3 + 343$$seed$,
  $seed${"A":"I only","B":"II and III only","C":"I and III only","D":"I, II, and III"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces I only, whereas distractors like B) II and III only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d4$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$P(x - 1) = (x^2 - x + 5) Q(x - 2)$$
The polynomials P and Q satisfy the given identity.
The constant term of Q(x) is 2. What is the sum of
the coefficients of P(x)?$seed$,
  $seed${"A":"10","B":"14","C":"11","D":"It cannot be determined."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (14) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 14, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d5$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The polynomial $g(x) = x^3 + ax + b$ is divisible by
(x - 1)(x - 2). What is a?$seed$,
  $seed${"A":"-7","B":"-4","C":"4","D":"8"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-7) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -7, whereas distractors like B) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d6$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = (x - 5)(x - 9)(x + 2)$$
The function f is defined by the given equation. If
$g(x) = f(x + 3)$, what is the sum of the zeros of g?$seed$,
  $seed${"A":"3","B":"9","C":"12","D":"21"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 3, whereas distractors like B) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d7$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The expression (x + a)(x + b) can be rewritten as
$x^2 + cx - 12$, where a, b, and c are integers. What
is the greatest possible value of a - b?$seed$,
  $seed${"A":"13","B":"11","C":"8","D":"7"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (13) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 13, whereas distractors like B) 11 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d8$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$When a polynomial P(x) is divided by $x^2 + 2$, the remainder is 5. When it is divided by $x^2 + 1$, the remainder is 7. What is the remainder when P(x) is
divided by $x^4 + 3$ $x^2 + 2$?$seed$,
  $seed${"A":"$2x^2 + 5$","B":"$3x^2 + 4$","C":"$2x^2 + 9$","D":"$3x^2 + 7$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($2x^2 + 9$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $2x^2 + 9$, whereas distractors like A) $2x^2 + 5$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d9$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$A polynomial P(x) has remainder 4 when divided by
x+1 and remainder 7 when divided by x-2. What is
the remainder when P(x) is divided by(x+ 1)(x-2)?$seed$,
  $seed${"A":"x + 5","B":"x + 7","C":"x - 4","D":"x - 2"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (x + 5) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces x + 5, whereas distractors like B) x + 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000da$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The identity below holds for every real x, and f is a
quadratic polynomial. What is the minimum value
of f(x)?
$$(x - 3)f(x) = 2 x^3 - 7x^2 - x + 12$$$seed$,
  $seed${"A":"-4","B":"$-\\frac{31}{8}$","C":"$\\frac{1}{4}$","D":"$-\\frac{33}{8}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($-\frac{33}{8}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $-\frac{33}{8}$, whereas distractors like A) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000db$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$For a nonzero real constant r, which expression
must be a factor of $5x^2 + (45$ r + 7) x + 63 r for every
permitted r?
$$I.x + 9 r II.5x + 7 r$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000dc$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The polynomial $P(x) = 6$ $x^2 + bx + c$ can be written
as (mx + n)(px + q), where m,n,p, and q are positive
integers. If $P(1) = 120$, what is the greatest possible
value of b?$seed$,
  $seed${"A":"60","B":"86","C":"77","D":"113"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (86) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 86, whereas distractors like A) 60 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000dd$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is a factor of $49x^2$(y-3)-4(y-$3)^3$?$seed$,
  $seed${"A":"(7x - 2)(y - 3)","B":"7x + 2 y - 3","C":"7x + 2 y - 6","D":"49x - 4y + 12"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (7x + 2 y - 6) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 7x + 2 y - 6, whereas distractors like A) (7x - 2)(y - 3) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000de$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$$$3^x = 27$$
How many solutions does the given equation have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Exactly one) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces Exactly one, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000df$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$^{20} - 4)^{20}$$
$$((x\frac{x}{5x})^2 + \frac{4x}{5x}^2$$
The given expression is equivalent to$\frac{1}{5}$$x^c$, where c is
a constant and $x > 0.$ What is c?$seed$,
  $seed${"A":"4","B":"5","C":"19","D":"21"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (19) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 19, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e0$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$5|x - 5|= 10$$
What is the sum of the solutions to the given equation?$seed$,
  $seed${"A":"-2","B":"0","C":"10","D":"15"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (10) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 10, whereas distractors like A) -2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e1$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$\frac{1}{41}= \frac{1}{R1}+ \frac{1}{R2}$$
The given equation relates the resistances, R1 and
R2, in ohms, of two resistors arranged in parallel in
a circuit with a total resistance of 41 ohms, where
R1 and R2 are positive. Which equation correctly expresses R1 in terms of R2?$seed$,
  $seed${"A":"$R1 = 41 + R2$","B":"$R1 = 41 - R2$","C":"$R1 = \\frac{41R2}{R2+ 41}$","D":"$R1 = \\frac{41R2}{R2} - 41$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($R1 = \frac{41R2}{R2} - 41$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $R1 = \frac{41R2}{R2} - 41$, whereas distractors like A) $R1 = 41 + R2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e2$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$|2x - 3|= -8$$
How many solutions does the given equation have?$seed$,
  $seed${"A":"Zero","B":"One","C":"Two","D":"Infinitely many"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Zero) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces Zero, whereas distractors like B) One arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e3$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$If|16 - 2x|= 58, which of the following is a value of
$$8 - x?$$$seed$,
  $seed${"A":"0","B":"8","C":"29","D":"42"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (29) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 29, whereas distractors like A) 0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e4$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$x = 8$$
$$y = \frac{24}{x}$$
The graphs of the equations in the given system intersect at the point(x, y) in the xy-plane. What is the
value of y?$seed$,
  $seed${"A":"192","B":"32","C":"16","D":"3"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (3) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 3, whereas distractors like A) 192 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e5$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function h is defined by $h(x) = 8|x|$. What is the
value of h(-5)?$seed$,
  $seed${"A":"-40","B":"3","C":"13","D":"40"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (40) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 40, whereas distractors like A) -40 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e6$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$x^2 - + k$$
$$g(x) = \frac{10x}{x}$$
$$- 5$$
The function g is defined for $x > 5$ by the given equation. Its minimum value is 18. What is k?$seed$,
  $seed${"A":"81","B":"100","C":"106","D":"121"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (106) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 106, whereas distractors like A) 81 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e7$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$(x -^2$$
$$p(x) = ((c)+ 180)/(3c))$$
The function p is defined by the given equation,
where c is a positive constant. If $p(c) = 12$, what is
$$p(2c)?$$$seed$,
  $seed${"A":"$\\frac{11}{3}$","B":"$\\frac{13}{3}$","C":"$\\frac{41}{3}$","D":"$\\frac{59}{3}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{41}{3}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $\frac{41}{3}$, whereas distractors like A) $\frac{11}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e8$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function f satisfies $f(x) = 2$ f(x + 2) - 2x for all
real x. If $f(1) = 6$, what is f(5)?$seed$,
  $seed${"A":"3","B":"7","C":"5","D":"6"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (5) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 5, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000e9$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function is defined by $f(x) = a(x-h)^3+k$, where
$a < 0$,$h > 0$, and $k < 0.$ Which description could represent its graph?$seed$,
  $seed${"A":"A decreasing cubic curve with its point of inflec- tion at(h, k) in quadrant IV.","B":"An increasing cubic curve with its point of inflec- tion in quadrant I.","C":"A downward-opening parabola with vertex (h, k) in quadrant IV.","D":"A decreasing cubic curve with its point of inflec- tion at(-h, k) in quadrant III."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (A decreasing cubic curve with its point of inflec- tion at(h, k) in quadrant IV.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces A decreasing cubic curve with its point of inflec- tion at(h, k) in quadrant IV., whereas distractors like B) An increasing cubic curve with its point of inflec- tion in quadrant I. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ea$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are linear. If $f(2) = 7$,$f(5) = 16$,
f(g(1)) = 19, and g(f(1)) = 13, what is the value of
$$g(0)?$$$seed$,
  $seed${"A":"$\\frac{13}{3}$","B":"$\\frac{11}{3}$","C":"5","D":"6"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{11}{3}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $\frac{11}{3}$, whereas distractors like A) $\frac{13}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000eb$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by $f(x) = 3$ x + 4
and $g(x) = mx + n$. If f(g(x))- g(f(x)) = 10 for every
real x, and $g(2) = 11$, what is g(-3)?$seed$,
  $seed${"A":"-1","B":"13","C":"5","D":"1"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1, whereas distractors like A) -1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ec$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$An exponential function f gives the estimated
amount of an X-ray beam's initial intensity remaining after passing through a w-centimeter-thick window made of beryllium. The function estimates that
after passing through a 1.8-centimeter-thick window, the amount of the X-ray beam's initial intensity
remaining is 0.65. Which equation could define f?$seed$,
  $seed${"A":"$f(w) = 0.65(0.78)^{w-}1.8$","B":"$1w._{8} f(w) = 0.65(0.78)$","C":"$f(w) = 0.65(1.8)^w$","D":"$f(w) = 1.8(0.65)^w$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($f(w) = 0.65(0.78)^{w-}1.8$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(w) = 0.65(0.78)^{w-}1.8$, whereas distractors like B) $1w._{8} f(w) = 0.65(0.78)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ed$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A model estimates that the initial number of photons
in an X-ray beam is 600 when the beam reaches the
surface of a certain material. The model also estimates that when the beam passes through this material, the number of photons in the beam decreases
by 50% for each 13 millimeters of the material the
beam passes through. Which equation represents
this model, where I is the estimated number of photons in the beam when the beam reaches a point x
millimeters from the surface?$seed$,
  $seed${"A":"$13x I = 600(0.5)$","B":"$I = 600(0.5)^x$","C":"$13x I = 600(2)$","D":"$x_{2} I = 600(13)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($13x I = 600(0.5)$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $13x I = 600(0.5)$, whereas distractors like B) $I = 600(0.5)^x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ee$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function $P(x) = 506(1$.013) x models the population of a certain town each year from 1953 through
1968, where x is the number of years after 1953.
Which of the following is the best interpretation of
"P(5) is approximately equal to 540" in this context?$seed$,
  $seed${"A":"The population of the town is estimated to be ap- proximately 5 greater in 1958 than in 1953.","B":"The population of the town is estimated to be ap- proximately 540 in 1958.","C":"The population of the town is estimated to be ap- proximately 5 times greater in 1958 than in 1953.","D":"The population of the town is estimated to in- crease by approximately 540 every 5 years be- tween 1953 and 1968."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The population of the town is estimated to be ap- proximately 540 in 1958.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces The population of the town is estimated to be ap- proximately 540 in 1958., whereas distractors like A) The population of the town is estimated to be ap- proximately 5 greater in 1958 than in 1953. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ef$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(x) = 41(0$.$26)^x$. For any
positive integer n, the value of f(n) is p% less than
the value of f(n - 1). What is the value of p?$seed$,
  $seed${"A":"74","B":"59","C":"41","D":"26"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (74) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 74, whereas distractors like B) 59 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f0$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$12x
The function $f(x) = 900(0$.5) gives the predicted intensity of a beam f(x), in number of photons in the
beam, x millimeters below the surface of a certain
material. What is the best interpretation of f(12) =
450?$seed$,
  $seed${"A":"A beam at the surface of the material has a pre- dicted intensity of 12 photons in the beam.","B":"A beam at the surface of the material has a pre- dicted intensity of 450 photons in the beam.","C":"A beam 12 millimeters below the surface of the material has a predicted intensity of 450 photons in the beam.","D":"A beam 450 millimeters below the surface of the material has a predicted intensity of 900 photons in the beam."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (A beam 12 millimeters below the surface of the material has a predicted intensity of 450 photons in the beam.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces A beam 12 millimeters below the surface of the material has a predicted intensity of 450 photons in the beam., whereas distractors like A) A beam at the surface of the material has a pre- dicted intensity of 12 photons in the beam. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f1$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$An exponential relationship between x and y has
$y = 40$ when $x = 0.$ Whenever x increases by 1,y
increases by 50% of its previous value. Which equation represents this relationship?$seed$,
  $seed${"A":"$y = 40(1.50)^x$","B":"$y = 40(1.05)^x$","C":"$y = 50(1.40)^x$","D":"$y = 50(1.04)^x$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 40(1.50)^x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 40(1.50)^x$, whereas distractors like B) $y = 40(1.05)^x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f2$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$y = 7200(0.85)^x$$
The given equation estimates the value, in dollars, of
a certain car x years after it was purchased. According to the given equation, what was the estimated
value, in dollars, of the car at the time it was purchased?$seed$,
  $seed${"A":"720","B":"6,120","C":"7,200","D":"8,500"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (7,200) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 7,200, whereas distractors like A) 720 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f3$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function h is defined by $h(x) = a^x + b$, where
a and b are positive constants. Its graph passes
through (0,11) and (2,19). What is ab?$seed$,
  $seed${"A":"19","B":"30","C":"33","D":"38"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (30) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 30, whereas distractors like A) 19 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f4$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Sonja bought a laptop in September 2019 for $\$1,000$.
Its value decreased by 2% of the previous month's
value each month for the next 50 months. Which
equation gives its value v, in dollars,m months after purchase, where 0 \le  $m \le  50$?$seed$,
  $seed${"A":"$v = 2,019(0.98)^m$","B":"$v = 2,019(2) m$","C":"$v = 1,000(0.98)^m$","D":"$v = 1,000(2) m$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($v = 1,000(0.98)^m$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $v = 1,000(0.98)^m$, whereas distractors like A) $v = 2,019(0.98)^m$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f5$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Marko bought a camera in September 2019 for
$\$4,000$. Its value decreased by 2% of the previous
month's value each month for the next 50 months.
Which equation gives its value v, in dollars, m
months after purchase, where 0 \le  $m \le  50$?$seed$,
  $seed${"A":"$v = 2,019(0.98)^m$","B":"$v = 2,019(2) m$","C":"$v = 4,000(0.98)^m$","D":"$v = 4,000(2) m$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($v = 4,000(0.98)^m$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $v = 4,000(0.98)^m$, whereas distractors like A) $v = 2,019(0.98)^m$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
