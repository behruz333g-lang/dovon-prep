---
title: Exponential Functions and Transformations
track: sat_math
section: math
domain: Advanced Math
summary: Is it t/5 or 5t? Does f(x - 3) move right or left? Two topics in which intuition points the wrong way, and how to check in seconds.
---
## Growth by the same factor

A linear function changes by the same **amount** in each step. An exponential function changes by the same **factor**. If a tank gains 20 liters every hour, the growth is linear. If a colony gains 20 percent every hour, the growth is exponential, because 20 percent of a larger number is a larger increase.

The standard model is

$$f(t) = a \cdot b^{t}$$

Here $a$ is the starting value, the value at $t = 0$, and $b$ is the factor by which the quantity is multiplied in each unit of time.

| Description | Factor b | Example with a = 500 |
|---|---|---|
| Increases by 20 percent | $1 + 0.20 = 1.20$ | $500(1.20)^t$ |
| Decreases by 20 percent | $1 - 0.20 = 0.80$ | $500(0.80)^t$ |
| Doubles | $2$ | $500(2)^t$ |
| Is reduced to one third | $\frac{1}{3}$ | $500\left(\frac{1}{3}\right)^t$ |
| Increases by 200 percent | $1 + 2.00 = 3$ | $500(3)^t$ |

The last row surprises people. An increase **by** 200 percent adds twice the original to the original, so the result is three times as large. An increase **to** 200 percent of the original only doubles it.

:::difference Linear vs. exponential
Look at how the change is described. *Increases by 30 units each year* means addition, so the function is linear: $f(t) = a + 30t$. *Increases by 30 percent each year* means multiplication, so it is exponential: $f(t) = a(1.30)^t$. In a table, check whether the **differences** are constant or the **ratios** are constant.
:::

## The time-scaling trap

Suppose that a population of 800 doubles **every 5 years**, and $t$ is measured in years. Is the model $800(2)^{5t}$ or $800(2)^{t/5}$?

The number 5 seems to belong beside $t$, and $5t$ looks natural. Test it. After 5 years there should have been **one** doubling. In $2^{5t}$ the exponent at $t = 5$ is 25, which means twenty-five doublings. In $2^{t/5}$ the exponent is 1. The correct model is

$$P(t) = 800(2)^{t/5}$$

The exponent counts **how many times** the change has happened. If one change takes 5 years, then in $t$ years it has happened $\frac{t}{5}$ times.

| Statement (t in years) | Exponent | Check |
|---|---|---|
| Doubles every 5 years | $\frac{t}{5}$ | At $t = 5$, one doubling |
| Doubles 5 times a year | $5t$ | At $t = 1$, five doublings |
| Doubles every month | $12t$ | At $t = 1$, twelve doublings |
| Doubles every 6 months | $2t$ | At $t = 1$, two doublings |

:::trap Test one easy moment
Never choose between $\frac{t}{5}$ and $5t$ by feeling. Substitute the time at which the change should have happened exactly **once** and see whether the exponent equals 1. The check takes three seconds, and the wrong form is always among the choices.
:::

:::example Changing the unit of time
*The value of a machine in dollars after $t$ years is $V(t) = 9000(0.84)^t$. Which expression gives the value after $m$ months?*

After $m$ months, $\frac{m}{12}$ years have passed. Replace $t$ with $\frac{m}{12}$ and the value is $9000(0.84)^{m/12}$. Check it: at $m = 12$ the exponent is 1, which is one yearly decrease of 16 percent.

A common wrong answer divides the rate: a loss of 16 percent per year is **not** the same as a loss of $\frac{16}{12}$ percent per month, because the monthly losses compound.
:::

## Reading the meaning of the constants

In $V(t) = 9000(0.84)^t$, the number 9000 is the value when the machine was new. The number 0.84 means that each year the machine **keeps** 84 percent of its value, so it **loses** 16 percent. Questions often ask for the percent decrease and offer 84 as a trap.

A related question changes the form in order to display something else. The expression $200(1.21)^{t}$ can be written as $200(1.10)^{2t}$, since $1.10^2 = 1.21$. If $t$ is in years, the second form shows an increase of 10 percent every **half** year.

## Transformations: outside and inside

Begin with a graph $y = f(x)$. A change made **outside** the function acts on the output and moves the graph up or down, just as you would expect. A change made **inside** the parentheses acts on the input and moves the graph left or right, in the direction **opposite** to the sign.

