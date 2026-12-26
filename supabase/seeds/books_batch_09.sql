-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 9 (35 questions)
-- Range: 00000000-0000-4000-c001-000000000119 .. 00000000-0000-4000-c001-00000000013b
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-000000000119$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Alice took 60 minutes to complete a task on her first
trial. The time decreased by 10% of the previous time
for each additional trial. Approximately how many
minutes will she take on her fifth trial?$seed$,
  $seed${"A":"50","B":"42","C":"39","D":"35"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (39) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 39, whereas distractors like A) 50 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$At different times on a certain day, a manager at a
theme park recorded the number of visitors. An exponential model gives the estimated number of visitors,V, at the theme park t hours after the theme
park opened, where $t \le  3.$ Based on the model, 85
visitors were estimated to be at the theme park when
it opened, and every 30 minutes the estimated number of visitors increased by 140% of the estimated
number of visitors 30 minutes earlier. Which of the
following equations best represents this model?$seed$,
  $seed${"A":"$2t V = 85(1.40)$","B":"$V = 85(1.40)^{2t}$","C":"$2t V = 85(2.40)$","D":"$V = 85(2.40)^{2t}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($V = 85(2.40)^{2t}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $V = 85(2.40)^{2t}$, whereas distractors like A) $2t V = 85(1.40)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$When a scientist begins observing an isotope sample, its mass is 530,000 milligrams. Its mass decreases
by half every 5 days. Which value is closest to its
mass, in milligrams, 35 days later?$seed$,
  $seed${"A":"4,141","B":"15,143","C":"16,563","D":"18,714"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (4,141) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 4,141, whereas distractors like B) 15,143 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A model estimates that a Douglas fir tree's volume
increases by 14.9% for each 100-centimeter increase
100 x
in height. The model is $y = ab$, where y is volume
in cubic centimeters and x is height in centimeters.
What is b?$seed$,
  $seed${"A":"0.149","B":"1","C":"1.149","D":"14.9"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (1.149) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1.149, whereas distractors like A) 0.149 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Which statement is true about $2^x$ and 2x+2 for $x > 0$?$seed$,
  $seed${"A":"$2^x$ < 2x + 2 for every positive x.","B":"$2^x$ > 2x + 2 for every positive x.","C":"There is a positive c such that $2^x$ < 2x + 2 when 0 < x < c, and $2^x$ > 2x + 2 when x > c.","D":"There is a positive c such that $2^x$ > 2x + 2 when 0 < x < c, and $2^x$ < 2x + 2 when x > c."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (There is a positive c such that $2^x$ < 2x + 2 when 0 < x < c, and $2^x$ > 2x + 2 when x > c.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces There is a positive c such that $2^x$ < 2x + 2 when 0 < x < c, and $2^x$ > 2x + 2 when x > c., whereas distractors like A) $2^x$ < 2x + 2 for every positive x. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Account A initially contains $\$500$ and earns 6% interest compounded once per year. Account B initially contains $\$1,000$ and earns exactly $\$25$ each
year. There are no deposits or withdrawals. Which
statement compares the interest earned during each
year?$seed$,
  $seed${"A":"Account A earns more interest than B in every year.","B":"Account A earns less interest than B in every year.","C":"Account A earns more interest at first but even- tually earns less.","D":"Account A earns less interest at first but eventu- ally earns more."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (Account A earns more interest than B in every year.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces Account A earns more interest than B in every year., whereas distractors like B) Account A earns less interest than B in every year. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000011f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A certain YouTube channel increases the total number of subscribers it has by 182% each year. For the
fourth year of the channel, the total number of subscribers was 62,000. Which of the following equations best models the total number of subscribers in
the n th year of the channel's existence?$seed$,
  $seed${"A":"$y = 62,000(1.82)^{n-}4$","B":"$y = 62,000(1.82)^n$","C":"$y = 62,000(2.82)^{n-}4$","D":"$y = 62,000(2.82)^n$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($y = 62,000(2.82)^{n-}4$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 62,000(2.82)^{n-}4$, whereas distractors like A) $y = 62,000(1.82)^{n-}4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000120$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A scientist initially measures 12,000 bacteria in a
growth medium. 4 hours later, the scientist measures 24,000 bacteria. Assuming exponential growth,
the formula $P = C(2)$ rt gives the number of bacteria
in the growth medium, where r and C are constants
and P is the number of bacteria t hours after the initial measurement. What is the value of r?$seed$,
  $seed${"A":"$\\frac{1}{12000} ,$","B":"$\\frac{1}{4}$","C":"4","D":"12,000"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{1}{4}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $\frac{1}{4}$, whereas distractors like A) $\frac{1}{12000} ,$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000121$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = 250(5) x$$
The function f is defined by the given equation. If
$g(x) = f(x - 2)$, which of the following equations defines the function g?$seed$,
  $seed${"A":"$g(x) = 10(5) x$","B":"$g(x) = 125(5) x$","C":"$g(x) = 250(25) x$","D":"$g(x) = 250(10) x$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($g(x) = 10(5) x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $g(x) = 10(5) x$, whereas distractors like B) $g(x) = 125(5) x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000122$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = 15(b)^x$$
In the given function,b is a positive constant. For every increase in the value of x by 1, the value of f(x)
increases by c%, where 0 < $c < 100.$ Which expression gives the value of c in terms of b?$seed$,
  $seed${"A":"$1 + \\frac{b}{100}$","B":"b+ 100","C":"100(b+ 1)","D":"100(b- 1)"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (100(b- 1)) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 100(b- 1), whereas distractors like A) $1 + \frac{b}{100}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000123$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A laboratory culture of bacteria triples in size every
5t
5 hours. The function $P(t) = 150(3)$ gives the approximate number of bacteria in the culture t hours
after the culture was started. Which statement is the
best interpretation of $P(3*5) = 4$,050 in this context?$seed$,
  $seed${"A":"The culture contains approximately 4,050 bacte- ria 3 hours after it was started.","B":"The culture contains approximately 3 times 4,050 bacteria 15 hours after it was started.","C":"The culture contains approximately 4,050 bacte- ria 3 five-hour periods after it was started.","D":"The number of bacteria in the culture increases by approximately 4,050 every 5 hours."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (The culture contains approximately 4,050 bacte- ria 3 five-hour periods after it was started.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces The culture contains approximately 4,050 bacte- ria 3 five-hour periods after it was started., whereas distractors like A) The culture contains approximately 4,050 bacte- ria 3 hours after it was started. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000124$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$4t
$$C(t) = 98(1.75)$$
The function C(t) models the number of cubic centimeters of a fluid in a tank after t days. Which of
the following models the number of cubic centimeters of the fluid in the tank after h hours?$seed$,
  $seed${"A":"$h_{4} C(h) = 98(1.75) 96$","B":"$C(h) = 98(1.75) h h$","C":"$C(h) = 98(1.75) 96$","D":"$C(h) = 98(1.75)^{96h}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($C(h) = 98(1.75) 96$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $C(h) = 98(1.75) 96$, whereas distractors like A) $h_{4} C(h) = 98(1.75) 96$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000125$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by the given equations, where $x \le  0.$ Which of the following equations
displays, as a constant or coefficient, the maximum
value of the function it defines, where $x \le  0$?
$$I.f(x) = (6.859)(20.1)(1.9)^{x-}3$$
$$II.g(x) = 55(3.8)^{x-}2$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000126$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by the given equations, where $x \ge  0.$ Which of the following equations
displays, as a constant or coefficient, the maximum
value of the function it defines, where $x \ge  0$?
$$I.f(x) = 45(0.2)^{x+1}$$
$$II.g(x) = 45(0.2)(0.2)^{x-}1$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (II only) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces II only, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000127$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A certain investment account offers a special interest rate for the first 4 months the account is open
followed by a lower interest rate for the remainder
of the time the account is open. Akeyla opened one
of these accounts with an original account balance
of $\$700.00$ and did not make any other deposits or
withdrawals. 4 months after Akeyla opened the account, the balance had increased by 0.6% of the original balance. 6 months after Akeyla opened the account, the balance had increased by an additional
0.1% of the balance at the end of the first 4 months.
Every 2 months after the first 6 months, the balance
had increased by an additional 0.1% of the balance
2 months before. Which of the following equations
could represent the account balance B(x), in dollars,x months after the account was opened, where
$$x \ge  4?$$$seed$,
  $seed${"A":"$= ((B(x))/(70420(1001)2))x-4 ..$","B":"$= ((B(x))/(70000(1001)2))x-4 ..$","C":"$B(x) = 704.20(1.001) 2(^x-4)$","D":"$B(x) = 700.00(1.001) 2(^x-4)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($= ((B(x))/(70420(1001)2))x-4 ..$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $= ((B(x))/(70420(1001)2))x-4 ..$, whereas distractors like B) $= ((B(x))/(70000(1001)2))x-4 ..$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000128$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by the given equations, where 2 \le  $x \le  8.$ Which of the following
equations displays, as a constant or coefficient, the
minimum value of the function it defines, where
$$2 \le  x \le  8?$$
$$I.f(x) = 0.0625(0.5)(2) x^{+2}$$
$$II.g(x) = 1500(0.2)^{x-}3$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000129$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by the given equations, where 2 \le  $x \le  6.$ Which of the following
equations displays, as a constant or coefficient, the
minimum value of the function it defines, where
$$2 \le  x \le  6?$$
$$I. f(x) = 2(6)(2.1)^{x-}5$$
$$II. g(x) = 5 2(0.5)^{x-}2$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Neither I nor II) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces Neither I nor II, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined by the given equations, where 3 \le  $x \le  7.$ Which of the following
equations displays, as a constant or coefficient, the
maximum value of the function it defines, where
$$3 \le  x \le  7?$$
$$I. f(x) = (8)(2.56)(0.5)^x$$
$$II. g(x) = 155(1.5)^{x-}7$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (I and II) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces I and II, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$x_{4}
$$f(x) = 23(1.20)$$
For the given function f, the value of f(x) increases
by p% for every increase of x by 8. What is the value
of p?$seed$,
  $seed${"A":"20","B":"31","C":"40","D":"44"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (44) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 44, whereas distractors like A) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function f is defined by $f(x) = ab^x + c$, where
$a > 0$ and $b > 1.$ If $f(1) = 17$,$f(3) = 65$, and $f(5) = 257$,
what is the value of f(0) +c?$seed$,
  $seed${"A":"10","B":"9","C":"16","D":"18"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (10) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 10, whereas distractors like B) 9 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$f(x) = 5(1.20)^{3-}4x$$
The( given) function can be written as f(x) =
x
a 1 - $\frac{p}{100}$, where a and p are positive constants.
Which value is closest to p?$seed$,
  $seed${"A":"20","B":"52","C":"39","D":"80"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (52) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 52, whereas distractors like A) 20 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$An account starts with $\$800$ and earns 5% annual interest compounded annually. No deposits or withdrawals are made. What is the balance, in dollars,
after 2 years?$seed$,
  $seed${"A":"840","B":"880","C":"882","D":"900"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (882) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 882, whereas distractors like A) 840 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000012f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$An account earns 20% annual interest compounded
semiannually. With no deposits or withdrawals, its
balance after 1 year is $\$1,452$. What was the initial
deposit, in dollars?$seed$,
  $seed${"A":"1100","B":"1200","C":"1320","D":"1452"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (1200) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1200, whereas distractors like A) 1100 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000130$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$The product of a positive number x and the number
that is 9 more than x is 52. What is the value of x?$seed$,
  $seed${"A":"2","B":"4","C":"13","D":"26"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (4) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 4, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000131$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$x + 2 = 11$$
$$(x + 2) 2 = y$$
Which ordered pair (x, y) is a solution to the given
system of equations?$seed$,
  $seed${"A":"(9,121)","B":"(9,22)","C":"(9,9)","D":"(9,11)"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ((9,121)) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces (9,121), whereas distractors like B) (9,22) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000132$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$y = 4 x^2 - 40x + 36$$
The given equation represents a parabola in the xyplane. Which of the following equations that represent the same parabola displays the x-intercepts as
constants or coefficients?$seed$,
  $seed${"A":"$y = 4(x - 9)(x - 1)$","B":"$y = 4(x - 5)^2 - 64$","C":"$y = 4 x(x - 10) + 36$","D":"$y = 4(x^2 - 10x) + 36$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 4(x - 9)(x - 1)$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 4(x - 9)(x - 1)$, whereas distractors like B) $y = 4(x - 5)^2 - 64$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000133$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$x^2 - 625 = 0$$
How many distinct real solutions does the given
equation have?$seed$,
  $seed${"A":"Zero","B":"Exactly one","C":"Exactly two","D":"Infinitely many"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Exactly two) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces Exactly two, whereas distractors like A) Zero arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000134$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$$$y = 3 x^2 + 22$$
$$y = px + 19$$
In the given system of equations,p is a positive constant. The graphs of the equations in the given system intersect at exactly one point, (x, y), in the xyplane. What is the value of x?$seed$,
  $seed${"A":"41","B":"25","C":"6","D":"1"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (1) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 1, whereas distractors like A) 41 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000135$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = (2 x - 7)(2 x + 11)$$
What is the minimum value of the given function?$seed$,
  $seed${"A":"-81","B":"$-\\frac{11}{2}$","C":"-4","D":"-1"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-81) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces -81, whereas distractors like B) $-\frac{11}{2}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000136$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = 10(x^2 + 33)$$
What is the minimum value of the given function?$seed$,
  $seed${"A":"0.1","B":"3.3","C":"10","D":"330"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (330) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 330, whereas distractors like A) 0.1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000137$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$medium$seed$, NULL,
  $seed$An online store is offering two different discounts on
its sweaters: a bulk discount for large orders and a
coupon discount. For orders of n sweaters, where
10 < $n < 50$, a bulk discount of n% off the original
price of$\$41$ is applied to the price of each sweater. If
a coupon is applied to the order, a discount of an additional$\$4$ is applied to the price of each sweater, after the bulk discount is applied. For a certain order
with both discounts applied, the total price for the
sweaters purchased was $\$741$. How many sweaters
were purchased in this order?$seed$,
  $seed${"A":"18","B":"20","C":"30","D":"44"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (30) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 30, whereas distractors like A) 18 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000138$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$x^2 - 4 = 32$$
Which value is a solution to the given equation?$seed$,
  $seed${"A":"-32","B":"-28","C":"-4","D":"6"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (6) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces 6, whereas distractors like A) -32 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000139$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$$$4x^2 - 12x - 72 = 0$$
What is the product of the solutions to the given
equation?$seed$,
  $seed${"A":"-72","B":"-18","C":"18","D":"72"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (-18) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces -18, whereas distractors like A) -72 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000013a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear equations$seed$, $seed$easy$seed$, NULL,
  $seed$Which quadratic equation has no real solutions?$seed$,
  $seed${"A":"$28r^2 = 27$","B":"$28r^2 = -27r + 27$","C":"$-28r^2 = -27r$","D":"$-28r^2 = -27r + 27$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($-28r^2 = -27r + 27$) is correct. Applying Digital SAT Advanced Math (Nonlinear equations) principles directly to the given conditions produces $-28r^2 = -27r + 27$, whereas distractors like A) $28r^2 = 27$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000013b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$y = 2 x^2 - 24x + 54$$
Which equivalent equation for the given parabola
displays its x-intercepts as constants or coefficients?$seed$,
  $seed${"A":"$y = 2(x^2 - 12x) + 54$","B":"$y = 2 x(x - 12) + 54$","C":"$y = 2(x - 6)^2 - 18$","D":"$y = 2(x - 9)(x - 3)$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($y = 2(x - 9)(x - 3)$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 2(x - 9)(x - 3)$, whereas distractors like A) $y = 2(x^2 - 12x) + 54$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
