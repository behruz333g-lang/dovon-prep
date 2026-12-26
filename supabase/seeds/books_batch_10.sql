-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 10 (35 questions)
-- Range: 00000000-0000-4000-c001-00000000013c .. 00000000-0000-4000-c001-00000000015e
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-00000000013c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = (x - 1)^2 + 6$$
What is the minimum value of the given function?$seed$,
  $seed${"A":"1","B":"5","C":"6","D":"7"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (6) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 6, whereas distractors like A) 1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000013d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The equation $y = -4.9(x-9.1)^2+12$,400 gives the estimated height above ground y, in meters, of a plane,
where x is the number of seconds since it started a
parabolic maneuver. If this equation is graphed in
the xy-plane, which is the best interpretation of the
vertex?$seed$,
  $seed${"A":"The plane reached an estimated maximum height of 12,400 meters 4.9 seconds after it started the maneuver.","B":"The plane reached an estimated maximum height of 12,400 meters 9.1 seconds after it started the maneuver.","C":"The plane reached an estimated maximum height of 4.9 meters 12,400 seconds after it started the maneuver.","D":"The plane reached an estimated maximum height of 9.1 meters 12,400 seconds after it started the maneuver."}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (The plane reached an estimated maximum height of 12,400 meters 9.1 seconds after it started the maneuver.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces The plane reached an estimated maximum height of 12,400 meters 9.1 seconds after it started the maneuver., whereas distractors like A) The plane reached an estimated maximum height of 12,400 meters 4.9 seconds after it started the maneuver. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000013e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function f is defined by $f(x) = 8$ $x^2 + kx - 17$,
where k is a constant. Its graph passes through(r,21)
and (2r,123), where r is a constant. Which of the following could be k?$seed$,
  $seed${"A":"3","B":"9","C":"102","D":"144"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 3, whereas distractors like B) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000013f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$A rectangular field has area 2,661 square feet. Its
length x, in feet, is 23 feet longer than its width.
Which equation represents this situation?$seed$,
  $seed${"A":"$0 = x^2 - 23x - 2,661$","B":"$0 = x^2 - 23x + 2,661$","C":"$0 = x^2 + 23 x - 2,661$","D":"$0 = x^2 + 23 x + 2,661$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($0 = x^2 - 23x - 2,661$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $0 = x^2 - 23x - 2,661$, whereas distractors like B) $0 = x^2 - 23x + 2,661$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000140$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$The function f gives the product of a number x and
a number that is 88 more than x. Which equation
defines f?$seed$,
  $seed${"A":"$f(x) = x^2 + x + 88$","B":"$f(x) = x^2 + 88$","C":"$f(x) = x^2 + 88 x$","D":"$f(x) = x^2 + 88 x + 88$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($f(x) = x^2 + 88 x$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $f(x) = x^2 + 88 x$, whereas distractors like A) $f(x) = x^2 + x + 88$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000141$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = x^2 - 12x + 12$$
What is the minimum value of the given function?$seed$,
  $seed${"A":"-24","B":"-12","C":"6","D":"12"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-24) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -24, whereas distractors like B) -12 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000142$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$g(x) = (20- 2x)(6 + 2 x)$$
The function g is defined by the given equation. For
what value of x does g(x) reach its maximum?$seed$,
  $seed${"A":"3.5","B":"6.5","C":"7","D":"13"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (3.5) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 3.5, whereas distractors like B) 6.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000143$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$(w + 16)(w + 2) = 0$$
What are all possible solutions to the given equation?$seed$,
  $seed${"A":"-16 and -2","B":"-16 and 2","C":"-2 and 16","D":"2 and 16"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-16 and -2) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -16 and -2, whereas distractors like B) -16 and 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000144$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$y = x^2 + 19 x + 10$$
$$y = x + 10$$
The graphs of the equations in the given system intersect at the point(x, y) in the xy-plane. What is a
possible value of x?$seed$,
  $seed${"A":"-18","B":"-14","C":"9","D":"14"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-18) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -18, whereas distractors like B) -14 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000145$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(x) = 2$ $x^2 + 28$ x + 99.
The function g is defined by $g(x) = f(x + 6)$. What is
the minimum value of g(x)?$seed$,
  $seed${"A":"-13","B":"-7","C":"1","D":"7"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (1) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1, whereas distractors like A) -13 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000146$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$g(t) = -16t^2 + 176 t$$
