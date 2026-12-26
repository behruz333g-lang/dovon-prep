-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 1 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000001 .. 00000000-0000-4000-c001-000000000023
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000001$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $15(x^2 - 9)$?$seed$,
  $seed${"A":"$15x^2 - 135$","B":"$15x^2 - 24$","C":"$15x^2 - 9$","D":"$15x^2 + 6$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($15x^2 - 135$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $15x^2 - 135$, whereas distractors like B) $15x^2 - 24$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000002$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to (7 $x^4 + x^2) + (x^4 + 3$ $x^2$)?$seed$,
  $seed${"A":"$3x^8 + 7 x^6$","B":"$8x^4 + 4 x^2$","C":"$8x^8 + 4 x^4$","D":"$7x^{16} + 3 x^4$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($8x^4 + 4 x^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $8x^4 + 4 x^2$, whereas distractors like A) $3x^8 + 7 x^6$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000003$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to 2 $x^3 + 16$ w?$seed$,
  $seed${"A":"$2(x^3 + 8 w)$","B":"$2(x^3 + 16 w)$","C":"$8(x^3 + 2 w)$","D":"$16(x^3 + w)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($2(x^3 + 8 w)$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $2(x^3 + 8 w)$, whereas distractors like B) $2(x^3 + 16 w)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000004$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to 14 $x^2 - 4$ $x^2$?$seed$,
  $seed${"A":"$-56 x^2$","B":"$10x^2$","C":"$18x^2$","D":"$36x^2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($10x^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $10x^2$, whereas distractors like A) $-56 x^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000005$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to 70 y + 80 y?$seed$,
  $seed${"A":"$560 y^2$","B":"560 y","C":"$150 y^2$","D":"150 y"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (150 y) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 150 y, whereas distractors like A) $560 y^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000006$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to (8 yz)(y)(3 z)?$seed$,
  $seed${"A":"$24y^2z^2$","B":"$24y^2z$","C":"24yz","D":"16yz"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($24y^2z^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $24y^2z^2$, whereas distractors like B) $24y^2z$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000007$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to 10 x + 4 x + 10 y + 7 y + 3?$seed$,
  $seed${"A":"34xy","B":"31xy + 3","C":"20x + 11 y + 3","D":"14x + 17 y + 3"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (14x + 17 y + 3) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 14x + 17 y + 3, whereas distractors like A) 34xy arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000008$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to (8 $x^2 + 5$ x + 9) - (8 $x^2 + 3)$?$seed$,
  $seed${"A":"6","B":"12","C":"5x + 6","D":"5x + 12"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (5x + 6) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 5x + 6, whereas distractors like A) 6 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000009$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$If $a = 4$ k + 6 r and $b = 7$ k - 12 r+ 3, which expression is
equivalent to a - b?$seed$,
  $seed${"A":"-3k + 18 r+ 3","B":"-3k + 18 r- 3","C":"-3k - 6 r- 3","D":"-3k - 6 r+ 3"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (-3k + 18 r- 3) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -3k + 18 r- 3, whereas distractors like A) -3k + 18 r+ 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$$$\frac{x}{5}+ \frac{y}{9}= \frac{47}{45}$$
An engineer connects resistors in series. The resistors have a
total resistance of$\frac{47}{45}$ohms. There are x resistors of type A,
each with a resistance of a ohms, and y resistors of type B,
each with a resistance of b ohms. The given equation
represents this situation. What is the positive difference
between a and b?$seed$,
  $seed${"A":"47","B":"4","C":"$\\frac{47}{45}$","D":"$\\frac{4}{45}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{4}{45}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $\frac{4}{45}$, whereas distractors like A) 47 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$18 qrt- 2 qrs+ 10 rst= 0
In the given equation,q, r, s,and t are positive, and$\frac{q}{t}> 5.$
Which expression is equivalent tos?$seed$,
  $seed${"A":"$- \\frac{9qt}{q- 5t}$","B":"$\\frac{9qt}{q- 5t}$","C":"18 qrt","D":"$\\frac{2qt}{q- 5t}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{9qt}{q- 5t}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $\frac{9qt}{q- 5t}$, whereas distractors like A) $- \frac{9qt}{q- 5t}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$2
$$\frac{20pi}{2}- \frac{20pi}{x+ \pi }$$
$$\pi  - x^2$$
Which expression is equivalent to the given expression,
where $x \neq  \pi$  and $x \neq  -\pi$ ?$seed$,
  $seed${"A":"$\\frac{20pi}{\\pi -x} 20pix$","B":"$pi2 - 2 \\frac{x}{2}$","C":"$\\frac{20pi- 20pi}{2}2 - \\frac{\\pi }{20pi - 10}\\frac{x}{20pi - 10}$","D":"$(\\pi -x2)(x + 1)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($pi2 - 2 \frac{x}{2}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $pi2 - 2 \frac{x}{2}$, whereas distractors like A) $\frac{20pi}{\pi -x} 20pix$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$If $x^2$ = j+ k and $y^2$ = j+ m, which expression is equivalent
to $(x^2 - y^2)^2$?$seed$,
  $seed${"A":"$k^2 - 2 jm + m^2$","B":"$k^2 - 2 km + m^2$","C":"$4j^2 - 4 jkm + m^2$","D":"$4j^2 - 2 jkm + k^2m^2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($k^2 - 2 km + m^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $k^2 - 2 km + m^2$, whereas distractors like A) $k^2 - 2 jm + m^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$If $x \neq  0$ and (x + $\frac{1}{x}$$)^2$ = 9, what is the value of (x - $\frac{1}{x}$$)^2$?$seed$,
  $seed${"A":"3","B":"5","C":"7","D":"9"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (5) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 5, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000000f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$A triangular garden has side lengths of 15 $x^3$ feet, 6 $x^3$ feet,
and 11 $x^2$ feet. Which expression represents the perimeter, in
feet, of the garden?$seed$,
  $seed${"A":"$90x^6 + 11 x^2$","B":"$15x^3 + 17 x^2$","C":"$32x^8$","D":"$21x^3 + 11 x^2$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($21x^3 + 11 x^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $21x^3 + 11 x^2$, whereas distractors like A) $90x^6 + 11 x^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000010$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$Consider the polynomial below.
$$9x2 + 48 xy + 64 y2$$
Which of the following expressions is a factor of the
polynomial above?$seed$,
  $seed${"A":"3x + 64 y","B":"9x + 64 y","C":"9x + 8 y","D":"3x + 8 y"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (3x + 8 y) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 3x + 8 y, whereas distractors like A) 3x + 64 y arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000011$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The expression 7 $x^2 + cx - 60$, where c is a constant, can be
rewritten as (rx+s)(x + t), where r, s,and t are integer
constants. Which of the following must be an integer?$seed$,
  $seed${"A":"$\\frac{60}{r}$","B":"$\\frac{c}{s}$","C":"$\\frac{c}{r}$","D":"$\\frac{60}{s}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($\frac{60}{s}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $\frac{60}{s}$, whereas distractors like A) $\frac{60}{r}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000012$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$If $\frac{72}{x}= 6$ x, what is the value of 6 $x^2$?$seed$,
  $seed${"A":"432","B":"72","C":"12","D":"6"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (72) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 72, whereas distractors like A) 432 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000013$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is equivalent to 4 $yz^3 + 5$ yz+ 3 $yz^3$?$seed$,
  $seed${"A":"$7yz^3 + 5 yz$","B":"$7yz^6 + 5 yz$","C":"$12yz^6$","D":"$12yz^7$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($7yz^3 + 5 yz$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $7yz^3 + 5 yz$, whereas distractors like B) $7yz^6 + 5 yz$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000014$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$P = N(34 -C)$$
The given equation relates the variables P, N,and C. Which
expression represents the value of C for distinct positive
values of P and N?$seed$,
  $seed${"A":"$C + \\frac{P}{N}$","B":"$34 + \\frac{P}{N}$","C":"$34 - \\frac{P}{C}$","D":"$34 - \\frac{P}{N}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($34 - \frac{P}{N}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $34 - \frac{P}{N}$, whereas distractors like A) $C + \frac{P}{N}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000015$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is equivalent to (5 $x^3 - 3$ x + 8) - (9 $x^6 + 5$ x
$$- 3)?$$$seed$,
  $seed${"A":"$-4x^9 - 8 x - 11$","B":"$-9x^6 + 5 x^3 - 8 x + 11$","C":"$-9x^6 + 5 x^3 + 2 x + 5$","D":"$-4x^9 - 2 x + 5$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($-9x^6 + 5 x^3 - 8 x + 11$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $-9x^6 + 5 x^3 - 8 x + 11$, whereas distractors like A) $-4x^9 - 8 x - 11$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000016$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$11m = 7(n + p)$$
The given equation relates the positive numbers m, n,and p.
Which equation correctly gives n in terms of m and p?$seed$,
  $seed${"A":"$n = \\frac{7p}{11m}$","B":"$n = \\frac{11m}{7}- p$","C":"$n = 7(11 m) +p$","D":"$n = 11 m - 7 -p$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($n = \frac{11m}{7}- p$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $n = \frac{11m}{7}- p$, whereas distractors like A) $n = \frac{7p}{11m}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000017$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is equivalent to 5 xy + 30 $x^2y + 35$ $xy^2$?$seed$,
  $seed${"A":"5xy(1 + 30 x + 35 y)","B":"5xy(1 + 6 x + 7 y)","C":"5xy(30 x + 35 y)","D":"5xy(6x + 7 y)"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (5xy(1 + 6 x + 7 y)) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 5xy(1 + 6 x + 7 y), whereas distractors like A) 5xy(1 + 30 x + 35 y) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000018$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which expression is equivalent to 2 $x^3 + 8$ $x^2y + xy^2 + 4$ $y^3$?$seed$,
  $seed${"A":"$(2x^2 + 4 y)(x + y^2)$","B":"$(2x^2 + y^2)(x + 4 y)$","C":"$(2x^3 + y^2)(x^2 + 4 y^3)$","D":"$(2x^3 + y^3)(x + 4 y)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($(2x^2 + y^2)(x + 4 y)$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $(2x^2 + y^2)(x + 4 y)$, whereas distractors like A) $(2x^2 + 4 y)(x + y^2)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000019$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$easy$seed$, NULL,
  $seed$$$x + 11 = y(z + 6)$$
The given equation relates the distinct positive
variables x,y, and z. Which equation correctly
represents z in terms of x and y?$seed$,
  $seed${"A":"$z = \\frac{x+ 5}{y}$","B":"$z = \\frac{x}{y}+ 5$","C":"$z = \\frac{x+ 11}{y}+ 6$","D":"$z = \\frac{x+ 11}{y}- 6$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($z = \frac{x+ 11}{y}- 6$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $z = \frac{x+ 11}{y}- 6$, whereas distractors like A) $z = \frac{x+ 5}{y}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001a$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(x) = 6$ x - 3. If
f(a) + 1 = 5 a, what is the value of a?$seed$,
  $seed${"A":"-1","B":"1","C":"2","D":"11"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (2) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 2, whereas distractors like A) -1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001b$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$medium$seed$, NULL,
  $seed$If((k(x+ 4))/(12))+ $\frac{x+ 4}{15}- 1 = 4$, where k is a positive
constant, what is(5k + 4)(x + 4)?$seed$,
  $seed${"A":"180","B":"300","C":"720","D":"900"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (300) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 300, whereas distractors like A) 180 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001c$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$easy$seed$, NULL,
  $seed$A chef made 34 cups of sauce. The chef then filled x
small jars and y large jars with all the sauce he made.
The equation 3x + 5 $y = 34$ represents this situation.
Which is the best interpretation of 5y in this context?$seed$,
  $seed${"A":"The number of large jars the chef filled","B":"The number of small jars the chef filled","C":"The total number of cups of sauce in the large jars","D":"The total number of cups of sauce in the small jars"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The total number of cups of sauce in the large jars) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces The total number of cups of sauce in the large jars, whereas distractors like A) The number of large jars the chef filled arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001d$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$Casey is raising h horses and g goats. Each horse
requires 2 acres of land, and each goat requires 1
acre of land. The h horses and g goats require a total
of 55 acres of land. Which equation represents this
situation?$seed$,
  $seed${"A":"$2g + h = 55$","B":"$g + 2 h = 55$","C":"$g + \\frac{h}{2}= 55$","D":"$\\frac{g}{2}+ h = 55$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($g + 2 h = 55$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $g + 2 h = 55$, whereas distractors like A) $2g + h = 55$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001e$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$medium$seed$, NULL,
  $seed$$$x + y + z = 53$$
The given equation relates the number of miles x
that a cyclist biked on Monday, the number of miles
y the cyclist biked on Tuesday, and the number of
miles z the cyclist biked on Wednesday in a certain
week. If the cyclist biked 12 miles on Monday and 16
miles on Tuesday, how many miles did the cyclist
bike on Wednesday?$seed$,
  $seed${"A":"12","B":"24","C":"25","D":"36"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (25) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces 25, whereas distractors like A) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000001f$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$Natalie bought both neon tetra fish and swordtail
fish for a total of $\$34$. Each neon tetra fish costs $\$5$
and each swordtail fish costs $\$7$. If Natalie bought 2
swordtail fish, how many neon tetra fish did she
buy?$seed$,
  $seed${"A":"4","B":"12","C":"14","D":"32"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 4, whereas distractors like B) 12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000020$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$$$\frac{x}{8}= 5$$
What value of x is the solution to the given equation?$seed$,
  $seed${"A":"80","B":"40","C":"13","D":"8"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (40) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces 40, whereas distractors like A) 80 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000021$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$$$rs = 2 t+ 1.1$$
The given equation relates the positive numbers r,s,
and t. Which equation correctly expresses r in terms
ofs and t?$seed$,
  $seed${"A":"$r = (2 t+ 1.1) +s$","B":"$r = (2 t+ 1.1)-s$","C":"$r =s(2t+ 1.1) 2t+ 1.1$","D":"$r = s$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($r = s$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $r = s$, whereas distractors like A) $r = (2 t+ 1.1) +s$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000022$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in two variables$seed$, $seed$medium$seed$, NULL,
  $seed$Each 3.0-ounce serving of cheddar cheese and each
1.2-ounce serving of tuna provides about 1
microgram of vitamin B12. If a total of 2.1
micrograms of vitamin B12 are consumed from
eating x ounces of cheese and y ounces of tuna,
which equation best represents this situation?$seed$,
  $seed${"A":"$1.2x + 3.0y = 2.1$","B":"$0.83x + 0.33y = 2.1$","C":"$3.0x + 1.2y = 2.1$","D":"$0.33x + 0.83y = 2.1$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($0.33x + 0.83y = 2.1$) is correct. Applying Digital SAT Algebra (Linear equations in two variables) principles directly to the given conditions produces $0.33x + 0.83y = 2.1$, whereas distractors like A) $1.2x + 3.0y = 2.1$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000023$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear equations in one variable$seed$, $seed$easy$seed$, NULL,
  $seed$The product of a number and -$\frac{3}{16}$is 1. What is the
number?$seed$,
  $seed${"A":"$\\frac{16}{3}$","B":"$\\frac{3}{16}$","C":"$-\\frac{3}{16}$","D":"$-\\frac{16}{3}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($-\frac{16}{3}$) is correct. Applying Digital SAT Algebra (Linear equations in one variable) principles directly to the given conditions produces $-\frac{16}{3}$, whereas distractors like A) $\frac{16}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
