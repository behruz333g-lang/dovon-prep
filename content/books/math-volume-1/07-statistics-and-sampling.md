Statistics questions on the Digital SAT® test judgment more than calculation. You will be asked how an outlier changes the mean and the median, which of two data sets has the larger standard deviation, what a margin of error allows you to say, and which conclusion a study actually supports. This chapter gives you a clear rule for each.

## Concept Blueprint: Center and Spread

**Measures of center** describe a typical value. **Measures of spread** describe how far the values are scattered.

| Measure | How to find it | Sensitive to outliers? |
| --- | --- | --- |
| Mean | Sum of the values divided by their number | Yes, strongly |
| Median | Middle value after sorting (average of the two middle values if the count is even) | Hardly |
| Mode | Most frequent value | No |
| Range | Greatest value minus least value | Yes, completely |
| Standard deviation | A typical distance of the values from the mean | Yes |

**Outliers.** An unusually large value pulls the mean up but barely moves the median. Removing that value lowers the mean and may leave the median unchanged. This is why median income is often reported instead of mean income.

**Standard deviation without calculation.** The test never asks you to compute a standard deviation by formula. It asks you to compare. A data set whose values cluster tightly around the mean has a small standard deviation; one whose values sit far from the mean has a large one. Two sets can have the same mean and the same range but different standard deviations, depending on how many values sit near the center.

## Exact Rules: Sampling, Margin of Error and Conclusions

**Random sampling** lets you generalize from a sample to the population it was drawn from, and only to that population. A random sample of 400 students at one high school supports conclusions about that school, not about all students in the country.

**Margin of error.** A survey result such as "62% of residents support the plan, with a margin of error of 4%" means the true population percentage is plausibly between 58% and 66%. The margin of error:

| Change | Effect on the margin of error |
| --- | --- |
| Larger sample (same method) | Smaller margin of error |
| Smaller sample | Larger margin of error |
| Greater variability in the population | Larger margin of error |

A margin of error describes the uncertainty of an estimate for the **population**. It does not say that any individual's value lies in that interval.

**Random assignment** allows a conclusion about cause and effect. If subjects are randomly assigned to a treatment group and a control group, and the treatment group does better, the treatment likely caused the difference.

| Study design | Can generalize to the population? | Can conclude cause? |
| --- | --- | --- |
| Random sample, random assignment | Yes | Yes |
| Random sample, no assignment (observational) | Yes | No |
| Volunteers, random assignment | Only to people like the volunteers | Yes |
| Volunteers, no assignment | No | No |

## Why Students Miss This: Exam Traps

**Trap 1: Generalizing beyond the sampled population.** A survey of randomly selected library visitors says nothing reliable about residents who never visit the library.

**Trap 2: Concluding cause from an observational study.** If students who sleep more earn higher grades, the study shows an association. Without random assignment, other factors may explain it.

**Trap 3: Applying a margin of error to individuals.** A mean height estimate of 170 centimeters with a margin of error of 3 centimeters does not mean most people are between 167 and 173 centimeters tall.

**Trap 4: Thinking the median must change.** Replacing the largest value with an even larger one changes the mean and the range but leaves the median unchanged.

## Worked Examples

### Example 1: The effect of an outlier

*The data set 12, 15, 15, 18, 20, 21, 80 lists the minutes seven students spent on a task. If the value 80 is removed, how do the mean and median change?*

**Algebraic method.** With 80, the mean is $\frac{181}{7} \approx 25.9$ and the median is 18. Without 80, the mean is $\frac{101}{6} \approx 16.8$, and the median is the average of 15 and 18, which is 16.5. The mean decreases by about 9; the median decreases by only 1.5.

**Desmos 15-second method.** Type `mean([12,15,15,18,20,21,80])` and `median([12,15,15,18,20,21,80])`, then repeat without 80. Desmos computes both statistics from a list.

### Example 2: Comparing standard deviations

*Data set A: 40, 50, 50, 50, 60. Data set B: 40, 40, 50, 60, 60. Which has the larger standard deviation?*

Both sets have a mean of 50 and a range of 20. In set A, three values equal the mean, so the typical distance from the mean is small. In set B, four values are 10 away from the mean. Set B has the larger standard deviation.

**Desmos 15-second method.** Type `stdev([40,50,50,50,60])` and `stdev([40,40,50,60,60])`. The second result is larger, which confirms the reasoning.

### Example 3: Interpreting a margin of error

*A random sample of 900 voters in a city found that 54% support a new transit line, with a margin of error of 3.3%. Which conclusion is best supported?*

The plausible range for the percentage of **all voters in the city** is 50.7% to 57.3%. The best-supported conclusion is that a majority of the city's voters plausibly supports the line. It would be wrong to say that exactly 54% support it, or to extend the result to another city.

### Example 4: Reading a study design

*A researcher randomly selected 200 adults from a town's voter list and randomly assigned half to walk 30 minutes a day for a month. The walkers reported better sleep than the others. What can be concluded?*

Random selection allows generalization to adults on the town's voter list; random assignment allows a cause-and-effect conclusion. So daily walking likely causes better reported sleep among adults on that list. It would go too far to claim the result for all adults everywhere.

## Sample Size Intuition

A larger sample narrows the margin of error, but it cannot fix a biased method. If a survey about public transit asks only people waiting at bus stops, even 10,000 responses will overstate support for buses. When a question asks how to improve a study, look first for a way to make the sample random, and only then for a way to make it larger.

## Quick Reference

- An outlier pulls the mean strongly and the median hardly at all.
- Standard deviation measures typical distance from the mean: tight clusters mean small spread.
- Random sampling supports generalizing to the population that was sampled, and no further.
- Random assignment supports cause-and-effect conclusions.
- A larger sample gives a smaller margin of error; greater variability gives a larger one.
- A margin of error describes a population estimate, not individuals.
- A biased sampling method cannot be fixed by making the sample larger.
- Use `mean()`, `median()` and `stdev()` on lists in Desmos to check calculations.
