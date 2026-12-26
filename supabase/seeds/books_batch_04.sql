-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 4 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000006a .. 00000000-0000-4000-c001-00000000008c
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000006a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$An airplane begins descending from a cruising altitude of 33,000 feet at a constant rate of 1,800 feet per
minute. How does its distance from its cruising altitude change over time?$seed$,
  $seed${"A":"It increases linearly.","B":"It decreases linearly.","C":"It increases exponen- tially.","D":"It decreases exponen- tially."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It increases linearly.) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces It increases linearly., whereas distractors like B) It decreases linearly. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000006b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$For the linear function g,$g(6) = 10$ and g(x + 1) -
$g(x) = 4$. Which equation defines g?$seed$,
  $seed${"A":"$g(x) = 6 x + 10$","B":"$g(x) = 6 x + 4$","C":"$g(x) = 4 x - 14$","D":"$g(x) = 4 x - 6$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($g(x) = 4 x - 14$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $g(x) = 4 x - 14$, whereas distractors like A) $g(x) = 6 x + 10$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000006c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Line p is defined by $y = \frac{7}{5}x-$ $\frac{49}{5}$. Line r is perpendicular to p and passes through (12,7). If r is defined by
ax + by = 1, where a and b are constants, what is b?$seed$,
  $seed${"A":"$-\\frac{7}{11}$","B":"$-\\frac{5}{11}$","C":"$\\frac{5}{109}$","D":"$\\frac{7}{109}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{7}{109}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{7}{109}$, whereas distractors like A) $-\frac{7}{11}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000006d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Line h is defined by $\frac{1}{2}$x + $\frac{1}{9}$y - 54 = 0. Line j is perpendicular to h. What is the slope of j?$seed$,
  $seed${"A":"$-\\frac{9}{2}$","B":"$-\\frac{2}{9}$","C":"$\\frac{9}{2}$","D":"$\\frac{2}{9}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{2}{9}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{2}{9}$, whereas distractors like A) $-\frac{9}{2}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000006e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function $v(t) = 9$ t+ 70 gives the volume of water,
in liters, in a tank t minutes after a hose was turned
on. What is the interpretation of 70?$seed$,
  $seed${"A":"The volume increases by 70 liters per minute.","B":"The tank holds at most 70 liters.","C":"It takes 70 hours to fill the tank.","D":"The tank held 70 liters when the hose was turned on."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The tank held 70 liters when the hose was turned on.) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces The tank held 70 liters when the hose was turned on., whereas distractors like A) The volume increases by 70 liters per minute. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000006f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Line p contains (34,0) and (34,34). Which equation
defines p?$seed$,
  $seed${"A":"$x = 0$","B":"$x = 34$","C":"$y = 0$","D":"$y = 34$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($x = 34$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $x = 34$, whereas distractors like A) $x = 0$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000070$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$For the linear function f, $f(4) = 17$ and $f(8) = 1$.
Which equation defines f?$seed$,
  $seed${"A":"$f(x) = -\\frac{x}{4}+ 18$","B":"$f(x) = \\frac{x}{4}- 1$","C":"$f(x) = -4x + 21$","D":"$f(x) = -4x + 33$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($f(x) = -4x + 33$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $f(x) = -4x + 33$, whereas distractors like A) $f(x) = -\frac{x}{4}+ 18$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000071$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function $p(x) = 158 - 4x$ gives the number of
blank sheets remaining in a printer x days after it
was loaded. What is the best interpretation of p(8) =
126?$seed$,
  $seed${"A":"The number of sheets decreased by 8 after 126 days.","B":"There were 8 sheets remaining after 126 days.","C":"There were 126 sheets remaining after 8 days.","D":"The number of sheets decreased by 126 after 8 days."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (There were 126 sheets remaining after 8 days.) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces There were 126 sheets remaining after 8 days., whereas distractors like A) The number of sheets decreased by 8 after 126 days. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000072$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A dog walker charges $\$15$ per walk. Which equation
gives the total charge t, in dollars, for w walks?$seed$,
  $seed${"A":"$t= 15 w$","B":"$t= w + 15$","C":"$15 = tw$","D":"$15 = t+ w$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($t= 15 w$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $t= 15 w$, whereas distractors like B) $t= w + 15$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000073$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$An electrician charges $\$70$ per hour for labor plus
$\$125$ for parts. Which function gives the total charge
f(x), in dollars, for a job taking x hours?$seed$,
  $seed${"A":"$f(x) = 70 x - 125$","B":"$f(x) = 70 x + 125$","C":"$f(x) = 70 x$","D":"$f(x) = x + 125$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($f(x) = 70 x + 125$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $f(x) = 70 x + 125$, whereas distractors like A) $f(x) = 70 x - 125$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000074$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Under a magnifying lens, an object's apparent length
is 350% of its actual length. Which type of function
best models apparent length as a function of actual
length?$seed$,
  $seed${"A":"Decreasing exponen- tial","B":"Decreasing linear","C":"Increasing exponen- tial","D":"Increasing linear"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Increasing linear) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces Increasing linear, whereas distractors like A) Decreasing exponen- tial arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000075$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A moving truck rental company charges its customers $\$165$ for the first hour of renting a truck
and $\$95$ for each additional hour, plus the cost of
gas used. Which equation represents this situation,
where y is the total cost, in dollars, of renting a truck
from this company for x hours, w is the cost, in dollars, of gas used, and $x \ge  1$?$seed$,
  $seed${"A":"$y = 95(x - 1) + w$","B":"$y = 165 + 95 + w$","C":"$y = 165 + 95 x + w$","D":"$y = 165 + 95(x - 1) +w$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($y = 165 + 95(x - 1) +w$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = 165 + 95(x - 1) +w$, whereas distractors like A) $y = 95(x - 1) + w$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000076$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A museum exhibit displays 69 artifacts on day 1. On
each following day, 7 artifacts are added to the exhibit. The function $f(x) = 7(x - 1) + 69$ represents
this situation, where f(x) is the total number of artifacts exhibited at the end of day x. According to the
function, what is the number of artifacts that have
been added to the exhibit by the end of day x?$seed$,
  $seed${"A":"69","B":"7x","C":"7x + 69","D":"7(x - 1)"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (7(x - 1)) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 7(x - 1), whereas distractors like A) 69 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000077$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In an experiment, two solutions are combined such
that the volume of the mixture increases at a constant rate of 2.6 milliliters per minute. Which of the
following describes the total volume of the mixture
as a function of time?$seed$,
  $seed${"A":"Increasing linear","B":"Decreasing linear","C":"Increasing exponential","D":"Decreasing exponential"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Increasing linear) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces Increasing linear, whereas distractors like B) Decreasing linear arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000078$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A studio charges $\$26.40$ per class. Under a promotion, the first class is free and the second class costs
half the regular price. Each later class costs the regular price. Which function gives the total cost f(x),
in dollars, for x classes, where x is an integer and
$$x \ge  2?$$$seed$,
  $seed${"A":"$f(x) = 26.4x - 13.2$","B":"$f(x) = 26.4(x - 2) + 13.2$","C":"$f(x) = 26.4(x - 1) + 13.2$","D":"$f(x) = 13.2x$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($f(x) = 26.4(x - 2) + 13.2$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $f(x) = 26.4(x - 2) + 13.2$, whereas distractors like A) $f(x) = 26.4x - 13.2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000079$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Perpendicular lines k and ` intersect at(9, m + 3).
Line k also contains (4, m). Which point must lie on
line` for every real value of m?$seed$,
  $seed${"A":"(m - 6,-4)","B":"(m + 9,24)","C":"(21, m- 17)","D":"(24, m+ 12)"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ((21, m- 17)) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces (21, m- 17), whereas distractors like A) (m - 6,-4) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A dance studio charges an introductory fee for the
first 3 lessons and a fixed fee for each additional lesson. One student took 4 lessons and was charged
$\$60$. Another took 16 lessons and was charged $\$300$.
Which function f gives the total charge, in dollars,
for x lessons, where x is an integer greater than 2?$seed$,
  $seed${"A":"$f(x) = 15 x$","B":"$f(x) = 15 x + 60$","C":"$f(x) = 20 x$","D":"$f(x) = 20 x - 20$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($f(x) = 20 x - 20$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $f(x) = 20 x - 20$, whereas distractors like A) $f(x) = 15 x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A stapler manufacturer calculates monthly profit by
subtracting fixed monthly costs from monthly sales
revenue. The equation 11,000 = 2.00x - 6,500 represents a month in which x staplers are manufactured
and sold. What is the best interpretation of 2.00x?$seed$,
  $seed${"A":"The monthly sales revenue, in dollars, from sell- ing x staplers","B":"The sales revenue, in dollars, from each stapler sold","C":"The monthly cost, in dollars, of manufacturing each stapler","D":"The monthly cost, in dollars, of manufacturing x staplers"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The monthly sales revenue, in dollars, from sell- ing x staplers) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces The monthly sales revenue, in dollars, from sell- ing x staplers, whereas distractors like B) The sales revenue, in dollars, from each stapler sold arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A landscape architect charges $\$136$ for the first hour
of work and $\$68$ for each additional hour of work.
Which of the following functions gives the charge
C(h), in dollars, for h hours of work, where h is a
positive integer?$seed$,
  $seed${"A":"$C(h) = 68 h + 68$","B":"$C(h) = 68 h + 136$","C":"$C(h) = 136 h + 68$","D":"$C(h) = 136 h + 204$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($C(h) = 68 h + 68$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $C(h) = 68 h + 68$, whereas distractors like B) $C(h) = 68 h + 136$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The linear function h is defined by $h(x) = c - 6x$,
where c is a constant. If $h(d - 4) = 8$ d, where d is
a constant, which of the following expressions represents the value of c?$seed$,
  $seed${"A":"2d - 24","B":"2d + 24","C":"14d - 24","D":"14d + 24"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (14d - 24) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 14d - 24, whereas distractors like A) 2d - 24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A set designer is hammering nails along the top edge
of a wall with a length of 3x feet, where x is a positive
integer, to hang garland. The designer hammers the
first nail at the left edge of the wall. Starting from the
first nail, the designer hammers an additional nail
every $\frac{3}{8}$foot along the entire length of the wall, with
the last nail at the right edge. Which equation best
represents this situation, where y is the total number
of nails?$seed$,
  $seed${"A":"$y = \\frac{3}{x} 8$","B":"$y = \\frac{3}{8}x + 1$","C":"$y = 8 x$","D":"$y = 8 x + 1$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($y = 8 x + 1$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = 8 x + 1$, whereas distractors like A) $y = \frac{3}{x} 8$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000007f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The number b is 15 more than half of the number
a. Which equation represents the relationship between a and b?$seed$,
  $seed${"A":"$b = 30 a$","B":"$b = 15 a + 2$","C":"$b = \\frac{a}{15}+ 2$","D":"$b = \\frac{a}{2}+ 15$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($b = \frac{a}{2}+ 15$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $b = \frac{a}{2}+ 15$, whereas distractors like A) $b = 30 a$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000080$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Line k is defined by 4x - 6y = 17. Line j is perpendicular to line k in the xy-plane. What is the slope of
line j?$seed$,
  $seed${"A":"$\\frac{2}{3}$","B":"$\\frac{3}{2}$","C":"$-\\frac{3}{2}$","D":"$-\\frac{2}{3}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($-\frac{3}{2}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $-\frac{3}{2}$, whereas distractors like A) $\frac{2}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000081$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Line p is defined by kx + 8 $y = 17.$ It passes through
(r,0) and (0, t), where k, r, and t are nonzero constants and r 6= t. Which expression represents k?$seed$,
  $seed${"A":"$\\frac{17}{t}$","B":"$\\frac{17}{r}$","C":"$\\frac{8}{t}$","D":"$\\frac{8}{r}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{17}{r}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{17}{r}$, whereas distractors like A) $\frac{17}{t}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000082$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Megan exercises for a total of 14 hours each week.
She runs for 200 minutes, swims for x minutes, and
bikes for y minutes. The equation $y = 840$ - x - 200
models this relationship. Which statement must be
true?$seed$,
  $seed${"A":"Megan runs for 780 minutes and bikes for 200 minutes each week.","B":"Megan swims and bikes for a total of 640 minutes each week.","C":"If Megan does not swim, she runs for 260 min- utes each week.","D":"If Megan does not bike, she swims for 390 min- utes each week."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Megan swims and bikes for a total of 640 minutes each week.) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces Megan swims and bikes for a total of 640 minutes each week., whereas distractors like A) Megan runs for 780 minutes and bikes for 200 minutes each week. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000083$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, perpendicular lines k and j intersect
at (5,26). Line j passes through the origin, and line k
passes through (p,0). What is p?$seed$,
  $seed${"A":"-130.2","B":"-129.8","C":"139.8","D":"140.2"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (140.2) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 140.2, whereas distractors like A) -130.2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000084$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The cost of renting a piece of equipment is $\$64$ n for
the first day and $\$32$ n for each additional day, where
n is a positive integer. Which of the following functions gives the cost C(x), in dollars, of renting this
equipment for x days, where x is a positive integer?$seed$,
  $seed${"A":"$C(x) = 32 nx + 32 n$","B":"$C(x) = 32 nx + 64 n$","C":"$C(x) = 64 nx + 32 n$","D":"$C(x) = 64 nx - 32n$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($C(x) = 32 nx + 32 n$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $C(x) = 32 nx + 32 n$, whereas distractors like B) $C(x) = 32 nx + 64 n$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000085$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$3x - 4y = -2$$
$$2x + y = 17$$
Line n passes through the intersection of the two
lines in the given system and is perpendicular to
5x + 2 $y = 13.$ Line n meets the coordinate axes at P
and Q. If O is the origin, what is the area of triangle
OP Q?$seed$,
  $seed${"A":"$\\frac{13}{5}$","B":"$\\frac{13}{2}$","C":"$\\frac{169}{20}$","D":"$\\frac{169}{10}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{169}{20}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{169}{20}$, whereas distractors like A) $\frac{13}{5}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000086$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A laboratory starts with 300 grams of substance X
and 20 grams of substance Y. Each experiment uses
5 grams of X and 10 grams of Y. After the same number of experiments, x grams of X and y grams of Y
remain. Which equation relates x and y?$seed$,
  $seed${"A":"$y = 2 x - 580$","B":"$y = \\frac{1}{x}- 130 2$","C":"$y = -2x + 620$","D":"$y = -\\frac{1}{2}x + 170$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 2 x - 580$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = 2 x - 580$, whereas distractors like B) $y = \frac{1}{x}- 130 2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000087$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function h is defined by $h(x) = 6$ x+ 18. Its graph
has x-intercept (a,0) and y-intercept (0, b). What is
$$a + b?$$$seed$,
  $seed${"A":"24","B":"21","C":"18","D":"15"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (15) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 15, whereas distractors like A) 24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000088$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The points $A = (0$,3),$B = (5$ b, b), and $C = (10$ b,-b)
lie on one straight line, where b is positive. What are
the coordinates of C?$seed$,
  $seed${"A":"(5,1)","B":"(10,-1)","C":"(15,-0.5)","D":"(20,-2)"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ((10,-1)) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces (10,-1), whereas distractors like A) (5,1) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000089$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A boat rental company charges $\$95$ for the first 2
hours of renting a boat and $\$38$ for each additional
half hour, plus a fuel charge. Which equation represents this situation, where y is the total cost, in dollars, of renting a boat for x hours, f is the fuel charge,
in dollars, and $x \ge  2$?$seed$,
  $seed${"A":"$y = 95 + 38(x - 2) + f$","B":"$y = 95 + 76 x + f$","C":"$y = 95 + 76(x - 2) + f$","D":"$y = 95 + 38(2 x - 2) +f$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($y = 95 + 76(x - 2) + f$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = 95 + 76(x - 2) + f$, whereas distractors like A) $y = 95 + 38(x - 2) + f$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000008a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$For groups of 40 or more passengers, a ferry charges
$\$34$ per passenger for the first 40 passengers and
$\$21$ for each additional passenger. Which function
f gives the total charge, in dollars, for a group with
n passengers, where $n \ge  40$?$seed$,
  $seed${"A":"$f(n) = 21 n + 34$","B":"$f(n) = 21 n + 520$","C":"$f(n) = 21 n + 1,360$","D":"$f(n) = 55 n - 840$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($f(n) = 21 n + 520$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $f(n) = 21 n + 520$, whereas distractors like A) $f(n) = 21 n + 34$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000008b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The point (5,2) lies on the line ax + by = 46. The line
4bx - ay = 13 is parallel to 3x - 2y = 11. What is the
value of a + b?$seed$,
  $seed${"A":"5","B":"46","C":"14","D":"11"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (11) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 11, whereas distractors like A) 5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000008c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A linear function f satisfies f(x + 4) - $f(x) = 10$
for all real x. The function g is defined by g(x) =
f(3x - 2) - 2f(x + 1). If $g(4) = 7$, what is the value
of f(0)?$seed$,
  $seed${"A":"-17","B":"7","C":"-7","D":"17"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-7) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces -7, whereas distractors like A) -17 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
