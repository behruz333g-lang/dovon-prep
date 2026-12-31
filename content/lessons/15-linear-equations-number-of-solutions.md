---
title: Linear Equations: One Solution, None or Infinitely Many
track: sat_math
section: math
domain: Algebra
summary: Compare slopes, then intercepts. That short check answers every "for what value of k" question about lines, if you avoid three parameter traps.
---
## Two lines have only three options

Draw two straight lines on a page. They cross once, they run side by side without ever meeting, or they lie on top of each other. There is no fourth possibility. Every question about the number of solutions of a linear system is a question about which of these pictures you are looking at.

A solution of a system is a point that lies on **both** lines. One crossing means one solution. Parallel lines share no point, so there is no solution. Two equations for the same line share every point, so there are infinitely many solutions.

| Picture | Slopes | y-intercepts | Number of solutions |
|---|---|---|---|
| Lines cross | Different | Do not matter | Exactly one |
| Parallel lines | Equal | Different | None |
| Same line | Equal | Equal | Infinitely many |

Read the table from left to right. **Slopes first.** If they differ, you are finished: there is one solution, whatever the intercepts are. Only when the slopes are equal do you look at the intercepts.

## One equation with one variable

The same three outcomes appear when there is a single variable. Simplify both sides to the form $ax + b = cx + d$ and compare.

| After simplifying | Example | Solutions |
|---|---|---|
| Different coefficients of $x$ | $5x + 1 = 3x + 9$ | One: $x = 4$ |
| Same coefficients, different constants | $5x + 1 = 5x + 9$ | None, since $1 = 9$ is false |
| Same coefficients, same constants | $5x + 1 = 5x + 1$ | Infinitely many, since $1 = 1$ is always true |

:::difference No solution vs. infinitely many solutions
In both cases the $x$ terms disappear. What remains decides the outcome. A **false** statement such as $1 = 9$ means that no value of $x$ works. A **true** statement such as $1 = 1$ means that every value works. Do not confuse either of them with $x = 0$, which is one perfectly ordinary solution.
:::

:::example Finding a constant in one equation
*The equation $4(kx + 2) = 12x + 8$ has infinitely many solutions. What is the value of $k$?*

Expand: $4kx + 8 = 12x + 8$. The constants already agree. For infinitely many solutions the coefficients must agree as well, so $4k = 12$ and $k = 3$.

Now change the question: *for what value of $k$ does the equation have **no** solution?* With $k = 3$ both sides are identical, and with any other $k$ there is exactly one solution, $x = 0$. So no value of $k$ gives an equation without a solution. The constants would have to differ for that.
:::

## Systems in standard form

Many exam questions give the equations as $ax + by = c$. You could rewrite each in the form $y = mx + b$, but comparing **ratios** is quicker. For the system

$$a_1x + b_1y = c_1 \qquad a_2x + b_2y = c_2$$

with no zero coefficients, compare $\frac{a_1}{a_2}$, $\frac{b_1}{b_2}$ and $\frac{c_1}{c_2}$.

| Ratios | Meaning | Solutions |
|---|---|---|
| $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ | Different slopes | One |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ | Same slope, different intercepts | None |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | Same line | Infinitely many |

:::example No solution
*$3x - 6y = 15$ and $kx + 4y = 7$. For what value of $k$ does the system have no solution?*

The ratio of the $y$ coefficients is $\frac{-6}{4} = -\frac{3}{2}$. The ratio of the $x$ coefficients must be the same: $\frac{3}{k} = -\frac{3}{2}$, so $k = -2$.

Now check the constants: $\frac{15}{7}$ is not $-\frac{3}{2}$, so the lines are parallel and not identical. The answer is $k = -2$.

You can also see this through slopes. The first line is $y = \frac{1}{2}x - \frac{5}{2}$ and the second is $y = -\frac{k}{4}x + \frac{7}{4}$. Equal slopes require $-\frac{k}{4} = \frac{1}{2}$, which again gives $k = -2$.
:::

## Three parameter traps

:::trap Trap 1: forgetting to check the constants
Equal slopes are not enough for "no solution." You must also confirm that the intercepts are different. The exam sometimes offers a system in which the only value of $k$ that gives equal slopes makes the lines identical. Then the answer to "how many solutions?" is infinitely many, not none.
:::

