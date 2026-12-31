---
title: The Desmos Mastery Handbook
track: sat_math
section: math
domain: Algebra
summary: Systems, regressions, sliders and restrictions in the built-in graphing calculator, and how to tell when algebra is faster.
---
## A calculator that solves for you

The Digital SAT gives you a Desmos graphing calculator on every math question. Many students use it only to multiply. Used well, it can solve systems, find the maximum of a parabola, recover a missing constant and check an answer you are unsure about, often in under twenty seconds.

This handbook covers four tools: **intersections**, **regressions**, **sliders** and **restrictions**. It ends with the question that matters most in the exam, which is when to leave the calculator alone.

| You need | Tool | What you type |
|---|---|---|
| The solution of a system | Intersection | Both equations, on separate lines |
| The solutions of one equation | Intersection or zeros | Each side as its own `y =` line |
| A line or curve through given points | Table and regression | `y_1 ~ m x_1 + b` |
| A constant that makes something happen | Slider | The equation with the letter `k` left in |
| Only part of a graph | Restriction | A condition in braces, such as `{0 < x < 5}` |
| A maximum or minimum | Click the vertex | The function itself |

## Systems and single equations

To solve a system, type each equation on its own line, exactly as it is printed. There is no need to solve for $y$; Desmos accepts `3x + 2y = 12` as it stands. Click the point where the graphs cross and the coordinates appear.

A single equation can be treated as a system. To solve $x^2 - 5x = 2x - 6$, type `y = x^2 - 5x` and `y = 2x - 6`. The **x-coordinates** of the intersections are the solutions, here $x = 1$ and $x = 6$.

:::trap Read what the question asks for
After you find the intersection $(4, 7)$, the question may ask for $x$, for $y$, for $x + y$ or for $3x$. All of these are likely to be among the choices. Desmos gives you a point; you still have to answer the question.
:::

Letters matter as well. Desmos graphs equations in $x$ and $y$. If the problem uses $t$ and $h$, replace them with $x$ and $y$ when you type, and write down which is which.

## Regressions: let the data choose the constants

A **regression** finds the constants that make an equation fit a set of points. When the points lie exactly on a line or a parabola, it returns the exact equation.

1. Open a table with the `+` button and enter the points in columns `x_1` and `y_1`.
2. On a new line, type the model with a tilde in place of the equals sign.
3. Read the values of the constants under the line.

| Model | What you type | Points needed |
|---|---|---|
| Linear | `y_1 ~ m x_1 + b` | 2 |
| Quadratic, standard form | `y_1 ~ a x_1^2 + b x_1 + c` | 3 |
| Quadratic, vertex form | `y_1 ~ a (x_1 - h)^2 + k` | 3 |
| Exponential | `y_1 ~ a b^{x_1}` | 2 |

The tilde `~` means "is modeled by." If you type an equals sign, Desmos will not look for the constants.

:::example A parabola from three points
*The graph of a quadratic function passes through $(0, 5)$, $(1, 2)$ and $(3, 2)$. What is the minimum value of the function?*

Enter the three points in a table and type `y_1 ~ a x_1^2 + b x_1 + c`. Desmos returns $a = 1$, $b = -4$ and $c = 5$. Type `y = x^2 - 4x + 5`, click the lowest point, and read $(2, 1)$. The minimum **value** is the y-coordinate, **1**. The x-coordinate, 2, will certainly be offered as a wrong choice.

You can confirm it by hand: $x^2 - 4x + 5 = (x - 2)^2 + 1$.
:::

Look at the value of $R^2$ under the regression. If it is 1, the curve passes through every point. If it is lower, either the data are only approximate or you have chosen the wrong model.

A regression can also solve for a constant with no table at all. To find $k$ in $\frac{3k + 7}{4} = 10$, type `(3k_1 + 7)/4 ~ 10`, using a letter with a subscript, and Desmos reports $k_1 = 11$. If an equation has more than one solution, however, a regression may show only one of them, so use a graph when a second solution is possible.

## Sliders: watching a constant change

Questions about "the value of the constant $k$" describe a situation: the line touches the curve once, or the system has no solution. Type the equation with $k$ in it and Desmos offers to create a **slider**. Move it and watch for the described situation.

:::example One point of contact
*In the $xy$-plane, the line $y = 2x + k$ meets the parabola $y = x^2$ at exactly one point. What is the value of $k$?*

Type `y = x^2`, then `y = 2x + k`, and accept the slider. As $k$ falls, the two crossing points approach each other; at $k = -1$ they merge into one, and below that they disappear. The answer is $-1$.

Algebra confirms it. Setting the two equal gives $x^2 - 2x - k = 0$, and one solution means that the discriminant is zero: $4 + 4k = 0$, so $k = -1$.
:::

