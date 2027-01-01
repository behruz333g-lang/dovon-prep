The discriminant is one of the most efficient tools on the Digital SAT®. A single expression, $b^2 - 4ac$, tells you how many real solutions a quadratic equation has, whether a line touches a parabola, and which value of a hidden constant makes a system behave in a particular way. This chapter teaches the discriminant and applies it to nonlinear systems, where many of the hardest Module 2 questions live.

## Concept Blueprint: What the Discriminant Reveals

For the equation $ax^2 + bx + c = 0$, the **discriminant** is $D = b^2 - 4ac$, the expression under the square root in the quadratic formula.

| Value of $D$ | Number of real solutions | Graph of $y = ax^2 + bx + c$ |
| --- | --- | --- |
| $D > 0$ | Two distinct real solutions | Crosses the $x$-axis twice |
| $D = 0$ | Exactly one real solution (a double root) | Touches the $x$-axis at its vertex |
| $D < 0$ | No real solutions | Stays entirely above or below the $x$-axis |

When $D$ is a perfect square and $a$, $b$, $c$ are integers, the solutions are rational and the quadratic factors neatly. When $D$ is positive but not a perfect square, the solutions involve a square root.

## Exact Rules: Systems of a Line and a Parabola

A system such as

$$y = x^2 - 4x + 7 \qquad y = 2x - 2$$

asks where a line meets a parabola. **Substitute** the line into the parabola to get one quadratic equation:

$$x^2 - 4x + 7 = 2x - 2 \quad \Longrightarrow \quad x^2 - 6x + 9 = 0$$

The discriminant of this combined equation counts the intersection points:

| Discriminant of the combined equation | Meaning for the line and the parabola |
| --- | --- |
| Positive | The line cuts the parabola at two points |
| Zero | The line is tangent to the parabola: one point |
| Negative | The line misses the parabola |

Here, $D = 36 - 36 = 0$, so the line is tangent to the parabola at $x = 3$, the point $(3, 4)$.

**The procedure for any parameter question:**

1. Set the two expressions for $y$ equal to each other.
2. Move every term to one side so the equation reads $ax^2 + bx + c = 0$.
3. Identify $a$, $b$ and $c$, which may contain the unknown constant.
4. Apply the required condition: $D = 0$ for exactly one solution, $D < 0$ for none, $D > 0$ for two.

## Why Students Miss This: Exam Traps

**Trap 1: Computing the discriminant before rearranging.** The discriminant applies only to an equation in the form $ax^2 + bx + c = 0$. If you use the coefficients of just one side, the answer will be wrong.

**Trap 2: Losing the sign of $b$.** In $x^2 - 6x + k = 0$, $b = -6$, and $b^2 = 36$, not $-36$.

**Trap 3: Forgetting that $a$ can be zero.** If the coefficient of $x^2$ contains the constant, as in $kx^2 + 4x + 1 = 0$, then $k = 0$ makes the equation linear, with exactly one solution. Some questions count this case.

**Trap 4: Choosing the wrong root of a parameter equation.** Setting $D = 0$ often gives two values of the constant, such as $k = 6$ or $k = -6$. A condition in the question, such as "$k$ is positive," selects one.

## Worked Examples

### Example 1: Counting solutions

*How many real solutions does $2x^2 - 3x + 5 = 0$ have?*

**Algebraic method.** $D = (-3)^2 - 4(2)(5) = 9 - 40 = -31$. The discriminant is negative, so there are no real solutions.

**Desmos 15-second method.** Graph `y = 2x^2 - 3x + 5`. The parabola's vertex is above the $x$-axis and the parabola opens upward, so it never crosses the axis.

### Example 2: A tangent line with a parameter

*The line $y = mx - 2$, where $m$ is a positive constant, intersects the parabola $y = x^2 - 4x + 7$ at exactly one point. What is the value of $m$?*

**Algebraic method.** Set them equal: $x^2 - 4x + 7 = mx - 2$, so $x^2 - (4 + m)x + 9 = 0$. For one solution, $D = (4 + m)^2 - 36 = 0$, so $4 + m = 6$ or $4 + m = -6$, giving $m = 2$ or $m = -10$. Since $m$ is positive, $m = 2$.

**Desmos 15-second method.** Graph the parabola and `y = mx - 2` with a slider for $m$. The line touches the parabola once at $m = 2$ and again at $m = -10$; only $m = 2$ is positive.

### Example 3: No solution

*For which values of $c$ does the equation $x^2 + 10x + c = 0$ have no real solutions?*

**Algebraic method.** No real solutions require $D < 0$: $100 - 4c < 0$, so $c > 25$. The boundary value, $c = 25$, gives exactly one solution, so it is excluded.

**Desmos 15-second method.** Graph `y = x^2 + 10x + c` with a slider. At $c = 25$ the vertex touches the $x$-axis; for any larger $c$ it lifts off the axis.

### Example 4: A circle and a line

*How many points do the graphs of $x^2 + y^2 = 25$ and $y = x + 7$ have in common?*

**Algebraic method.** Substitute: $x^2 + (x + 7)^2 = 25$, so $2x^2 + 14x + 49 = 25$, which gives $2x^2 + 14x + 24 = 0$, or $x^2 + 7x + 12 = 0$. Then $D = 49 - 48 = 1 > 0$, so there are two points: $x = -3$ and $x = -4$, giving $(-3, 4)$ and $(-4, 3)$.

**Desmos 15-second method.** Graph both equations. The line cuts the circle at two points, which you can click to read their coordinates.

## Other Nonlinear Systems

The same substitution strategy works for systems with an absolute value, a square root, or an exponential. For systems that do not reduce to a quadratic, such as $y = 2^x$ and $y = x + 3$, use Desmos to count and locate the intersections, since algebra alone cannot solve them. When the question asks only for the number of solutions, the graph is often the most reliable method.

A final caution: when you square both sides of an equation to remove a square root, you may introduce **extraneous solutions**. Always substitute your answers back into the original equation. Chapter 3 covers this in detail.

## Quick Reference

- The discriminant is $b^2 - 4ac$ for an equation in the form $ax^2 + bx + c = 0$.
- $D > 0$: two real solutions; $D = 0$: one; $D < 0$: none.
- For a line and a parabola, substitute, rearrange to zero, then use the discriminant.
- Tangent means exactly one intersection: $D = 0$.
- Square $b$ with its sign: $(-6)^2 = 36$.
- A coefficient of $x^2$ that can be zero turns the equation linear; check that case.
- A condition such as "positive" chooses between two values of a parameter.
- Use a Desmos slider to watch the number of intersections change.
