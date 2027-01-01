Trigonometry on the Digital SAT® is narrower than in a precalculus course. It focuses on right triangles, the ratios sine, cosine and tangent, the relationship between the sine and cosine of complementary angles, and a few facts about the unit circle. Because the scope is small, these questions are highly predictable, and a student who knows this chapter should answer nearly all of them.

## Concept Blueprint: The Three Ratios

In a right triangle, for an acute angle $\theta$:

| Ratio | Definition | Memory aid |
| --- | --- | --- |
| $\sin \theta$ | $\frac{\text{opposite}}{\text{hypotenuse}}$ | SOH |
| $\cos \theta$ | $\frac{\text{adjacent}}{\text{hypotenuse}}$ | CAH |
| $\tan \theta$ | $\frac{\text{opposite}}{\text{adjacent}}$ | TOA |

Because similar right triangles have proportional sides, the ratios depend only on the angle, not on the size of the triangle. If $\sin \theta = \frac{5}{13}$ in one triangle, it is $\frac{5}{13}$ in every right triangle with angle $\theta$, whether the hypotenuse is 13, 26 or 1.

From the definitions, $\tan \theta = \frac{\sin \theta}{\cos \theta}$, and the Pythagorean theorem gives the identity

$$\sin^2 \theta + \cos^2 \theta = 1$$

**Values worth knowing.**

| Angle | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- |
| $30^\circ$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | $1$ |
| $60^\circ$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |

## Exact Rules: Complementary Angles

The two acute angles of a right triangle add to $90^\circ$. The side opposite one of them is adjacent to the other, so:

$$\sin x^\circ = \cos(90^\circ - x^\circ) \qquad \cos x^\circ = \sin(90^\circ - x^\circ)$$

This is the most frequently tested trigonometry fact on the test. It appears in two forms:

1. **Direct:** "If $\sin 28^\circ = k$, which expression equals $k$?" The answer is $\cos 62^\circ$.
2. **Algebraic:** "If $\sin(2a + 10)^\circ = \cos(3a - 5)^\circ$, what is $a$?" The angles must be complementary: $(2a + 10) + (3a - 5) = 90$, so $5a = 85$ and $a = 17$.

For tangents, complementary angles give reciprocals: $\tan(90^\circ - x^\circ) = \frac{1}{\tan x^\circ}$.

**The unit circle.** On a circle of radius 1 centered at the origin, the point at angle $\theta$, measured counterclockwise from the positive $x$-axis, has coordinates $(\cos \theta, \sin \theta)$. This extends sine and cosine beyond acute angles. For example, $\cos 180^\circ = -1$ and $\sin 270^\circ = -1$. Angles that differ by $360^\circ$, or $2\pi$ radians, land on the same point and have the same sine and cosine.

## Why Students Miss This: Exam Traps

**Trap 1: Opposite and adjacent depend on the angle.** The side opposite angle $A$ is adjacent to angle $B$. Before writing a ratio, mark which angle you are using.

**Trap 2: Setting complementary angles equal.** In $\sin(2a + 10)^\circ = \cos(3a - 5)^\circ$, the angles sum to $90^\circ$; they are not equal. Setting $2a + 10 = 3a - 5$ gives $a = 15$, a planted wrong choice.

**Trap 3: Using the hypotenuse in a tangent.** Tangent is opposite over adjacent; the hypotenuse never appears in it.

**Trap 4: Forgetting that similar triangles share ratios.** When a question gives a second, larger triangle similar to the first, the trigonometric ratios are unchanged. No new calculation is needed.

## Worked Examples

### Example 1: Ratios in a right triangle

*In right triangle $PQR$, angle $R$ is the right angle, $PR = 20$ and $QR = 21$. What is $\cos P$?*

**Algebraic method.** The hypotenuse is $PQ = \sqrt{20^2 + 21^2} = \sqrt{841} = 29$. The side adjacent to angle $P$ is $PR = 20$, so $\cos P = \frac{20}{29}$.

