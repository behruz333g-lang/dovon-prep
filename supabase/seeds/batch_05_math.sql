-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 5 (50 Math Questions — Advanced Math)
-- Domain: Advanced Math (17 Easy, 17 Medium, 16 Hard)
-- IDs: 00000000-0000-4000-b005-000000000001 .. 00000000-0000-4000-b005-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === ADVANCED MATH: EASY (0001 - 0017) ===
(
  $seed$00000000-0000-4000-b005-000000000001$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent Expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $(5x^2 - 2x + 7) + (3x^2 + 6x - 4)$?$seed$,
  $seed${"A": "$8x^2 + 4x + 11$", "B": "$8x^2 - 8x + 3$", "C": "$2x^2 + 4x + 11$", "D": "$8x^2 + 4x + 3$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Combine like terms: $(5+3)x^2 + (-2+6)x + (7-4) = 8x^2 + 4x + 3$. Trap D ($+11$) adds $7 + 4$ instead of $7 - 4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000002$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Roots$seed$, $seed$easy$seed$, NULL,
  $seed$What are all solutions to the equation $x(x - 9) = 0$?$seed$,
  $seed${"A": "$0$ only", "B": "$9$ only", "C": "$0$ and $9$", "D": "$-9$ and $9$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$By the zero-product property, either $x = 0$ or $x - 9 = 0 \implies x = 9$. Trap B ($9$ only) overlooks the factor $x = 0$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000003$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponents$seed$, $seed$easy$seed$, NULL,
  $seed$For $a > 0$, which expression is equivalent to $\frac{a^{10}}{a^2}$?$seed$,
  $seed${"A": "$a^5$", "B": "$a^{20}$", "C": "$a^{12}$", "D": "$a^8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Subtract exponents when dividing like bases: $a^{10 - 2} = a^8$. Trap A ($a^5$) divides $10$ by $2$ instead of subtracting.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000004$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Functions$seed$, $seed$easy$seed$, NULL,
  $seed$A colony of algae is modeled by $P(t) = 250(1.08)^t$, where $t$ is the number of days since measurement began. What does $250$ represent in this model?$seed$,
  $seed${"A": "The percent daily growth rate", "B": "The number of algae cells on day $1$", "C": "The initial number of algae cells when $t = 0$", "D": "The total increase in cells each day"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$At $t = 0$, $P(0) = 250(1.08)^0 = 250$, the initial population. Trap B describes $P(1) = 270$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000005$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Evaluation$seed$, $seed$easy$seed$, NULL,
  $seed$If $f(x) = 3x^2 - 5x + 2$, what is the value of $f(4)$?$seed$,
  $seed${"A": "$26$", "B": "$70$", "C": "$50$", "D": "$30$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Evaluate at $x = 4$: $3(4^2) - 5(4) + 2 = 3(16) - 20 + 2 = 48 - 20 + 2 = 30$. Trap D ($70$) adds $+20$ instead of subtracting $20$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000006$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Factoring Quadratics$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $x^2 - 64$?$seed$,
  $seed${"A": "$(x - 8)^2$", "B": "$(x + 8)^2$", "C": "$(x - 32)(x + 32)$", "D": "$(x - 8)(x + 8)$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Using difference of squares $a^2 - b^2 = (a - b)(a + b)$: $x^2 - 8^2 = (x - 8)(x + 8)$. Trap A expands to $x^2 - 16x + 64$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000007$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Radical Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $\sqrt{3x + 1} = 5$, what is the value of $x$?$seed$,
  $seed${"A": "$4$", "B": "$24$", "C": "$16$", "D": "$8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Square both sides: $3x + 1 = 25 \implies 3x = 24 \implies x = 8$. Trap D ($24$) stops before dividing by $3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000008$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponents$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $(2m^3n)^4$?$seed$,
  $seed${"A": "$2m^{12}n^4$", "B": "$8m^{12}n^4$", "C": "$16m^7n^5$", "D": "$16m^{12}n^4$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Raise each factor to the 4th power: $2^4 \cdot (m^3)^4 \cdot n^4 = 16m^{12}n^4$. Trap B multiplies $2 \times 4 = 8$ instead of $2^4 = 16$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000009$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Parabola Vertex$seed$, $seed$easy$seed$, NULL,
  $seed$What is the minimum value of the function $g(x) = (x + 5)^2 - 11$?$seed$,
  $seed${"A": "$14$", "B": "$-5$", "C": "$5$", "D": "$-11$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Since $(x + 5)^2 \ge 0$ for all real $x$, the minimum occurs when $x = -5$, giving $g(-5) = -11$. Trap B ($-5$) gives the $x$-coordinate of the vertex rather than the minimum $y$-value.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000010$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Factoring$seed$, $seed$easy$seed$, NULL,
  $seed$What is the positive solution to $x^2 - 5x - 24 = 0$?$seed$,
  $seed${"A": "$3$", "B": "$6$", "C": "$8$", "D": "$12$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Factor: $(x - 8)(x + 3) = 0 \implies x = 8$ or $x = -3$. The positive solution is $8$. Trap A ($3$) gets the sign of $-3$ backwards.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000011$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent Expressions$seed$, $seed$easy$seed$, NULL,
  $seed$Which expression is equivalent to $(2x - 3)(x + 5)$?$seed$,
  $seed${"A": "$2x^2 + 7x + 15$", "B": "$2x^2 - 7x - 15$", "C": "$2x^2 + 13x - 15$", "D": "$2x^2 + 7x - 15$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Expand: $2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$. Trap C ($+13x$) adds $10x + 3x$ instead of subtracting $3x$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000012$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Growth$seed$, $seed$easy$seed$, NULL,
  $seed$An investment account earns $6\%$ interest compounded annually. If $\$2{,}000$ is deposited initially, which equation gives the balance $B$, in dollars, after $t$ years?$seed$,
  $seed${"A": "$B = 2000(0.06)^t$", "B": "$B = 2000 + 0.06t$", "C": "$B = 2000(1.60)^t$", "D": "$B = 2000(1.06)^t$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$A $6\%$ annual increase multiplies by $1 + 0.06 = 1.06$ each year, giving $B = 2000(1.06)^t$. Trap A ($0.06^t$) models steep decay instead of growth.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000013$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Rational Expressions$seed$, $seed$easy$seed$, NULL,
  $seed$For $x \ne 0$, which expression is equivalent to $\frac{12x^3 - 8x^2}{4x}$?$seed$,
  $seed${"A": "$3x^2 - 8x^2$", "B": "$8x^2 - 4x$", "C": "$3x^3 - 2x^2$", "D": "$3x^2 - 2x$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Divide each numerator term by $4x$: $\frac{12x^3}{4x} - \frac{8x^2}{4x} = 3x^2 - 2x$. Trap A fails to divide the second term $-8x^2$ by $4x$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000014$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Intercepts$seed$, $seed$easy$seed$, NULL,
  $seed$What is the $y$-intercept of the graph of $y = 2(x - 3)^2 + 5$?$seed$,
  $seed${"A": "$(0, 5)$", "B": "$(0, 14)$", "C": "$(0, 23)$", "D": "$(3, 5)$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Set $x = 0$: $y = 2(0 - 3)^2 + 5 = 2(9) + 5 = 23$, so $(0, 23)$. Trap D $(3, 5)$ is the vertex, not the $y$-intercept.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000015$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Functions$seed$, $seed$easy$seed$, NULL,
  $seed$Let $p(x) = x^3 - 2x$. What is the value of $p(-3)$?$seed$,
  $seed${"A": "$-33$", "B": "$33$", "C": "$21$", "D": "$-21$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$$p(-3) = (-3)^3 - 2(-3) = -27 + 6 = -21$. Trap A ($-33$) subtracts $6$ instead of recognizing $-2(-3) = +6$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000016$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Solving Quadratics$seed$, $seed$easy$seed$, NULL,
  $seed$If $(x - 4)^2 = 49$ and $x < 0$, what is the value of $x$?$seed$,
  $seed${"A": "$-11$", "B": "$3$", "C": "$-3$", "D": "$11$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Take square roots: $x - 4 = \pm 7 \implies x = 11$ or $x = -3$. Since $x < 0$, $x = -3$. Trap D ($11$) ignores the condition $x < 0$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000017$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Isolating Quantities$seed$, $seed$easy$seed$, NULL,
  $seed$The kinetic energy formula is $K = \frac{1}{2}mv^2$, where $m > 0$ and $v > 0$. Which equation correctly expresses $v$ in terms of $K$ and $m$?$seed$,
  $seed${"A": "$v = \\frac{\\sqrt{2K}}{m}$", "B": "$v = \\sqrt{\\frac{K}{2m}}$", "C": "$v = \\frac{2K}{m}$", "D": "$v = \\sqrt{\\frac{2K}{m}}$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Multiply by $2$ and divide by $m$: $v^2 = \frac{2K}{m}$. Since $v > 0$, $v = \sqrt{\frac{2K}{m}}$. Trap B divides by $2$ instead of multiplying by $2$.$seed$,
  true, NULL
),

-- === ADVANCED MATH: MEDIUM (0018 - 0034) ===
(
  $seed$00000000-0000-4000-b005-000000000018$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Roots$seed$, $seed$medium$seed$, NULL,
  $seed$What is the sum of the solutions to $2x^2 - 11x + 5 = 0$?$seed$,
  $seed${"A": "$-\\frac{11}{2}$", "B": "$\\frac{5}{2}$", "C": "$\\frac{11}{2}$", "D": "$11$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$For $ax^2 + bx + c = 0$, the sum of the roots is $-\frac{b}{a} = -\frac{-11}{2} = \frac{11}{2}$ (factoring $(2x - 1)(x - 5) = 0$ gives $\frac{1}{2} + 5 = \frac{11}{2}$). Trap D ($11$) forgets to divide by $a = 2$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000019$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $9^{x - 1} = 27^{2x - 4}$, what is the value of $x$?$seed$,
  $seed${"A": "$1$", "B": "$2$", "C": "$\\frac{5}{2}$", "D": "$\\frac{7}{2}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Rewrite with base $3$: $(3^2)^{x - 1} = (3^3)^{2x - 4} \implies 2x - 2 = 6x - 12 \implies 10 = 4x \implies x = \frac{5}{2}$. Trap B ($2$) forgets to multiply $-4$ by $3$ ($6x - 4$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000020$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Rational Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $\frac{5}{x - 2} = \frac{3}{x + 4}$, what is the value of $x$?$seed$,
  $seed${"A": "$13$", "B": "$-7$", "C": "$7$", "D": "$-13$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Cross-multiply: $5(x + 4) = 3(x - 2) \implies 5x + 20 = 3x - 6 \implies 2x = -26 \implies x = -13$. Check: $\frac{5}{-15} = -\frac{1}{3}$ and $\frac{3}{-9} = -\frac{1}{3}$. Trap D ($13$) drops the minus sign.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000021$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Parabola Vertex & Roots$seed$, $seed$medium$seed$, NULL,
  $seed$A parabola in the $xy$-plane has $x$-intercepts at $(-3, 0)$ and $(7, 0)$ and passes through $(1, -24)$. What is the $y$-coordinate of the parabola's vertex?$seed$,
  $seed${"A": "$-25$", "B": "$-24$", "C": "$-16$", "D": "$2$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Write factored form $y = a(x + 3)(x - 7)$. Plug in $(1, -24)$: $-24 = a(4)(-6) = -24a \implies a = 1$. The vertex lies midway between intercepts at $x = \frac{-3 + 7}{2} = 2$, so $y = 1(2 + 3)(2 - 7) = (5)(-5) = -25$. Trap D ($2$) gives the $x$-coordinate of the vertex.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000022$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Radical Equations$seed$, $seed$medium$seed$, NULL,
  $seed$What is the solution set to $\sqrt{2x + 7} = x + 2$?$seed$,
  $seed${"A": "$x = -3$ and $x = 1$", "B": "$x = -3$ only", "C": "$x = 1$ only", "D": "$x = 3$ only"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Square both sides: $2x + 7 = x^2 + 4x + 4 \implies x^2 + 2x - 3 = 0 \implies (x + 3)(x - 1) = 0$. Check $x = 1$: $\sqrt{9} = 3 = 1 + 2$, valid. Check $x = -3$: $\sqrt{1} = 1 \ne -3 + 2 = -1$, extraneous! So $x = 1$ only. Trap A keeps the extraneous root $x = -3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000023$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Decay$seed$, $seed$medium$seed$, NULL,
  $seed$A radioactive isotope loses half its mass every $6$ years. Starting with $320$ grams, which function gives the mass $M(t)$, in grams, remaining after $t$ years?$seed$,
  $seed${"A": "$M(t) = 320(0.5)^{6t}$", "B": "$M(t) = 320(0.5)^{t/6}$", "C": "$M(t) = 320(0.5)^t$", "D": "$M(t) = 320\\left(\\frac{1}{6}\\right)^t$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$After $t = 6$ years, one half-life must occur: $(0.5)^{6/6} = 0.5$, giving $M(6) = 160$. Thus the exponent is $t/6$. Trap A ($6t$) applies six halvings in a single year.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000024$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Factors$seed$, $seed$medium$seed$, NULL,
  $seed$For the polynomial $P(x) = x^3 - 4x^2 + kx + 6$, $(x - 3)$ is a factor. What is the value of the constant $k$?$seed$,
  $seed${"A": "$-1$", "B": "$1$", "C": "$3$", "D": "$9$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$By the Factor Theorem, $P(3) = 0$: $3^3 - 4(3^2) + 3k + 6 = 0 \implies 27 - 36 + 3k + 6 = 0 \implies -3 + 3k = 0 \implies k = 1$. Trap A ($-1$) evaluates $P(-3)$ or slips a sign.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000025$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Rational Exponents$seed$, $seed$medium$seed$, NULL,
  $seed$If $x > 1$, which expression is equivalent to $\frac{x^{5/3}}{\sqrt[3]{x^2}}$?$seed$,
  $seed${"A": "$x$", "B": "$x^{5/6}$", "C": "$x^{7/3}$", "D": "$x^{5/2}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Rewrite $\sqrt[3]{x^2} = x^{2/3}$. Then $\frac{x^{5/3}}{x^{2/3}} = x^{5/3 - 2/3} = x^{3/3} = x$. Trap C adds the exponents instead of subtracting.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000026$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Systems (Linear-Quadratic)$seed$, $seed$medium$seed$, NULL,
  $seed$In the $xy$-plane, the line $y = 2x + 3$ and the parabola $y = x^2 - 5x + 13$ intersect at two points $(x_1, y_1)$ and $(x_2, y_2)$. What is the sum $x_1 + x_2$?$seed$,
  $seed${"A": "$-7$", "B": "$5$", "C": "$7$", "D": "$10$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Set $x^2 - 5x + 13 = 2x + 3 \implies x^2 - 7x + 10 = 0 \implies (x - 2)(x - 5) = 0$. The $x$-coordinates are $2$ and $5$, whose sum is $7$. Trap D ($10$) is the product of the $x$-coordinates.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000027$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Function Transformations$seed$, $seed$medium$seed$, NULL,
  $seed$The graph of $y = f(x)$ has vertex $(4, -6)$. If $g(x) = f(x + 2) + 5$, what are the coordinates of the vertex of $y = g(x)$?$seed$,
  $seed${"A": "$(2, -1)$", "B": "$(6, -1)$", "C": "$(2, -11)$", "D": "$(6, -11)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Replacing $x$ with $x + 2$ shifts the graph $2$ units LEFT ($4 - 2 = 2$), and adding $+5$ shifts it $5$ units UP ($-6 + 5 = -1$), giving $(2, -1)$. Trap B shifts $2$ units right instead of left.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000028$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Difference of Squares$seed$, $seed$medium$seed$, NULL,
  $seed$If $x + y = 12$ and $x^2 - y^2 = 48$, what is the value of $x - y$?$seed$,
  $seed${"A": "$4$", "B": "$6$", "C": "$16$", "D": "$36$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Factor $x^2 - y^2 = (x + y)(x - y) = 48$. Substitute $x + y = 12$: $12(x - y) = 48 \implies x - y = 4$. Trap D ($36$) subtracts $48 - 12$ instead of dividing.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000029$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Formula$seed$, $seed$medium$seed$, NULL,
  $seed$What are the solutions to $x^2 - 6x + 4 = 0$?$seed$,
  $seed${"A": "$3 \\pm \\sqrt{5}$", "B": "$3 \\pm \\sqrt{13}$", "C": "$6 \\pm \\sqrt{5}$", "D": "$-3 \\pm \\sqrt{5}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Using the quadratic formula: $x = \frac{6 \pm \sqrt{(-6)^2 - 4(1)(4)}}{2} = \frac{6 \pm \sqrt{20}}{2} = \frac{6 \pm 2\sqrt{5}}{2} = 3 \pm \sqrt{5}$. Trap B uses $b^2 + 4ac$ inside the square root.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000030$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Operations$seed$, $seed$medium$seed$, NULL,
  $seed$If $(x + a)(2x - 5) = 2x^2 + bx - 15$ for all real values of $x$, where $a$ and $b$ are constants, what is the value of $b$?$seed$,
  $seed${"A": "$-1$", "B": "$1$", "C": "$3$", "D": "$11$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Expand the left side: $2x^2 + (2a - 5)x - 5a$. Matching constant terms gives $-5a = -15 \implies a = 3$. Then $b = 2a - 5 = 2(3) - 5 = 1$. Trap C ($3$) gives $a$ instead of $b$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000031$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent Expressions$seed$, $seed$medium$seed$, NULL,
  $seed$For $x \ne 3$ and $x \ne -1$, which expression is equivalent to $\frac{2}{x - 3} + \frac{4}{x + 1}$?$seed$,
  $seed${"A": "$\\frac{6}{(x - 3)(x + 1)}$", "B": "$\\frac{6x - 10}{(x - 3)(x + 1)}$", "C": "$\\frac{6x + 10}{(x - 3)(x + 1)}$", "D": "$\\frac{6x - 2}{(x - 3)(x + 1)}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Find the common denominator $(x - 3)(x + 1)$: $\frac{2(x + 1) + 4(x - 3)}{(x - 3)(x + 1)} = \frac{2x + 2 + 4x - 12}{(x - 3)(x + 1)} = \frac{6x - 10}{(x - 3)(x + 1)}$. Trap D misdistributes $4(-3)$ as $-4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000032$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Functions$seed$, $seed$medium$seed$, NULL,
  $seed$The population of a town is modeled by $P(t) = 12{,}000(1.03)^{4t}$, where $t$ is the number of years after $2020$. By approximately what percent does the population grow every $3$ months ($0.25$ years)?$seed$,
  $seed${"A": "$0.75\\%$", "B": "$3\\%$", "C": "$12\\%$", "D": "$12.55\\%$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$When $t = 0.25$ years ($3$ months), the exponent $4t = 4(0.25) = 1$, so the growth factor per $3$-month period is $1.03$, which is a $3\%$ increase. Trap D ($12.55\%$) computes the annual rate instead of the quarterly rate.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000033$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Function Composition$seed$, $seed$medium$seed$, NULL,
  $seed$If $f(x) = x^2 + 4$ and $g(x) = 3x - 2$, what is the value of $f(g(2))$?$seed$,
  $seed${"A": "$16$", "B": "$20$", "C": "$22$", "D": "$28$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$First compute $g(2) = 3(2) - 2 = 4$. Then $f(4) = 4^2 + 4 = 16 + 4 = 20$. Trap C ($22$) computes $g(f(2)) = g(8) = 22$ in reverse order.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000034$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Vertex Form$seed$, $seed$medium$seed$, NULL,
  $seed$Which equation represents $y = x^2 + 10x + 19$ in vertex form?$seed$,
  $seed${"A": "$y = (x + 5)^2 - 6$", "B": "$y = (x + 5)^2 + 19$", "C": "$y = (x + 5)^2 - 25$", "D": "$y = (x + 10)^2 - 81$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Complete the square: $(x^2 + 10x + 25) + 19 - 25 = (x + 5)^2 - 6$. Trap B forgets to subtract $25$ from $19$.$seed$,
  true, NULL
),

-- === ADVANCED MATH: HARD (0035 - 0050) ===
(
  $seed$00000000-0000-4000-b005-000000000035$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Discriminant$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, the line $y = 4x + c$ is tangent to the parabola $y = 2x^2 - 8x + 11$, where $c$ is a constant. What is the value of $c$?$seed$,
  $seed${"A": "$-7$", "B": "$3$", "C": "$7$", "D": "$19$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$At tangency, $2x^2 - 8x + 11 = 4x + c \implies 2x^2 - 12x + (11 - c) = 0$ has exactly one solution, so discriminant $\Delta = (-12)^2 - 4(2)(11 - c) = 0$. Solve: $144 - 88 + 8c = 0 \implies 56 + 8c = 0 \implies c = -7$. Check: $2x^2 - 12x + 18 = 2(x - 3)^2 = 0$, tangent at $(3, 5)$ ($4(3) - 7 = 5$). Trap C ($7$) drops the minus sign.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000036$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Sum & Product of Roots$seed$, $seed$hard$seed$, NULL,
  $seed$Let $r$ and $s$ be the two distinct real solutions to $2x^2 - 10x + 7 = 0$. What is the value of $r^2 + s^2$?$seed$,
  $seed${"A": "$18$", "B": "$25$", "C": "$32$", "D": "$93$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$By Vieta's formulas, $r + s = \frac{10}{2} = 5$ and $rs = \frac{7}{2}$. Therefore $r^2 + s^2 = (r + s)^2 - 2rs = 5^2 - 2\left(\frac{7}{2}\right) = 25 - 7 = 18$. Trap B ($25$) computes $(r + s)^2$ without subtracting $2rs$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000037$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Division$seed$, $seed$hard$seed$, NULL,
  $seed$When $f(x) = 3x^3 + ax^2 - 5x + b$ is divided by $(x - 2)$, the remainder is $15$, and when $f(x)$ is divided by $(x + 1)$, the remainder is $6$. What is the value of $a$?$seed$,
  $seed${"A": "$-2$", "B": "$-1$", "C": "$2$", "D": "$5$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$By the Remainder Theorem, $f(2) = 24 + 4a - 10 + b = 15 \implies 4a + b = 1$, and $f(-1) = -3 + a + 5 + b = 6 \implies a + b = 4$. Subtracting the second from the first gives $3a = -3 \implies a = -1$ (with $b = 5$). Trap D ($5$) solves for $b$ instead of $a$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000038$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Models$seed$, $seed$hard$seed$, NULL,
  $seed$A substance decays according to $A(t) = A_0(0.8)^{t/4}$. After how many units of time $t$ will the remaining amount equal $0.512 A_0$?$seed$,
  $seed${"A": "$3$", "B": "$8$", "C": "$12$", "D": "$16$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Notice $0.512 = 0.8^3$. Set $(0.8)^{t/4} = (0.8)^3 \implies \frac{t}{4} = 3 \implies t = 12$. Trap A ($3$) gives $\frac{t}{4}$ instead of $t$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000039$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$For how many integers $n$ does the quadratic $x^2 + nx + 16$ factor into $(x + p)(x + q)$ with integer coefficients $p$ and $q$?$seed$,
  $seed${"A": "$3$", "B": "$5$", "C": "$6$", "D": "$10$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Factor pairs $(p, q)$ of integers whose product is $16$ are $\pm(1, 16), \pm(2, 8), \pm(4, 4)$. Their sums $n = p + q$ give $6$ distinct integers: $-17, -10, -8, 8, 10, 17$. Trap A ($3$) counts only positive factor pairs.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000040$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Rational Equations$seed$, $seed$hard$seed$, NULL,
  $seed$What is the sum of all real solutions to $\frac{x}{x - 3} + \frac{2}{x + 1} = \frac{12}{x^2 - 2x - 3}$?$seed$,
  $seed${"A": "$-6$", "B": "$-3$", "C": "$3$", "D": "$6$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Factor $x^2 - 2x - 3 = (x - 3)(x + 1)$ ($x \ne 3, -1$). Multiply through by $(x - 3)(x + 1)$: $x(x + 1) + 2(x - 3) = 12 \implies x^2 + 3x - 18 = 0 \implies (x + 6)(x - 3) = 0$. Since $x = 3$ makes a denominator zero (extraneous), the only valid solution is $x = -6$. Trap B ($-3$) adds $-6 + 3$ without rejecting $x = 3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000041$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Higher-Degree Roots$seed$, $seed$hard$seed$, NULL,
  $seed$The polynomial $f(x) = x(x - 2)^2(x^2 + 4)(x + 5)$ is defined for all real $x$. How many distinct real $x$-intercepts does the graph of $y = f(x)$ have?$seed$,
  $seed${"A": "$3$", "B": "$4$", "C": "$5$", "D": "$6$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Real zeros occur at $x = 0$, $x = 2$ (multiplicity $2$ still touches once), and $x = -5$. The factor $x^2 + 4 = 0$ has no real solutions. Thus there are $3$ distinct real $x$-intercepts. Trap C ($5$) counts total complex roots or multiplicity.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000042$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Equivalent Expressions$seed$, $seed$hard$seed$, NULL,
  $seed$If $x > 0$ and $y > 0$, which expression is equivalent to $\frac{\sqrt{18x^5y^3}}{\sqrt{2xy^5}}$?$seed$,
  $seed${"A": "$\\frac{3x^2}{y}$", "B": "$\\frac{9x^2}{y}$", "C": "$\\frac{3x^4}{y^2}$", "D": "$3x^2y$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Combine under one radical: $\sqrt{\frac{18x^5y^3}{2xy^5}} = \sqrt{\frac{9x^4}{y^2}} = \frac{3x^2}{y}$ (since $x, y > 0$). Trap B forgets to take $\sqrt{9} = 3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000043$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Systems$seed$, $seed$hard$seed$, NULL,
  $seed$A parabola $y = -x^2 + 6x + k$ passes through $(2, 11)$ and intersects the $x$-axis at two points. What is the distance between those two $x$-intercepts?$seed$,
  $seed${"A": "$2\\sqrt{3}$", "B": "$4\\sqrt{3}$", "C": "$6$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Plug in $(2, 11)$: $11 = -4 + 12 + k \implies k = 3$. Find $x$-intercepts of $-x^2 + 6x + 3 = 0 \implies x^2 - 6x - 3 = 0$: $x = \frac{6 \pm \sqrt{36 + 12}}{2} = 3 \pm \frac{\sqrt{48}}{2} = 3 \pm 2\sqrt{3}$. Distance between $(3 + 2\sqrt{3})$ and $(3 - 2\sqrt{3})$ is $4\sqrt{3}$. Trap A ($2\sqrt{3}$) gives half the distance (from axis of symmetry to one intercept).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000044$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Inverse Functions$seed$, $seed$hard$seed$, NULL,
  $seed$For $x \ne 3$, let $f(x) = \frac{2x + 7}{x - 3}$. If $f^{-1}$ denotes the inverse function of $f$, what is the value of $f^{-1}(5)$?$seed$,
  $seed${"A": "$\\frac{17}{2}$", "B": "$\\frac{22}{3}$", "C": "$\\frac{17}{3}$", "D": "$\\frac{11}{3}$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$$f^{-1}(5)$ is the input $c$ such that $f(c) = 5$: $\frac{2c + 7}{c - 3} = 5 \implies 2c + 7 = 5c - 15 \implies 3c = 22 \implies c = \frac{22}{3}$. Trap A computes $f(5) = \frac{17}{2}$ instead of $f^{-1}(5)$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000045$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Completing the Square$seed$, $seed$hard$seed$, NULL,
  $seed$If $x^2 + y^2 - 6x + 8y + 25 = 0$ for real numbers $x$ and $y$, what is the value of $x + y$?$seed$,
  $seed${"A": "$-1$", "B": "$1$", "C": "$7$", "D": "Cannot be determined"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Complete the square: $(x^2 - 6x + 9) + (y^2 + 8y + 16) = -25 + 9 + 16 = 0 \implies (x - 3)^2 + (y + 4)^2 = 0$. Since real squares are non-negative, $x = 3$ and $y = -4$ uniquely, so $x + y = -1$. Trap D assumes one equation in two unknowns cannot determine $x + y$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000046$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential & Linear Comparison$seed$, $seed$hard$seed$, NULL,
  $seed$An investment grows by $25\%$ every $2$ years. If its value after $6$ years is $\$25{,}000$, what was its initial value, in dollars?$seed$,
  $seed${"A": "$10{,}000$", "B": "$12{,}800$", "C": "$14{,}285$", "D": "$16{,}000$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$In $6$ years there are $\frac{6}{2} = 3$ compounding periods, each multiplying by $1.25 = \frac{5}{4}$. Thus $V_0 \left(\frac{5}{4}\right)^3 = 25{,}000 \implies V_0 = 25{,}000 \cdot \frac{64}{125} = 200 \times 64 = 12{,}800$. Trap D uses $2$ periods instead of $3$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000047$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Polynomial Identities$seed$, $seed$hard$seed$, NULL,
  $seed$If $x + \frac{1}{x} = 5$, what is the value of $x^2 + \frac{1}{x^2}$?$seed$,
  $seed${"A": "$21$", "B": "$23$", "C": "$25$", "D": "$27$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Square both sides of $x + \frac{1}{x} = 5$: $x^2 + 2(x)\left(\frac{1}{x}\right) + \frac{1}{x^2} = 25 \implies x^2 + 2 + \frac{1}{x^2} = 25 \implies x^2 + \frac{1}{x^2} = 23$. Trap C ($25$) omits the middle term $2$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000048$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Radical Equations$seed$, $seed$hard$seed$, NULL,
  $seed$If $\sqrt{x + 11} - \sqrt{x - 4} = 3$, what is the value of $x$?$seed$,
  $seed${"A": "$5$", "B": "$13$", "C": "$20$", "D": "$29$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Isolate one radical: $\sqrt{x + 11} = 3 + \sqrt{x - 4}$. Square both sides: $x + 11 = 9 + 6\sqrt{x - 4} + x - 4 \implies 11 = 5 + 6\sqrt{x - 4} \implies 6 = 6\sqrt{x - 4} \implies \sqrt{x - 4} = 1 \implies x = 5$. Check: $\sqrt{16} - \sqrt{1} = 4 - 1 = 3$. Trap B ($13$) slips $11 - 5$ or squaring signs.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000049$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Quadratic Optimization$seed$, $seed$hard$seed$, NULL,
  $seed$A theater sells tickets at $\$20$ each and averages $400$ attendees per show. Market testing predicts that for every $\$2$ increase in ticket price, average attendance drops by $20$ people. What ticket price, in dollars, maximizes total ticket revenue?$seed$,
  $seed${"A": "$24$", "B": "$28$", "C": "$30$", "D": "$32$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Let $k$ be the number of $\$2$ increases. Revenue $R(k) = (20 + 2k)(400 - 20k) = 40(10 + k)(20 - k)$. Roots are $k = -10$ and $k = 20$; the midpoint vertex is $k = \frac{-10 + 20}{2} = 5$. Optimal price $= 20 + 2(5) = \$30$ (yields $30 \times 300 = \$9{,}000$). Trap B ($28$) stops at $k = 4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b005-000000000050$seed$,
  $seed$math$seed$, $seed$Advanced Math$seed$, $seed$Exponential Equations$seed$, $seed$hard$seed$, NULL,
  $seed$For a positive constant $c$, the equation $4^x - c \cdot 2^x + 16 = 0$ has exactly one real solution for $x$. What is the value of $c$?$seed$,
  $seed${"A": "$4$", "B": "$8$", "C": "$16$", "D": "$32$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Let $u = 2^x > 0$. The equation becomes $u^2 - cu + 16 = 0$. For a unique positive root $u$, the quadratic has a repeated positive root when discriminant $(-c)^2 - 4(1)(16) = 0 \implies c^2 = 64 \implies c = 8$ (giving $(u - 4)^2 = 0 \implies u = 4 \implies x = 2$). Note $c = -8$ gives $u = -4 < 0$, which has no real $x$. Trap C ($16$) confuses $b^2 = 4ac$ with $b = 16$.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
