Data questions on the Digital SAT® rarely require long calculations. They test whether you can read a scatterplot or a table accurately, choose between a linear and an exponential model, interpret the numbers in a line of best fit, and compute a probability using the right group as the denominator. This chapter covers all four skills.

## Concept Blueprint: Reading Two-Variable Data

A **scatterplot** shows pairs of values as points. The **line of best fit** is the line that passes as close as possible to all the points; it lets you predict one value from the other.

| Pattern in the scatterplot | Type of association | Example |
| --- | --- | --- |
| Points rise from left to right | Positive | Study time and test score |
| Points fall from left to right | Negative | Car age and resale value |
| No clear direction | None | Shoe size and quiz score |
| Points bend upward more and more steeply | Exponential growth | Bacteria count over time |

An **association** is not proof of **causation**. A scatterplot can show that two quantities rise together, but only a randomized experiment can show that one causes the other. Chapter 7 returns to this point.

**Linear against exponential.** A linear model adds the same amount in each equal step; an exponential model multiplies by the same factor in each equal step.

| Input | Linear: add 6 | Exponential: multiply by 2 |
| --- | --- | --- |
| 0 | 3 | 3 |
| 1 | 9 | 6 |
| 2 | 15 | 12 |
| 3 | 21 | 24 |

To decide which model fits a table, check the differences and the ratios between consecutive outputs. Constant differences mean linear; constant ratios mean exponential.

## Exact Rules: Lines of Best Fit, Residuals and Probability

**Interpreting a line of best fit.** If the line $y = 2.4x + 31$ models the relationship between hours of practice $x$ and the number of free throws made out of 100, the slope says that each additional hour of practice is associated with about 2.4 more successful free throws, on average. The word "about" matters: the line describes a trend, not an exact rule for each player.

**Residuals.** A **residual** is the actual value minus the predicted value:

$$\text{residual} = y_{\text{actual}} - y_{\text{predicted}}$$

A positive residual means the point lies above the line; a negative residual means it lies below.

**Two-way tables and probability.** A two-way table counts people or objects by two categories. The probability of an event is the number of favorable outcomes divided by the number of possible outcomes. The crucial question is always: **out of which group?**

| | Plays an instrument | Does not | Total |
| --- | --- | --- | --- |
| Grade 11 | 42 | 78 | 120 |
| Grade 12 | 36 | 44 | 80 |
| Total | 78 | 122 | 200 |

- The probability that a randomly chosen student plays an instrument is $\frac{78}{200} = 0.39$.
- The probability that a randomly chosen **grade 12 student** plays an instrument is $\frac{36}{80} = 0.45$.
- The probability that a randomly chosen **instrument player** is in grade 12 is $\frac{36}{78} \approx 0.46$.

The last two use the same numerator but different denominators. The phrase after "given," "of the," or "among" names the denominator.

## Why Students Miss This: Exam Traps

**Trap 1: Reading the wrong denominator.** "Of the students in grade 12, what fraction play an instrument?" divides by 80, not by 200 and not by 78.

**Trap 2: Treating the line as exact.** A line of best fit predicts; it does not describe every point. A question asking for the "predicted" value wants the value on the line, not a data point.

**Trap 3: Reversing the residual.** Residual means actual minus predicted. A point 5 units below the line has a residual of $-5$.

**Trap 4: Calling constant ratios linear.** Values of 100, 80, 64, 51.2 fall by 20% each step. The differences shrink, so the model is exponential decay, not linear.

## Worked Examples

### Example 1: Interpreting a slope

*A line of best fit for the price $p$, in thousands of dollars, of used cars of one model and their age $a$, in years, is $p = 24.5 - 1.8a$. What does 1.8 represent?*

The slope is $-1.8$. For each additional year of age, the predicted price decreases by about 1.8 thousand dollars, that is, about 1,800 dollars. The number 24.5 is the predicted price of a new car (age 0), in thousands of dollars.

**Desmos 15-second method.** Graph `y = 24.5 - 1.8x` and compare $x = 3$ with $x = 4$: the value drops from 19.1 to 17.3, a decrease of 1.8.

### Example 2: A residual

*Using the model $p = 24.5 - 1.8a$, a 5-year-old car sold for 17,200 dollars. What is the residual, in thousands of dollars?*

**Algebraic method.** The predicted price is $24.5 - 1.8(5) = 15.5$. The residual is $17.2 - 15.5 = 1.7$ thousand dollars. The car sold for more than the model predicted, so its point lies above the line.

**Desmos 15-second method.** Type `17.2 - (24.5 - 1.8*5)` to get 1.7.

### Example 3: Choosing a model from a table

*A table gives $f(0) = 500$, $f(2) = 405$, $f(4) = 328.05$. Which kind of function best fits the data?*

**Algebraic method.** The differences are $-95$ and $-76.95$, which are not constant. The ratios are $\frac{405}{500} = 0.81$ and $\frac{328.05}{405} = 0.81$, which are constant. So the function is exponential: it is multiplied by 0.81 every 2 units, or by 0.9 each unit.

**Desmos 15-second method.** Enter the table and type `y_1 ~ a b^{x_1}`. Desmos reports $a = 500$ and $b = 0.9$.

### Example 4: Conditional probability

*Using the table of grades and instruments, if a student who does not play an instrument is chosen at random, what is the probability that the student is in grade 11?*

**Algebraic method.** The group is the 122 students who do not play an instrument. Of them, 78 are in grade 11, so the probability is $\frac{78}{122} = \frac{39}{61} \approx 0.64$.

**Desmos 15-second method.** Type `78/122` to get about 0.639. The decisive work here is choosing the group; the calculator only divides.

## Data Tables and Predictions

Questions sometimes ask whether a prediction is reasonable. A line of best fit built from cars between 1 and 10 years old should not be trusted for a 30-year-old car: the model predicts a negative price, $24.5 - 1.8(30) = -29.5$, which is impossible. Predictions outside the range of the data are called **extrapolations**, and the test expects you to treat them with caution.

## Quick Reference

- Rising points mean a positive association; falling points mean a negative one.
- Association is not causation; only randomized experiments show cause.
- Constant differences mean linear; constant ratios mean exponential.
- The slope of a best-fit line is an average change per unit, described with "about."
- Residual = actual value minus predicted value.
- In a probability question, the group named after "of," "among," or "given" is the denominator.
- Use `y_1 ~ m x_1 + b` or `y_1 ~ a b^{x_1}` in Desmos to fit a table.
- Be cautious with predictions far outside the range of the data.
