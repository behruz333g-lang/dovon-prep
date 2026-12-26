-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 2 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000024 .. 00000000-0000-4000-c001-000000000046
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000024$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$$$- x) - x)$$
$$10 + ((6\frac{7}{5})= ((4\frac{7}{3})$$
If the given equation is true, which equation must
also be true?$seed$,
  $seed${"A":"$7 - x = 148$","B":"$7 - x = -75$","C":"$x - 7 = 148$","D":"$x - 7 = -75$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($x - 7 = -75$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $x - 7 = -75$, whereas distractors like A) $7 - x = 148$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000025$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$If 5x + 4 = 34, what is the value of 50x + 40?$seed$,
  $seed${"A":"340","B":"90","C":"60","D":"6"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (340) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 340, whereas distractors like B) 90 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000026$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$How many solutions does the equation
3(x + 11) + 8 $x = 11(x$ + 3) have?$seed$,
  $seed${"A":"Exactly one","B":"Exactly two","C":"Infinitely many","D":"Zero"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Infinitely many) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces Infinitely many, whereas distractors like A) Exactly one arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000027$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$$$Q = \frac{M}{33}$$
The given equation relates the quantities M and Q.
Which equation correctly expresses M in terms of Q?$seed$,
  $seed${"A":"$M = \\frac{Q}{33}$","B":"$M = 33 Q$","C":"$M = Q + 33$","D":"$M = Q - 33$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($M = 33 Q$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $M = 33 Q$, whereas distractors like A) $M = \frac{Q}{33}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000028$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$If 8x - 10 = 6, what is the value of 8x + 10?$seed$,
  $seed${"A":"-4","B":"2","C":"12","D":"26"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (26) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 26, whereas distractors like A) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000029$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$A machine makes 7-inch, 9-inch, and 4-inch parts.
During a certain day, the number of 7-inch parts that
the machine makes is 5 times the number n of 9-inch
parts, and the number of 4-inch parts is 4. During
this day, the machine makes 100 parts total. Which
equation represents this situation?$seed$,
  $seed${"A":"$7(5 n) + 9 n + 4(4) = 100$","B":"$7n + 9 n + 4 n = 100$","C":"$5n + 4 = 100$","D":"$6n + 4 = 100$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($6n + 4 = 100$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $6n + 4 = 100$, whereas distractors like A) $7(5 n) + 9 n + 4(4) = 100$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$hard$seed$, NULL,
  $seed$$$\frac{x}{7}+ \frac{y}{5}= \frac{43}{35}$$
An engineer connects resistors in series with a total
resistance of$\frac{43}{35}$ohms. There are x type A resistors,
each with resistance a ohms, and y type B resistors,
each with resistance b ohms. The given equation
represents this situation. What is the positive
difference between a and b?$seed$,
  $seed${"A":"43","B":"2","C":"$\\frac{43}{35}$","D":"$\\frac{2}{35}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{2}{35}$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $\frac{2}{35}$, whereas distractors like A) 43 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$$$5x + 12 = 2(8 + 6 x)$$
Which of the following is equivalent to the given
equation?$seed$,
  $seed${"A":"$x = -2$","B":"$x = 4$","C":"$7x = -4$","D":"$7x = 4$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($7x = -4$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $7x = -4$, whereas distractors like A) $x = -2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$A black bear weighs 293 pounds when entering
hibernation and loses weight at a mean rate of 0.9
pounds per day. At this rate, after how many days
will it weigh 230 pounds?$seed$,
  $seed${"A":"57","B":"63","C":"70","D":"207"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (70) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 70, whereas distractors like A) 57 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$If 2(x - 3) = (2)(90), what is the value of x - 3?$seed$,
  $seed${"A":"30","B":"60","C":"90","D":"180"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (90) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 90, whereas distractors like A) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$If 9(3 x + 4) = 7(3 x + 4) + 74, what is the value of
$$3x + 4?$$$seed$,
  $seed${"A":"74","B":"37","C":"33","D":"11"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (37) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 37, whereas distractors like A) 74 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000002f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$medium$seed$, NULL,
  $seed$$$y = \frac{10z}{x+ 4}$$
The given equation relates the positive numbers x,y,
and z. Which equation correctly expresses z in terms
of x and y?$seed$,
  $seed${"A":"$z = \\frac{xy}{10}$","B":"$z = \\frac{x+ 4}{10y}$","C":"$z = \\frac{10y}{x+ 4}$","D":"$z = (((x+ 4)y)/(10))$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($z = (((x+ 4)y)/(10))$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $z = (((x+ 4)y)/(10))$, whereas distractors like A) $z = \frac{xy}{10}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000030$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$If((k(x+ 3))/(15))+ $\frac{x+ 3}{21}- 1 = 3$, where k is a positive
constant, what is the value of(7k + 5)(x + 3)?$seed$,
  $seed${"A":"210","B":"420","C":"945","D":"1,260"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (420) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 420, whereas distractors like A) 210 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000031$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$During a 6-day period, a weather station recorded a
total of 2.3 inches of rain and snow. During this
period, the weather station recorded r inches of rain
ands inches of snow. Which equation represents
this situation?$seed$,
  $seed${"A":"$r +s = 2.3$","B":"$r -s = 2.3$","C":"$s - r = 2.3$","D":"$rs = 2.3$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($r +s = 2.3$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $r +s = 2.3$, whereas distractors like B) $r -s = 2.3$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000032$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$How many solutions does 5(x + 13) + 8 $x = 13(x$ + 5)
have?$seed$,
  $seed${"A":"Exactly one","B":"Exactly two","C":"Infinitely many","D":"Zero"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Infinitely many) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces Infinitely many, whereas distractors like A) Exactly one arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000033$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$medium$seed$, NULL,
  $seed$The equation x + $y = 300$ relates the numbers of bur
oak trees x and other oak trees y planted in a 12-acre
forest preserve. If 270 bur oak trees were planted,
how many other oak trees were planted?$seed$,
  $seed${"A":"270","B":"30","C":"25","D":"12"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (30) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces 30, whereas distractors like A) 270 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000034$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$$$Q = \frac{M}{53}$$
Which equation expresses M in terms of Q?$seed$,
  $seed${"A":"$M = \\frac{Q}{53}$","B":"$M = 53 Q$","C":"$M = Q + 53$","D":"$M = Q - 53$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($M = 53 Q$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $M = 53 Q$, whereas distractors like A) $M = \frac{Q}{53}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000035$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$There are a total of 5,600 milligrams of phosphorus
in a sample of soil. Each kilogram of this sample
contains 800 milligrams of phosphorus. Which
equation represents this situation, where x is the
mass, in kilograms, of the sample of soil?$seed$,
  $seed${"A":"$x + 800 = 5,600$","B":"$5,600 x = 800$","C":"$x + 5,600 = 800$","D":"$800 x = 5,600$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($800 x = 5,600$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $800 x = 5,600$, whereas distractors like A) $x + 800 = 5,600$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000036$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$A machine makes 4-inch, 7-inch, and 9-inch parts.
During a certain day, the number of 4-inch parts is 5
times the number n of 7-inch parts, and the number
of 9-inch parts is 4. The machine makes 100 parts
total. Which equation represents this situation?$seed$,
  $seed${"A":"$4(5 n) + 7 n + 9(4) = 100$","B":"$4n + 7 n + 9 n = 100$","C":"$5n + 4 = 100$","D":"$6n + 4 = 100$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($6n + 4 = 100$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $6n + 4 = 100$, whereas distractors like A) $4(5 n) + 7 n + 9(4) = 100$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000037$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$$$p(1- c) = c$$
The given equation relates the variables p and c,
where c is positive. Which equation correctly
expresses c in terms of p?$seed$,
  $seed${"A":"$c = \\frac{p}{1 +p}$","B":"$c = \\frac{p}{1} - p$","C":"$c = \\frac{1}{1 +p}$","D":"$c = \\frac{1 +p}{p}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($c = \frac{p}{1 +p}$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $c = \frac{p}{1 +p}$, whereas distractors like B) $c = \frac{p}{1} - p$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000038$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$In 2010, a skating team had 35 skaters, each
classified as advanced or intermediate. From 2010 to
2020, the numbers of advanced and intermediate
skaters increased by approximately 53% and 44%,
respectively. The total increased by approximately
49%. Which equation best represents this situation,
where a and b are the numbers of advanced and
intermediate skaters in 2010?$seed$,
  $seed${"A":"$1.53a + 1.49b = 35(1.44)$","B":"$1.49a + 0.53b = 35(1.44)$","C":"$1.53a + 1.44b = 35(1.49)$","D":"$1.44a + 1.53b = 35(1.49)$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($1.53a + 1.44b = 35(1.49)$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $1.53a + 1.44b = 35(1.49)$, whereas distractors like A) $1.53a + 1.49b = 35(1.44)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000039$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$$$\frac{j}{7}= k + 15 m$$
The given equation relates the distinct positive
numbers j,k, and m. Which equation correctly
expresses j in terms of k and m?$seed$,
  $seed${"A":"$j = \\frac{k+ 15m}{7}$","B":"$j = 7 k + 15 m$","C":"$j = 7(k + 15 m)$","D":"$j = k + 7(15 m)$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($j = 7(k + 15 m)$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $j = 7(k + 15 m)$, whereas distractors like A) $j = \frac{k+ 15m}{7}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$If$\frac{x}{8}= 5$, what is the value of$\frac{8}{x}$?$seed$,
  $seed${"A":"$\\frac{1}{40}$","B":"$\\frac{1}{5}$","C":"5","D":"40"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{1}{5}$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $\frac{1}{5}$, whereas distractors like A) $\frac{1}{40}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$$$|15 - x| -9 = 0$$
What are all positive solutions to the given equation?$seed$,
  $seed${"A":"-6 and -24","B":"-6 and 24","C":"6 and -24","D":"6 and 24"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (6 and 24) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 6 and 24, whereas distractors like A) -6 and -24 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$What value of p satisfies the equation 6p + 30 = 150?$seed$,
  $seed${"A":"20","B":"30","C":"114","D":"150"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (20) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 20, whereas distractors like B) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$$$2,470 x = 4,940 x$$
How many solutions does the given equation have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Exactly one) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces Exactly one, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$The equation w + 5 $x = 8$ relates the distinct positive
numbers w and x. Which equation correctly
expresses w in terms of x?$seed$,
  $seed${"A":"$w = 8 + 5 x$","B":"$w = 8 - 5x$","C":"$w = \\frac{8}{5x}$","D":"$w = \\frac{5x}{8}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($w = 8 - 5x$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $w = 8 - 5x$, whereas distractors like A) $w = 8 + 5 x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000003f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$How many solutions does the equation 9x = 45 have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Exactly one) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces Exactly one, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000040$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$A designer used a total of 25 yards of blue fabric and
yellow fabric for a sewing project. The designer used
17 yards of blue fabric. How many yards of yellow
fabric were used?$seed$,
  $seed${"A":"8","B":"17","C":"25","D":"33"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 8, whereas distractors like B) 17 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000041$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$hard$seed$, NULL,
  $seed$To make a bookcase, a worker charged a one-time
fee plus $\$17$ per hour worked. The equation
17h + 45 = 164 represents the situation, where h is
the number of hours worked. What is the best
interpretation of 164?$seed$,
  $seed${"A":"The one-time fee, in dollars","B":"The number of hours worked","C":"The charge per hour, in dollars","D":"The total charge, in dollars"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The total charge, in dollars) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces The total charge, in dollars, whereas distractors like A) The one-time fee, in dollars arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000042$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$hard$seed$, NULL,
  $seed$$$x^2y = z$$
In the given equation,x,y, and z are positive
numbers. Which expression is equivalent to y?$seed$,
  $seed${"A":"$x^2z$","B":"$\\frac{z}{x}$","C":"$\\frac{z}{x}^2$","D":"$^2 \\frac{x}{z}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($\frac{z}{x}^2$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $\frac{z}{x}^2$, whereas distractors like A) $x^2z$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000043$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$hard$seed$, NULL,
  $seed$A neighborhood consists of a 3-hectare park and a
34-hectare residential area. There are 4,832 trees in
the neighborhood. The equation 3x + 34 $y = 4832$
represents this situation. What is the best
interpretation of x?$seed$,
  $seed${"A":"The average number of trees per hectare in the park","B":"The average number of trees per hectare in the residential area","C":"The total number of trees in the park","D":"The total number of trees in the residential area"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (The average number of trees per hectare in the park) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces The average number of trees per hectare in the park, whereas distractors like B) The average number of trees per hectare in the residential area arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000044$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$hard$seed$, NULL,
  $seed$A carnival charges $\$3$ for each ride ticket and $\$4$ for
each game ticket. A family buys tickets totaling $\$35$.
Which equation represents the situation, where x is
the number of ride tickets and y is the number of
game tickets?$seed$,
  $seed${"A":"$3(x + y) = 35$","B":"$3x + 4 y = 35$","C":"$4(x + y) = 35$","D":"$4x + 3 y = 35$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3x + 4 y = 35$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $3x + 4 y = 35$, whereas distractors like A) $3(x + y) = 35$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000045$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$If the equations-10x + $y = 13$ and 10x + $y = 13$ are
graphed in the xy-plane, at what point (x, y) do the
graphs intersect?$seed$,
  $seed${"A":"(0,13)","B":"(0,10)","C":"(10,0)","D":"(13,0)"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ((0,13)) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces (0,13), whereas distractors like B) (0,10) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000046$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of two linear equations$seed$, $seed$easy$seed$, NULL,
  $seed$A vendor sells two types of items: bottles of juice for
$\$3$ each and sandwiches for $\$9$ each. If a customer
buys a total of 2 items from the vendor for $\$18,$ how
many sandwiches does the customer buy?$seed$,
  $seed${"A":"0","B":"1","C":"2","D":"9"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2) is correct. Applying Digital SAT Algebra (Systems of two linear equations) principles directly to the given conditions produces 2, whereas distractors like A) 0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
