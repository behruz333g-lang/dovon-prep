-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 3 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000047 .. 00000000-0000-4000-c001-000000000069
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000047$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$10x + y = 165$$
$$10x = 160$$
The solution to the given system of equations is(x, y).
What is the value of y?$seed$,
  $seed${"A":"5","B":"10","C":"60","D":"165"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (5) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 5, whereas distractors like B) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000048$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$5x + 9 y = 20$$
$$rx + 18 y = 40$$
In the given system of equations,r is a constant. The
system has infinitely many solutions. What is the
value of r?$seed$,
  $seed${"A":"2","B":"5","C":"9","D":"10"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (10) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 10, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000049$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$3x + 2 y = 10$$
$$18x + 12 y = 60$$
How many solutions does the given system have?$seed$,
  $seed${"A":"Exactly one","B":"Exactly two","C":"Infinitely many","D":"Zero"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Infinitely many) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces Infinitely many, whereas distractors like A) Exactly one arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$A biologist mixed a solution that is 0.1% sodium chloride by mass with a solution that is 0.05% sodium
chloride by mass to obtain a new solution with a
mass of 90 grams that contains 0.07 grams of sodium
chloride. How many grams of the 0.1% solution were
used?$seed$,
  $seed${"A":"0.14","B":"40","C":"50","D":"89.86"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (50) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 50, whereas distractors like A) 0.14 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$A hotel rents rooms with a balcony for$\$100$ per night
and rooms without a balcony for $\$80$ per night. On a
given night, it received$\$6,800$ from renting 76 rooms.
How many rooms with a balcony were rented?$seed$,
  $seed${"A":"34","B":"36","C":"38","D":"40"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (36) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 36, whereas distractors like A) 34 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$A biologist mixed a solution that is 0.3% sodium chloride by mass with a solution that is 0.15% sodium
chloride by mass to obtain a new solution, which
has a mass of 150 grams and contains 0.36 grams of
sodium chloride. How many grams of 0.3% sodium
chloride solution did the biologist use?$seed$,
  $seed${"A":"0.24","B":"60","C":"90","D":"149.76"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (90) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 90, whereas distractors like A) 0.24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$The combined original price for a towel and chair