Sliders have two limits. They start with a range from $-10$ to $10$, which you must widen if the answer lies outside it. They also move in steps, so an answer such as $\frac{7}{3}$ will look like 2.3. Use the slider to see what is going on, then find the exact value with algebra or by testing the choices one after another.

:::difference Slider vs. regression
Use a **regression** when you know points or values and want the constants that produce them. Use a **slider** when you know a **behavior**, such as "no solution" or "touches once," and want the constant that causes it. A regression answers "what fits?"; a slider answers "when does it happen?"
:::

## Restrictions

Add a condition in braces to draw only part of a graph: `y = 2x + 1 {0 < x < 5}`. For the symbol $\le$, type `<=`. Restrictions help with functions defined in pieces, and with word problems in which negative time or negative length makes no sense.

They also help with inequalities. Type a system of inequalities exactly as given, and the region where the shadings overlap contains all the solutions. To test whether a point is a solution, type the point, for instance `(2, 3)`, and see whether it falls inside the overlap.

## Settings that quietly ruin answers

- **Window.** If you see nothing, the graph is probably outside the visible area. Zoom out, or use the wrench menu to set the axes. Word problems often have values in the hundreds.
- **Degrees or radians.** Desmos starts in radians. For $\sin(30^\circ)$, change the mode in the wrench menu, or you will get about $-0.988$ instead of $0.5$.
- **Parentheses.** Type fractions and exponents with care: `(x+1)/(x-2)` is not the same as `x + 1/x - 2`.

## When algebra is faster

Desmos is a tool, and reaching for it every time costs minutes. The following guide is a good start.

| Situation | Better choice |
|---|---|
| Solve $4x - 7 = 21$ | Mental algebra |
| A system with awkward decimals | Desmos |
| "Which expression is equivalent to ...?" | Either; graph both and see whether they match |
| Which equation has the letters $a$, $b$ and $c$ rearranged? | Algebra |
| Vertex or zeros of a quadratic with numbers | Desmos |
| The meaning of a constant in a word problem | Reading |

The equivalent-expression check deserves a place in your routine. Graph the original expression and then the choice you prefer. If the second graph lies exactly on top of the first, the choice is right. If you see two curves, it is wrong, and you have lost only five seconds.

Practice with the calculator in the official testing application or on the Desmos website until typing is automatic. In the exam your attention should be on the question, not on the keyboard.

=== QUIZ
Q: You know that a quadratic function passes through three given points and need its equation. Which entry is correct after the points are placed in a table?
A) `y = a x^2 + b x + c`
B) `y_1 = a x_1^2 + b x_1 + c`
C) `y_1 ~ a x_1^2 + b x_1 + c`
D) `y_1 ~ a b^{x_1}`
ANSWER: C
WHY: A regression needs the table's column names with subscripts and a tilde. The equals sign in A and B does not ask Desmos to find constants, and D is an exponential model.

Q: The graphs of $y = x^2 - 3x$ and $y = x + 5$ intersect at two points. What is the **greater** of the two x-coordinates?
A) $-1$
B) $4$
C) $10$
D) $5$
ANSWER: D
WHY: Setting them equal gives $x^2 - 4x - 5 = 0$, so $(x - 5)(x + 1) = 0$ and $x = 5$ or $x = -1$. The point is $(5, 10)$, so 10 is the y-coordinate, a typical trap.

Q: The line $y = 4x + k$ touches the parabola $y = x^2$ at exactly one point. What is the value of $k$?
A) $-4$
B) $-2$
C) $2$
D) $4$
ANSWER: A
WHY: The equation $x^2 - 4x - k = 0$ must have discriminant 0: $16 + 4k = 0$, so $k = -4$. A slider shows the same thing: the two intersections merge at $k = -4$.

Q: A student types `sin(30)` into Desmos and gets about $-0.988$. What happened?
A) The parentheses were placed incorrectly.
B) The calculator was in radian mode.
C) The sine of 30 degrees is really $-0.988$.
D) The graph window was too small.
ANSWER: B
WHY: In radians, $\sin(30) \approx -0.988$. In degree mode, $\sin(30^\circ) = 0.5$. The mode is changed in the wrench menu.

Q: A linear function $f$ satisfies $f(2) = 11$ and $f(5) = 20$. What is $f(0)$?
A) $3$
B) $5$
C) $8$
D) $9$
ANSWER: B
WHY: The regression `y_1 ~ m x_1 + b` on the points $(2, 11)$ and $(5, 20)$ gives $m = 3$ and $b = 5$, and $f(0) = b = 5$. By hand: the slope is $\frac{20 - 11}{5 - 2} = 3$, and $11 - 2 \cdot 3 = 5$.
