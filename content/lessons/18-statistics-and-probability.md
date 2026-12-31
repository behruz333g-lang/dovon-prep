---
title: Statistics and Probability: What Changes and What Does Not
track: sat_math
section: math
domain: Problem-Solving and Data Analysis
summary: Mean or median, spread, margin of error and the denominator of a conditional probability: ideas that need more understanding than calculation.
---
## Understanding before arithmetic

Few statistics questions on the SAT involve heavy calculation. They ask what will happen to a measure if one value changes, which data set is more spread out, or what a survey allows us to say. A student who only knows the formulas may compute for two minutes, while a student who understands the ideas answers at once.

## Mean and median

The **mean** is the sum of the values divided by how many there are. The **median** is the middle value when they are written in order. If there is an even number of values, the median is the mean of the two in the middle.

The mean uses the size of every value. The median uses only their order. That single difference explains almost every question on the topic.

:::example One value changes
*Seven employees earn 40, 42, 45, 46, 48, 50 and 51 thousand dollars. The highest salary is changed from 51 to 191 thousand. What happens to the mean and the median?*

The total rises by 140 thousand, so the mean rises by $\frac{140}{7} = 20$ thousand. The middle value is still 46, because the order has not changed. The mean jumps from 46 to 66 thousand and the median does not move.
:::

| Change | Mean | Median |
|---|---|---|
| The largest value becomes larger | Increases | Does not change |
| Every value increases by 5 | Increases by 5 | Increases by 5 |
| Every value is doubled | Doubles | Doubles |
| A value equal to the mean is added | Does not change | May change |

:::difference Mean vs. median under outliers
An extreme value **pulls the mean toward itself** and hardly affects the median. In data with a long tail of high values, such as incomes or house prices, the mean is greater than the median. With a long tail of low values, the mean is less. If the data are symmetric, the two are about equal. When you are asked for a typical value in the presence of outliers, the median is the better choice.
:::

To find a missing value from a mean, work with **totals**. *The mean of five numbers is 12, and the mean of four of them is 10. What is the fifth?* The totals are 60 and 40, so the fifth is 20. Averaging the averages does not work.

## Spread: range and standard deviation

The **range** is the largest value minus the smallest. The **standard deviation** describes how far the values typically lie from the mean. You will never have to calculate a standard deviation on the SAT, but you must be able to compare two of them.

Look at how tightly the values cluster around the center. In a dot plot, a tall group in the middle means a small standard deviation; two groups at the ends mean a large one.

- Set A: 48, 49, 50, 51, 52
- Set B: 30, 40, 50, 60, 70

Both have the mean 50 and the median 50. Set B has a far greater standard deviation. Adding 10 to every value moves the whole set without changing its spread, so range and standard deviation stay the same. Multiplying every value by 3 makes both three times as large.

:::trap A larger mean does not mean a larger spread
The set 1001, 1002, 1003 has a large mean and a tiny standard deviation. The size of the numbers says nothing about spread; only the distances between them matter. Exam graphs often show the distribution with **taller** bars as a trap. Height shows how many values there are, not how far apart they lie.
:::

## Samples and margin of error

A survey measures a **sample** in order to estimate something about a **population**. The estimate comes with a **margin of error**, which gives a range of plausible values. If 62 percent of a random sample support a plan and the margin of error is 4 percent, it is plausible that between 58 and 66 percent of the population support it.

Note the careful wording. The interval concerns the **population as a whole**, not individuals. It does not say that 62 percent of the population certainly support the plan, and it does not guarantee that the true figure lies within the interval.

| Question | Answer |
|---|---|
| How can the margin of error be reduced? | Take a larger random sample |
| To whom can the result be applied? | The population from which the sample was chosen at random |
| Does a larger sample correct a biased method? | No |
| When may we claim cause and effect? | When the treatments were assigned at random |

:::difference Random selection vs. random assignment
**Random selection** means that the people in the study were chosen at random from a population. It allows us to **generalize** to that population. **Random assignment** means that the people already in the study were divided into groups at random. It allows us to conclude that the treatment **caused** the difference. A study may have one, both or neither, and the correct answer claims exactly as much as the design permits.
:::