is$\$40$. After a 35% discount to the towel and a 15%
discount to the chair are applied, the combined sale
price for the two items is$\$31$. Which system of equations gives the original price t, in dollars, of the towel
and the original price c, in dollars, of the chair?$seed$,
  $seed${"A":"$t + c = 40; 0.85t + 0.65c = 31$","B":"$t + c = 40; 0.15t + 0.35c = 31$","C":"$t + c = 40; 0.65t + 0.85c = 31$","D":"$t + c = 40; 0.35t + 0.15c = 31$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($t + c = 40; 0.65t + 0.85c = 31$) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces $t + c = 40; 0.65t + 0.85c = 31$, whereas distractors like A) $t + c = 40; 0.85t + 0.65c = 31$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$2(8 x) + 7(6 y) = 21$$
$$-2(8 x) + 7(6 y) = 21$$
The solution to the given system of equations is(x, y).
What is the value of 8x + 6 y?$seed$,
  $seed${"A":"0.5","B":"1.5","C":"3","D":"21"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (3) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 3, whereas distractors like A) 0.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000004f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$The sum of two integers is three times their positive
difference. The smaller integer is 12 less than twice
the larger integer. What is the larger integer?$seed$,
  $seed${"A":"4","B":"6","C":"8","D":"10"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (8) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 8, whereas distractors like A) 4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000050$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$The solution to the system x + 3 $y = 18$ and 5x + $y = 3$
is(x, y). What is the value of 6x + 4 y?$seed$,
  $seed${"A":"9","B":"15","C":"21","D":"36"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (21) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 21, whereas distractors like A) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000051$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$y + k = 9$$
$$x + t= 8$$
In the given system of equations, k and t are constants. How many solutions does this system of
equations have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Infinitely many","D":"There is not enough information to determine the number of solutions to this system of equa- tions."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Exactly one) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces Exactly one, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000052$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$(k + 2) x + (3 k - 1)y = 11 k + 1$$
For each real number k, a line is defined by the given
equation. The point (r, s) lies on every one of these
lines. What is the value of r + 2s?$seed$,
  $seed${"A":"7","B":"5","C":"11","D":"8"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (8) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 8, whereas distractors like A) 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000053$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$A mixture contains sand and cement with a total volume of 4,880 cubic inches. The ratio of the volume of
sand to the volume of cement is 7 to 3. Which system represents the mixture, wheres and c are the
volumes of sand and cement, respectively?$seed$,
  $seed${"A":"$s + c = 4880; 7s = 3 c$","B":"$s + c = 4880;s = 7 c$","C":"$s - c = 4880; 3s = 7 c$","D":"$s + c = 4880; 3s = 7 c$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($s + c = 4880; 3s = 7 c$) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces $s + c = 4880; 3s = 7 c$, whereas distractors like A) $s + c = 4880; 7s = 3 c$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000054$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$medium$seed$, NULL,
  $seed$Two customers bought the same kinds of cheese and
milk at a store. The first paid$\$12.45$ for 1 pound of
cheese and 2 gallons of milk. The second paid $\$19.70$
for 3 pounds of cheese and 1 gallon of milk. What is
the cost, in dollars, of 1 gallon of milk?$seed$,
  $seed${"A":"3.53","B":"4.15","C":"4.93","D":"5.39"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3.53) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 3.53, whereas distractors like B) 4.15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000055$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$At a gaming lounge, plan A costs $\$12$ plus $\$8$ per hour,
and plan B costs $\$30$ plus $\$5$ per hour. What is the
cost, in dollars, of either plan when both plans cost
the same?$seed$,
  $seed${"A":"6","B":"30","C":"60","D":"48"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (60) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 60, whereas distractors like A) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000056$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$\frac{3}{x}+ \frac{2}{y+ 2}= 1$$
$$- 1$$
$$\frac{6}{x}- \frac{1}{y+ 2}= \frac{3}{4}$$
$$- 1$$
For the solution to the system with $x > 1$ and $y > -2$,
what is xy?$seed$,
  $seed${"A":"18","B":"9","C":"14","D":"12"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (14) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 14, whereas distractors like A) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000057$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$A laboratory combines a 10% salt solution with a 40%
salt solution to make 40 liters of mixture. Then 10
liters of pure water are added. The final mixture is
20% salt by volume. Assume volumes are additive.
How many liters of the 40% solution were used?$seed$,
  $seed${"A":"10","B":"16","C":"24","D":"20"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (20) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 20, whereas distractors like A) 10 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000058$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$At regular prices, 2 jackets and 3 backpacks cost
$\$240$. During a sale, jackets are discounted by 20%
and backpacks by 25%. At the sale prices,3 jackets
and 2 backpacks cost $\$225$. What is the total regular
price, in dollars, of 1 jacket and 1 backpack?$seed$,
  $seed${"A":"90","B":"100","C":"105","D":"120"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (105) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 105, whereas distractors like A) 90 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000059$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$Kayra spends $\$49$ on 21 books. She buys h hardcover
books for $\$3$ each and p paperback books for $\$2$ each.
Which system models this situation?$seed$,
  $seed${"A":"$h + p = 21; 2h + 3 p = 49$","B":"$h + p = 21; 3h + 2 p = 49$","C":"$h + p = 49; 2h + 3 p = 21$","D":"$h + p = 49; 3h + 2 p = 21$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($h + p = 21; 3h + 2 p = 49$) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces $h + p = 21; 3h + 2 p = 49$, whereas distractors like A) $h + p = 21; 2h + 3 p = 49$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$hard$seed$, NULL,
  $seed$Tarun sold 33 sweatshirts and hats. He solds sweatshirts for $\$24.50$ each and h hats for $\$13$ each.
He sold 3 fewer sweatshirts than hats and earned
$\$601.50$. Which system represents this situation?$seed$,
  $seed${"A":"$s +s - 3 = 33; 24.50s + 13 h = 601.50$","B":"$h + h + 3 = 33; 13s + 24.50h = 601.50$","C":"$s +s + 3 = 33; 13s + 24.50h = 601.50$","D":"$h + h - 3 = 33; 24.50s + 13 h = 601.50$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($h + h - 3 = 33; 24.50s + 13 h = 601.50$) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces $h + h - 3 = 33; 24.50s + 13 h = 601.50$, whereas distractors like A) $s +s - 3 = 33; 24.50s + 13 h = 601.50$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = 4 x + 800$$
The function shown gives the total cost f(x), in dollars, for making x units of a certain product. What is
the total cost, in dollars, for making 100 units of this
product?$seed$,
  $seed${"A":"100","B":"400","C":"800","D":"1,200"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1,200) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 1,200, whereas distractors like A) 100 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$A bookstore is giving away free books every day. The
equation $f(x) = 210 - 14x$ gives the number of free
books, f(x), that remain to be given away after x
days. Which of the following is the best interpretation of $f(15) = 0$ in this context?$seed$,
  $seed${"A":"The bookstore has 15 free books to give away.","B":"The bookstore will give away 15 free books in 14 days.","C":"It will take 15 days to give away all the free books.","D":"It will take 210 days to give away 15 free books."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (It will take 15 days to give away all the free books.) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces It will take 15 days to give away all the free books., whereas distractors like A) The bookstore has 15 free books to give away. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Line p is defined by x-38y = 38. Line w is parallel to
line p in the xy-plane. What is the slope of line w?$seed$,
  $seed${"A":"38","B":"$\\frac{1}{38}$","C":"$-\\frac{1}{38}$","D":"-38"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{1}{38}$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $\frac{1}{38}$, whereas distractors like A) 38 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Line p in the xy-plane contains the points(11,0) and
(11,11). Which equation defines line p?$seed$,
  $seed${"A":"$x = 0$","B":"$x = 11$","C":"$y = 0$","D":"$y = 11$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($x = 11$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $x = 11$, whereas distractors like A) $x = 0$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000005f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$A line in the xy-plane has a slope of 0 and passes
through the point (9,8). Which equation represents
this line?$seed$,
  $seed${"A":"$y = 8$","B":"$y = 9$","C":"$y = 8 x$","D":"$y = 9 x$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 8$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = 8$, whereas distractors like B) $y = 9$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000060$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = x + \frac{5}{9}$$
The function f is defined by the given equation.
What is the value of f(x) when $x = \frac{4}{9}$?$seed$,
  $seed${"A":"$\\frac{4}{9}$","B":"$\\frac{5}{9}$","C":"1","D":"9"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (1) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 1, whereas distractors like A) $\frac{4}{9}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000061$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function j is defined by $j(x) = \frac{x}{7}$. What is the
value of j(28)?$seed$,
  $seed${"A":"28","B":"21","C":"7","D":"4"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (4) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 4, whereas distractors like A) 28 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000062$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$f(x) = 3 x + b$$
For the linear function f,b is a constant and f(7) =
21. What is the value of b?$seed$,
  $seed${"A":"0","B":"1","C":"3","D":"7"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (0) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 0, whereas distractors like B) 1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000063$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$Line t in the xy-plane has a slope of $\frac{1}{8}$and passes
through the point (40,-9). Which equation defines
line t?$seed$,
  $seed${"A":"$y = -14x + \\frac{1}{8}$","B":"$y = \\frac{x}{8}- 14$","C":"$y = \\frac{x}{8}- 9$","D":"$y = 40 x - 9$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($y = \frac{x}{8}- 14$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $y = \frac{x}{8}- 14$, whereas distractors like A) $y = -14x + \frac{1}{8}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000064$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function g is defined by $g(x) = 2$ x + 8, where
$g(a) = 18$ and $g(4) = b$. What is the value of a + b?$seed$,
  $seed${"A":"60","B":"22","C":"21","D":"9"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (21) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 21, whereas distractors like A) 60 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000065$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(z) = 6$ z. Which of the
following is equivalent to f(z - 5)?$seed$,
  $seed${"A":"-6z","B":"6z - 5","C":"6z - 30","D":"-6z + 30"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (6z - 30) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 6z - 30, whereas distractors like A) -6z arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000066$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$A dog walker charges $\$19$ per walk. Which equation gives the total amount t, in dollars, that the dog
walker charges for w walks?$seed$,
  $seed${"A":"$t= w + 19$","B":"$19 = t+ w$","C":"$t= 19 w$","D":"$19 = tw$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($t= 19 w$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $t= 19 w$, whereas distractors like A) $t= w + 19$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000067$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A beekeeper's initial observation of the population
of a certain bee colony was 1,800 bees. The beekeeper set a goal to increase the population to 3,300
bees. The beekeeper uses a model that predicts
the population of this bee colony begins at 1,800
and increases by 120 bees per week in the first two
weeks after the initial observation, and then increases by 180 bees per week until the beekeeper's
goal is reached. According to this model, at the end
of week w after the initial observation, where 2 <
$w \le  9$, which of the following functions gives the
predicted number of bees still needed to reach the
beekeeper's goal?$seed$,
  $seed${"A":"$p(w) = 3,300 - 180 w$","B":"$p(w) = 3,180 + 180 w$","C":"$p(w) = 1,620 - 180 w$","D":"$p(w) = -120 + 180 w$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($p(w) = 1,620 - 180 w$) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces $p(w) = 1,620 - 180 w$, whereas distractors like A) $p(w) = 3,300 - 180 w$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000068$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$easy$seed$, NULL,
  $seed$A tutoring center charges $\$200$ for the first month
and $\$150$ for each additional month for each student.
Which expression gives the total charge, in dollars,
for n students who each attend for m months, where
m is a positive integer?$seed$,
  $seed${"A":"200 mn","B":"200 n + 150 mn","C":"150 mn + 50 n","D":"200 m + 150 n"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (150 mn + 50 n) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 150 mn + 50 n, whereas distractors like A) 200 mn arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000069$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A linear function f satisfies $f(2x - 1) = 7$ x + 9 for all
real x. The function g is defined by $g(x) = f(x + 4)$ -
f(2x - 3). For what value of x is $g(x) = -14$?$seed$,
  $seed${"A":"7","B":"11","C":"9","D":"15"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (11) is correct. Applying Digital SAT Algebra (Linear functions) principles directly to the given conditions produces 11, whereas distractors like A) 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
