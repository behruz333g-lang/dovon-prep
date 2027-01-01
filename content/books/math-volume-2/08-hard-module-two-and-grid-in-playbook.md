The last questions of a harder Module 2 are where scores of 750 and above are decided. They are rarely about unfamiliar topics. Instead, they combine two or three familiar ideas, hide a condition in the wording, or ask for an answer you must type yourself. This chapter is a playbook for those questions: the exact rules for student-produced responses, the common shapes of hybrid problems, and a decision procedure for choosing Desmos or algebra under time pressure.

## Concept Blueprint: What Makes a Question Hard

Hard questions usually add difficulty in one of four ways:

| Source of difficulty | Example | Counter-move |
| --- | --- | --- |
| An extra step | Solve for $x$, then find $f(x + 1)$ | Write the target quantity first |
| A hidden condition | "$k$ is a positive integer" selects one of two roots | Underline every condition |
| An abstract setup | Constants $a$, $b$, $c$ instead of numbers | Substitute simple numbers to test choices |
| A combined topic | A circle equation with a tangent line from a system | Split into the chapters it draws on |

## Exact Rules: Entering Student-Produced Responses

Student-produced response (SPR) questions have no answer choices. The entry rules are exact, and breaking them loses the point even when the mathematics is right.

| Rule | Correct | Not accepted |
| --- | --- | --- |
| A positive answer may use up to 5 characters; a negative answer up to 6, including the minus sign | `-3.25` | — |
| Fractions are allowed if they fit | `7/2` | `3 1/2` (mixed numbers are never accepted) |
| A fraction that does not fit must become a decimal | `0.6666` or `.6667` for $\frac{2}{3}$ | `0.66`, `.67` (not enough digits) |
| A repeating or long decimal must fill the available spaces, truncated or rounded | `.4285` or `.4286` for $\frac{3}{7}$ | `0.43` |
| No units, percent signs, dollar signs or commas | `1200` | `1,200` |
| If several answers are correct, enter any one | — | — |

A fraction need not be reduced if it fits: `6/8` is accepted. A leading zero is optional: `.75` and `0.75` are both accepted.

**Before typing, reread the question.** SPR questions often ask for a quantity derived from the variable, such as "the value of $2x$" or "the number of minutes."

## The Decision Procedure: Desmos or Algebra?

Spend the first ten seconds deciding, not calculating.

| If the question... | First choice | Reason |
| --- | --- | --- |
| Gives two equations and asks for a point or a count of solutions | Desmos | Intersections are exact and fast |
| Asks for a constant that gives one, none or infinitely many solutions | Algebra (discriminant or ratio test), then a slider check | The condition is exact; the slider confirms it |
| Asks for an expression in terms of other variables | Algebra | Desmos cannot manipulate symbols |
| Asks for a numerical value of a messy expression | Desmos | Avoids arithmetic slips |
| Gives answer choices that are expressions | Test a number in each choice | Substitution beats rearranging |

## Why Students Miss This: Exam Traps

**Trap 1: A correct value in the wrong format.** Entering `0.67` for $\frac{2}{3}$ or `3 1/2` for $\frac{7}{2}$ turns a correct solution into a lost point.

**Trap 2: Keeping both roots.** When a hard question leads to a quadratic, one root is often ruled out by a condition stated early: a positive length, an integer count, a value less than some bound.

**Trap 3: Solving for the variable, not the target.** The question asks for $a + b$, the area, or the value of the function at some point; the variable is only a step.

**Trap 4: Rushing the last questions.** The final questions of Module 2 are not necessarily the hardest, and some are quick. Leave time to read all of them.

## Worked Examples

### Example 1: A hybrid of a system and a discriminant

*The graphs of $y = x^2 + 2x + c$ and $y = 4x - 1$ intersect at exactly one point. What is the $y$-coordinate of that point?*

**Algebraic method.** Set them equal: $x^2 - 2x + (c + 1) = 0$. One solution requires $D = 4 - 4(c + 1) = 0$, so $c = 0$. Then $x^2 - 2x + 1 = 0$ gives $x = 1$, and $y = 4(1) - 1 = 3$. The answer to enter is `3`.

**Desmos 15-second method.** Graph `y = x^2 + 2x + c` with a slider and `y = 4x - 1`. At $c = 0$ the line is tangent at $(1, 3)$.

### Example 2: A fraction that does not fit

*What is the positive solution of $9x^2 - 3x - 2 = 0$?*

**Algebraic method.** Factor: $(3x - 2)(3x + 1) = 0$, so $x = \frac{2}{3}$ or $x = -\frac{1}{3}$. The positive solution is $\frac{2}{3}$, which fits as `2/3`. If you prefer a decimal, `.6666`, `.6667`, `0.666` and `0.667` are all accepted, but `0.67` is not.

**Desmos 15-second method.** Graph `y = 9x^2 - 3x - 2` and click the positive zero, shown as $0.667$. Enter it as the fraction `2/3` to avoid rounding questions entirely.

### Example 3: Testing a simple number

*If $\frac{a}{b} = 4$ and $b \neq 0$, what is the value of $\frac{a + 2b}{a - b}$?*

**Algebraic method.** Let $a = 4b$: $\frac{4b + 2b}{4b - b} = \frac{6b}{3b} = 2$.

**Substitution method.** Choose $b = 1$ and $a = 4$: $\frac{4 + 2}{4 - 1} = 2$. The answer is 2 regardless of the choice of $b$.

### Example 4: A hidden condition

*A rectangle's length is 3 more than twice its width, and its area is 90 square units. What is its perimeter?*

**Algebraic method.** $w(2w + 3) = 90$, so $2w^2 + 3w - 90 = 0$, which factors as $(2w + 15)(w - 6) = 0$. A width must be positive, so $w = 6$, the length is 15, and the perimeter is $2(6 + 15) = 42$.

**Desmos 15-second method.** Graph `y = x(2x + 3) {x > 0}` and `y = 90`. They meet at $x = 6$.

## A Final Routine for Module 2

In the last five minutes, do three things. First, make sure every question has an answer, because blanks earn nothing. Second, revisit flagged SPR answers and check their format against the table above. Third, if time remains, recheck the questions where you chose between two roots.

## Quick Reference

- Hard questions add a step, a hidden condition, an abstract setup or a combination of topics.
- SPR entries: at most 5 characters (6 with a minus sign), no mixed numbers, no symbols.
- A fraction that does not fit becomes a decimal that fills every available space.
- For $\frac{2}{3}$, enter `2/3`, `.6666`, `.6667`, `0.666` or `0.667`, never `0.67`.
- Use Desmos for intersections and messy values; use algebra for symbolic answers.
- Test a simple number when the choices are expressions.
- Underline conditions such as "positive," "integer" and "less than."
- In the last minutes, fill every blank and recheck answer formats.
