Quadratic functions are the backbone of the Advanced Math domain. The Digital SAT® writes the same parabola in three different forms, and each form reveals a different feature at a glance. Students who know which form shows what can answer many quadratic questions without solving anything. This chapter teaches the three forms, the relationships between a quadratic's roots and its coefficients, and completing the square.

## Concept Blueprint: Three Forms, Three Views

Every quadratic function can be written in each of these forms:

| Form | Equation | What it shows immediately |
| --- | --- | --- |
| Standard | $y = ax^2 + bx + c$ | The $y$-intercept, $c$; the direction of opening, from the sign of $a$ |
| Vertex | $y = a(x - h)^2 + k$ | The vertex $(h, k)$; the minimum or maximum value $k$; the axis of symmetry $x = h$ |
| Factored | $y = a(x - r)(x - s)$ | The $x$-intercepts (zeros) $r$ and $s$ |

The coefficient $a$ is the same in all three forms. If $a > 0$, the parabola opens upward and has a minimum; if $a < 0$, it opens downward and has a maximum. The larger $|a|$ is, the narrower the parabola.

A question that asks for "the minimum value of $f$" wants $k$; one that asks for "the $x$-intercepts" wants $r$ and $s$; one that asks where the graph crosses the $y$-axis wants $c$, which is also $f(0)$. Choosing the form that displays the requested feature is often the whole question.

## Exact Rules: Vertex, Roots and Completing the Square

**Finding the vertex from standard form.** The axis of symmetry is $x = -\frac{b}{2a}$. Substitute this value back into the function to find $k$.

**The axis lies halfway between the zeros.** If the zeros are $r$ and $s$, the vertex has $x$-coordinate $\frac{r + s}{2}$. For $y = (x - 2)(x - 8)$, the vertex is at $x = 5$, and its $y$-value is $(5 - 2)(5 - 8) = -9$.

**Sum and product of the roots.** For $ax^2 + bx + c = 0$ with roots $r$ and $s$:

$$r + s = -\frac{b}{a} \qquad rs = \frac{c}{a}$$

These relationships answer questions such as "What is the sum of the solutions?" without solving. For $2x^2 - 14x + 9 = 0$, the sum of the solutions is $\frac{14}{2} = 7$, even though the solutions themselves are not whole numbers.

**Completing the square.** To rewrite $x^2 + bx + c$ in vertex form, add and subtract $\left(\frac{b}{2}\right)^2$:

$$x^2 - 10x + 31 = (x^2 - 10x + 25) + 6 = (x - 5)^2 + 6$$

So the vertex is $(5, 6)$ and the minimum value is 6. When $a \neq 1$, factor $a$ out of the first two terms first:

$$2x^2 + 12x + 5 = 2(x^2 + 6x) + 5 = 2(x^2 + 6x + 9) - 18 + 5 = 2(x + 3)^2 - 13$$

**The quadratic formula.** When factoring fails, the solutions of $ax^2 + bx + c = 0$ are:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

## Why Students Miss This: Exam Traps

**Trap 1: The sign of $h$.** In $y = 3(x + 4)^2 - 7$, the vertex is $(-4, -7)$, not $(4, -7)$. The vertex form has a minus sign built in: $x + 4 = x - (-4)$.

**Trap 2: Zeros against factors.** The factor $(x + 6)$ corresponds to the zero $x = -6$. A wrong choice will always list $6$.

**Trap 3: Forgetting the factor of $a$ when completing the square.** In $2(x^2 + 6x + 9)$, the added 9 is really $2 \times 9 = 18$, which must be subtracted outside the parentheses.

**Trap 4: Sum of roots with the wrong sign.** The sum is $-\frac{b}{a}$, not $\frac{b}{a}$. For $x^2 - 5x + 6$, the roots 2 and 3 add to $+5$.

## Worked Examples

### Example 1: Choosing the right form

*The function $f(x) = (x - 3)^2 - 16$ is graphed in the $xy$-plane. Which equivalent form shows the $x$-intercepts of the graph as constants or coefficients?*

**Algebraic method.** Set the expression in factored form: $(x - 3)^2 - 16$ is a difference of squares, $(x - 3 - 4)(x - 3 + 4) = (x - 7)(x + 1)$. The factored form $f(x) = (x - 7)(x + 1)$ shows the intercepts $x = 7$ and $x = -1$.

**Desmos 15-second method.** Graph `y = (x - 3)^2 - 16` and click the two $x$-intercepts: $(-1, 0)$ and $(7, 0)$. Graph `y = (x - 7)(x + 1)` to confirm the two graphs coincide.

### Example 2: Vertex from the zeros

*A parabola has $x$-intercepts at $x = -2$ and $x = 10$ and passes through $(0, -40)$. What is the minimum value of the function?*

**Algebraic method.** Write $y = a(x + 2)(x - 10)$. At $x = 0$, $-40 = a(2)(-10) = -20a$, so $a = 2$. The vertex is at $x = \frac{-2 + 10}{2} = 4$, and the minimum value is $2(6)(-6) = -72$.

**Desmos 15-second method.** Graph `y = a(x + 2)(x - 10)` with a slider, set $a = 2$ so the graph passes through $(0, -40)$, and click the vertex: $(4, -72)$.

### Example 3: Sum of the solutions

*What is the sum of the solutions of $3x^2 + 7x - 20 = 0$?*

**Algebraic method.** The sum is $-\frac{b}{a} = -\frac{7}{3}$. Check by factoring: $(3x - 5)(x + 4) = 0$ gives $x = \frac{5}{3}$ and $x = -4$, whose sum is $\frac{5}{3} - \frac{12}{3} = -\frac{7}{3}$.

**Desmos 15-second method.** Graph `y = 3x^2 + 7x - 20`, click both zeros, $-4$ and about $1.667$, and add them.

### Example 4: Completing the square

*The expression $x^2 + 8x + 3$ can be written as $(x + p)^2 + q$. What is the value of $q$?*

**Algebraic method.** Half of 8 is 4, and $4^2 = 16$. So $x^2 + 8x + 3 = (x + 4)^2 - 16 + 3 = (x + 4)^2 - 13$. The value of $q$ is $-13$.

**Desmos 15-second method.** Graph `y = x^2 + 8x + 3` and click the vertex: $(-4, -13)$. In vertex form, $q$ is the $y$-coordinate of the vertex.

## Quadratics in Context

A projectile's height often follows $h(t) = -16t^2 + v_0 t + h_0$ in feet, or $h(t) = -4.9t^2 + v_0 t + h_0$ in meters. The vertex gives the maximum height and the time it occurs; the positive zero gives the time the object lands; $h(0)$ is the launch height. If a question asks when the object is at a certain height, set $h(t)$ equal to that height and keep only the solutions that make sense, usually the positive ones.

## Quick Reference

- Standard form shows $c$, the $y$-intercept; vertex form shows $(h, k)$; factored form shows the zeros.
- $a > 0$ opens upward with a minimum; $a < 0$ opens downward with a maximum.
- The axis of symmetry is $x = -\frac{b}{2a}$, halfway between the zeros.
- Sum of the roots is $-\frac{b}{a}$; product of the roots is $\frac{c}{a}$.
- In $a(x - h)^2 + k$, the vertex is $(h, k)$: watch the sign of $h$.
- Complete the square by adding and subtracting $\left(\frac{b}{2}\right)^2$, after factoring out $a$.
- The factor $(x + 6)$ gives the zero $x = -6$.
- In projectile models, the vertex is the maximum height and the positive zero is the landing time.
