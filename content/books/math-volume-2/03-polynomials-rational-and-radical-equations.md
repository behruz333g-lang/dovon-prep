Polynomials, rational expressions and radical equations make up the algebraic core of the hardest Advanced Math questions. The Digital SAT® tests whether you can factor and rewrite expressions, connect a polynomial's factors to its zeros, use the remainder theorem, and, above all, reject the extraneous solutions that appear when you clear a denominator or square a radical. This chapter covers each of those skills.

## Concept Blueprint: Factors, Zeros and Remainders

For any polynomial $p(x)$, three statements are equivalent:

| Statement | Example with $p(x) = x^3 - 2x^2 - 5x + 6$ |
| --- | --- |
| $p(a) = 0$ | $p(1) = 1 - 2 - 5 + 6 = 0$ |
| $x - a$ is a factor of $p(x)$ | $x - 1$ is a factor |
| The graph of $y = p(x)$ crosses or touches the $x$-axis at $x = a$ | The graph passes through $(1, 0)$ |

**The remainder theorem.** When $p(x)$ is divided by $x - a$, the remainder is $p(a)$. So the remainder when $p(x) = x^3 - 2x^2 - 5x + 6$ is divided by $x - 2$ is $p(2) = 8 - 8 - 10 + 6 = -4$. No long division is needed.

**Multiplicity.** A factor that appears twice, as in $(x - 3)^2$, gives a zero where the graph touches the axis and turns back. A factor that appears once gives a zero where the graph crosses.

## Exact Rules: Rewriting Expressions

These identities appear constantly in equivalent-expression questions:

| Identity | Example |
| --- | --- |
| $a^2 - b^2 = (a - b)(a + b)$ | $9x^2 - 16 = (3x - 4)(3x + 4)$ |
| $(a + b)^2 = a^2 + 2ab + b^2$ | $(x + 5)^2 = x^2 + 10x + 25$ |
| $(a - b)^2 = a^2 - 2ab + b^2$ | $(2x - 3)^2 = 4x^2 - 12x + 9$ |
| $x^{m} \cdot x^{n} = x^{m + n}$ | $x^3 \cdot x^4 = x^7$ |
| $x^{\frac{m}{n}} = \sqrt[n]{x^m}$ | $8^{\frac{2}{3}} = (\sqrt[3]{8})^2 = 4$ |

**Rational expressions.** Factor the numerator and the denominator, then cancel common factors, remembering that the original expression is undefined wherever its original denominator is zero:

$$\frac{x^2 - 9}{x^2 + 5x + 6} = \frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \frac{x - 3}{x + 2}, \quad x \neq -3, -2$$

To add rational expressions, use a common denominator:

$$\frac{3}{x - 2} + \frac{5}{x + 1} = \frac{3(x + 1) + 5(x - 2)}{(x - 2)(x + 1)} = \frac{8x - 7}{(x - 2)(x + 1)}$$

**Solving rational equations.** Multiply both sides by the common denominator, solve the resulting polynomial equation, then **reject any solution that makes an original denominator zero.**

**Solving radical equations.** Isolate the radical, square both sides, solve, then **substitute every solution into the original equation.** Squaring can turn a false statement into a true one, because $(-3)^2 = 3^2$.

## Why Students Miss This: Exam Traps

**Trap 1: Keeping an extraneous solution.** In $\sqrt{x + 7} = x - 5$, squaring gives $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$ and $x = 9$ or $x = 2$. But $x = 2$ gives $\sqrt{9} = -3$, which is false. Only $x = 9$ works, and the wrong choice $2$ will be waiting.

**Trap 2: Canceling terms instead of factors.** In $\frac{x + 6}{x + 2}$, the $x$ terms cannot be canceled, because they are added, not multiplied.

**Trap 3: Missing a restriction.** A solution that makes a denominator zero must be rejected even if it satisfies the simplified equation.

**Trap 4: Confusing the zero and the factor.** The zero $x = -\frac{2}{3}$ corresponds to the factor $3x + 2$, not $x - \frac{2}{3}$.

## Worked Examples

### Example 1: The remainder theorem

*When $p(x) = 2x^3 + kx^2 - 7x + 4$ is divided by $x - 2$, the remainder is 10. What is the value of $k$?*

