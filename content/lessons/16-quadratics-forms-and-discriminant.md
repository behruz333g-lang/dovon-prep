---
title: Quadratics: Three Forms and the Discriminant
track: sat_math
section: math
domain: Advanced Math
summary: Standard, vertex and factored form each display different facts. Choose the form that shows the answer, and let the discriminant count solutions.
---
## One parabola, three descriptions

The equations $y = x^2 - 6x + 5$, $y = (x - 3)^2 - 4$ and $y = (x - 1)(x - 5)$ look like three different functions. They are the same parabola. Each form is a description that places certain facts in plain sight and hides others.

SAT questions exploit this. They ask which form *displays the minimum value as a constant* or which equation *shows the x-intercepts*. More often they simply ask for a fact, and the student who picks the right form reads the answer while another student is still calculating.

| Form | Equation | What you can read directly |
|---|---|---|
| Standard | $y = ax^2 + bx + c$ | y-intercept $c$; sum and product of the roots |
| Vertex | $y = a(x - h)^2 + k$ | Vertex $(h, k)$; minimum or maximum value $k$ |
| Factored | $y = a(x - r)(x - s)$ | x-intercepts $r$ and $s$ |

The number $a$ is the same in all three. If $a$ is positive the parabola opens upward and has a minimum. If $a$ is negative it opens downward and has a maximum.

## Reading each form without sign errors

In vertex form there is a minus sign before $h$. The vertex of $y = 2(x - 3)^2 + 7$ is $(3, 7)$, while the vertex of $y = 2(x + 3)^2 + 7$ is $(-3, 7)$. Ask which value of $x$ makes the bracket equal to zero, and the sign takes care of itself.

Factored form works the same way. The x-intercepts of $y = (x + 2)(x - 9)$ are $-2$ and $9$, the values that make each bracket zero. When a coefficient stands inside the bracket, solve for it: $(2x - 5)$ is zero at $x = \frac{5}{2}$.

:::difference Where the minimum happens vs. what the minimum is
For $y = (x - 3)^2 - 4$, the minimum **occurs at** $x = 3$, and the minimum **value** is $-4$. A question about *when* a ball reaches its greatest height wants the x-coordinate. A question about *how high* it goes wants the y-coordinate. Both numbers will be among the choices.
:::

## Moving between the forms

**Standard to vertex.** The x-coordinate of the vertex is always $-\frac{b}{2a}$. Substitute it to find the y-coordinate. For $y = 2x^2 - 12x + 11$, we have $x = \frac{12}{4} = 3$ and $y = 18 - 36 + 11 = -7$, so the vertex form is $y = 2(x - 3)^2 - 7$.

**Factored to vertex.** A parabola is symmetric, so its vertex lies halfway between the x-intercepts. For $y = (x - 1)(x - 5)$ the middle is $x = 3$, and $y = (2)(-2) = -4$.

**Symmetry** alone answers some hard-looking questions. If $f(2) = f(10)$ for a quadratic function, the axis of symmetry must be $x = 6$, even though we know nothing else.

:::example Using symmetry instead of algebra
*A quadratic function $f$ satisfies $f(-1) = 0$ and has its vertex at $(4, -50)$. What is the other zero, and what is the value of $a$?*

The vertex is 5 units to the right of the first zero, so the second zero is 5 units farther on: $x = 9$. In factored form, $f(x) = a(x + 1)(x - 9)$. Substitute the vertex: $-50 = a(5)(-5) = -25a$, so $a = 2$.
:::

## The discriminant

The solutions of $ax^2 + bx + c = 0$ are

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

The expression under the root, $b^2 - 4ac$, is called the **discriminant**. It tells you how many real solutions there are without your having to find them.

| Discriminant | Real solutions | Picture |
|---|---|---|
| Positive | Two | The parabola crosses the x-axis twice |
| Zero | One | The vertex touches the x-axis |
| Negative | None | The parabola never reaches the x-axis |

Questions rarely mention the word. They say that the equation has *exactly one real solution*, that a graph *does not intersect the x-axis*, or that a line and a parabola *meet at one point*. Translate each phrase into a statement about the discriminant.

:::example A constant with no real solutions
*The equation $3x^2 + 8x + c = 0$ has no real solutions. What is the least integer value of $c$?*

