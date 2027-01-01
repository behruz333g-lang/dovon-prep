Linear equations are the single most common topic on the Digital SAT® Math section. They appear as bare equations, as inequalities, and, most often, as short stories about costs, rates and quantities that you must translate into algebra. This chapter teaches you to solve them quickly and, more importantly, to read what each number in a linear model means.

## Concept Blueprint: The Parts of a Linear Model

A linear model has the form $y = mx + b$, where $m$ is the **slope** and $b$ is the **$y$-intercept**. In a word problem, each part has a meaning:

| Part | Algebraic meaning | Meaning in context | Typical wording |
| --- | --- | --- | --- |
| $m$ (slope) | Change in $y$ for each increase of 1 in $x$ | A rate: per hour, per item, per year | "each," "per," "for every" |
| $b$ ($y$-intercept) | Value of $y$ when $x = 0$ | A starting amount or fixed fee | "initial," "flat fee," "at the start" |
| $x$ | Input | The quantity that varies: time, number of items | "after $x$ hours" |
| $y$ | Output | The total that results | "total cost," "remaining balance" |

A model such as $C = 45 + 12h$ for the cost of renting equipment for $h$ hours says two things at once: the rental has a fixed charge of 45 dollars, and each hour adds 12 dollars. When a question asks "What does 12 represent?", the correct answer will describe a rate tied to one unit of the input.

Decreasing quantities have a negative slope. If $W = 800 - 35t$ gives the water in a tank after $t$ minutes, then 800 liters were in the tank at the start, and the tank loses 35 liters each minute.

## Exact Rules: Solving and Translating

**Solving a linear equation.** Clear fractions first by multiplying every term by the least common denominator, then distribute, collect the variable on one side, and divide. For example, $\frac{x}{3} + \frac{x}{4} = 14$ becomes $4x + 3x = 168$ after multiplying by 12, so $x = 24$.

**Number of solutions.** After simplifying, a linear equation in one variable ends in one of three forms:

| Final form | Number of solutions | Example |
| --- | --- | --- |
| $ax = b$ with $a \neq 0$ | Exactly one | $3x = 12$ |
| $0 = 0$ (or any true statement) | Infinitely many | $2(x + 3) = 2x + 6$ |
| $0 = c$ with $c \neq 0$ | None | $2(x + 3) = 2x + 5$ |

**Inequalities.** Solve them exactly like equations, with one extra rule: **multiplying or dividing both sides by a negative number reverses the inequality sign.** So $-3x > 12$ becomes $x < -4$.

**Translating words.** Build the equation in pieces. Identify the fixed amount, the rate, and the total, then write total $=$ fixed $+$ rate $\times$ quantity. Phrases such as "at least" become $\geq$, and "no more than" becomes $\leq$.

## Why Students Miss This: Exam Traps

**Trap 1: Swapping slope and intercept.** In $C = 45 + 12h$, the order of the terms does not tell you which number is the slope. The slope is the number multiplied by the variable, wherever it appears.

**Trap 2: Forgetting to flip the inequality.** Dividing by a negative number without reversing the sign produces an answer that looks right and is exactly wrong.

**Trap 3: Misreading "per."** If a plan charges 3 dollars per gigabyte after the first 10 gigabytes, the cost for $g$ gigabytes (with $g > 10$) is $3(g - 10)$ plus any base fee, not $3g$.

**Trap 4: Interpreting the intercept outside the model.** Sometimes $x = 0$ is impossible in context, such as a model of adult height against age. The test may ask whether the intercept has a meaningful interpretation; the honest answer can be no.

## Worked Examples

### Example 1: Interpreting a model

*The equation $P = 1{,}250 - 85w$ gives the amount $P$, in dollars, remaining on a loan $w$ weeks after a student begins repaying it. What is the best interpretation of 85?*

The slope, $-85$, is attached to $w$. Each week, the remaining amount decreases by 85 dollars, so 85 is the amount the student repays each week. The number 1,250 is the original amount of the loan.

**Desmos 15-second method.** Graph `y = 1250 - 85x` and click two points one unit apart, such as $x = 0$ and $x = 1$. The height drops from 1,250 to 1,165, a decrease of 85, confirming the weekly repayment.

### Example 2: Building a model from words

*A gym charges a one-time membership fee and a monthly charge. After 3 months, a member has paid 190 dollars in total; after 8 months, 390 dollars. What is the membership fee?*

**Algebraic method.** The total grew by $390 - 190 = 200$ dollars in $8 - 3 = 5$ months, so the monthly charge is $200 / 5 = 40$ dollars. After 3 months, $190 = F + 3(40)$, so $F = 70$. The membership fee is 70 dollars.

**Desmos 15-second method.** Enter the points $(3, 190)$ and $(8, 390)$ in a table and type `y_1 ~ m x_1 + b`. Desmos reports $m = 40$ and $b = 70$. The intercept is the fee paid at month 0.

### Example 3: An inequality in context

*A delivery van can carry at most 1,800 kilograms. The driver weighs 80 kilograms, and each crate weighs 45 kilograms. What is the greatest number of crates the van can carry with the driver?*

**Algebraic method.** $80 + 45c \leq 1{,}800$, so $45c \leq 1{,}720$ and $c \leq 38.2\ldots$ Crates come in whole numbers, so the greatest number is 38. Rounding 38.2 to 39 would exceed the limit.

**Desmos 15-second method.** Graph `y = 80 + 45x` and `y = 1800`. The lines cross near $x = 38.2$, so 38 is the largest whole number that keeps the total under the line.

### Example 4: An equation with no solution

*In the equation $4(2x - 3) = ax + 5$, $a$ is a constant. For what value of $a$ does the equation have no solution?*

**Algebraic method.** The left side is $8x - 12$. If $a = 8$, the equation becomes $8x - 12 = 8x + 5$, which simplifies to $-12 = 5$, a false statement. So $a = 8$ gives no solution. Any other value of $a$ gives exactly one solution.

**Desmos 15-second method.** Graph `y = 4(2x - 3)` and `y = ax + 5` with a slider for $a$. The lines never meet only when they are parallel, which happens when $a = 8$.

## Reading Rates Carefully

Many linear questions hide the rate in units. If a printer produces 24 pages per minute, then in $s$ seconds it produces $24 \cdot \frac{s}{60} = 0.4s$ pages. Before writing a model, make sure the rate and the input use the same unit of time. A quick check is to test a simple value: after 60 seconds, the model should give 24 pages, and $0.4 \times 60 = 24$.

Linear questions also ask you to compare two models. If one phone plan costs $30 + 0.10m$ dollars for $m$ minutes and another costs $18 + 0.25m$ dollars, the plans cost the same when $30 + 0.10m = 18 + 0.25m$, which gives $12 = 0.15m$ and $m = 80$. For more than 80 minutes, the first plan is cheaper, because its rate is lower. Graphing both lines makes this relationship visible at once: the line with the smaller slope eventually stays below the other.

## Quick Reference

- In $y = mx + b$, the slope is the rate per one unit of $x$; the intercept is the value when $x = 0$.
- The slope is the number multiplied by the variable, wherever it appears in the equation.
- $0 = 0$ means infinitely many solutions; $0 = c$ with $c \neq 0$ means no solution.
- Multiplying or dividing an inequality by a negative number reverses its sign.
- Clear fractions first by multiplying every term by the least common denominator.
- Two data points give the rate: change in output divided by change in input.
- Round down when a real quantity such as crates or people must stay under a limit.
- Match units before building a model: convert seconds, minutes and hours first.