**Algebraic method.** The remainder is $p(2) = 16 + 4k - 14 + 4 = 4k + 6$. Setting $4k + 6 = 10$ gives $k = 1$.

**Desmos 15-second method.** Define `p(x) = 2x^3 + kx^2 - 7x + 4` with a slider, type `p(2)`, and move the slider until the value is 10, at $k = 1$.

### Example 2: A rational equation with a trap

*What is the solution of $\frac{x}{x - 3} = \frac{3}{x - 3} + 2$?*

**Algebraic method.** Multiply by $x - 3$: $x = 3 + 2(x - 3)$, so $x = 2x - 3$ and $x = 3$. But $x = 3$ makes the original denominators zero, so it must be rejected. The equation has **no solution**.

**Desmos 15-second method.** Graph `y = x/(x - 3)` and `y = 3/(x - 3) + 2`. The graphs coincide except at $x = 3$, where both are undefined, so they never meet at a valid point.

### Example 3: A radical equation

*What is the solution set of $\sqrt{2x + 11} = x + 2$?*

**Algebraic method.** Square: $2x + 11 = x^2 + 4x + 4$, so $x^2 + 2x - 7 = 0$ and $x = -1 \pm 2\sqrt{2}$. Check the right side: it must be nonnegative. For $x = -1 + 2\sqrt{2} \approx 1.83$, $x + 2 > 0$, so it works. For $x = -1 - 2\sqrt{2} \approx -3.83$, $x + 2 < 0$, so it is extraneous. The solution is $x = -1 + 2\sqrt{2}$.

**Desmos 15-second method.** Graph `y = sqrt(2x + 11)` and `y = x + 2`. They meet at only one point, near $x = 1.83$.

### Example 4: Equivalent expressions

*Which expression is equivalent to $\frac{4x^2 - 25}{2x + 5}$ for $x \neq -\frac{5}{2}$?*

**Algebraic method.** The numerator is a difference of squares: $(2x - 5)(2x + 5)$. Canceling gives $2x - 5$.

**Desmos 15-second method.** Graph `y = (4x^2 - 25)/(2x + 5)` and `y = 2x - 5`. The graphs coincide, apart from a hole at $x = -2.5$.

## Polynomial Graphs

Questions sometimes give a graph and ask which polynomial could produce it. Read the $x$-intercepts to find the factors, check whether the graph crosses or touches at each intercept to find multiplicities, and use the end behavior: a polynomial with a positive leading coefficient and odd degree falls to the left and rises to the right. Finally, use the $y$-intercept to check the constant term.

## One More Pattern: Hidden Factoring

Some questions disguise a quadratic inside a larger expression. The equation $x^4 - 13x^2 + 36 = 0$ looks like a fourth-degree polynomial, but substituting $u = x^2$ turns it into $u^2 - 13u + 36 = 0$, which factors as $(u - 4)(u - 9) = 0$. So $x^2 = 4$ or $x^2 = 9$, and the equation has four real solutions: $-3$, $-2$, $2$ and $3$. The same idea works for expressions such as $(x + 1)^2 - 5(x + 1) + 6$: let $u = x + 1$, factor $u^2 - 5u + 6 = (u - 2)(u - 3)$, then substitute back to get $(x - 1)(x - 2)$.

Questions about equivalent expressions also reward this habit. When the choices look very different from the given expression, test one value of $x$ in the given expression and in each choice. Avoid $x = 0$ and $x = 1$, which make many wrong choices agree by accident; $x = 2$ or $x = 3$ is usually safer.

## Quick Reference

- $p(a) = 0$ exactly when $x - a$ is a factor and the graph meets the $x$-axis at $a$.
- The remainder of $p(x) \div (x - a)$ is $p(a)$.
- A squared factor gives a zero where the graph touches the axis and turns.
- Cancel common factors, never common terms.
- After clearing denominators, reject any solution that makes an original denominator zero.
- After squaring a radical equation, substitute every solution back into the original.
- The zero $x = -\frac{2}{3}$ comes from the factor $3x + 2$.
- Graph both sides in Desmos to reveal extraneous solutions at once.
