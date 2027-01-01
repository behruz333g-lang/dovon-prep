Exponential functions model anything that grows or shrinks by a fixed percentage: populations, investments, medicines leaving the body, radioactive material. The Digital SAT® tests whether you can read the growth factor, convert between percentages and factors, and, in its hardest questions, interpret exponents such as $\frac{t}{5}$ and $5t$ that change the time scale. This chapter makes those exponents routine.

## Concept Blueprint: The Exponential Model

The general model is

$$f(t) = a \cdot b^{t}$$

| Part | Meaning |
| --- | --- |
| $a$ | Initial value, $f(0)$ |
| $b$ | Growth factor per unit of $t$ |
| $b > 1$ | Growth by $(b - 1) \times 100$ percent per unit |
| $0 < b < 1$ | Decay by $(1 - b) \times 100$ percent per unit |

A factor of 1.07 means growth of 7% per unit of time; a factor of 0.82 means decay of 18% per unit.

**Exponential against linear.** A linear function adds a constant amount; an exponential function multiplies by a constant factor. Over a long enough time, any exponential growth eventually exceeds any linear growth, even if it starts smaller.

## Exact Rules: Reading the Exponent

The exponent decides **how often** the factor is applied. Compare these three models, with $t$ in years:

| Model | How often the factor applies | Meaning |
| --- | --- | --- |
| $P = 800(2)^{t}$ | Once per year | Doubles every year |
| $P = 800(2)^{\frac{t}{5}}$ | Once every 5 years | Doubles every 5 years |
| $P = 800(2)^{5t}$ | 5 times per year | Doubles 5 times per year, or every $\frac{1}{5}$ year |

The rule: in $b^{\frac{t}{k}}$, the factor $b$ applies once every $k$ units of time. In $b^{kt}$, it applies $k$ times per unit of time.

**Half-life and doubling time.** A quantity with a half-life of $h$ years follows $A = A_0 \left(\frac{1}{2}\right)^{\frac{t}{h}}$. A quantity that doubles every $d$ years follows $A = A_0 (2)^{\frac{t}{d}}$.

**Changing the time unit.** To rewrite an annual factor as a monthly one, use exponent rules. Since $t$ years are $12t$ months, if $m$ is the number of months,

$$1.12^{t} = 1.12^{\frac{m}{12}} = \left(1.12^{\frac{1}{12}}\right)^{m} \approx 1.00949^{m}$$

So 12% annual growth is about 0.949% monthly growth, **not** 1% monthly. Dividing the annual rate by 12 ignores compounding.

**Compound interest.** An amount $P$ invested at annual rate $r$, compounded $n$ times per year, grows to

$$A = P\left(1 + \frac{r}{n}\right)^{nt}$$

## Why Students Miss This: Exam Traps

**Trap 1: Reading the rate as the factor.** A 6% increase is a factor of 1.06, not 0.06 and not 6.

**Trap 2: Reversing $\frac{t}{k}$ and $kt$.** $(0.5)^{\frac{t}{3}}$ halves every 3 years; $(0.5)^{3t}$ halves three times per year. Test a simple value: at $t = 3$, the first has halved exactly once.

**Trap 3: Dividing the rate to change units.** Monthly growth equivalent to 24% per year is not 2% per month, because growth compounds. Rewrite the exponent instead.

**Trap 4: Taking the initial value from the wrong form.** In $f(t) = 300(1.05)^{t - 2}$, the initial value $f(0)$ is $300(1.05)^{-2} \approx 272$, not 300. The number 300 is the value at $t = 2$.

## Worked Examples

### Example 1: Percent from a factor

*The number of users of an app is modeled by $U(t) = 4{,}000(0.92)^{t}$, where $t$ is the number of months since January. Which statement is true?*

**Algebraic method.** The factor 0.92 is less than 1, so the number decreases by $1 - 0.92 = 0.08$, or 8%, each month. In January there were 4,000 users.

**Desmos 15-second method.** Graph `y = 4000(0.92)^x` and compare $x = 0$ and $x = 1$: 4,000 and 3,680. The drop of 320 is 8% of 4,000.