The function g gives the height of a model rocket,
in feet,t seconds after it was launched into the air.
Which statement is the best interpretation of g(3) =
384?$seed$,
  $seed${"A":"The height of the model rocket was 384 feet when it was launched into the air.","B":"The height of the model rocket was 3 feet when it was launched into the air.","C":"The height of the model rocket was 3 feet 384 sec- onds after it was launched into the air.","D":"The height of the model rocket was 384 feet 3 sec- onds after it was launched into the air."}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (The height of the model rocket was 384 feet 3 sec- onds after it was launched into the air.) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces The height of the model rocket was 384 feet 3 sec- onds after it was launched into the air., whereas distractors like A) The height of the model rocket was 384 feet when it was launched into the air. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000147$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(x) = x^2 + 86$. What is
the value of f(x) when $x = 10$?$seed$,
  $seed${"A":"-186","B":"-14","C":"14","D":"186"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (186) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 186, whereas distractors like A) -186 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000148$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$x(x + 6) - 112 = 3 x(x - 8)$$
What is the sum of the solutions to the given equation?$seed$,
  $seed${"A":"2","B":"8","C":"14","D":"15"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (15) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 15, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000149$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$$$x^2 - 40x + c = 0$$
In the given equation, c is a constant. The equation
has no real solutions if $c > n.$ What is the least possible value of n?$seed$,
  $seed${"A":"-400","B":"-40","C":"40","D":"400"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (400) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 400, whereas distractors like A) -400 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$In the equation (x + $k)^2 + 48$ = 48,k is a constant.
How many distinct real solutions does this equation
have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (Exactly one) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces Exactly one, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$3x^2 - 13x + 19 = 0$$
How many distinct real solutions does the given
equation have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Zero) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces Zero, whereas distractors like B) Exactly one arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The equation of a parabola is written in the form
$y = ax^2$ + bx + c, where a, b, and c are constants.
When graphed in the xy-plane, the parabola has vertex (-1,4) and does not intersect the x-axis. Which
of the following could be the value of a - b- c?$seed$,
  $seed${"A":"-5","B":"-4","C":"0","D":"4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-5) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -5, whereas distractors like B) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, a parabola has vertex (9,-14) and
intersects the x-axis at two points. If the equation of
the parabola is written in the form $y = ax^2$ + bx + c,
where a,b, and c are constants, which of the following could be the value of a + b+ c?$seed$,
  $seed${"A":"-23","B":"-19","C":"-14","D":"-12"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (-12) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -12, whereas distractors like A) -23 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, a parabola has a vertex(5,1) and intersects the x-axis at two points. If the equation of
the parabola is written in the form $y = -ax^2$ +bx+c,
where a,b, and c are constants and $a > 0$, which of
the following could be a value of c?$seed$,
  $seed${"A":"-5","B":"2","C":"3","D":"9"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-5) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -5, whereas distractors like B) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000014f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$In the xy-plane, a parabola has a vertex (7,12) and
intersects the x-axis at two points. If the equation of
the parabola is written in the form $y = ax^2$ + bx + c,
where a,b, and c are constants, which of the following could be the value of a + b+ c?$seed$,
  $seed${"A":"10","B":"14","C":"18","D":"36"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (10) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 10, whereas distractors like B) 14 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000150$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = (x - a)(x - b)$$
The function f is defined by the given equation,
where a and b are integer constants. If f(39) > 0,
f(42)< 0, and f(45)> 0, which of the following could
be the value of a + b?$seed$,
  $seed${"A":"42","B":"44","C":"81","D":"83"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (83) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 83, whereas distractors like A) 42 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000151$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$An object is launched from a height of 129 feet above
