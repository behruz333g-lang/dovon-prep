-- =============================================================================
-- Dovon Prep — 300-Question Bank: Batch 4 (50 Math Questions — Algebra)
-- Domain: Algebra (17 Easy, 17 Medium, 16 Hard)
-- IDs: 00000000-0000-4000-b004-000000000001 .. 00000000-0000-4000-b004-000000000050
-- Idempotent: ON CONFLICT (id) DO NOTHING
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
-- === ALGEBRA: EASY (0001 - 0017) ===
(
  $seed$00000000-0000-4000-b004-000000000001$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $7x - 12 = 23$, what is the value of $3x + 2$?$seed$,
  $seed${"A": "$5$", "B": "$15$", "C": "$37$", "D": "$17$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Add $12$ to both sides: $7x = 35 \implies x = 5$. Then substitute $x = 5$: $3(5) + 2 = 17$. Trap A ($5$) is the value of $x$ alone rather than $3x + 2$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000002$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$easy$seed$, NULL,
  $seed$A cloud storage service charges a monthly base fee of $\$9$ plus $\$0.15$ per gigabyte of data stored above the free tier. Which function $C(g)$ models the total monthly cost, in dollars, for storing $g$ extra gigabytes?$seed$,
  $seed${"A": "$C(g) = 9g + 0.15$", "B": "$C(g) = 9 - 0.15g$", "C": "$C(g) = 9.15g$", "D": "$C(g) = 0.15g + 9$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$The fixed starting fee is $\$9$ ($y$-intercept) and the per-gigabyte rate is $\$0.15$ (slope), yielding $C(g) = 0.15g + 9$. Trap A reverses the slope and intercept.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000003$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Slope and Intercept$seed$, $seed$easy$seed$, NULL,
  $seed$A line in the $xy$-plane passes through the points $(1, 4)$ and $(5, 16)$. What is the $y$-intercept of the line?$seed$,
  $seed${"A": "$(0, 1)$", "B": "$(0, 3)$", "C": "$(0, -1)$", "D": "$(0, 4)$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Slope $m = \frac{16 - 4}{5 - 1} = \frac{12}{4} = 3$. Using $(1, 4)$ in $y = 3x + b$: $4 = 3(1) + b \implies b = 1$, so the $y$-intercept is $(0, 1)$. Trap B ($3$) confuses slope with intercept.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000004$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $\frac{4w}{3} = 20$, what is the value of $w$?$seed$,
  $seed${"A": "$12$", "B": "$60$", "C": "$24$", "D": "$15$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Multiply both sides by $\frac{3}{4}$: $w = 20 \cdot \frac{3}{4} = 15$. Trap D ($60$) multiplies by $3$ without dividing by $4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000005$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$easy$seed$, NULL,
  $seed$In the system of equations $\begin{cases} x + y = 19 \\ x - y = 5 \end{cases}$, what is the value of $y$?$seed$,
  $seed${"A": "$7$", "B": "$12$", "C": "$14$", "D": "$24$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Subtracting the second equation from the first gives $2y = 14 \implies y = 7$. Trap B ($12$) is the value of $x$ instead of $y$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000006$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$Nadia has $\$85$ to spend on hardcover books that cost $\$14$ each. If she also pays a flat $\$6$ shipping fee for the entire order, what is the greatest number of hardcover books she can buy?$seed$,
  $seed${"A": "$4$", "B": "$7$", "C": "$6$", "D": "$5$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Set up $14b + 6 \le 85 \implies 14b \le 79 \implies b \le 5.64$. Since she can buy only whole books, the maximum is $5$. Trap C ($6$) costs $14(6)+6 = \$90 > \$85$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000007$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$easy$seed$, NULL,
  $seed$The function $f$ is defined by $f(x) = -2x + 11$. For what value of $x$ is $f(x) = -5$?$seed$,
  $seed${"A": "$-8$", "B": "$3$", "C": "$21$", "D": "$8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Set $-2x + 11 = -5 \implies -2x = -16 \implies x = 8$. Trap B ($3$) solves $-2x + 11 = 5$ or drops the negative sign on $-5$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000008$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Interpreting Linear Models$seed$, $seed$easy$seed$, NULL,
  $seed$A water tank drains at a constant rate. The volume $V$, in gallons, remaining in the tank $t$ minutes after opening the valve is given by $V = 420 - 15t$. What does the number $15$ represent in this equation?$seed$,
  $seed${"A": "The initial volume of water in the tank", "B": "The total minutes needed to empty the tank", "C": "The volume remaining after $1$ hour", "D": "The gallons of water draining from the tank each minute"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$In $V = 420 - 15t$, the coefficient $-15$ means $V$ decreases by $15$ gallons per minute. Trap A describes $420$, and Trap B describes $\frac{420}{15} = 28$ minutes.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000009$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $5(p - 3) = 2p + 9$, what is the value of $p$?$seed$,
  $seed${"A": "$-2$", "B": "$2$", "C": "$4$", "D": "$8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Distribute on the left: $5p - 15 = 2p + 9 \implies 3p = 24 \implies p = 8$. Trap C ($4$) comes from forgetting to multiply $-3$ by $5$ ($5p - 3 = 2p + 9$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000010$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Inequalities$seed$, $seed$easy$seed$, NULL,
  $seed$Which value of $x$ is a solution to the inequality $4 - 3x > 16$?$seed$,
  $seed${"A": "$-5$", "B": "$-4$", "C": "$0$", "D": "$5$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Subtract $4$: $-3x > 12$. Divide by $-3$ and reverse the inequality sign: $x < -4$. Only $-5$ is strictly less than $-4$. Trap B ($-4$) gives $16 > 16$, which is false.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000011$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Parallel Lines$seed$, $seed$easy$seed$, NULL,
  $seed$Line $m$ has equation $y = \frac{2}{3}x - 7$. Line $n$ is parallel to line $m$ and passes through the point $(0, 5)$. Which equation defines line $n$?$seed$,
  $seed${"A": "$y = -\\frac{3}{2}x + 5$", "B": "$y = \\frac{2}{3}x - 5$", "C": "$y = \\frac{2}{3}x + 5$", "D": "$y = \\frac{3}{2}x + 5$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Parallel lines share identical slopes ($m = \frac{2}{3}$). Passing through $(0, 5)$ gives $y$-intercept $5$, so $y = \frac{2}{3}x + 5$. Trap A uses the perpendicular slope $-\frac{3}{2}$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000012$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$easy$seed$, NULL,
  $seed$A bakery sells muffins for $\$3$ each and croissants for $\$4$ each. Yesterday, the bakery sold $25$ pastries total for $\$87$. How many croissants were sold?$seed$,
  $seed${"A": "$10$", "B": "$15$", "C": "$13$", "D": "$12$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Let $m + c = 25$ and $3m + 4c = 87$. Substitute $m = 25 - c$: $3(25 - c) + 4c = 87 \implies 75 + c = 87 \implies c = 12$. Trap C ($13$) is the number of muffins sold.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000013$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $2(x + 4) = 18$, what is the value of $x + 4$?$seed$,
  $seed${"A": "$5$", "B": "$7$", "C": "$9$", "D": "$13$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Dividing both sides by $2$ immediately gives $x + 4 = 9$. Trap A ($5$) solves for $x$ instead of the requested expression $x + 4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000014$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$easy$seed$, NULL,
  $seed$For a linear function $g$, $g(0) = 6$ and $g(4) = 18$. What is the value of $g(2)$?$seed$,
  $seed${"A": "$9$", "B": "$15$", "C": "$14$", "D": "$12$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Because $g$ is linear, slope $= \frac{18 - 6}{4 - 0} = 3$, so $g(x) = 3x + 6$ and $g(2) = 3(2) + 6 = 12$ (the midpoint between $6$ and $18$). Trap A ($9$) adds only one unit of slope.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000015$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$easy$seed$, NULL,
  $seed$An electrician charges $\$60$ for a house call plus $\$45$ per hour of labor. If a customer's total bill before tax is $\$240$, how many hours of labor were billed?$seed$,
  $seed${"A": "$3$", "B": "$6$", "C": "$5$", "D": "$4$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Solve $60 + 45h = 240 \implies 45h = 180 \implies h = 4$. Trap C ($5$) comes from ignoring the $\$60$ fee and dividing $240$ by $45$ roughly.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000016$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$easy$seed$, NULL,
  $seed$If $0.4x + 1.2 = 3.6$, what is the value of $x$?$seed$,
  $seed${"A": "$4$", "B": "$6$", "C": "$8$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Subtract $1.2$: $0.4x = 2.4 \implies x = \frac{2.4}{0.4} = 6$. Trap D ($12$) adds $1.2$ instead of subtracting ($4.8 / 0.4 = 12$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000017$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Slope$seed$, $seed$easy$seed$, NULL,
  $seed$What is the slope of the line defined by $6x - 3y = 15$?$seed$,
  $seed${"A": "$-2$", "B": "$-5$", "C": "$2$", "D": "$6$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Rewrite in slope-intercept form: $-3y = -6x + 15 \implies y = 2x - 5$. The slope is $2$. Trap A ($-2$) makes a sign error when dividing $-6x$ by $-3$.$seed$,
  true, NULL
),

-- === ALGEBRA: MEDIUM (0018 - 0034) ===
(
  $seed$00000000-0000-4000-b004-000000000018$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$medium$seed$, NULL,
  $seed$In the system $\begin{cases} 6x - 4y = 10 \\ kx + 8y = 15 \end{cases}$, $k$ is a constant. If the system has no solution, what is the value of $k$?$seed$,
  $seed${"A": "$-12$", "B": "$-6$", "C": "$6$", "D": "$12$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$For two lines to have no solution, their $x$ and $y$ coefficients must be proportional while constants are not: $\frac{k}{6} = \frac{8}{-4} = -2 \implies k = -12$. Check constants: $\frac{15}{10} \ne -2$, confirmed parallel. Trap D ($12$) misses the minus sign on $-4y$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000019$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Perpendicular Lines$seed$, $seed$medium$seed$, NULL,
  $seed$Line $p$ passes through $(-2, 5)$ and $(4, 1)$. Line $q$ is perpendicular to line $p$ and passes through $(2, 7)$. What is the $y$-intercept of line $q$?$seed$,
  $seed${"A": "$4$", "B": "$5$", "C": "$\\frac{17}{3}$", "D": "$10$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Slope of $p$ is $m_p = \frac{1 - 5}{4 - (-2)} = \frac{-4}{6} = -\frac{2}{3}$. Thus perpendicular slope $m_q = \frac{3}{2}$. Using $(2, 7)$: $7 = \frac{3}{2}(2) + b = 3 + b \implies b = 4$. Trap D ($10$) uses $m_q = -\frac{3}{2}$ without flipping the sign.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000020$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $3x - 2y = 14$, what is the value of $9x - 6y + 5$?$seed$,
  $seed${"A": "$19$", "B": "$42$", "C": "$47$", "D": "$51$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Factor $3$ out of $9x - 6y$: $3(3x - 2y) + 5 = 3(14) + 5 = 42 + 5 = 47$. Trap B ($42$) forgets to add $+5$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000021$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$A printing company spends $\$180$ on setup costs plus $\$4$ per book printed, and sells each book for $\$13$. What is the minimum number of books the company must sell to earn a profit of at least $\$450$?$seed$,
  $seed${"A": "$50$", "B": "$60$", "C": "$70$", "D": "$75$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Profit is $13n - (180 + 4n) = 9n - 180 \ge 450 \implies 9n \ge 630 \implies n \ge 70$. Trap B ($60$) solves $9n - 180 = 360$ or misadds $450 + 180$ as $540$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000022$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Interpreting Linear Models$seed$, $seed$medium$seed$, NULL,
  $seed$A landscaper models the cost $C$, in dollars, of planting $s$ shrubs and $t$ trees with $25s + 80t = 1{,}200$. If the landscaper spends the entire $\$1{,}200$ budget and buys $5$ fewer trees, how many more shrubs can be bought?$seed$,
  $seed${"A": "$16$", "B": "$19$", "C": "$20$", "D": "$24$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Reducing $t$ by $5$ frees up $5(80) = \$400$. Dividing by $\$25$ per shrub yields $\frac{400}{25} = 16$ additional shrubs. Trap C ($20$) divides $400$ by $20$ instead of $25$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000023$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$For what value of $k$ does the equation $4(x + k) - 2x = 2(x + 6)$ have infinitely many solutions?$seed$,
  $seed${"A": "$1.5$", "B": "$3$", "C": "$6$", "D": "$12$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Expand both sides: $2x + 4k = 2x + 12$. For infinitely many solutions, the constant terms must match: $4k = 12 \implies k = 3$. Trap C ($6$) equates $k$ directly to the $6$ inside $2(x + 6)$ before distributing.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000024$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $\frac{1}{2}x + \frac{1}{3}y = 7$ and $x - y = 4$, what is the value of $x$?$seed$,
  $seed${"A": "$6$", "B": "$10$", "C": "$12$", "D": "$14$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Multiply the first equation by $6$: $3x + 2y = 42$. Substitute $y = x - 4$: $3x + 2(x - 4) = 42 \implies 5x - 8 = 42 \implies 5x = 50 \implies x = 10$. Trap A ($6$) is the value of $y$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000025$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Absolute Value$seed$, $seed$medium$seed$, NULL,
  $seed$What is the product of all solutions to $|3x - 6| = 12$?$seed$,
  $seed${"A": "$-12$", "B": "$-6$", "C": "$4$", "D": "$12$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Solve two cases: $3x - 6 = 12 \implies x = 6$, and $3x - 6 = -12 \implies 3x = -6 \implies x = -2$. Their product is $(6)(-2) = -12$. Trap C ($4$) adds the roots ($6 + (-2) = 4$) instead of multiplying.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000026$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$medium$seed$, NULL,
  $seed$Table values for a linear function $h(x)$ show $h(-2) = 13$ and $h(3) = -2$. What is $h(7)$?$seed$,
  $seed${"A": "$-17$", "B": "$-14$", "C": "$-11$", "D": "$-8$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Slope $m = \frac{-2 - 13}{3 - (-2)} = \frac{-15}{5} = -3$. From $h(3) = -2$, moving $+4$ units to $x = 7$ changes $h$ by $4(-3) = -12$, so $h(7) = -2 - 12 = -14$. Trap A ($-17$) uses $x = 8$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000027$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$System Word Problems$seed$, $seed$medium$seed$, NULL,
  $seed$A concert hall sells floor seats for $\$55$ and balcony seats for $\$35$. For a sold-out show, $300$ tickets were sold for a total revenue of $\$13{,}700$. How many more floor seats than balcony seats were sold?$seed$,
  $seed${"A": "$20$", "B": "$140$", "C": "$160$", "D": "$180$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Let $f + b = 300$ and $55f + 35b = 13{,}700$. Substitute $b = 300 - f$: $55f + 35(300 - f) = 13{,}700 \implies 20f + 10{,}500 = 13{,}700 \implies 20f = 3{,}200 \implies f = 160$, so $b = 140$. Difference $f - b = 160 - 140 = 20$. Trap C ($160$) gives floor seats alone.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000028$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $\frac{2x - 1}{3} + \frac{x + 5}{6} = 4$, what is the value of $x$?$seed$,
  $seed${"A": "$3$", "B": "$4$", "C": "$\\frac{21}{5}$", "D": "$5$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Multiply every term by $6$: $2(2x - 1) + (x + 5) = 24 \implies 4x - 2 + x + 5 = 24 \implies 5x + 3 = 24 \implies 5x = 21 \implies x = \frac{21}{5}$. Trap A ($3$) fails to multiply the right-hand side $4$ by $6$ ($5x + 3 = 18$? Even $5x + 3 = 4$ is off; actually $5x + 3 = 24$ vs $4x - 1 + x + 5 = 24$ gives $5x = 20 \implies x = 4$ if someone forgot to distribute $2(-1)$!).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000029$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Inequalities$seed$, $seed$medium$seed$, NULL,
  $seed$Which inequality represents all points $(x, y)$ in the $xy$-plane that lie strictly above the line through $(0, -3)$ and $(2, 5)$?$seed$,
  $seed${"A": "$y > 4x - 3$", "B": "$y < 4x - 3$", "C": "$y > 4x + 5$", "D": "$y > \\frac{1}{4}x - 3$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Slope $m = \frac{5 - (-3)}{2 - 0} = 4$, with $y$-intercept $-3$, so the boundary line is $y = 4x - 3$. Points strictly above the line satisfy $y > 4x - 3$. Trap B shades below the line.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000030$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$medium$seed$, NULL,
  $seed$If $2a + 5b = 31$ and $4a + 3b = 27$, what is the value of $a + b$?$seed$,
  $seed${"A": "$5$", "B": "$6$", "C": "$8$", "D": "$9$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Double the first equation: $4a + 10b = 62$. Subtract $4a + 3b = 27$: $7b = 35 \implies b = 5$. Substitute into $2a + 25 = 31 \implies a = 3$. Thus $a + b = 3 + 5 = 8$. Trap B ($6$) confuses $2a = 6$ with $a + b$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000031$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$For what value of $c$ does the equation $5x - 3(x + c) = 2x - 15$ have NO solution?$seed$,
  $seed${"A": "$c = 5$ only", "B": "$c \\ne 5$", "C": "$c = 15$ only", "D": "$c \\ne 15$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Simplify the left side: $5x - 3x - 3c = 2x - 3c = 2x - 15$. Since the $2x$ terms cancel, the equation has infinitely many solutions when $-3c = -15$ ($c = 5$), and NO solution whenever $-3c \ne -15$, i.e., $c \ne 5$. Trap A gives the value for infinitely many solutions.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000032$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Interpreting Linear Models$seed$, $seed$medium$seed$, NULL,
  $seed$A biologist models the height $H$, in centimeters, of a bamboo shoot $d$ days after germination as $H = 12.5(d - 2) + 18$. What is the best interpretation of $18$ in this context?$seed$,
  $seed${"A": "The height of the bamboo shoot in centimeters on day $0$", "B": "The daily growth rate of the bamboo shoot in centimeters per day", "C": "The height of the bamboo shoot in centimeters $2$ days after germination", "D": "The total growth over $18$ days"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Substitute $d = 2$: $H = 12.5(2 - 2) + 18 = 18$, so $18$ cm is the height on day $2$. Trap A ignores the shift $(d - 2)$ (day $0$ height would be $18 - 25 = -7$, outside the model's domain $d \ge 2$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000033$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$medium$seed$, NULL,
  $seed$A line passes through $(k, 7)$ and $(k + 4, 15)$. What is the slope of any line perpendicular to this line?$seed$,
  $seed${"A": "$-2$", "B": "$-\\frac{1}{2}$", "C": "$\\frac{1}{2}$", "D": "$2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Slope $m = \frac{15 - 7}{(k + 4) - k} = \frac{8}{4} = 2$. A perpendicular line has negative reciprocal slope $-\frac{1}{2}$. Trap D ($2$) finds the slope of the original line.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000034$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$medium$seed$, NULL,
  $seed$Two cyclists start from the same town and ride in opposite directions along a straight highway. One averages $18\text{ km/h}$ and the other averages $22\text{ km/h}$. After how many hours will they be $140\text{ km}$ apart?$seed$,
  $seed${"A": "$3.0$", "B": "$3.5$", "C": "$4.0$", "D": "$6.4$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Riding in opposite directions, separation grows at $18 + 22 = 40\text{ km/h}$. Set $40t = 140 \implies t = \frac{140}{40} = 3.5$ hours. Trap D divides $140$ by $22$ alone.$seed$,
  true, NULL
),

-- === ALGEBRA: HARD (0035 - 0050) ===
(
  $seed$00000000-0000-4000-b004-000000000035$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems with Parameters$seed$, $seed$hard$seed$, NULL,
  $seed$In the system of equations $\begin{cases} 3x - ky = 12 \\ rx + 10y = -30 \end{cases}$, $k$ and $r$ are constants. If the system has infinitely many solutions, what is the value of $r + k$?$seed$,
  $seed${"A": "$-11.5$", "B": "$-3.5$", "C": "$-2.5$", "D": "$11.5$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Ratio of constants: $\frac{-30}{12} = -\frac{5}{2} = -2.5$. For infinitely many solutions, every coefficient in the second equation is $-2.5$ times the first: $r = 3(-2.5) = -7.5$, and $10 = (-k)(-2.5) = 2.5k \implies k = 4$. Thus $r + k = -7.5 + 4 = -3.5$. Trap A ($-11.5$) makes a sign error getting $k = -4$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000036$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Absolute Value Equations$seed$, $seed$hard$seed$, NULL,
  $seed$How many real solutions does the equation $|2x - 9| + 5 = 2x$ have?$seed$,
  $seed${"A": "$0$", "B": "$1$", "C": "$2$", "D": "Infinitely many"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Rewrite as $|2x - 9| = 2x - 5$. If $2x - 9 \ge 0$, then $2x - 9 = 2x - 5 \implies -9 = -5$ (no solution). If $2x - 9 < 0$, then $-(2x - 9) = 2x - 5 \implies 4x = 14 \implies x = 3.5$. Checking $x = 3.5$: $|7 - 9| + 5 = 7 = 2(3.5)$, valid. Thus there is $1$ real solution. Trap C ($2$) forgets to reject the impossible positive branch.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000037$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$System of Inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$For integers $x$ and $y$, $3x + 4y < 29$ and $x > 2y + 1$. What is the greatest possible value of $y$?$seed$,
  $seed${"A": "$2$", "B": "$3$", "C": "$4$", "D": "$5$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Since $x, y$ are integers and $x > 2y + 1$, the smallest possible integer $x$ for a given $y$ is $x = 2y + 2$. Substitute into $3x + 4y < 29$: $3(2y + 2) + 4y < 29 \implies 10y + 6 < 29 \implies 10y < 23 \implies y \le 2.3$. Since $y$ is an integer, the greatest possible value is $y = 2$ (verified at $x = 6, y = 2$: $18 + 8 = 26 < 29$ and $6 > 5$). Trap B ($3$) forces $x \ge 8$, giving $24 + 12 = 36 \not< 29$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000038$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$hard$seed$, NULL,
  $seed$The linear function $f$ satisfies $f(a + 3) - f(a) = 18$ for all real numbers $a$, and $f(1) = 4$. If $f(k) = 40$, what is the value of $k$?$seed$,
  $seed${"A": "$3$", "B": "$6$", "C": "$7$", "D": "$12$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Let $f(x) = mx + b$. Then $f(a + 3) - f(a) = 3m = 18 \implies m = 6$. Since $f(1) = 6(1) + b = 4$, $b = -2$, so $f(x) = 6x - 2$. Solving $6k - 2 = 40$ yields $6k = 42 \implies k = 7$. Trap B ($6$) gives the slope rather than $k$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000039$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Equations$seed$, $seed$hard$seed$, NULL,
  $seed$In the equation $\frac{a}{2}x + b = 3(2x - 5) + x$, $a$ and $b$ are constants. If the equation has no solution, what must be true about $a$ and $b$?$seed$,
  $seed${"A": "$a = 14$ and $b = -15$", "B": "$a = 14$ and $b \\ne -15$", "C": "$a = 12$ and $b \\ne -15$", "D": "$a \\ne 14$ and $b = -15$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Expand the right side: $6x - 15 + x = 7x - 15$. For no solution, the $x$-coefficients must match ($\frac{a}{2} = 7 \implies a = 14$) while the constant terms differ ($b \ne -15$). Trap C ($a = 12$) overlooks the $+ x$ term.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000040$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Intersection of Lines$seed$, $seed$hard$seed$, NULL,
  $seed$Line $\ell$ is defined by $y = mx + 8$ where $m < 0$. If line $\ell$ intersects the line $2x + y = 14$ at a point $(p, q)$ in the first quadrant ($p > 0, q > 0$), what is the range of all possible values of $m$?$seed$,
  $seed${"A": "$-2 < m < 0$", "B": "$m < -2$", "C": "$-\\frac{8}{7} < m < 0$", "D": "$-2 < m < -\\frac{8}{7}$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$At the intersection, $mx + 8 = 14 - 2x \implies p = \frac{6}{m + 2}$. For $p > 0$, we need $m > -2$. For $q = 14 - 2p > 0$, we need $p < 7 \implies \frac{6}{m + 2} < 7 \implies 6 < 7m + 14 \implies m > -\frac{8}{7}$. Combined with $m < 0$, this gives $-\frac{8}{7} < m < 0$. Trap D gives the region where $p > 0$ but $q < 0$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000041$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$hard$seed$, NULL,
  $seed$A freight train leaves Station X at $8\text{:00 AM}$ traveling east at $50\text{ km/h}$. At $9\text{:30 AM}$, an express train leaves Station X along a parallel track traveling east at $80\text{ km/h}$. How many kilometers east of Station X will the express train overtake the freight train?$seed$,
  $seed${"A": "$160$", "B": "$200$", "C": "$240$", "D": "$250$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Let $t$ be hours after $9\text{:30 AM}$. The freight train had a $1.5$-hour head start ($50 \times 1.5 = 75\text{ km}$). Catch-up: $80t = 75 + 50t \implies 30t = 75 \implies t = 2.5$ hours. Distance from Station X $= 80(2.5) = 200\text{ km}$ (check freight: $50(4) = 200\text{ km}$). Trap A ($160$) comes from $t = 2$ hours.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000042$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Absolute Value Inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$How many integer values of $x$ satisfy the inequality $|2x - 5| \le 9$?$seed$,
  $seed${"A": "$7$", "B": "$8$", "C": "$9$", "D": "$10$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Rewrite as $-9 \le 2x - 5 \le 9$. Add $5$: $-4 \le 2x \le 14 \implies -2 \le x \le 7$. The integers from $-2$ to $7$ inclusive count $7 - (-2) + 1 = 10$. Trap C ($9$) forgets to count both endpoints ($7 - (-2) = 9$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000043$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Perpendicular Bisector$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, line $\ell$ is the perpendicular bisector of the segment connecting $A(2, 1)$ and $B(10, 5)$. If point $(8, y_0)$ lies on line $\ell$, what is the value of $y_0$?$seed$,
  $seed${"A": "$-1$", "B": "$1$", "C": "$2$", "D": "$4$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Midpoint of $AB$ is $\left(\frac{2+10}{2}, \frac{1+5}{2}\right) = (6, 3)$. Slope of $AB$ is $\frac{5 - 1}{10 - 2} = \frac{4}{8} = \frac{1}{2}$, so perpendicular slope is $-2$. Equation of $\ell$: $y - 3 = -2(x - 6) \implies y = -2x + 15$. At $x = 8$, $y_0 = -2(8) + 15 = -1$. Trap B ($1$) forgets to flip the sign of the perpendicular slope.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000044$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$hard$seed$, NULL,
  $seed$For positive constants $p$ and $q$, the equations $px + qy = 20$ and $3px - 2qy = 20$ intersect at $(2, 4)$. What is the value of $p + q$?$seed$,
  $seed${"A": "$3$", "B": "$4$", "C": "$6$", "D": "$8$"}$seed$::jsonb,
  $seed$D$seed$,
  $seed$Substitute $(2, 4)$ into both equations: $2p + 4q = 20 \implies p + 2q = 10$, and $6p - 8q = 20 \implies 3p - 4q = 10$. Double the first equation ($2p + 4q = 20$) and add to the second: $5p = 30 \implies p = 6$. Then $6 + 2q = 10 \implies q = 2$, so $p + q = 8$. Trap C ($6$) stops after solving for $p$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000045$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Modeling$seed$, $seed$hard$seed$, NULL,
  $seed$In a temperature-conversion table, each increase of $9$ degrees Fahrenheit corresponds to an increase of $5$ degrees Celsius. A water bath's temperature rises by $t$ degrees Fahrenheit, which equals an increase of $12$ degrees Celsius, and then cools by $8$ degrees Celsius. What is the net change in the bath's temperature in degrees Fahrenheit?$seed$,
  $seed${"A": "$4.0$", "B": "$7.2$", "C": "$21.6$", "D": "$39.2$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Net change in Celsius is $+12 - 8 = +4^\circ\text{C}$. Since $\Delta F = \frac{9}{5}\Delta C$, net change in Fahrenheit $= \frac{9}{5}(4) = \frac{36}{5} = 7.2^\circ\text{F}$. Trap D ($39.2$) mistakenly adds $+32$ when converting a temperature *difference* rather than a fixed reading.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000046$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Linear Functions$seed$, $seed$hard$seed$, NULL,
  $seed$For a linear function $f$, $f(3x) = 3f(x) - 10$ for all real $x$, and $f(2) = 13$. What is the value of $f(5)$?$seed$,
  $seed${"A": "$18$", "B": "$25$", "C": "$29$", "D": "$32$"}$seed$::jsonb,
  $seed$B$seed$,
  $seed$Let $f(x) = mx + b$. Then $f(3x) = 3mx + b$, and $3f(x) - 10 = 3mx + 3b - 10$. Equating constants: $b = 3b - 10 \implies 2b = 10 \implies b = 5$. From $f(2) = 2m + 5 = 13 \implies 2m = 8 \implies m = 4$. Thus $f(x) = 4x + 5$ and $f(5) = 4(5) + 5 = 25$. Trap A ($18$) adds $5$ without multiplying slope $4$ properly.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000047$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Inequalities$seed$, $seed$hard$seed$, NULL,
  $seed$For integer values of $x$ and $y$ satisfying $-4 < x < 3$ and $-2 < y < 6$, what is the greatest possible value of $2x - y$?$seed$,
  $seed${"A": "$3$", "B": "$4$", "C": "$5$", "D": "$6$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$For integers, $-4 < x < 3$ means $-3 \le x \le 2$ (max $x = 2$), and $-2 < y < 6$ means $-1 \le y \le 5$ (min $y = -1$). Maximum of $2x - y$ is $2(2) - (-1) = 5$. Trap D ($6$) uses $x = 3$ or $y = -2$, violating strict inequalities.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000048$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Systems of Equations$seed$, $seed$hard$seed$, NULL,
  $seed$In the $xy$-plane, the lines $y = ax + 3$ and $y = bx + 11$ intersect at $(-4, -5)$. What is the value of $a - b$?$seed$,
  $seed${"A": "$-2$", "B": "$2$", "C": "$4$", "D": "$6$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Plug $(-4, -5)$ into both equations: $-5 = -4a + 3 \implies 4a = 8 \implies a = 2$; and $-5 = -4b + 11 \implies 4b = 16 \implies b = 4$. Therefore $a - b = 2 - 4 = -2$. Trap B ($2$) computes $b - a$.$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000049$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Word Problems$seed$, $seed$hard$seed$, NULL,
  $seed$A tank initially holds $60$ liters of water. Pump A adds water at $5$ liters per minute for $t$ minutes, and then Pump B removes water at $8$ liters per minute for $t - 3$ minutes ($t > 3$). If the tank ends with $39$ liters of water, what is the value of $t$?$seed$,
  $seed${"A": "$9$", "B": "$11$", "C": "$15$", "D": "$18$"}$seed$::jsonb,
  $seed$C$seed$,
  $seed$Set up $60 + 5t - 8(t - 3) = 39 \implies 60 + 5t - 8t + 24 = 39 \implies 84 - 3t = 39 \implies 3t = 45 \implies t = 15$. Check: $60 + 75 - 8(12) = 135 - 96 = 39$. Trap A ($9$) drops the sign when distributing $-8(-3)$ ($60 - 3t - 24 = 39$ gives $-3t = 3$, wait no: forgetting $-3$ in $t - 3$).$seed$,
  true, NULL
),
(
  $seed$00000000-0000-4000-b004-000000000050$seed$,
  $seed$math$seed$, $seed$Algebra$seed$, $seed$Literal Equations$seed$, $seed$hard$seed$, NULL,
  $seed$The formula $R = \frac{p - c}{1 + kt}$ relates $R$, $p$, $c$, $k$, and $t$, where $1 + kt \ne 0$ and $R \ne 0$. Which expression gives $t$ in terms of the other variables?$seed$,
  $seed${"A": "$t = \\frac{p - c - R}{kR}$", "B": "$t = \\frac{p - c + R}{kR}$", "C": "$t = \\frac{p - c - 1}{kR}$", "D": "$t = \\frac{R - p + c}{kR}$"}$seed$::jsonb,
  $seed$A$seed$,
  $seed$Multiply by $1 + kt$: $R(1 + kt) = p - c \implies R + kRt = p - c \implies kRt = p - c - R \implies t = \frac{p - c - R}{kR}$. Trap C ($p - c - 1$) forgets to distribute $R$ to $1$.$seed$,
  true, NULL
)
ON CONFLICT (id) DO NOTHING;
