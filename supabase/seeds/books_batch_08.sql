-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 8 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000000f6 .. 00000000-0000-4000-c001-000000000118
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000000f6$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function f is defined by $f(x) = 2(3)$ x. What is the
value of f(x) when $x = 4$?$seed$,
  $seed${"A":"64","B":"68","C":"81","D":"162"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (162) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 162, whereas distractors like A) 64 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f7$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$An exponential relationship has $y = 30$ when $x = 0.$
Each increase of 1 in x increases y by 70% of its previous value. Which equation represents the relationship?$seed$,
  $seed${"A":"$y = 30(1.70)^x$","B":"$y = 30(1.07)^x$","C":"$y = 70(1.30)^x$","D":"$y = 70(1.03)^x$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 30(1.70)^x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 30(1.70)^x$, whereas distractors like B) $y = 30(1.07)^x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f8$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$V (t) = 7400 R^{t/10}$$
The function V gives the value, in dollars, of equipment after t months, where 0 < $R < 1.$ After 4
months, its value is p% less than its initial value.
Which expression represents p?$seed$,
  $seed${"A":"$100 R^{2/5}$","B":"$100(1 - R^{2/5})$","C":"$100 R^4$","D":"$100(1 - R^4)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($100(1 - R^{2/5})$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $100(1 - R^{2/5})$, whereas distractors like A) $100 R^{2/5}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000f9$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Nakia opened a bank account on January 1, 2015,
with a deposit of $\$360$. On January 1,2016, the balance was still$\$360$. Each year after January 1,2016,
the account balance increased by 2.8% of the balance on January 1 of the previous year. No other deposits or withdrawals were made. Which function
gives the balance h(x), in dollars, of Nakia's account
x years after the account was opened, where $x \ge  1$?$seed$,
  $seed${"A":"$h(x) = 360(0.028) x$","B":"$h(x) = 360(0.028) x^-1$","C":"$h(x) = 360(1.028) x$","D":"$h(x) = 360(1.028) x^-1$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($h(x) = 360(1.028) x^-1$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $h(x) = 360(1.028) x^-1$, whereas distractors like A) $h(x) = 360(0.028) x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000fa$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$$$r(m) = (1.037) 4^m$$
The function r is defined by the given equation. The
value of r(m) increases by p% for each increase of 1
in m. Which is closest to p?$seed$,
  $seed${"A":"0.912","B":"3.7","C":"15.642","D":"25.925"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (15.642) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 15.642, whereas distractors like A) 0.912 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000fb$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$easy$seed$, NULL,
  $seed$For an exponential function, the value of f(x) increases by 110% for every increase of $\frac{1}{3}$in the value
of x. Which equation could define this function?$seed$,
  $seed${"A":"$f(x) = (2.1)^{3x}$","B":"$x_{3} f(x) = (2.1)$","C":"$f(x) = (1.1)^{3x}$","D":"$x_{3} f(x) = (1.1)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($f(x) = (2.1)^{3x}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = (2.1)^{3x}$, whereas distractors like B) $x_{3} f(x) = (2.1)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000fc$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$A computer program models the total mass of the
population of a certain type of algae after the algae
was placed in an environment where it has no natural predators. According to the model, the estimated
total mass at the end of every 6-hour period is 128%
greater than the estimated total mass at the end of
the previous 6-hour period, and the estimated total
mass is 629.60 grams after 18 hours. Which equation
best represents this model, where A is the estimated
total mass, in grams, after x hours, and $x < 50$?$seed$,
  $seed${"A":"$x_{6} A = 34.98(1.28) x$","B":"$A = 34.98(2.28) 6 x$","C":"$A = 53.12(2.28) 6 x$","D":"$A = 300.22(1.28) 6$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($A = 53.12(2.28) 6 x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $A = 53.12(2.28) 6 x$, whereas distractors like A) $x_{6} A = 34.98(1.28) x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000fd$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$x_{2}
$$f(x) = 18(2.10)$$
The function f is defined by the given equation. The
value of f(x) increases by p% for every increase of x
by 4. For which of the following functions, where n
is a positive constant, does the value of g(x) increase
by p% for every increase of x by 1?$seed$,
  $seed${"A":"$g(x) = n(1.05)^x$","B":"$g(x) = n(2.10)^x$","C":"$g(x) = n(3.41)^x$","D":"$g(x) = n(4.41)^x$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($g(x) = n(4.41)^x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $g(x) = n(4.41)^x$, whereas distractors like A) $g(x) = n(1.05)^x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000fe$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$f(x) = 6,000(1.003) 2^x$$
The function f models the balance of a bank account,
in dollars,x years after it is opened. Which statement is the best interpretation of the factor(1.003) $2^x$?$seed$,
  $seed${"A":"Every 6 months, the balance increases by about $\\\\$1$.","B":"Every 2 years, the balance increases by about$\\\\$1$.","C":"At the end of every 6-month interval, the balance increases by about 0.3% of the balance at the be- ginning of that interval.","D":"At the end of every 2-year interval, the balance increases by about 0.3% of the balance at the be- ginning of that interval."}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (At the end of every 6-month interval, the balance increases by about 0.3% of the balance at the be- ginning of that interval.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces At the end of every 6-month interval, the balance increases by about 0.3% of the balance at the be- ginning of that interval., whereas distractors like A) Every 6 months, the balance increases by about $\\$1$. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ff$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A model estimates that in a particular forest, the
number of trees with any given diameter measured
at shoulder height is 21% less for each 1-inch increase in tree diameter measured at shoulder height.
The model can be written in the form $f(x) = ab^x$,
where a and b are constants and x is the tree's diameter, in inches, measured at shoulder height, and x \ge
5. The model estimates that 3,100 trees in this forest
have a diameter of 13 inches measured at shoulder
height. Which function best represents this model?$seed$,
  $seed${"A":"$f(x) = 3,100(0.79)^x$","B":"$f(x) = 3,100(0.79)^{x-}13$","C":"$f(x) = 3,100(1.21)^{x-}13$","D":"$f(x) = 3,100(0.21)^{x-}13$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($f(x) = 3,100(0.79)^{x-}13$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = 3,100(0.79)^{x-}13$, whereas distractors like A) $f(x) = 3,100(0.79)^x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000100$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function g is defined by $g(x) = 10$ $3^{x-}1$. What is x
when $g(x) = 10$,000?$seed$,
  $seed${"A":"$\\frac{4}{3}$","B":"$\\frac{5}{3}$","C":"3","D":"4"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{5}{3}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $\frac{5}{3}$, whereas distractors like A) $\frac{4}{3}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000101$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$n_{4}
The function $f(n) = 7(20$.52) gives each term of a
sequence as a function of the term's position, n, in
the sequence, where n is a whole number. The value
of the term in position 14 is p% more than the value
of the term in position 10. What is the value of p?$seed$,
  $seed${"A":"2,052","B":"1,952","C":"52","D":"20.52"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (1,952) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1,952, whereas distractors like A) 2,052 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000102$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function h is defined by $h(x) = 14(2)-x+$ 7. What
is the value of h(3)?$seed$,
  $seed${"A":"$\\frac{42}{4}$","B":"$\\frac{35}{4}$","C":"-77","D":"-105"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($\frac{35}{4}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $\frac{35}{4}$, whereas distractors like A) $\frac{42}{4}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000103$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The population of a certain city doubled every 25
years from 1660 to 1760. The population of this city
was 208,000 in 1760. What was the population of this
city in 1660?$seed$,
  $seed${"A":"13,000","B":"26,000","C":"104,000","D":"416,000"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (13,000) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 13,000, whereas distractors like B) 26,000 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000104$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function f is defined by $f(x) = 7(4)$ x. If g(x) =
f(x + 3), which equation defines g?$seed$,
  $seed${"A":"$g(x) = 21(4) x$","B":"$g(x) = 448(4) x$","C":"$g(x) = 7(4) x + 3$","D":"$g(x) = 7(12) x$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($g(x) = 448(4) x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $g(x) = 448(4) x$, whereas distractors like A) $g(x) = 21(4) x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000105$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$An investment of $\$1,100$ was expected to earn 5% interest per quarter. After one year, its value was$\$50$
less than expected. If the actual quarterly interest
rate remains constant, which equation best approximates the value y, in dollars, of the investment after
t years? Assume quarterly compounding and no deposits or withdrawals.$seed$,
  $seed${"A":"$y = 1100(1.04)^{4t}$","B":"$y = 1100(1.05)^{4t} - 50$","C":"$3t y = 1100(1.04)$","D":"$y = 1100(1.035) 4^t$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($y = 1100(1.04)^{4t}$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $y = 1100(1.04)^{4t}$, whereas distractors like B) $y = 1100(1.05)^{4t} - 50$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000106$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$Antonia has $\$130$ in an account. Each year, she expects to have 2.5% more money in the account than
she had the previous year. Which model best describes how she expects the money in her account
to change over time?$seed$,
  $seed${"A":"Decreasing exponential","B":"Decreasing linear","C":"Increasing exponential","D":"Increasing linear"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (Increasing exponential) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces Increasing exponential, whereas distractors like A) Decreasing exponential arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000107$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$For the function f, every increase of$\frac{1}{2}$in x increases
f(x) by a factor of c, where c is a constant. Which
equivalent form of f displays c as a base or coefficient?$seed$,
  $seed${"A":"$f(x) = 38(8) 2x$","B":"$f(x) = 38(2) 6x$","C":"$f(x) = 38(64) x$","D":"$x_{2} f(x) = 38(4096)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($f(x) = 38(8) 2x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = 38(8) 2x$, whereas distractors like B) $f(x) = 38(2) 6x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000108$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$f(x) = 26(2) x + 4(2) x$$
Which equivalent form of f displays the y-
coordinate of the y-intercept of its graph as a
coefficient?$seed$,
  $seed${"A":"$f(x) = 2(13(2) x + 2(2) x) x x$","B":"$f(x) = 26(4) 2 + 4(4) 2$","C":"$f(x) = 60(2) x-^1$","D":"$f(x) = 30(2) x$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($f(x) = 30(2) x$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = 30(2) x$, whereas distractors like A) $f(x) = 2(13(2) x + 2(2) x) x x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000109$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$A company opens an account with an initial balance
of $\$35,600$. The account earns interest, with no additional deposits or withdrawals. Its balance after
15 years is approximately $\$129,672.38$. Which exponential function could give the balance A(t), in dollars,t years after the account is opened?$seed$,
  $seed${"A":"$A(t) = 35600(1.09)^t$","B":"$A(t) = 35600(0.09)^t$","C":"$15t A(t) = 94072.38(1.09)$","D":"$A(t) = 94072.38(0.09)^t$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($A(t) = 35600(1.09)^t$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $A(t) = 35600(1.09)^t$, whereas distractors like B) $A(t) = 35600(0.09)^t$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010a$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The function f is defined by $f(x) = -29^x$. The function g is a decreasing linear function. Their graphs
intersect at(h, j) and (k, m), where $j > m.$ If g(x) <
f(x), which must be true?$seed$,
  $seed${"A":"$x > k$","B":"$x < h$","C":"$x > k or x < h$","D":"$h < x < k$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($h < x < k$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $h < x < k$, whereas distractors like A) $x > k$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010b$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$For each increase of c in x, the value of f(x) increases by a factor of 27, where c is a positive constant. Which equivalent form of f displays $\frac{1}{c}$as the
coefficient of x?$seed$,
  $seed${"A":"$x_{2} f(x) = 73(3)$","B":"$3 x_{6} f(x) = 73(3)$","C":"$x_{4} f(x) = 73(9)$","D":"$x_{3} 1_{2} f(x) = 73(27)$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3 x_{6} f(x) = 73(3)$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $3 x_{6} f(x) = 73(3)$, whereas distractors like A) $x_{2} f(x) = 73(3)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010c$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$Each of the 60 payments on a loan is $\$298$. Part
of each payment is applied to the principal, and
the rest pays interest. The first payment applies
$\$220.93$ to the principal. For each later payment,
the amount applied to the principal is approximately
0.5% greater than for the previous payment. Which
function approximates the interest paid in the xth
payment, in dollars, for integer x with 1 \le  $x \le  60$?$seed$,
  $seed${"A":"$f(x) = 298- 220.93(1.005) x^-1$","B":"$f(x) = 298- 220.93(1.005) x$","C":"$f(x) = (298- 220.93)(0.995) x^-1$","D":"$f(x) = (298- 220.93)(0.995) x$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($f(x) = 298- 220.93(1.005) x^-1$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = 298- 220.93(1.005) x^-1$, whereas distractors like B) $f(x) = 298- 220.93(1.005) x$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010d$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$$$g(x) = p^4(p^x) +d$$
The function g is defined for $x \ge  0$ by the given equation, where p and d are positive constants and $p < 1.$
Which statements must be true?
I. The maximum value of g is g(0).
$$II.g(1)- d = p(g(0)- d).$$
III.g(a) > d for every $a \ge  0.$$seed$,
  $seed${"A":"I only","B":"I and II only","C":"I and III only","D":"I, II, and III"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (I, II, and III) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces I, II, and III, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010e$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions f and g are defined for $x > 0$ as
shown. Which equation displays, as a constant or
coefficient, an attained maximum value of the function it defines?
$$I. f(x) = 16(1.25)^x + 43$$
$$II.g(x) = 6(0.75)^x$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (Neither I nor II) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces Neither I nor II, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-00000000010f$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$m_{4}
$$N(m) = 65 Q$$
The model gives the predicted population N(m), in
thousands, of a bacteria colony m minutes after an
initial measurement, where $Q > 1.$ The population increases by p% every 120 seconds. What is p
in terms of Q?$seed$,
  $seed${"A":"1_{2} 100(Q + 1)","B":"$100(Q^{30} + 1)$","C":"1_{2} 100(Q - 1)","D":"$100(Q^{30} - 1)$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (1_{2} 100(Q - 1)) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 1_{2} 100(Q - 1), whereas distractors like A) 1_{2} 100(Q + 1) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000110$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The exponential function $f(x) = k *2^x$ has $k > 0.$ If
$f(-1) = 8$ and $f(2) = 64$, what is k?$seed$,
  $seed${"A":"8","B":"9","C":"15","D":"16"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (16) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 16, whereas distractors like A) 8 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000111$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$For a noise criterion rating of 50 in a laundry room,
the model $y = 22(0.997)$ $x^-60 + 47$ estimates sound
pressure level y, in decibels, as a function of octave
band center frequency x, in hertz, where $x \ge  60.$
What is the best interpretation of 47?$seed$,
  $seed${"A":"It is 22 less than the estimated sound pressure level at a frequency of 60 hertz.","B":"It is 22 less than the estimated sound pressure level at a frequency of 0 hertz.","C":"It is the estimated sound pressure level at a fre- quency of 60 hertz.","D":"It is the estimated sound pressure level at a fre- quency of 0 hertz."}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (It is 22 less than the estimated sound pressure level at a frequency of 60 hertz.) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces It is 22 less than the estimated sound pressure level at a frequency of 60 hertz., whereas distractors like B) It is 22 less than the estimated sound pressure level at a frequency of 0 hertz. arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000112$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$For the exponential function f, the value of f(1) is k.
Which equivalent form displays k as a coefficient or
base?$seed$,
  $seed${"A":"$f(x) = 50(1.4)^{x+1}$","B":"$f(x) = 70(1.4)^x$","C":"$f(x) = 98(1.4)^{x-}1$","D":"$f(x) = 137.2(1.4)^{x-}2$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C ($f(x) = 98(1.4)^{x-}1$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $f(x) = 98(1.4)^{x-}1$, whereas distractors like A) $f(x) = 50(1.4)^{x+1}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000113$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The functions below are defined for $x \ge  0.$ Which
equation displays, as a constant or coefficient, the
maximum value of the function it defines?
$$I.f(x) = 16(1.24)^x + 43$$
$$II.g(x) = 8(0.72)^x$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (II only) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces II only, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000114$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$For $q(x) = 28(2)$ x, which row lists q(-1), q(0), q(1), in
that order?$seed$,
  $seed${"A":"14,28,56","B":"28,28,56","C":"14,56,112","D":"14,28,28"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (14,28,56) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 14,28,56, whereas distractors like B) 28,28,56 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000115$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$An investment of $\$100$ earns 4% interest compounded annually. With no deposits or withdrawals,
what is the least whole number of years after which
the value of the investment will have increased by
at least 60%?$seed$,
  $seed${"A":"12","B":"15","C":"25","D":"30"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (12) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 12, whereas distractors like B) 15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000116$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$hard$seed$, NULL,
  $seed$The function f is defined by $f(x) = ab^x$, where a and
b are positive constants. For each increase of 1 in x,
f(x) increases by 30%. If $f(2) = 25$.35, what is a + b?$seed$,
  $seed${"A":"16.3","B":"24.5","C":"9.6","D":"8.4"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (16.3) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 16.3, whereas distractors like B) 24.5 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000117$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$$$M = M (x - 2)^d$$
0
The mass M of a substance after d days is modeled
by the given equation, where M0 > 0 is the initial
mass. The mass remains positive and decreases by a
fixed percentage each day. Which condition must x
satisfy?$seed$,
  $seed${"A":"$x > 3$","B":"$2 < x < 3$","C":"$1 < x < 2$","D":"$x < 1$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($2 < x < 3$) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces $2 < x < 3$, whereas distractors like A) $x > 3$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-000000000118$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Nonlinear functions$seed$, $seed$medium$seed$, NULL,
  $seed$The functions f and g are defined by $f(x) = 1$.$6^x + 6$
and $g(x) = 1$.8x+b. Their graphs intersect at two distinct points. Which is the least possible integer value
of b?$seed$,
  $seed${"A":"7","B":"6","C":"5","D":"4"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (5) is correct. Applying Digital SAT Advanced Math (Nonlinear functions) principles directly to the given conditions produces 5, whereas distractors like A) 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
