-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 5 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000008d .. 00000000-0000-4000-c001-0000000000af
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000008d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The linear function f satisfies $f(2) = 9$ and f(-4) =
-15. For what value of k do the graphs of $y = f(x)$
and $y = (k$ - 2)x + 3 k intersect at a point whose x-
and y-coordinates are equal?$seed$,
  $seed${"A":"$-\\frac{3}{8}$","B":"$-\\frac{1}{3}$","C":"$\\frac{3}{8}$","D":"$\\frac{3}{4}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($-\frac{3}{8}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $-\frac{3}{8}$, whereas distractors like B) $-\frac{1}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000008e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, line p passes through the points (a,3)
and (2a,11), where a is a positive constant. Line r is
defined by (2a - 5)x + 4 $y = 9.$ If p and r are perpendicular, what is the value of a?$seed$,
  $seed${"A":"$\\frac{5}{2}$","B":"$\\frac{10}{3}$","C":"5","D":"10"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{10}{3}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{10}{3}$, whereas distractors like A) $\frac{5}{2}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000008f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Line k is defined by 9x + 3 $y = 1.$ Line j is perpendicular to line k in the xy-plane and is defined by
ax - 5by = 1, where a and b are constants. Which
of the following must be true about the relationship
between a and b?$seed$,
  $seed${"A":"$3a + 5 b = 0$","B":"$3a - 5b = 0$","C":"$a + 15 b = 0$","D":"$a - 15b = 0$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3a - 5b = 0$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $3a - 5b = 0$, whereas distractors like A) $3a + 5 b = 0$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000090$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$A study established that in a certain park, there are
at least 141 squirrels, consisting of red squirrels and
gray squirrels. The study also established that there
are at least 4 times as many gray squirrels as red
squirrels in this park. Which of the following systems of inequalities best represents this situation,
where g is the number of gray squirrels in this park
and r is the number of red squirrels in this park?$seed$,
  $seed${"A":"$g + r \\le 141; g \\ge 4r$","B":"$g + r \\le 141; g \\le 4r$","C":"$g + r \\ge 141; g \\ge 4r$","D":"$g + r \\ge 141; g \\le 4r$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($g + r \ge 141; g \ge 4r$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $g + r \ge 141; g \ge 4r$, whereas distractors like A) $g + r \le 141; g \ge 4r$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000091$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$$$r > 0.54t$$
The given inequality describes the total rainfall r, in
inches, in a certain area over a period of t hours,
where 0 < $t \le  4.$ Which of the following describes
this rainfall?$seed$,
  $seed${"A":"An average rainfall of exactly 0.54 inches per hour","B":"An average rainfall of more than 0.54 inches per hour","C":"A total rainfall of more than 4 inches","D":"A total rainfall of exactly 4 inches"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (An average rainfall of more than 0.54 inches per hour) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces An average rainfall of more than 0.54 inches per hour, whereas distractors like A) An average rainfall of exactly 0.54 inches per hour arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000092$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$To win a trivia game, a player needs to earn at least
80 total points from correct responses in two rounds.
Correct responses in the first round are worth 3
points each, and correct responses in the second
round are worth 7 points each. Which inequality
represents the situation where the player does not
win, where f ands are the numbers of correct responses in the first and second rounds, respectively?$seed$,
  $seed${"A":"$f +s < 80$","B":"$3f + 7s < 80$","C":"$7f +s > 80$","D":"$7f + 3s > 80$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3f + 7s < 80$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $3f + 7s < 80$, whereas distractors like A) $f +s < 80$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000093$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$Which region contains no points in the solution set
of 7x - 4 $y > 28$?$seed$,
  $seed${"A":"The region x < 0,y > 0","B":"The region x < 0,y < 0","C":"The region x > 0,y > 0","D":"The x-axis"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The region x < 0,y > 0) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces The region x < 0,y > 0, whereas distractors like B) The region x < 0,y < 0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000094$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$Rebecca is collecting 40-milliliter samples of river
water and 15-milliliter samples of lake water. She
needs to collect a total of at least 770 milliliters of
river water and lake water, where the number of
samples of lake water is twice the number of samples of river water. Which inequality represents this
situation, where x is the number of samples of river
water that Rebecca needs to collect?$seed$,
  $seed${"A":"$40(2 x) + 15 x \\le 770$","B":"$40(2 x) + 15 x \\ge 770$","C":"$40x + 15(2 x) \\le 770$","D":"$40x + 15(2 x) \\ge 770$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($40x + 15(2 x) \ge 770$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $40x + 15(2 x) \ge 770$, whereas distractors like A) $40(2 x) + 15 x \le 770$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000095$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$A soccer team needs new equipment. The team will
buy soccer balls for $\$19.50$ each and shin guards for
$\$10.25$ per pair. The team cannot spend more than
$\$550$ on this equipment. Every player needs a pair
of shin guards, so the team will buy at least 12 pairs.
Under these conditions, which system of inequalities
gives the possible number of soccer balls,x, and possible number of pairs of shin guards,y, the team can
buy?$seed$,
  $seed${"A":"$10.25x + 19.50y \\ge 550; x \\ge 12$","B":"$10.25x + 19.50y \\le 550; x \\ge 12$","C":"$19.50x + 10.25y \\ge 550; y \\ge 12$","D":"$19.50x + 10.25y \\le 550; y \\ge 12$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($19.50x + 10.25y \le 550; y \ge 12$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $19.50x + 10.25y \le 550; y \ge 12$, whereas distractors like A) $10.25x + 19.50y \ge 550; x \ge 12$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000096$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$The minimum value of x is 9 less than 6 times another number n. Which inequality shows the possible values of x?$seed$,
  $seed${"A":"$x \\le 6n - 9$","B":"$x \\ge 6n - 9$","C":"$x \\le 9 - 6n$","D":"$x \\ge 9 - 6n$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($x \ge 6n - 9$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $x \ge 6n - 9$, whereas distractors like A) $x \le 6n - 9$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000097$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$A student needs at least 80 signatures to run for class
secretary. The student collects 35 on Monday and
enough additional signatures on Tuesday. Which inequality represents the numbers collected on Tuesday?$seed$,
  $seed${"A":"$s + 35 \\le 80$","B":"$s + 35 \\ge 80$","C":"$s - 35 \\le 80$","D":"$s - 35 \\ge 80$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($s + 35 \ge 80$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $s + 35 \ge 80$, whereas distractors like A) $s + 35 \le 80$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000098$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$Zuri wants to run at least 17 miles this week and has
already run 8 miles. If x is the additional number of
miles she runs, which inequality represents meeting
her goal?$seed$,
  $seed${"A":"$8 - x \\le 17$","B":"$8 + x \\le 17$","C":"$8 - x \\ge 17$","D":"$8 + x \\ge 17$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($8 + x \ge 17$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $8 + x \ge 17$, whereas distractors like A) $8 - x \le 17$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000099$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$A research paper may have at most 5,000 words. A
student has written 3,029 words. What is the maximum number of additional words the student may
write?$seed$,
  $seed${"A":"8,029","B":"5,000","C":"3,029","D":"1,971"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,971) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 1,971, whereas distractors like A) 8,029 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$$$y < -4x + 8$$
$$y > x$$
Which point (x, y) is a solution to the given system of
inequalities?$seed$,
  $seed${"A":"(-7,-5)","B":"(7,-5)","C":"(11,-9)","D":"(11,9)"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ((-7,-5)) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces (-7,-5), whereas distractors like B) (7,-5) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$A plant nursery classifies a perennial flower species
as tall if its typical height when fully grown is more
than 100 centimeters. Each of the following inequalities represents the possible heights h, in centimeters, for a specific perennial flower species when
fully grown. Which inequality represents the possible heights h, in centimeters, for a tall perennial
flower species?$seed$,
  $seed${"A":"$17 < h < 95$","B":"$44 < h < 92$","C":"$76 < h < 100$","D":"$113 < h < 151$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($113 < h < 151$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $113 < h < 151$, whereas distractors like A) $17 < h < 95$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$A number x is at least twice the value of a number
y. If the value of y is 65, which inequality represents
the possible values of x?$seed$,
  $seed${"A":"$x \\ge 63$","B":"$x \\ge 67$","C":"$x \\ge 130$","D":"$x \\ge 132$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($x \ge 130$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $x \ge 130$, whereas distractors like A) $x \ge 63$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$An arborist studying forestland in Illinois estimates
that there are at least 40 and no more than 50 hickory trees per acre in a certain forest. Which of the
following best represents the arborist's estimate of
the number of hickory trees, x, that are in a 3-acre
section of this forest?$seed$,
  $seed${"A":"$150 \\le x \\le 300$","B":"$120 \\le x \\le 150$","C":"$43 \\le x \\le 53$","D":"$40 \\le x \\le 50$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($120 \le x \le 150$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $120 \le x \le 150$, whereas distractors like A) $150 \le x \le 300$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$A rectangle has width w and length l. If the perimeter of the rectangle is greater than 45, which of the
following inequalities must be true?$seed$,
  $seed${"A":"$w + l < 45$","B":"$2w + 2 l < 45$","C":"$w + l > 45$","D":"$2w + 2 l > 45$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($2w + 2 l > 45$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $2w + 2 l > 45$, whereas distractors like A) $w + l < 45$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000009f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A biologist recorded the pinching force of wild coconut crabs. The lowest pinching force recorded
was 87.1 newtons and the highest pinching force
recorded was 121.3 newtons. Which inequality is
true for all values of c, where c represents any pinching force, in newtons, recorded for these wild coconut crabs?$seed$,
  $seed${"A":"$c \\le 87.1$","B":"$c \\ge 121.3$","C":"$43.5 \\le c \\le 60.6$","D":"$87.1 \\le c \\le 121.3$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($87.1 \le c \le 121.3$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $87.1 \le c \le 121.3$, whereas distractors like A) $c \le 87.1$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a0$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$When several resistors are connected in series in a
circuit, the total resistance of the circuit is the sum
of the resistances of the resistors. A certain circuit
consists of 9 resistors connected in series, where the
resistance of each resistor is positive. The total resistance of 4 resistors is 60 ohms. Each of the other
5 resistors has a resistance of at most 25 ohms. The
total resistance of this circuit is x ohms. Which inequality best represents this situation?$seed$,
  $seed${"A":"$0 < x \\le 185$","B":"$60 < x \\le 125$","C":"$60 < x \\le 185$","D":"$x \\ge 125$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($60 < x \le 185$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $60 < x \le 185$, whereas distractors like A) $0 < x \le 185$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a1$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$On a certain day in June, the lowest recorded wind
speed in a town was 9 miles per hour (mph) and the
highest was 20 mph. Which inequality is true for all
values of w, where w represents any wind speed, in
mph, recorded in the town that day?$seed$,
  $seed${"A":"$w \\le 9$","B":"$w \\le 11$","C":"$w \\ge 20$","D":"$9 \\le w \\le 20$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($9 \le w \le 20$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $9 \le w \le 20$, whereas distractors like A) $w \le 9$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a2$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$Carmen needs at least 100 signatures to submit a petition. If Carmen already has 76 signatures, what is
the minimum number of additional signatures Carmen needs to submit the petition?$seed$,
  $seed${"A":"24","B":"66","C":"76","D":"176"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (24) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 24, whereas distractors like B) 66 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a3$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$When several resistors are connected in series in a
circuit, the total resistance of the circuit is the sum
of the resistances of these resistors. A certain circuit
consists of 7 resistors connected in series, where the
resistance of each resistor is positive.This circuit
has a total resistance of 80 ohms. The total resistance of 3 resistors in this circuit is 60 ohms. Which
inequality best represents all possible values of the
resistance x, in ohms, of one of the other 4 resistors
in this circuit?$seed$,
  $seed${"A":"$20 < x < 80$","B":"$20 < x < 60$","C":"$0 < x < 20$","D":"$0 < x < 5$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($0 < x < 20$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $0 < x < 20$, whereas distractors like A) $20 < x < 80$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a4$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$$$-4 < 3x + 5 \le  17$$
Which inequality represents all values of x that satisfy the given inequality?$seed$,
  $seed${"A":"$-3 \\le x < 4$","B":"$-3 < x \\le 4$","C":"$-9 < x \\le 12$","D":"$-9 \\le x < 12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($-3 < x \le 4$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $-3 < x \le 4$, whereas distractors like A) $-3 \le x < 4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a5$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$The water depth in a certain river is 78.7 feet (ft).
During a 30-day period, the water depth in this river
is predicted to increase by a minimum of 1 ft and a
maximum of 3 ft. What is the predicted maximum
water depth, in feet, during this time?$seed$,
  $seed${"A":"75.7","B":"77.7","C":"79.7","D":"81.7"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (81.7) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 81.7, whereas distractors like A) 75.7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a6$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A soccer team's goal is to earn at least $\$1,800$ by selling coupon books. The team earns $\$15$ from selling
each coupon book. Which of the following inequalities describes all possible values for the number of
coupon books, n, the team can sell to meet the goal?$seed$,
  $seed${"A":"$n + 15 \\le 1,800$","B":"$n + 15 \\ge 1,800$","C":"$15n \\le 1,800$","D":"$15n \\ge 1,800$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($15n \ge 1,800$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $15n \ge 1,800$, whereas distractors like A) $n + 15 \le 1,800$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a7$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$An employee earns $\$30$ per hour for the first 40
hours worked in a week and $\$45$ per hour for each
hour over 40. What is the least number of whole
hours the employee must work in a week to earn at
least $\$1,610$?$seed$,
  $seed${"A":"50","B":"49","C":"10","D":"9"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (50) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 50, whereas distractors like B) 49 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a8$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$$$y < 42 - 7x$$
$$\frac{y}{7}> 10$$
Which inequality represents the x-values for all solutions(x, y) that satisfy the given system of inequalities in the xy-plane?$seed$,
  $seed${"A":"$x > 6$","B":"$x < 6$","C":"$x > -4$","D":"$x < -4$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($x < -4$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $x < -4$, whereas distractors like A) $x > 6$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000a9$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$Three consecutive integers are ordered from least to
greatest, with x representing the first integer. Four
more than the second integer is less than 17 times
the third integer.Which inequality represents this
statement?$seed$,
  $seed${"A":"$x + 5 < 17(x + 2)$","B":"$x + 4 < 17(x + 1)$","C":"$4(x + 1) < 17(x + 2)$","D":"$x + 5 > 17(x + 2)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($x + 5 < 17(x + 2)$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $x + 5 < 17(x + 2)$, whereas distractors like B) $x + 4 < 17(x + 1)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000aa$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$To complete a landscaping project, Adam charges
a fee of $\$20.00$ for his equipment and $\$9.50$ per
hour spent working on the project. To complete this
same landscaping project, Caroline charges a fee of
$\$17.00$ for her equipment and $\$10.00$ per hour spent
working on the project. If x represents the number
of hours spent working on the landscaping project,
what are all the values of x for which Caroline's total
charge is greater than Adam's total charge?$seed$,
  $seed${"A":"$5 \\le x \\le 6$","B":"$6 \\le x \\le 7$","C":"$x < 5$","D":"$x > 6$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($x > 6$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $x > 6$, whereas distractors like A) $5 \le x \le 6$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ab$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$An elevator can carry at most 5,340 pounds. An operator weighing 190 pounds loads x boxes weighing 25
pounds each and y boxes weighing 64 pounds each.
Which inequality represents the possible loads?$seed$,
  $seed${"A":"$25x + 64 y \\le 5340$","B":"$25x + 64 y \\le 5150$","C":"$25x + 64 y \\ge 5150$","D":"$64x + 25 y \\le 5150$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($25x + 64 y \le 5150$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $25x + 64 y \le 5150$, whereas distractors like A) $25x + 64 y \le 5340$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ac$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A landscaper will plant a total of at most 244 shrubs.
The number of holly shrubs, h, will be at most 3 times
the number of wax myrtle shrubs, w. Which system
represents these conditions?$seed$,
  $seed${"A":"$h + w \\le 244; h \\le 3w$","B":"$h + w \\le 244; h \\ge 3w$","C":"$h + w \\ge 244; h \\le 3w$","D":"$h + w \\ge 244; h \\ge 3w$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($h + w \le 244; h \le 3w$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $h + w \le 244; h \le 3w$, whereas distractors like B) $h + w \le 244; h \ge 3w$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ad$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, the line $y = 3$ x - 14 is tangent to a
circle with center(h,1). The center is to the right of
the tangent line. Which could be h?$seed$,
  $seed${"A":"2","B":"3","C":"5","D":"7"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (7) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 7, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ae$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$The sum of three consecutive even integers is less
than 123. The least of the three integers is x. What
is the greatest possible value of x?$seed$,
  $seed${"A":"41","B":"40","C":"39","D":"38"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (38) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 38, whereas distractors like A) 41 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000af$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A geologist estimates that a slab of granite has a volume greater than 12.7 cubic feet but less than 15.7
cubic feet. The granite weighs 165 pounds per cubic foot. Which inequality represents the estimated
total weight x, in pounds, of the slab?$seed$,
  $seed${"A":"$165 - 15.7 < x < 165 - 12.7$","B":"$165 + 12.7 < x < 165 + 15.7$","C":"$165(12.7) < x < 165(15.7) 165 165$","D":"$< x < 15.7 12.7$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($165(12.7) < x < 165(15.7) 165 165$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $165(12.7) < x < 165(15.7) 165 165$, whereas distractors like A) $165 - 15.7 < x < 165 - 12.7$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
