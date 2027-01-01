The Digital SAT® Math section rewards a specific kind of student: one who knows exactly how the test is built, moves through it at a steady pace, and reaches for the built-in Desmos graphing calculator at the right moments rather than for every question. This opening chapter gives you that system. Every later chapter in this volume assumes you have it.

## Concept Blueprint: How the Math Section Is Built

The Math section has two modules. Each module contains 22 questions and lasts 35 minutes, so you have 70 minutes for 44 questions in total, or a little over 95 seconds per question on average. A small number of questions in each module are unscored pretest questions, but they look exactly like scored ones, so you must treat every question as if it counts.

The test is **multistage adaptive**. Module 1 contains a broad mix of easy, medium and hard questions. Your performance on Module 1 decides which version of Module 2 you receive:

| Module 2 version | Who receives it | What it contains | Score range it allows |
| --- | --- | --- | --- |
| Harder Module 2 | Students who do well on Module 1 | Mostly medium and hard questions, several multi-step | The full range, up to 800 |
| Easier Module 2 | Students who miss many Module 1 questions | Mostly easy and medium questions | A capped range, well below 800 |

The consequence is simple but easy to forget: **Module 1 accuracy is the gateway to a high score.** A careless error on an easy Module 1 question can cost far more than a hard question you miss in Module 2, because a weaker Module 1 can route you to the easier second module, where even a perfect performance cannot reach the top of the scale.

About three quarters of the questions are multiple choice with four options. The rest are **student-produced responses** (SPR, often called grid-ins), where you type your own answer. You may enter a fraction such as `7/2` or a decimal such as `3.5`, but never a mixed number such as `3 1/2`. Chapter 8 of Volume II covers the exact entry rules.

The four content domains appear in roughly these proportions:

| Domain | Share of the section | Core topics |
| --- | --- | --- |
| Algebra | About 35% | Linear equations, inequalities, functions, systems |
| Advanced Math | About 35% | Quadratics, polynomials, exponentials, nonlinear functions |
| Problem-Solving and Data Analysis | About 15% | Ratios, percentages, statistics, probability |
| Geometry and Trigonometry | About 15% | Area, volume, triangles, circles, trigonometry |

A reference sheet with common area and volume formulas and the special right triangles is available during the test. You should still memorize those formulas, because opening the sheet costs time, but it is a useful check when you are unsure.

## Exact Rules: Pacing and the Two-Pass Method

Average time per question is a misleading guide, because questions are not equally hard. The strongest pacing plan uses two passes through each module.

**Pass 1 (about 24 minutes).** Work through the module in order. Answer every question you can solve with confidence in under two minutes. When a question looks long or unfamiliar, choose your best guess, mark it for review with the flag, and move on. There is no penalty for wrong answers, so never leave a question blank.

**Pass 2 (about 11 minutes).** Return to the flagged questions. With the pressure of unanswered questions gone, you will often see a path that was invisible the first time.

Two further rules protect your score:

1. **Reread the last line of the question before you answer.** Many wrong answers come from solving for $x$ when the question asked for $2x + 1$, or for the width when it asked for the area.
2. **Check the units and the form of the answer.** If the question asks for a percentage and you found a decimal, convert it. If it asks for the number of minutes and your model used hours, convert it.

## The Desmos Blueprint: Six Moves Worth Mastering

Desmos is not a crutch; it is a second method that lets you confirm algebra or skip it entirely. These six moves cover most of the situations where it saves real time.

| Move | What you type | When it helps |
| --- | --- | --- |
| Graph both sides | `y = 3x - 7` and `y = 11` | Solving any equation in one variable: read the $x$-value of the intersection |
| Intersections | Two equations, then click the crossing point | Solving a system of two equations |
| Sliders | Type a letter such as `k` in an equation, then accept the slider | Seeing how a constant changes the number of solutions |
| Regression | Enter a table, then `y_1 ~ m x_1 + b` | Finding a line or exponential curve of best fit from data |
| Domain restriction | `y = x^2 - 4 {x > 0}` | Keeping only solutions in the allowed range |
| Equivalence check | Graph two expressions as `y = ...` | If the graphs coincide everywhere, the expressions are equivalent |

> **Desmos tip:** When you graph both sides of an equation, the solutions are the $x$-coordinates of the intersection points, not the $y$-coordinates. Students who read the wrong coordinate lose points on questions they have actually solved.