| New function | Effect on the graph | A point (p, q) moves to |
|---|---|---|
| $f(x) + 3$ | Up 3 | $(p, q + 3)$ |
| $f(x) - 3$ | Down 3 | $(p, q - 3)$ |
| $f(x - 3)$ | Right 3 | $(p + 3, q)$ |
| $f(x + 3)$ | Left 3 | $(p - 3, q)$ |
| $2f(x)$ | Twice as tall | $(p, 2q)$ |
| $f(2x)$ | Half as wide | $\left(\frac{p}{2}, q\right)$ |
| $-f(x)$ | Reflected across the x-axis | $(p, -q)$ |
| $f(-x)$ | Reflected across the y-axis | $(-p, q)$ |

## Why the inside goes the other way

The rule is easier to keep if you understand it. Suppose that $f$ has its lowest point at $x = 0$. Where does $g(x) = f(x - 3)$ have its lowest point? We need the input of $f$ to be 0, so $x - 3 = 0$ and $x = 3$. The graph has to move **right** by 3, because $x$ must be 3 larger to produce the same input as before.

Think of a person whose watch is three hours slow. When the real time is $x$, the watch shows $x - 3$, so everything this person does by the watch happens three hours **later** than it should.

:::difference f(x - 3) vs. f(x) - 3
$f(x - 3)$ subtracts **before** the function acts, so it changes *where* each value occurs: the graph shifts right by 3. $f(x) - 3$ subtracts **after** the function acts, so it changes the values themselves: the graph shifts down by 3. Ask whether the 3 is inside the parentheses with $x$ or outside them.
:::

:::example Combining two shifts
*The graph of $y = f(x)$ has its vertex at $(2, -1)$. What is the vertex of $y = f(x + 5) + 4$?*

Inside, $+5$ moves the graph left by 5: $2 - 5 = -3$. Outside, $+4$ moves it up by 4: $-1 + 4 = 3$. The new vertex is $(-3, 3)$. A student who moves right obtains $(7, 3)$, which will certainly be one of the choices.
:::

## Shifts in exponential graphs

The graph of $y = 2^x$ approaches the line $y = 0$ but never touches it. This line is a horizontal asymptote. In $y = 2^x + 6$ it moves up to $y = 6$, and the y-intercept becomes $1 + 6 = 7$. Forgetting the 1 is a frequent slip: at $x = 0$ the exponential part is $2^0 = 1$, not 0.

## Routine

1. Decide whether the change is an amount or a percent.
2. Write the factor: $1 + r$ for growth, $1 - r$ for decay.
3. Write the exponent as "number of times it has happened" and test one easy moment.
4. For transformations, ask *inside or outside?* Inside means horizontal and opposite; outside means vertical and as written.
5. If you are unsure, follow a single point through the change, or graph both versions in Desmos.

=== QUIZ
Q: A sample of 60 bacteria triples every 4 hours. Which function gives the number of bacteria after $t$ hours?
A) $60(3)^{4t}$
B) $60(4)^{t/3}$
C) $60(3)^{t/4}$
D) $60 + 3 \cdot \frac{t}{4}$
ANSWER: C
WHY: After 4 hours there should be one tripling, and $\frac{t}{4} = 1$ at $t = 4$. The exponent $4t$ would mean sixteen triplings by then.

Q: The value of a car is modeled by $V(t) = 24000(0.88)^t$, with $t$ in years. By what percent does the value decrease each year?
A) $12\%$
B) $88\%$
C) $0.88\%$
D) $1.12\%$
ANSWER: A
WHY: The car keeps $0.88 = 88\%$ of its value each year, so it loses $1 - 0.88 = 0.12 = 12\%$.

Q: The point $(4, 9)$ lies on the graph of $y = f(x)$. Which point must lie on the graph of $y = f(x - 2) + 1$?
A) $(2, 10)$
B) $(6, 8)$
C) $(2, 8)$
D) $(6, 10)$
ANSWER: D
WHY: Inside, $x - 2$ shifts the graph right by 2, giving $4 + 2 = 6$. Outside, $+1$ shifts it up by 1, giving $9 + 1 = 10$. Check: $f(6 - 2) + 1 = f(4) + 1 = 10$.

Q: A quantity increases **by** 150 percent every year. By what factor is it multiplied each year?
A) $1.5$
B) $2.5$
C) $0.5$
D) $150$
ANSWER: B
WHY: The factor is $1 + 1.50 = 2.5$: the original amount plus one and a half times that amount. The factor 1.5 would be an increase of only 50 percent.

Q: What is the y-intercept of the graph of $y = 5(2)^x - 3$?
A) $(0, -3)$
B) $(0, 5)$
C) $(0, 2)$
D) $(0, 7)$
ANSWER: C
WHY: At $x = 0$, $2^0 = 1$, so $y = 5 \cdot 1 - 3 = 2$. The value $-3$ gives the horizontal asymptote, not the intercept.
