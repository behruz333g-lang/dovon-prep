Function notation is a compact language, and the Digital SAT® uses it to test whether you can read that language precisely. A question may give you a table, a graph or a formula and ask for $f(3)$, for the value of $x$ that makes $f(x) = 10$, or for the equation of a graph after it has been shifted. This chapter covers the notation, the ways a linear function can be described, and the transformations that move a graph.

## Concept Blueprint: Four Ways to Describe a Linear Function

A linear function changes by the same amount for every equal step in its input. The test describes such a function in four interchangeable ways:

| Description | Example | How to find the slope | How to find $f(0)$ |
| --- | --- | --- | --- |
| Formula | $f(x) = -2x + 9$ | Coefficient of $x$: $-2$ | Constant term: 9 |
| Table | $x$: 1, 3, 5; $f(x)$: 7, 3, $-1$ | $\frac{3 - 7}{3 - 1} = -2$ | Step back from $x = 1$: $7 + 2 = 9$ |
| Graph | A line through $(0, 9)$ and $(4.5, 0)$ | Rise over run: $\frac{-9}{4.5} = -2$ | Where the line crosses the $y$-axis |
| Words | Starts at 9 and falls 2 per unit | "falls 2 per unit": $-2$ | "starts at 9" |

Being able to move between these descriptions is the core skill. When a question gives a table, compute the slope from any two rows, then use one row to find the intercept.

**Notation.** The expression $f(3)$ means the output when the input is 3. The equation $f(x) = 3$ asks for the input that produces an output of 3. These are different questions, and one of the wrong answers will usually answer the other.

## Exact Rules: Evaluating and Transforming

**Evaluating.** To find $f(a)$, replace every $x$ in the formula with $a$, in parentheses. For $f(x) = 4x - 7$, we get $f(-2) = 4(-2) - 7 = -15$, and $f(x + 1) = 4(x + 1) - 7 = 4x - 3$.

**Composition.** The notation $f(g(x))$ means "apply $g$ first, then $f$." If $g(x) = x + 5$ and $f(x) = 3x$, then $f(g(2)) = f(7) = 21$, while $g(f(2)) = g(6) = 11$. Order matters.

**Transformations.** Changing a formula moves its graph in predictable ways:

| New function | Effect on the graph of $y = f(x)$ |
| --- | --- |
| $f(x) + k$ | Shift up $k$ units (down if $k < 0$) |
| $f(x - h)$ | Shift right $h$ units |
| $f(x + h)$ | Shift left $h$ units |
| $-f(x)$ | Reflect across the $x$-axis |
| $f(-x)$ | Reflect across the $y$-axis |
| $a \cdot f(x)$ | Stretch vertically by a factor of $a$ |

The horizontal shifts are the ones students reverse. The graph of $f(x - 3)$ moves to the **right** by 3, because the new function reaches each old output when $x$ is 3 larger.

For a linear function, a horizontal shift and a vertical shift can look identical. Shifting $y = 2x$ right by 1 gives $y = 2(x - 1) = 2x - 2$, which is also $y = 2x$ shifted down by 2.

## Why Students Miss This: Exam Traps

**Trap 1: Confusing $f(3)$ with $f(x) = 3$.** The first is an output; the second asks for an input. Reread the question before calculating.

**Trap 2: Reversing horizontal shifts.** $f(x + 4)$ moves the graph left, not right. Test one point if you are unsure: the old point at $x = 0$ moves to $x = -4$.

**Trap 3: Substituting without parentheses.** Evaluating $f(x) = 5 - 2x$ at $x + 3$ gives $5 - 2(x + 3) = -2x - 1$. Writing $5 - 2x + 3$ instead loses the distribution.

**Trap 4: Computing composition in the wrong order.** In $f(g(x))$, the inside function acts first. If you compute the outside function first, you will usually land on a wrong choice the test has prepared for you.

## Worked Examples

### Example 1: From a table to a formula

*The table shows values of the linear function $f$: $f(2) = 11$, $f(5) = 20$, $f(9) = 32$. What is $f(0)$?*

**Algebraic method.** The slope is $\frac{20 - 11}{5 - 2} = 3$. Going from $x = 2$ back to $x = 0$ decreases the output by $2 \times 3 = 6$, so $f(0) = 11 - 6 = 5$. The formula is $f(x) = 3x + 5$; check: $f(9) = 27 + 5 = 32$.

**Desmos 15-second method.** Enter the three points in a table and type `y_1 ~ m x_1 + b`. Desmos gives $m = 3$ and $b = 5$.

### Example 2: Solving $f(x) = k$

*If $f(x) = \frac{3}{4}x - 6$, for what value of $x$ does $f(x) = 9$?*

**Algebraic method.** $\frac{3}{4}x - 6 = 9$, so $\frac{3}{4}x = 15$ and $x = 20$. A trap answer is $f(9) = \frac{3}{4}(9) - 6 = 0.75$, which answers the wrong question.

**Desmos 15-second method.** Graph `y = (3/4)x - 6` and `y = 9`. They meet at $x = 20$.

### Example 3: A shifted graph

*The graph of $y = f(x)$ is a line with slope 2 that passes through $(1, 4)$. The graph of $y = g(x)$ is the graph of $f$ shifted 3 units left and 5 units down. What is $g(0)$?*

**Algebraic method.** The line is $f(x) = 2x + 2$. Then $g(x) = f(x + 3) - 5 = 2(x + 3) + 2 - 5 = 2x + 3$, so $g(0) = 3$.

**Desmos 15-second method.** Define `f(x) = 2x + 2` and `g(x) = f(x + 3) - 5`, then type `g(0)`. Desmos returns 3. Defining functions by name in Desmos lets you test any transformation exactly as written.

### Example 4: Composition

*If $f(x) = 2x - 1$ and $g(x) = x^2 + 1$, what is $f(g(3))$?*

**Algebraic method.** First $g(3) = 9 + 1 = 10$, then $f(10) = 20 - 1 = 19$. The reversed order gives $g(f(3)) = g(5) = 26$, a likely wrong choice.

**Desmos 15-second method.** Define both functions and type `f(g(3))`. Desmos evaluates the composition in the correct order.

## Interpreting Functions in Context

Functions often model real quantities. If $h(t) = 1{,}200 - 40t$ gives the altitude, in meters, of a descending hot-air balloon $t$ minutes after it begins descending, then $h(10) = 800$ means the balloon is 800 meters high after 10 minutes, and the solution of $h(t) = 0$, $t = 30$, is the moment it lands. A question asking when the balloon is at 400 meters is asking you to solve $h(t) = 400$, which gives $t = 20$.

When two functions describe two situations, such as the balances of two savings accounts over time, the question "When are the balances equal?" means "For what input are the outputs equal?" Set the formulas equal and solve, or graph both and read the $x$-coordinate of the intersection.

## Quick Reference

- $f(a)$ is an output; $f(x) = a$ asks for the input that gives output $a$.
- Slope from a table: difference in outputs divided by difference in inputs.
- Substitute with parentheses: $f(x + 2)$ means replace every $x$ with $(x + 2)$.
- In $f(g(x))$, apply $g$ first, then $f$.
- $f(x - h)$ moves the graph right; $f(x + h)$ moves it left.
- $f(x) + k$ moves the graph up; $-f(x)$ reflects it across the $x$-axis.
- Define functions by name in Desmos to evaluate transformations exactly.
- In context, "when" questions ask for the input; "how much" questions ask for the output.