Desmos is fastest for systems, quadratics, equations with several solutions, and questions that ask how many solutions exist. Algebra is usually faster for short linear equations, percentages, and questions whose answer is an expression rather than a number.

## Why Students Miss This: Exam Traps

**Trap 1: Treating Module 1 as a warm-up.** Students who rush easy Module 1 questions to save time for later often make small errors that send them to the easier Module 2. Slow down slightly in Module 1; accuracy there is worth more than speed.

**Trap 2: Answering the wrong quantity.** The test frequently asks for an expression built from the variable, such as $x - 3$ or the value of $3x$, rather than for $x$ itself. One of the wrong choices will always be the value of $x$.

**Trap 3: Reading the wrong coordinate in Desmos.** When you solve an equation by graphing, the answer is the $x$-value of the intersection. When you solve a system, the question may ask for either coordinate, or for their sum.

**Trap 4: Spending four minutes on one question.** A single hard question is worth the same as an easy one. If you are not making progress after about two minutes, guess, flag, and return later.

## Worked Examples

### Example 1: Solving an equation two ways

*If $5(x - 2) + 3 = 2x + 17$, what is the value of $x - 4$?*

**Algebraic method.** Distribute: $5x - 10 + 3 = 2x + 17$, so $5x - 7 = 2x + 17$. Subtract $2x$ and add 7: $3x = 24$, so $x = 8$. The question asks for $x - 4$, which is $4$.

**Desmos 15-second method.** Type `y = 5(x - 2) + 3` and `y = 2x + 17`. The lines cross at $(8, 33)$. The $x$-value is 8, so $x - 4 = 4$. Notice that 33 is the height of the crossing point and is not the answer to anything in the question.

### Example 2: Counting solutions with a slider

*For what value of $k$ does the equation $x^2 - 6x + k = 0$ have exactly one real solution?*

**Algebraic method.** A quadratic has exactly one real solution when its discriminant is zero: $(-6)^2 - 4(1)(k) = 0$, so $36 - 4k = 0$ and $k = 9$.

**Desmos 15-second method.** Type `y = x^2 - 6x + k` and accept the slider for $k$. Drag the slider until the vertex of the parabola just touches the $x$-axis. This happens at $k = 9$, where the parabola touches the axis at one point, $x = 3$.

### Example 3: Regression from a table

*A table shows the pairs $(1, 7)$, $(2, 10)$, $(3, 13)$ and $(4, 16)$. Which equation models the data?*

**Algebraic method.** Each increase of 1 in $x$ raises $y$ by 3, so the slope is 3. When $x = 1$, $y = 7$, so $7 = 3(1) + b$ and $b = 4$. The model is $y = 3x + 4$.

**Desmos 15-second method.** Create a table with the four pairs, then type `y_1 ~ m x_1 + b`. Desmos reports $m = 3$ and $b = 4$, with $r^2 = 1$, which confirms that the fit is exact.

### Example 4: A domain restriction

*A rectangle has length $x + 3$ and width $x - 2$, and its area is 24. What is the value of $x$?*

**Algebraic method.** $(x + 3)(x - 2) = 24$ gives $x^2 + x - 6 = 24$, or $x^2 + x - 30 = 0$, which factors as $(x + 6)(x - 5) = 0$. So $x = -6$ or $x = 5$. A width of $-6 - 2 = -8$ is impossible, so $x = 5$.

**Desmos 15-second method.** Graph `y = (x + 3)(x - 2) {x > 2}` and `y = 24`. The restriction $x > 2$ keeps the width positive, so only one intersection remains, at $x = 5$.

## Building the Habit

Practice each Desmos move on easy questions first, when you already know the answer, so that the keystrokes become automatic. On test day, you want to think about the mathematics, not about where the slider button is. Use the drill set at the end of this chapter to practice choosing, question by question, between the algebraic path and the Desmos path, and notice which one you finish first.

## Quick Reference

- Two modules of 22 questions, 35 minutes each: about 95 seconds per question on average.
- Module 1 accuracy decides whether you can reach the top of the scale; do not rush it.
- Use two passes: answer what you can, flag the rest, and never leave a blank.
- Reread the last line of every question to confirm which quantity it asks for.
- Graph both sides of an equation in Desmos and read the $x$-value of the intersection.
- Use a slider to see how a constant changes the number of solutions.
- Use `y_1 ~ m x_1 + b` to fit a line to a table.
- Add a restriction such as `{x > 0}` to discard solutions that make no sense.
- Grid-ins accept fractions and decimals, never mixed numbers.