:::trap Trap 2: losing a negative sign
In $3x - 6y = 15$ the coefficient of $y$ is $-6$, not 6. A student who writes $\frac{6}{4}$ will find $k = 2$, and 2 will be waiting among the choices. Write each sign as part of its number before you form a ratio.
:::

:::trap Trap 3: comparing equations that are not in the same form
In $2x + 5 = 3y$ the terms are out of order. Rewrite it as $2x - 3y = -5$ before you compare it with $4x - 6y = c$. All the $x$ terms, $y$ terms and constants must be in matching positions.
:::

## Two unknown constants

Some questions hide two constants: *The system $ax + 3y = 12$ and $10x + by = 30$ has infinitely many solutions. What is $a + b$?* Infinitely many solutions means that all three ratios are equal, and one of them is made only of numbers: $\frac{12}{30} = \frac{2}{5}$. Use it twice.

- $\frac{a}{10} = \frac{2}{5}$, so $a = 4$.
- $\frac{3}{b} = \frac{2}{5}$, so $b = \frac{15}{2}$.

The sum is $4 + 7.5 = 11.5$. The strategy is always the same: find the ratio that contains no unknown and let it determine the others.

## Exactly one solution

If the question says *exactly one solution*, only the slopes matter, and the answer is usually "any value **except** ..." For $3x - 6y = 15$ and $kx + 4y = 7$, there is one solution whenever $k \ne -2$. In a multiple-choice question, three of the choices may then be valid and the question will ask which value $k$ **cannot** have. Read that word twice.

## Using Desmos wisely

Type both equations and let Desmos make a slider for $k$. When the lines become parallel you have found the value for no solution. When they merge you have found infinitely many. The slider shows you the answer quickly when $k$ is a whole number. When it is a fraction, algebra is safer, since two lines that are *almost* parallel look the same on the screen as two that really are.

:::tip A ten-second check
After you find $k$, put it back into the system and multiply one equation so that the $x$ terms match. With $k = -2$, the second equation is $-2x + 4y = 7$. Multiply it by $-\frac{3}{2}$ and it becomes $3x - 6y = -\frac{21}{2}$. The left side now equals that of the first equation, $3x - 6y = 15$, and the right side does not. The same expression cannot equal two different numbers, so there is no solution.
:::

## Routine

1. Underline the condition: *no solution*, *infinitely many* or *exactly one*.
2. Put the equations in matching form, with signs attached.
3. Set the slopes or the ratios of coefficients equal, and solve for the constant.
4. Compare the constants to separate parallel lines from identical ones.
5. Substitute your value back in once.

=== QUIZ
Q: How many solutions does the equation $3(2x - 4) = 6x - 12$ have?
A) None
B) Exactly one
C) Exactly two
D) Infinitely many
ANSWER: D
WHY: Expanding the left side gives $6x - 12 = 6x - 12$, which is true for every value of $x$.

Q: The system $2x + 5y = 9$ and $6x + ky = 20$ has no solution. What is the value of $k$?
A) $-15$
B) $15$
C) $5$
D) $\frac{5}{3}$
ANSWER: B
WHY: The $x$ coefficients have the ratio $\frac{2}{6} = \frac{1}{3}$, so $\frac{5}{k} = \frac{1}{3}$ and $k = 15$. The constants have the ratio $\frac{9}{20}$, which is different, so the lines are parallel and not identical.

Q: For what value of $a$ does the equation $ax + 7 = 4x + 2$ have no solution?
A) $4$
B) $0$
C) $-4$
D) $2$
ANSWER: A
WHY: With $a = 4$ the $x$ terms cancel and $7 = 2$ remains, which is false. For every other value of $a$ there is exactly one solution.

Q: The system $4x - 2y = 10$ and $y = 2x + c$ has infinitely many solutions. What is the value of $c$?
A) $5$
B) $10$
C) $-5$
D) $-10$
ANSWER: C
WHY: Solving the first equation for $y$ gives $y = 2x - 5$. The two equations describe the same line only if $c = -5$. Losing the negative sign leads to the trap answer 5.

Q: The system $x + 2y = 8$ and $3x + ky = 24$ has exactly one solution. Which value can $k$ **not** have?
A) $2$
B) $3$
C) $8$
D) $6$
ANSWER: D
WHY: With $k = 6$ the second equation is three times the first, so there are infinitely many solutions. Any other value gives different slopes and one solution.