No real solutions means that the discriminant is negative: $64 - 12c < 0$, so $c > \frac{64}{12} \approx 5.33$. The least integer greater than 5.33 is **6**. A student who rounds to the nearest whole number answers 5, for which the discriminant is $64 - 60 = 4$ and there are two solutions.
:::

:::trap The equation must equal zero first
In $x^2 + 6x = k$, the constant term is not $k$. Move everything to one side: $x^2 + 6x - k = 0$, so $c = -k$ and the discriminant is $36 + 4k$. Using $36 - 4k$ produces the correct number with the wrong sign, which is always offered as a choice.
:::

## Sum and product of the roots

If a quadratic $ax^2 + bx + c = 0$ has the solutions $r$ and $s$, then

$$r + s = -\frac{b}{a} \qquad rs = \frac{c}{a}$$

This shortcut turns certain long problems into one line. *What is the sum of the solutions of $2x^2 - 14x + 9 = 0$?* The answer is $\frac{14}{2} = 7$. The solutions themselves are unpleasant square roots, and nobody asked for them.

:::difference Sum vs. product
The **sum** uses $b$ and changes its sign: $-\frac{b}{a}$. The **product** uses $c$ and keeps its sign: $\frac{c}{a}$. A quick test with $x^2 - 5x + 6 = 0$, whose solutions are 2 and 3, will restore the formulas if you forget them: the sum is 5 and the product is 6.
:::

The same idea helps with unknown constants. *One solution of $x^2 + bx + 24 = 0$ is 4. What is $b$?* The product of the solutions is 24, so the other one is 6. The sum is 10, so $-b = 10$ and $b = -10$.

## Where a line meets a parabola

To find the intersections of $y = x^2 + 2$ and $y = 6x - 7$, set them equal and collect the terms: $x^2 - 6x + 9 = 0$. The discriminant is $36 - 36 = 0$, so the line touches the parabola at one point, where $x = 3$. The method never changes: **set equal, move to one side, use the discriminant**.

## Choosing your approach

1. Asked for a maximum, a minimum or "when" one happens? Go to the vertex.
2. Asked for zeros, x-intercepts or "when does it hit the ground"? Factor, or read the zeros from Desmos.
3. Asked *how many* solutions, or for a constant that produces a certain number of them? Use the discriminant.
4. Asked for the sum or product of the solutions? Use $-\frac{b}{a}$ or $\frac{c}{a}$ and stop there.
5. Given two points with equal height? Use symmetry.

When all the coefficients are known numbers, Desmos will show the vertex and the zeros immediately. When letters are left in the equation, the algebra in this lesson is usually faster and always exact.

=== QUIZ
Q: What is the minimum value of the function $f(x) = 3(x + 2)^2 - 5$?
A) $-5$
B) $-2$
C) $2$
D) $3$
ANSWER: A
WHY: The equation is in vertex form with vertex $(-2, -5)$. The minimum value is the y-coordinate, $-5$. The minimum occurs at $x = -2$, which is the trap.

Q: The equation $x^2 + 10x = k$ has exactly one real solution. What is the value of $k$?
A) $25$
B) $100$
C) $-25$
D) $-100$
ANSWER: C
WHY: Rewrite it as $x^2 + 10x - k = 0$. The discriminant is $100 + 4k = 0$, so $k = -25$. Forgetting to move $k$ to the other side leads to 25.

Q: What is the sum of the solutions of $4x^2 - 20x + 7 = 0$?
A) $-5$
B) $5$
C) $\frac{7}{4}$
D) $20$
ANSWER: B
WHY: The sum of the solutions is $-\frac{b}{a} = \frac{20}{4} = 5$. The value $\frac{7}{4}$ is their product.

Q: A quadratic function $g$ satisfies $g(3) = g(11)$. At which value of $x$ does the graph of $g$ reach its vertex?
A) $4$
B) $8$
C) $14$
D) $7$
ANSWER: D
WHY: Points of equal height lie at equal distances from the axis of symmetry, so the vertex is at the midpoint: $\frac{3 + 11}{2} = 7$.

Q: For which value of $c$ does the graph of $y = 2x^2 - 4x + c$ **not** intersect the x-axis?
A) $-1$
B) $0$
C) $3$
D) $2$
ANSWER: C
WHY: The graph misses the x-axis when $16 - 8c < 0$, that is, when $c > 2$. With $c = 2$ the discriminant is 0 and the graph touches the axis, so only 3 works.