the ground. A quadratic function f models the
height above the ground, in feet, of the object t seconds after it is launched. According to the model,
2 seconds after the object is launched, it reaches
a maximum height of 193 feet above the ground.
Which equation defines f?$seed$,
  $seed${"A":"$f(t) = -16(t+ 193) 2 - 2$","B":"$f(t) = -16(t- 193) 2 + 2$","C":"$f(t) = -16(t+ 2) 2 - 193$","D":"$f(t) = -16(t- 2)^2 + 193$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($f(t) = -16(t- 2)^2 + 193$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(t) = -16(t- 2)^2 + 193$, whereas distractors like A) $f(t) = -16(t+ 193) 2 - 2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000152$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$y - x = 20$$
$$y = x^2 - 18x$$
The graphs of the equations in the given system intersect at the point(x, y) in the xy-plane. What is a
possible value of y?$seed$,
  $seed${"A":"20","B":"21","C":"39","D":"40"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (40) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 40, whereas distractors like A) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000153$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function f is defined by $f(x) = -4(x + 10)$ 2 + 12.
For what value of x does f(x) reach its maximum?$seed$,
  $seed${"A":"-40","B":"-12","C":"-10","D":"-4"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-10) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -10, whereas distractors like A) -40 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000154$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$What are all possible solutions to(z + 6)(z - 3) = 0?$seed$,
  $seed${"A":"-6 and -3","B":"-6 and 3","C":"6 and -3","D":"6 and 3"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (-6 and 3) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -6 and 3, whereas distractors like A) -6 and -3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000155$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$The function f gives the product of a number, x, and
a number that is 7 more than x. Which equation defines f?$seed$,
  $seed${"A":"$f(x) = x^2 + x + 7$","B":"$f(x) = x^2 + 7$","C":"$f(x) = x^2 + 7 x$","D":"$f(x) = x^2 + 7 x + 7$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($f(x) = x^2 + 7 x$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $f(x) = x^2 + 7 x$, whereas distractors like A) $f(x) = x^2 + x + 7$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000156$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$x^2 - 12x + 7 = 0$$
What is the sum of the solutions to the given equation?$seed$,
  $seed${"A":"0","B":"5","C":"7","D":"12"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (12) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 12, whereas distractors like A) 0 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000157$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$A company developed a plan to set the selling price
of a product. The company determined that for a
selling price of$\$90.00$, zero products would be sold.
For each $\$1.50$ decrease in the selling price, the number of products sold would increase by one. For a
revenue of exactly $\$1,336.50$, which of the following
could be the number of products sold? (Revenue =
price  *  number of products sold.)$seed$,
  $seed${"A":"27","B":"30","C":"31","D":"1,350"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (27) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 27, whereas distractors like B) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000158$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$If(x + 2) 2 = 28, what is $x^2 + 4$ x?$seed$,
  $seed${"A":"56","B":"28","C":"32","D":"24"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (24) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 24, whereas distractors like A) 56 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000159$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = x^2 - 4x - 320$$
The function f is defined by the given equation.
Which equivalent form displays the minimum value
of f as a constant?$seed$,
  $seed${"A":"$f(x) = x^2 - 4(x + 80)$","B":"$f(x) = (x - 2)^2 - 324$","C":"$f(x) = x(x - 4)- 320$","D":"$f(x) = (x + 16)(x - 20)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($f(x) = (x - 2)^2 - 324$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = (x - 2)^2 - 324$, whereas distractors like A) $f(x) = x^2 - 4(x + 80)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000015a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$g(x) = 2 x^2 + px + q$$
The quadratic function g decreases for $x < 4$ and increases for $x > 4.$ Its graph crosses the x-axis at two
distinct integer values whose product is 12. What is
$$p + q?$$$seed$,
  $seed${"A":"8","B":"20","C":"22","D":"24"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (8) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 8, whereas distractors like B) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000015b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$h(x) = 3 x^2 + mx + n$$
The quadratic function h decreases for $x < 4$ and increases for $x > 4.$ Its graph passes through (0,16).
What is m + n?$seed$,
  $seed${"A":"-4","B":"-6","C":"-8","D":"-10"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-8) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -8, whereas distractors like A) -4 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000015c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$If $p(x) = x^2+kx+4$ has no real zeros, which describes
all possible values of k?$seed$,
  $seed${"A":"$k < -4$","B":"$-4 < k < 4$","C":"$k > 4$","D":"All real numbers"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($-4 < k < 4$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $-4 < k < 4$, whereas distractors like A) $k < -4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000015d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions are defined for 2 \le  $x \le  5.$ Which equation displays, as a constant or coefficient, the maximum value of the function it defines?
$$I. f(x) = -(x - 4)^2 + 7$$
$$II. g(x) = -(x + 4) 2 + 7$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000015e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$hard$seed$, NULL,
  $seed$If 3(x - $5)^2$ = 192, what is $x^2 - 10x$?$seed$,
  $seed${"A":"14","B":"39","C":"64","D":"89"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (39) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 39, whereas distractors like A) 14 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