*Two hundred volunteers were randomly assigned to drink either tea or water before a memory test.* There was random assignment, so tea may be said to have caused a difference **among people like these volunteers**. There was no random selection, so nothing can be said about all adults.

## Conditional probability: find the denominator

Probability is a fraction: favorable outcomes over possible outcomes. In questions with a two-way table, the numerator is rarely a problem. The **denominator** is. A condition such as *given that* or *of the students who ...* reduces the group you are allowed to look at.

| | Studies Spanish | Studies French | Total |
|---|---|---|---|
| Grade 11 | 30 | 20 | 50 |
| Grade 12 | 45 | 25 | 70 |
| Total | 75 | 45 | 120 |

:::example Three questions, three denominators
**A student is chosen at random. What is the probability that the student is in grade 12 and studies French?** The group is everyone: $\frac{25}{120}$.

**Given that the student is in grade 12, what is the probability that the student studies French?** The group is grade 12: $\frac{25}{70}$.

**A student who studies French is chosen at random. What is the probability that the student is in grade 12?** The group is the French students: $\frac{25}{45}$.

The numerator is 25 each time. Only the sentence tells you what to divide by.
:::

A useful habit is to put a finger on the row or column named by the condition and cover the rest of the table. The total at the end of that row or column is the denominator.

The words to watch for are *given that*, *of the*, *among*, *if a ... is chosen* and *who*. If none of them appears, use the grand total.

## Routine

1. For mean and median questions, ask whether the change affects the size of a value, its position, or both.
2. For missing values, change means into totals.
3. For spread, compare distances from the center, and ignore the height of the bars.
4. For surveys, ask how the participants were **chosen** and how they were **divided**, and claim no more than that.
5. For probability, write the denominator first.

=== QUIZ
Q: A list of nine different numbers has a mean of 20 and a median of 18. The greatest number is increased by 27. What are the new mean and median?
A) Mean 23, median 18
B) Mean 23, median 21
C) Mean 20, median 18
D) Mean 47, median 18
ANSWER: A
WHY: The total rises by 27, so the mean rises by $\frac{27}{9} = 3$. The greatest number is still the greatest, so the middle value does not change.

Q: Set P is 10, 20, 30, 40, 50. Set Q is made by adding 100 to each number in set P. Which statement is true?
A) Q has a greater standard deviation than P.
B) Q has a smaller standard deviation than P.
C) P and Q have the same mean.
D) P and Q have the same standard deviation.
ANSWER: D
WHY: Adding the same amount to every value moves the whole set without changing the distances between the values. The mean rises by 100, but the spread stays the same.

Q: In a random sample of 400 residents of one city, 55 percent use public transport. The margin of error is 5 percent. Which conclusion is most appropriate?
A) Exactly 55 percent of the city's residents use public transport.
B) Between 50 and 60 percent of people in the country use public transport.
C) It is plausible that between 50 and 60 percent of the city's residents use public transport.
D) A sample of 100 residents would give a smaller margin of error.
ANSWER: C
WHY: The sample was chosen from the city, so the estimate applies to the city, with a range of $55 \pm 5$ percent. B goes beyond that population, and a smaller sample gives a **larger** margin of error.

Q: Of 80 club members, 50 are adults. Of the adults, 20 play chess. Of the 30 children, 15 play chess. If a **chess player** from the club is chosen at random, what is the probability that the person is an adult?
A) $\frac{20}{80}$
B) $\frac{20}{35}$
C) $\frac{20}{50}$
D) $\frac{35}{80}$
ANSWER: B
WHY: The condition limits the group to chess players, and there are $20 + 15 = 35$ of them. Of these, 20 are adults. The fraction $\frac{20}{50}$ answers a different question: the chance that an adult plays chess.

Q: Researchers asked for volunteers and then assigned them at random to one of two diets. The first group slept longer. Which conclusion is justified?
A) The first diet will help all adults to sleep longer.
B) The first diet probably caused longer sleep among participants like these.
C) No conclusion about cause is possible, because volunteers were used.
D) Longer sleep caused the participants to follow the first diet.
ANSWER: B
WHY: Random assignment supports a causal conclusion for people like those in the study. Because the participants were not chosen at random from all adults, the result cannot be extended to everyone.
