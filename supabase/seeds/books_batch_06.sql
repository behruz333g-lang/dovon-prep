-- =============================================================================
-- Dovon Prep — DSAT Math Turbo Books Batch 6 (35 questions)
-- Range: 00000000-0000-4000-c001-0000000000b0 .. 00000000-0000-4000-c001-0000000000d2
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
(
  $seed$00000000-0000-4000-c001-0000000000b0$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A shopper goes to a pet store to buy dog food and
treats. The shopper has $\$20$. Each can of food costs
$\$1.87$, and each bag of treats costs $\$2.37$. Which
inequality represents the relationship between the
number of cans of food, c, and the number of bags of
treats,t, the shopper can buy?$seed$,
  $seed${"A":"$1.87c+ 2.37t\\le 20$","B":"$1.87c+ 2.37t\\ge 20$","C":"$2.37c+ 1.87t\\le 20$","D":"$2.37c+ 1.87t\\ge 20$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($1.87c+ 2.37t\le 20$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $1.87c+ 2.37t\le 20$, whereas distractors like B) $1.87c+ 2.37t\ge 20$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b1$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$Imani starts the year with $\$170$. Each month, she deposits between $\$30$ and $\$60$. Which inequality gives
all possible account balances x, in dollars, after 10
months?$seed$,
  $seed${"A":"$x \\le 300$","B":"$x \\ge 600$","C":"$170 \\le x \\le 620$","D":"$470 \\le x \\le 770$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($470 \le x \le 770$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $470 \le x \le 770$, whereas distractors like A) $x \le 300$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b2$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$Imani starts the year with $\$170$ in her account. Each
month she deposits at least $\$30$ and at most $\$60$. She
makes no withdrawals, and the account earns no interest. Which inequality gives all possible balances
x, in dollars, after 10 months?$seed$,
  $seed${"A":"$x \\le 300$","B":"$x \\ge 600$","C":"$170 \\le x \\le 620$","D":"$470 \\le x \\le 770$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($470 \le x \le 770$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $470 \le x \le 770$, whereas distractors like A) $x \le 300$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b3$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A team plans to sell 140 tickets before an event and
220 tickets during the event, raising at least $\$5,820$
in total. A ticket sold during the event costs $\$3$ less
than a ticket sold before the event. If x is the price, in
dollars, of a ticket during the event, which inequality
represents the revenue goal?$seed$,
  $seed${"A":"$140(x+3)+220 x \\le 5820$","B":"$140(x+3)+220 x \\ge 5820$","C":"$140(x-3)+220 x \\le 5820$","D":"$140(x-3)+220 x \\ge 5820$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($140(x+3)+220 x \ge 5820$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $140(x+3)+220 x \ge 5820$, whereas distractors like A) $140(x+3)+220 x \le 5820$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b4$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A shipping service requires that the perimeter of the
base of a rectangular box plus its height be no more
than 130 inches. A box is 60 inches high, and its
length is 2.5 times its width. Which inequality gives
all allowable widths x, in inches?$seed$,
  $seed${"A":"$0 < x \\le 10$","B":"$0 < x \\le 20$","C":"$x \\ge 10$","D":"$x \\ge 20$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($0 < x \le 10$) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces $0 < x \le 10$, whereas distractors like B) $0 < x \le 20$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b5$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$An organization sells tickets to a fundraiser for $\$50$
per person. The organization's expenses are $\$600$ for
a rental space and $\$18$ per person for food. The organization's goal is to earn at least $\$1,500$ after paying
all expenses. What is the minimum number of tickets that must be sold to meet this goal?$seed$,
  $seed${"A":"30","B":"42","C":"47","D":"66"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (66) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 66, whereas distractors like A) 30 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b6$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$A workshop pays a fixed fee of $\$240,$ plus $\$36$ for
each small frame and $\$60$ for each large frame it
makes. It must make at least 30 frames, including at
least 12 small frames, while spending no more than
$\$1,800$. What is the greatest possible number of large
frames?$seed$,
  $seed${"A":"18","B":"16","C":"20","D":"22"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (18) is correct. Applying Digital SAT Algebra (Linear inequalities) principles directly to the given conditions produces 18, whereas distractors like B) 16 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b7$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$$$(x^2 - 7)(x^2 - 4)$$
The given expression can be written in the form
$x^4 +bx^2 + 28$, where b is a constant. What is the value
of b?$seed$,
  $seed${"A":"3","B":"0","C":"-3","D":"-11"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (-11) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -11, whereas distractors like A) 3 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b8$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $5x^4+5x$^$3y^2+12$ xy+
$$12y^3?$$$seed$,
  $seed${"A":"$(5x^2 + y)(x^2 + 12 y^2)$","B":"$(5x^2 + 12 y)(x^2 + y^2)$","C":"$(5x^3 + y)(x + 12 y^2)$","D":"$(5x^3 + 12 y)(x + y^2)$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($(5x^3 + 12 y)(x + y^2)$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $(5x^3 + 12 y)(x + y^2)$, whereas distractors like A) $(5x^2 + y)(x^2 + 12 y^2)$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000b9$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is NOT a factor of 5,670 $x^4 -1$,120?$seed$,
  $seed${"A":"$9x^2 + 4$","B":"$3x^2 - 2$","C":"3x + 2","D":"70"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($3x^2 - 2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $3x^2 - 2$, whereas distractors like A) $9x^2 + 4$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ba$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $6xy(2x^2 + 7$ y)?$seed$,
  $seed${"A":"$8x^3y + 13 xy^2$","B":"$12x^2y + 7 y$","C":"$12x^2y + 42 xy$","D":"$12x^3y + 42 xy^2$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($12x^3y + 42 xy^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $12x^3y + 42 xy^2$, whereas distractors like A) $8x^3y + 13 xy^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000bb$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $2x^2 + 9$ x?$seed$,
  $seed${"A":"x(2x + 9)","B":"2x(x + 9)","C":"9x(2x + 1)","D":"$x^2(2x + 9)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (x(2x + 9)) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces x(2x + 9), whereas distractors like B) 2x(x + 9) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000bc$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to (2x+ $9)^2 -(x-6)$?$seed$,
  $seed${"A":"$4x^2 + 35 x + 75$","B":"$4x^2 + 35 x + 87$","C":"$4x^2 - x + 75$","D":"$4x^2 - x + 87$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B ($4x^2 + 35 x + 87$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $4x^2 + 35 x + 87$, whereas distractors like A) $4x^2 + 35 x + 75$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000bd$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$$$f(x) = 5 x + 6$$
$$g(x) = 7 x - 5$$
$$h(x) = 2 x + 3$$
The functions f,g, and h are defined as shown. If
f(x)*g(x)- $h(x) = ax^2 + bx + c$, where a,b, and c are
constants, what is the value of b?$seed$,
  $seed${"A":"-2","B":"15","C":"19","D":"65"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (15) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 15, whereas distractors like A) -2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000be$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which of the following expressions is a factor of
$$3x^2 + 16 x - 35?$$
$$I.x - 7$$
$$II.3x - 5$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (II only) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces II only, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000bf$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$One of the factors of $8x^4 + 46$ $x^2 + 63$ is $ax^2 + b$, where
a and b are positive integers. Which of the following
is a possible value of ab?$seed$,
  $seed${"A":"7","B":"18","C":"28","D":"36"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (36) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 36, whereas distractors like A) 7 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c0$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which of the following is a factor of-$24x^2 - 6x$ that
leaves a quotient with integer coefficients?$seed$,
  $seed${"A":"-24x","B":"-10x","C":"-6x","D":"-4x"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (-6x) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -6x, whereas distractors like A) -24x arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c1$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is a factor of $81p^{21} - 121$ $p^{19}$?$seed$,
  $seed${"A":"9p + 11","B":"$81p^2 + 121$","C":"11p - 9","D":"$-40p^{44}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (9p + 11) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 9p + 11, whereas distractors like B) $81p^2 + 121$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c2$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = 11 x^{10} + 2 x^8$$
$$g(x) = -14x^7 + 9 x^5$$
The polynomial p(x) is the product f(x)g(x). What is
the coefficient of $x^{15}$ in p(x)?$seed$,
  $seed${"A":"15","B":"71","C":"99","D":"127"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (71) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 71, whereas distractors like A) 15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c3$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is a factor of $x^4+$ 14 $ax^2+$ 49 $a^2-64$,
where a is a positive constant?$seed$,
  $seed${"A":"$x^2 + 7 a + 8$","B":"$x^2 - 7a - 8$","C":"$x^2 + 14 a$","D":"$x^2 - 8a$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($x^2 + 7 a + 8$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $x^2 + 7 a + 8$, whereas distractors like B) $x^2 - 7a - 8$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c4$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$$$f(x) = 11 x^{10} + 3 x^8$$
$$g(x) = -15x^7 + 7 x^5$$
The polynomial p(x) is defined as the product of the
given polynomials f(x) and g(x). What is the coefficient of $x^{15}$ in p(x)?$seed$,
  $seed${"A":"122","B":"77","C":"32","D":"15"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (32) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 32, whereas distractors like A) 122 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c5$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is a factor of $y^2$(x-8)-16(x-$8)^3$?$seed$,
  $seed${"A":"y(x - 8)","B":"(x - 8)(x - 4)","C":"y + x - 8","D":"y + 4 x - 32"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (y + 4 x - 32) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces y + 4 x - 32, whereas distractors like A) y(x - 8) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c6$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$easy$seed$, NULL,
  $seed$$$(5x + 10)(2 x + 1) - (2x - 18)$$
For all values of x, the given expression is equivalent
to which of the following?
$$I.10x^2 + 23 x + 28$$
$$II.10x^2 + 25 x + 10 - 2x - 18$$$seed$,
  $seed${"A":"I only","B":"II only","C":"I and II","D":"Neither I nor II"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (I only) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces I only, whereas distractors like B) II only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c7$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$$$g(x) = x^3 + ax^2 + bx + c$$
The function g is defined by the given equation,
where a,b, and c are integer constants. The zeros
of the function are-2,-7, and 3. What is the value
of a?$seed$,
  $seed${"A":"-42","B":"-6","C":"6","D":"42"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (6) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 6, whereas distractors like A) -42 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c8$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$Which of the following expressions has a factor of
x + 2 b, where b is a positive integer constant?$seed$,
  $seed${"A":"$2x^2 + 9 x + 18 b$","B":"$2x^2 + 19 x + 18 b$","C":"$2x^2 + 20 x + 18 b$","D":"$2x^2 + 29 x + 18 b$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ($2x^2 + 29 x + 18 b$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $2x^2 + 29 x + 18 b$, whereas distractors like A) $2x^2 + 9 x + 18 b$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000c9$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The function g is defined by $g(x) = x^3 + ax^2 + bx + c$,
where a,b, and c are integer constants. The zeros of
the function are -7,-2, and 3. What is the value of
$$a + b?$$$seed$,
  $seed${"A":"-42","B":"-6","C":"6","D":"-7"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (-7) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -7, whereas distractors like A) -42 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ca$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$The binomial x+6y is a factor of which of the following?$seed$,
  $seed${"A":"$x^2 + 7 xy + 6 y^2$","B":"$x^2 + 7 xy + 7 y^2$","C":"$x^2 + 18 xy + 18 y^2$","D":"$x^2 + 14 xy + 21 y^2$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($x^2 + 7 xy + 6 y^2$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $x^2 + 7 xy + 6 y^2$, whereas distractors like B) $x^2 + 7 xy + 7 y^2$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000cb$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$Which expression is equivalent to 1,024 $w^2 - 484$?$seed$,
  $seed${"A":"(32 w - 22)(32 w - 22)","B":"(16 w - 11)(16 w + 11)","C":"(16 w - 11)(16 w - 11)","D":"(32 w - 22)(32 w + 22)"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D ((32 w - 22)(32 w + 22)) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces (32 w - 22)(32 w + 22), whereas distractors like A) (32 w - 22)(32 w - 22) arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000cc$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The function f is defined by $f(x) = (x-5)(x-8)(x+k)$,
where k is a constant. Its graph passes through
(-2,0). What is f(0)?$seed$,
  $seed${"A":"-140","B":"-2","C":"11","D":"80"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Choice D (80) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 80, whereas distractors like A) -140 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000cd$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The expression $(8x^4 + 7$ $x^3$)- $(6x^3 + 4$ $x^2$)- $(3x^2 + x)$
can be written in the form $8x^4 + x^3 + ax^2 - x$, where
a is a constant. What is the value of a?$seed$,
  $seed${"A":"-7","B":"-1","C":"1","D":"7"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-7) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -7, whereas distractors like B) -1 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000ce$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$$$p(x) = x^3 + kx^2 + 12 x - 8$$
In the given polynomial, k is a constant. If p(x) is divisible by x - 2, what is the remainder when p(x) is
divided by x + 1?$seed$,
  $seed${"A":"-27","B":"-15","C":"-1","D":"0"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A (-27) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces -27, whereas distractors like B) -15 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000cf$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$$$f(x) = -(x + d)(x - m)(x - n)$$
The function f is defined by the given equation,
where $d > 0$ and 0 < $m < t$ < n. Which statements
must be true?
$$I.f(t) > 0.$$
$$II.f(0)< 0.$$$seed$,
  $seed${"A":"I only","B":"I and II","C":"II only","D":"Neither I nor II"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Choice B (I and II) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces I and II, whereas distractors like A) I only arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d0$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$hard$seed$, NULL,
  $seed$The expression $x^2 + kx + 14$ can be rewritten as
(x + n)(x + 7), where k and n are constants. What
is k?$seed$,
  $seed${"A":"2","B":"5","C":"9","D":"7"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Choice C (9) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces 9, whereas distractors like A) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d1$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$Which expression is equivalent to
$$(x + 8) 2 + 14(x + 8) + 49?$$$seed$,
  $seed${"A":"(x + 15) 2","B":"(x + 7) 2","C":"8(x + 7) 2","D":"7(x + 8) 2"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ((x + 15) 2) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces (x + 15) 2, whereas distractors like B) (x + 7) 2 arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-c001-0000000000d2$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent expressions$seed$, $seed$medium$seed$, NULL,
  $seed$The quadratic expression $bx^2 - 13x + 22$ can be written as (hx - k)(x + j), where h,j, and k are integers.
Which expression must be an integer?$seed$,
  $seed${"A":"$- \\frac{k}{h}\\frac{13}{h}$","B":"$\\frac{13}{b}$","C":"$-\\frac{j}{22}$","D":"$\\frac{k}{22}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Choice A ($- \frac{k}{h}\frac{13}{h}$) is correct. Applying Digital SAT Advanced Math (Equivalent expressions) principles directly to the given conditions produces $- \frac{k}{h}\frac{13}{h}$, whereas distractors like B) $\frac{13}{b}$ arise from a sign, rate, or algebraic manipulation error.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
