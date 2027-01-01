A system of two linear equations asks for the point where two lines meet. The Digital SAT® tests systems in two ways: it asks you to find the solution, and, in its harder questions, it hides an unknown constant in the equations and asks which value of that constant produces no solution, infinitely many solutions, or exactly one. This chapter gives you an exact test for each case, so that parameter questions become mechanical.

## Concept Blueprint: Three Possible Outcomes

Two lines in a plane can relate in only three ways:

| Relationship of the lines | Number of solutions | Slopes | Intercepts |
| --- | --- | --- | --- |
| They cross at one point | Exactly one | Different | Any |
| They are parallel and distinct | None | Equal | Different |
| They are the same line | Infinitely many | Equal | Equal |

Everything in this chapter follows from that table. To decide how many solutions a system has, compare slopes first. Different slopes guarantee exactly one solution. Equal slopes mean either no solution or infinitely many, and the intercepts decide which.

## Exact Rules: The Ratio Test

Most SAT systems are written in standard form:

$$ax + by = c$$
$$dx + ey = f$$

You do not need to convert both equations to slope-intercept form. Instead, compare the coefficients as ratios.

| Condition | Outcome |
| --- | --- |
| $\frac{a}{d} \neq \frac{b}{e}$ | Exactly one solution |
| $\frac{a}{d} = \frac{b}{e} \neq \frac{c}{f}$ | No solution |
| $\frac{a}{d} = \frac{b}{e} = \frac{c}{f}$ | Infinitely many solutions |

When a coefficient is zero, use the cross-multiplied form instead of the ratios: the lines are parallel or identical exactly when $ae - bd = 0$. This quantity is called the **determinant** of the system, and it is the safest test when constants appear.

**Solving a system.** Use elimination when the coefficients line up neatly, and substitution when one variable is already isolated. For example, in $3x + 2y = 16$ and $x - 2y = 0$, adding the equations eliminates $y$: $4x = 16$, so $x = 4$ and $y = 2$.

**Finding a combination without solving.** Some questions ask for a value such as $x + y$ or $4x - 2y$. Before solving for each variable, see whether adding or subtracting the equations gives the expression directly. If $2x + 3y = 17$ and $x + 2y = 10$, subtracting gives $x + y = 7$ immediately.

## Why Students Miss This: Exam Traps

**Trap 1: Stopping at equal slopes.** Equal slopes alone do not mean "no solution." If the intercepts are also equal, the equations describe the same line and the system has infinitely many solutions. Always check the constants.

**Trap 2: Comparing the wrong ratios.** In a parameter question, students sometimes set $\frac{a}{d} = \frac{c}{f}$ instead of $\frac{a}{d} = \frac{b}{e}$. The first comparison must always involve the coefficients of $x$ and $y$.

**Trap 3: Answering with the value of one variable.** A question asking for $x + y$ will always include the value of $x$ and the value of $y$ among the wrong choices.

**Trap 4: Forgetting that a constant can have two values.** When the determinant is a quadratic expression in $k$, such as $k^2 - 4$, there may be two values that make the lines parallel. The test then asks which of them gives no solution, and only one may qualify.

## Worked Examples

### Example 1: No solution with a parameter

*In the system $kx + 3y = 7$ and $4x + 6y = 9$, $k$ is a constant. For what value of $k$ does the system have no solution?*

**Algebraic method.** For no solution, the ratios of the coefficients of $x$ and $y$ must match: $\frac{k}{4} = \frac{3}{6}$, so $k = 2$. Check the constants: $\frac{7}{9} \neq \frac{3}{6}$, so the lines are parallel and distinct. The answer is $k = 2$.

**Desmos 15-second method.** Graph `kx + 3y = 7` with a slider and `4x + 6y = 9`. Move the slider until the lines stop crossing and run side by side. This happens at $k = 2$.

### Example 2: Infinitely many solutions

*The system $2x - 5y = 8$ and $ax - 15y = b$ has infinitely many solutions. What is the value of $a + b$?*

**Algebraic method.** The coefficient of $y$ in the second equation is 3 times the first, so the whole second equation must be 3 times the first: $a = 6$ and $b = 24$. Therefore $a + b = 30$.

**Desmos 15-second method.** Graph `2x - 5y = 8`, then graph `6x - 15y = 24`. The second line sits exactly on top of the first, which confirms the multiple.

### Example 3: A determinant with two roots

*In the system $kx + 4y = 8$ and $x + ky = c$, $k$ and $c$ are constants. The system has no solution when $k = -2$. What is one possible value of $c$?*

**Algebraic method.** The lines are parallel when $k \cdot k - 4 \cdot 1 = 0$, so $k = 2$ or $k = -2$. For $k = -2$, the equations are $-2x + 4y = 8$, or $x - 2y = -4$, and $x - 2y = c$. These are parallel and distinct whenever $c \neq -4$. So any value except $-4$ works; for example, $c = 0$.

**Desmos 15-second method.** Graph `-2x + 4y = 8` and `x - 2y = c` with a slider for $c$. The lines are parallel for every $c$, and they coincide only when $c = -4$.

### Example 4: A combination without solving

*If $5x + 3y = 41$ and $3x + 5y = 39$, what is the value of $x + y$?*

**Algebraic method.** Add the equations: $8x + 8y = 80$, so $x + y = 10$. There is no need to find $x$ and $y$ separately.

**Desmos 15-second method.** Graph both equations and click the intersection, $(5.5, 4.5)$. The sum is $10$. This works, but the algebraic path takes only one line.

## Systems in Context

Word problems about systems usually involve two kinds of items and two totals. If a theater sold 320 tickets, some at 12 dollars and some at 8 dollars, for a total of 3,200 dollars, let $a$ be the number of adult tickets and $s$ the number of student tickets. Then $a + s = 320$ and $12a + 8s = 3{,}200$. Multiplying the first equation by 8 and subtracting gives $4a = 640$, so $a = 160$ and $s = 160$. Before answering, reread the question: it may ask for the number of student tickets, the revenue from one type, or the difference between the two counts.

When a question asks which system represents a situation, check each equation separately. One equation usually counts objects, and the other counts money, weight or time. A common wrong choice mixes the two, such as adding prices to quantities.

## Quick Reference

- Different slopes mean exactly one solution; equal slopes mean none or infinitely many.
- In standard form, compare $\frac{a}{d}$ with $\frac{b}{e}$ first, then with $\frac{c}{f}$.
- The lines are parallel or identical exactly when $ae - bd = 0$.
- Equal ratios for all three pairs of numbers mean the same line: infinitely many solutions.
- If the determinant is quadratic in the constant, check both roots against the constants.
- Add or subtract the equations to find combinations such as $x + y$ without solving.
- In word problems, one equation usually counts items and the other counts money or weight.
- Use a slider in Desmos to see the lines become parallel or coincide.
