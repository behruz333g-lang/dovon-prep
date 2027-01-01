This checkpoint pulls Volume I together. Real test questions rarely announce their topic: a question that looks like a word problem may really be a system, and a table of data may really be asking for a percent change. The skill this chapter builds is recognition, the ability to identify within a few seconds which tool a question needs. The drill set that follows mixes hard questions from every chapter of this volume.

## Concept Blueprint: A Recognition Map

Use the signals in the question, not its topic, to choose your first move.

| Signal in the question | Likely tool | Chapter |
| --- | --- | --- |
| "each," "per," "for every," a fixed fee | Linear model $y = mx + b$ | 2 |
| "no solution," "infinitely many," a constant $k$ in two equations | Ratio or determinant test | 3 |
| Two kinds of items and two totals | System of equations | 3 |
| $f(a)$, $f(x) = a$, a table of inputs and outputs | Function notation | 4 |
| "percent of," "increased by," successive changes | Multipliers | 5 |
| Two-way table, "given," "among," "of the" | Conditional probability with the right denominator | 6 |
| Scatterplot and a line, "predicted," "residual" | Line of best fit | 6 |
| "Mean," "median," an unusually large value | Center and outliers | 7 |
| "Random sample," "margin of error," "randomly assigned" | Study design rules | 7 |

## Exact Rules: A Strategy for Hard Questions

Hard questions in Module 2 are usually ordinary ideas combined in two or three steps. Four habits turn them into manageable work.

1. **Name the unknown.** Write down, in words, what the question asks for. If it asks for "the value of $3a - b$," write that before solving anything.
2. **Translate every sentence.** Each sentence in a word problem usually becomes one equation or one condition. Count the unknowns and the equations; if they match, the problem is solvable.
3. **Look for a shortcut combination.** If the question asks for a combination such as $x + y$, try adding or subtracting the equations before solving for each variable.
4. **Check with a second method.** After solving algebraically, confirm in Desmos, or substitute your answer back into the original conditions.

| Question type | Faster path | Why |
| --- | --- | --- |
| System with integer solutions | Elimination | One line of algebra |
| System with messy coefficients | Desmos intersection | Avoids arithmetic errors |
| Parameter question ($k$ for no solution) | Ratio test, then a slider check | The test is exact; the slider confirms |
| Percentage chain | Multiply the multipliers | One product |
| Statistics judgment | Reasoning, then Desmos `mean` or `stdev` | The reasoning is what is tested |

## Why Students Miss This: Exam Traps

**Trap 1: Solving the right problem, then answering the wrong quantity.** The most common lost point on hard questions comes after the mathematics is finished. Reread the last line.

**Trap 2: Using a formula from the wrong chapter.** A question about a table of growing values may look linear at a glance. Check differences and ratios before choosing a model.

**Trap 3: Ignoring a condition stated early.** Conditions such as "$k$ is a positive integer" or "$x > 0$" often eliminate one of two algebraic answers. Underline them.

**Trap 4: Trusting the first Desmos window.** An intersection may be off screen. Zoom out, or use a table, if the graph shows fewer solutions than you expect.

## Worked Examples

### Example 1: A word problem that is really a system

*A school bought 35 calculators, some basic at 14 dollars each and some graphing at 98 dollars each, for a total of 1,834 dollars. How many graphing calculators did it buy?*

**Algebraic method.** Let $b$ and $g$ be the numbers of each kind. Then $b + g = 35$ and $14b + 98g = 1{,}834$. Multiply the first equation by 14: $14b + 14g = 490$. Subtract: $84g = 1{,}344$, so $g = 16$. The school bought 16 graphing calculators, and $35 - 16 = 19$ basic ones.

**Desmos 15-second method.** Graph `x + y = 35` and `14x + 98y = 1834` and click the intersection, $(19, 16)$. The question asks for graphing calculators, the $y$-value, 16.

### Example 2: A percentage inside a function

*The value, in dollars, of a piece of equipment is modeled by $V(t) = 12{,}000(0.85)^t$, where $t$ is the number of years since purchase. By what percent does the value decrease each year, and what is the value after 2 years?*

**Algebraic method.** The multiplier 0.85 means the value keeps 85% each year, so it decreases by 15% per year. After 2 years, $V(2) = 12{,}000 \times 0.7225 = 8{,}670$ dollars.

**Desmos 15-second method.** Define `V(t) = 12000(0.85)^t` and type `V(2)` to get 8,670.

### Example 3: A parameter question with a condition

*In the system $ax + 6y = 10$ and $2x + ay = 5$, $a$ is a positive constant. For what value of $a$ does the system have infinitely many solutions?*

**Algebraic method.** The lines are parallel or identical when $a \cdot a - 6 \cdot 2 = 0$, so $a^2 = 12$ and $a = 2\sqrt{3}$, since $a > 0$. Check the constants: the ratio $\frac{a}{2} = \sqrt{3}$, while $\frac{10}{5} = 2$. These are not equal, so the lines are parallel and distinct: no value of $a$ gives infinitely many solutions, and $a = 2\sqrt{3}$ gives no solution. A question built this way tests whether you check the constants instead of stopping at the determinant.

**Desmos 15-second method.** Graph both equations with a slider for $a$. At $a \approx 3.46$, the lines run parallel and never meet.

### Example 4: Statistics judgment

*A data set of 25 home prices has a mean of 410,000 dollars and a median of 355,000 dollars. What does the difference suggest?*

A mean well above the median suggests a few very expensive homes pulling the mean upward; the distribution is skewed to the right. The median better describes a typical home in this set.

## How to Use the Drill Set

The drill set for this checkpoint is deliberately hard. For each question, first write which chapter's tool applies, then solve. If you miss a question, do not only read the explanation: return to the chapter it belongs to and rework that chapter's examples. Missed questions are logged in your [mistake bank](/mistake-bank), where you can retry them until they are mastered.

## Quick Reference

- Identify the tool from signals in the question, not from its apparent topic.
- Write down, in words, the quantity the question asks for.
- Each sentence of a word problem usually gives one equation or condition.
- Look for combinations of equations before solving for each variable.
- Check differences and ratios before choosing a linear or exponential model.
- Conditions such as "$a > 0$" or "integer" often choose between two answers.
- After the determinant test, always compare the constants.
- Confirm hard answers with a second method: Desmos or substitution.
