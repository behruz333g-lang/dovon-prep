Ratios, rates and percentages make up a large share of the Problem-Solving and Data Analysis domain. The arithmetic is rarely hard; what costs points is setting the problem up in the wrong direction, applying a percentage to the wrong base, or treating two successive percentage changes as one. This chapter gives you exact setups that avoid those errors.

## Concept Blueprint: Ratios, Rates and Percentages

A **ratio** compares two quantities of the same kind, such as 3 red marbles to 5 blue marbles. A **rate** compares quantities with different units, such as 60 miles per hour or 4 dollars per pound. A **percentage** is a ratio out of 100.

| Idea | What it compares | Key equation |
| --- | --- | --- |
| Ratio $a : b$ | Part to part | Parts are $ak$ and $bk$ for some $k$; total is $(a + b)k$ |
| Proportion | Two equal ratios | $\frac{a}{b} = \frac{c}{d}$, so $ad = bc$ |
| Unit rate | Amount per one unit | Rate $= \frac{\text{amount}}{\text{units}}$ |
| Percent of | Part of a whole | part $= \frac{p}{100} \times$ whole |
| Percent change | Change relative to the original | change $\% = \frac{\text{new} - \text{original}}{\text{original}} \times 100$ |

A ratio of 3 to 5 does not mean that one quantity is $\frac{3}{5}$ of the total. The total has $3 + 5 = 8$ parts, so the first quantity is $\frac{3}{8}$ of the total.

## Exact Rules: Multipliers and Unit Conversion

**Use multipliers for percentages.** An increase of $p\%$ multiplies a quantity by $1 + \frac{p}{100}$; a decrease of $p\%$ multiplies it by $1 - \frac{p}{100}$.

| Change | Multiplier |
| --- | --- |
| Increase of 15% | 1.15 |
| Decrease of 15% | 0.85 |
| Increase of 15%, then decrease of 15% | $1.15 \times 0.85 = 0.9775$ |
| Decrease of 20%, then another decrease of 20% | $0.8 \times 0.8 = 0.64$ |

Successive changes **multiply**; they do not add. An increase of 15% followed by a decrease of 15% is a net **decrease** of 2.25%, not zero. Two decreases of 20% leave 64% of the original, a total decrease of 36%, not 40%.

**Working backward.** If a price after a 25% discount is 60 dollars, the original price $P$ satisfies $0.75P = 60$, so $P = 80$. Adding 25% of 60 to 60 gives 75, which is wrong, because the 25% applied to the original price, not to the sale price.

**Unit conversion (dimensional analysis).** Multiply by fractions equal to 1, arranged so that unwanted units cancel. To convert 72 kilometers per hour to meters per second:

$$72 \frac{\text{km}}{\text{h}} \times \frac{1{,}000 \text{ m}}{1 \text{ km}} \times \frac{1 \text{ h}}{3{,}600 \text{ s}} = 20 \frac{\text{m}}{\text{s}}$$

Squared and cubed units need squared and cubed conversion factors. Because 1 foot is 12 inches, 1 square foot is $12^2 = 144$ square inches, and 1 cubic foot is $12^3 = 1{,}728$ cubic inches.

## Why Students Miss This: Exam Traps

**Trap 1: Using the wrong base for percent change.** The original value always goes in the denominator. If a population grows from 400 to 500, the increase is $\frac{100}{400} = 25\%$. If it then falls from 500 back to 400, the decrease is $\frac{100}{500} = 20\%$.

**Trap 2: Adding successive percentages.** A 10% raise followed by a 20% raise is a $1.1 \times 1.2 = 1.32$ multiplier, a 32% raise, not 30%.

**Trap 3: Treating a part-to-part ratio as part-to-whole.** If the ratio of boys to girls in a club is 2 to 3, girls make up $\frac{3}{5}$ of the club, not $\frac{3}{2}$.

**Trap 4: Converting area with a linear factor.** Converting 2 square yards to square feet requires multiplying by $3^2 = 9$, giving 18 square feet, not 6.

## Worked Examples

### Example 1: Reversing a percentage

*After a 30% increase, the price of a concert ticket is 91 dollars. What was the price before the increase?*

**Algebraic method.** $1.3P = 91$, so $P = 70$. The original price was 70 dollars. The trap answer, $91 - 0.3(91) = 63.70$, applies the percentage to the new price.

**Desmos 15-second method.** Type `1.3x = 91`. Desmos shows the solution $x = 70$ as a vertical line.

### Example 2: Successive changes

*A store raises the price of a jacket by 20% and later marks the new price down by 25%. The final price is what percent of the original price?*

**Algebraic method.** $1.20 \times 0.75 = 0.90$, so the final price is 90% of the original: a net decrease of 10%, even though the markdown was only 5 percentage points larger than the increase.

**Desmos 15-second method.** Type `1.2 * 0.75` in the expression list to get 0.9, or graph `y = 1.2 * 0.75 x` and notice that its slope is 0.9.

### Example 3: A rate with unit conversion

*A pump moves water at a rate of 18 liters per minute. How many hours does it take to move 2,700 liters?*

**Algebraic method.** The time in minutes is $\frac{2{,}700}{18} = 150$ minutes, which is $\frac{150}{60} = 2.5$ hours. A likely wrong answer is 150, the time in minutes.

**Desmos 15-second method.** Type `2700 / 18 / 60`. Desmos returns 2.5. Writing the units beside each number on scratch paper prevents the minutes-for-hours error.

### Example 4: Ratio with a total

*A mixture contains sand, gravel and cement in the ratio $5 : 3 : 2$ by weight. A batch weighs 480 kilograms. How many kilograms of gravel does it contain?*

**Algebraic method.** The total has $5 + 3 + 2 = 10$ parts, so each part weighs 48 kilograms. Gravel is $3 \times 48 = 144$ kilograms.

**Desmos 15-second method.** Type `3/10 * 480`. Desmos returns 144. For ratio questions, algebra is usually faster than graphing; Desmos serves best as a calculator here.

## Percentages in Data

Percentages also appear in tables of survey results. If 180 of 600 surveyed residents prefer a new park, that is 30%. A question about a town of 24,000 residents then asks you to estimate $0.30 \times 24{,}000 = 7{,}200$ supporters, assuming the sample was random. When a question asks for "percent more," compare the difference to the smaller, original quantity: 75 is $\frac{75 - 60}{60} = 25\%$ more than 60, but 60 is only $\frac{15}{75} = 20\%$ less than 75.

## Quick Reference

- A ratio $a : b$ means parts $ak$ and $bk$; the whole has $a + b$ parts.
- An increase of $p\%$ multiplies by $1 + \frac{p}{100}$; a decrease multiplies by $1 - \frac{p}{100}$.
- Successive percentage changes multiply; they never simply add.
- Percent change always divides by the original value.
- To undo a percentage, divide by the multiplier rather than subtracting the percentage.
- Convert units by multiplying by fractions equal to 1 so that unwanted units cancel.
- Square the conversion factor for area and cube it for volume.
- "Percent more than $B$" compares the difference with $B$.