### Example 2: A time-scaled exponent

*A culture of bacteria is modeled by $N(h) = 250(3)^{\frac{h}{4}}$, where $h$ is the number of hours since the start. How long does it take the culture to triple, and how many bacteria are there after 12 hours?*

**Algebraic method.** The factor 3 applies once every 4 hours, so the culture triples every 4 hours. After 12 hours, the exponent is 3: $N(12) = 250 \times 27 = 6{,}750$.

**Desmos 15-second method.** Define `N(h) = 250(3)^{h/4}` and evaluate `N(4)` and `N(12)`: 750 and 6,750.

### Example 3: Half-life

*A medicine has a half-life of 6 hours. A patient receives a 400-milligram dose. Which function gives the amount $A$, in milligrams, remaining after $t$ hours, and how much remains after 18 hours?*

**Algebraic method.** $A(t) = 400\left(\frac{1}{2}\right)^{\frac{t}{6}}$. After 18 hours, three half-lives have passed: $400 \times \frac{1}{8} = 50$ milligrams.

**Desmos 15-second method.** Graph `y = 400(0.5)^{x/6}` and click the point at $x = 18$: $(18, 50)$.

### Example 4: Changing the time unit

*An investment grows according to $V = 5{,}000(1.21)^{t}$, where $t$ is in years. Which expression models the value after $s$ half-years?*

**Algebraic method.** There are $\frac{s}{2}$ years in $s$ half-years, so $V = 5{,}000(1.21)^{\frac{s}{2}} = 5{,}000\left(1.21^{\frac{1}{2}}\right)^{s} = 5{,}000(1.1)^{s}$. The investment grows by 10% each half-year, not 10.5%.

**Desmos 15-second method.** Graph `y = 5000(1.21)^{x/2}` and `y = 5000(1.1)^x`. The two curves coincide exactly.

## Exponential Graphs

The graph of $y = a \cdot b^{x}$ passes through $(0, a)$ and approaches the $x$-axis on one side without touching it; the $x$-axis is a **horizontal asymptote**. A model such as $y = a \cdot b^{x} + c$ shifts that asymptote to $y = c$. For example, a cup of coffee cooling in a 20-degree room follows $T = 20 + 70(0.9)^{t}$: its temperature approaches 20 degrees but never drops below it. The initial temperature is $20 + 70 = 90$ degrees.

## Comparing Two Models

A common hard question gives two savings plans: one adds a fixed 150 dollars each year to an initial 2,000 dollars, and the other grows the same initial 2,000 dollars by 6% each year. The linear plan is worth $2{,}000 + 150t$; the exponential plan is worth $2{,}000(1.06)^{t}$. After 1 year, the linear plan is ahead (2,150 against 2,120). Graphing both in Desmos shows the curves crossing near $t = 9$; after that, the exponential plan stays ahead and the gap widens every year. A question asking "after how many whole years is the exponential plan worth more?" is answered by reading that crossing and rounding up to the next whole year.

When a table of values is given instead of formulas, compute consecutive differences and ratios first. Constant differences identify the linear model, constant ratios identify the exponential model, and the initial row gives the value of $a$.

## Quick Reference

- In $f(t) = a \cdot b^{t}$, $a$ is the initial value and $b$ is the factor per unit of time.
- Growth of $r\%$ means a factor of $1 + \frac{r}{100}$; decay of $r\%$ means $1 - \frac{r}{100}$.
- In $b^{\frac{t}{k}}$, the factor applies once every $k$ units; in $b^{kt}$, $k$ times per unit.
- Half-life model: $A_0\left(\frac{1}{2}\right)^{\frac{t}{h}}$; doubling model: $A_0(2)^{\frac{t}{d}}$.
- Change time units by rewriting the exponent, never by dividing the rate.
- In $a \cdot b^{t - k}$, the number $a$ is the value at $t = k$, not at $t = 0$.
- $y = a \cdot b^{x} + c$ has horizontal asymptote $y = c$.
- Exponential growth eventually overtakes any linear growth.