**Desmos 15-second method.** Type `sqrt(20^2 + 21^2)` to get 29, then form the ratio. The decisive step is identifying the adjacent side.

### Example 2: Complementary angles

*In a right triangle, the acute angles measure $x^\circ$ and $y^\circ$. If $\sin x^\circ = \frac{8}{17}$, what is $\cos y^\circ$?*

**Algebraic method.** Since $x + y = 90$, $\cos y^\circ = \sin x^\circ = \frac{8}{17}$. No side lengths are needed.

**Desmos 15-second method.** Set Desmos to degrees, then type `x = arcsin(8/17)` and `cos(90 - x)`. The result is $0.4706$, which is $\frac{8}{17}$.

### Example 3: Solving with a complementary identity

*If $\cos(4k - 12)^\circ = \sin(2k + 6)^\circ$, and both angles are acute, what is the value of $k$?*

**Algebraic method.** The angles are complementary: $(4k - 12) + (2k + 6) = 90$, so $6k = 96$ and $k = 16$. The angles are $52^\circ$ and $38^\circ$, both acute, as required.

**Desmos 15-second method.** In degree mode, graph `y = cos(4x - 12)` and `y = sin(2x + 6)` and look for the intersection near $x = 16$.

### Example 4: Similar triangles

*Triangle $ABC$ is similar to triangle $DEF$, with angle $C$ corresponding to angle $F$, both right angles. If $\tan A = \frac{3}{4}$ and $DF = 24$, what is $EF$?*

**Algebraic method.** Angle $D$ corresponds to angle $A$, so $\tan D = \frac{EF}{DF} = \frac{3}{4}$. Then $EF = \frac{3}{4} \times 24 = 18$.

**Desmos 15-second method.** Type `3/4 * 24` to get 18. Recognizing that the ratio carries over is the whole question.

## Trigonometry with Radians

Some questions give angles in radians. Convert using $\pi$ radians $= 180^\circ$: $\frac{\pi}{6}$ is $30^\circ$, so $\sin \frac{\pi}{6} = \frac{1}{2}$. The complementary identity in radians reads $\sin x = \cos\left(\frac{\pi}{2} - x\right)$. If a Desmos calculation gives a surprising answer, check whether the calculator is in degree or radian mode.

## Finding Missing Sides

When a question gives one side and one acute angle, choose the ratio that connects the known side with the unknown one. A ladder 20 feet long leans against a wall and makes a $70^\circ$ angle with the ground. The height it reaches is the side opposite the $70^\circ$ angle, and the ladder is the hypotenuse, so the height is $20 \sin 70^\circ \approx 18.8$ feet. The distance from the wall to the foot of the ladder is the adjacent side, $20 \cos 70^\circ \approx 6.8$ feet. In Desmos, check that degree mode is on before typing `20 sin(70)`.

When a question gives two sides and asks for an angle's sine, cosine or tangent, you may need the third side first. Use the Pythagorean theorem, or recognize a familiar triple such as $8$-$15$-$17$.

If a question gives $\sin \theta$ and asks for $\cos \theta$, sketch a right triangle with those sides. For $\sin \theta = \frac{7}{25}$, label the opposite side 7 and the hypotenuse 25; the adjacent side is $\sqrt{625 - 49} = 24$, so $\cos \theta = \frac{24}{25}$ and $\tan \theta = \frac{7}{24}$.

## Quick Reference

- SOH-CAH-TOA: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent.
- Similar right triangles have equal trigonometric ratios for corresponding angles.
- $\sin x^\circ = \cos(90^\circ - x^\circ)$: the sine of an angle is the cosine of its complement.
- If $\sin A = \cos B$ for acute angles, then $A + B = 90^\circ$, not $A = B$.
- $\sin^2 \theta + \cos^2 \theta = 1$ and $\tan \theta = \frac{\sin \theta}{\cos \theta}$.
- Know the values at $30^\circ$, $45^\circ$ and $60^\circ$.
- On the unit circle, the point at angle $\theta$ is $(\cos \theta, \sin \theta)$.
- Check degree or radian mode before evaluating trigonometry in Desmos.
