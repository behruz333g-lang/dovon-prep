---
title: Hard Geometry and Trigonometry
track: sat_math
section: math
domain: Geometry and Trigonometry
summary: Circle equations, similarity scaling, radians and the sine-cosine identity: four compact ideas behind the hardest geometry questions.
---
## A small number of ideas

Geometry questions near the end of a module look intimidating, but they return to a few ideas again and again: the equation of a circle, the way area and volume grow in similar figures, the link between angles and arcs, and the relationship between sine and cosine. This lesson takes them one at a time. The reference sheet in the exam gives you basic area and volume formulas and the special right triangles. It does **not** give you most of what follows.

## The equation of a circle

A circle with center $(h, k)$ and radius $r$ has the equation

$$(x - h)^2 + (y - k)^2 = r^2$$

There are two traps in this one line. The signs are reversed, so $(x + 4)^2$ means that the center has the x-coordinate $-4$. The right side is the **square** of the radius, so $(x + 4)^2 + (y - 1)^2 = 49$ has radius 7, not 49.

Harder questions hide the center by expanding the equation: $x^2 + y^2 + 6x - 10y = 2$. To recover it, **complete the square** for each variable. Take half the coefficient, square it, and add it to both sides.

:::example Completing the square twice
*What are the center and radius of the circle $x^2 + y^2 + 6x - 10y = 2$?*

1. Group the terms: $(x^2 + 6x) + (y^2 - 10y) = 2$.
2. Half of 6 is 3, and $3^2 = 9$. Half of $-10$ is $-5$, and $(-5)^2 = 25$.
3. Add both to both sides: $(x^2 + 6x + 9) + (y^2 - 10y + 25) = 2 + 9 + 25$.
4. Factor: $(x + 3)^2 + (y - 5)^2 = 36$.

The center is $(-3, 5)$ and the radius is $\sqrt{36} = 6$.
:::

:::trap Add to both sides, then take the root
Two errors account for most wrong answers here. The first is adding 9 and 25 only on the left, which leaves 2 as the "radius squared." The second is stopping at 36 and reporting it as the radius. If the $x^2$ and $y^2$ terms have a coefficient such as 2, divide the entire equation by it before you begin.
:::

Desmos draws the circle from either form of the equation. Its highest and lowest points give you the diameter, and the center lies halfway between them.

## Tangents

A line that touches a circle at one point is **perpendicular** to the radius at that point. This produces a right angle, and with it the Pythagorean theorem. In the coordinate plane it also gives the slope: if the radius to the point of contact has slope $\frac{2}{3}$, the tangent has slope $-\frac{3}{2}$.

## Similar figures: k, k squared, k cubed

If every length in a figure is multiplied by $k$, its area is multiplied by $k^2$ and its volume by $k^3$. Area has two dimensions, each of which grows by $k$; volume has three.

| Quantity | Multiplied by | If k = 3 | Examples |
|---|---|---|---|
| Length | $k$ | $3$ | Side, radius, height, perimeter |
| Area | $k^2$ | $9$ | Area, surface area |
| Volume | $k^3$ | $27$ | Volume, mass at equal density |

Work backward by taking roots. If the areas of two similar triangles are in the ratio $25 : 4$, their sides are in the ratio $5 : 2$, and so are their perimeters.

:::difference Similar solids vs. changing one dimension
The rule $k^3$ applies only when **every** length is multiplied by $k$. If the radius of a cylinder is doubled and the height stays the same, the volume $\pi r^2 h$ is multiplied by $2^2 = 4$, not by 8. Put each change into the formula separately whenever the figure is not enlarged as a whole.
:::

:::example From area to volume
*Two spheres have surface areas in the ratio $9 : 16$. What is the ratio of their volumes?*

All spheres are similar. The area ratio is $k^2 = \frac{9}{16}$, so $k = \frac{3}{4}$. The volume ratio is $k^3 = \frac{27}{64}$. Always go through the **length** ratio; there is no direct step from area to volume.
:::

## Radians, arcs and sectors

A full circle is $360^\circ$, or $2\pi$ radians, so $180^\circ = \pi$ radians. To change degrees into radians, multiply by $\frac{\pi}{180}$. To change radians into degrees, multiply by $\frac{180}{\pi}$.

An arc or a sector is a **fraction of the circle**. Find the fraction first and everything else follows.

| Measure | Angle in degrees | Angle in radians |
|---|---|---|
| Fraction of the circle | $\frac{\theta}{360}$ | $\frac{\theta}{2\pi}$ |
| Arc length | $\frac{\theta}{360} \cdot 2\pi r$ | $r\theta$ |
| Area of the sector | $\frac{\theta}{360} \cdot \pi r^2$ | $\frac{1}{2}r^2\theta$ |

The radian formulas are short because a radian is defined through the radius: an angle of 1 radian cuts off an arc exactly as long as the radius. With $r = 6$ and $\theta = \frac{2\pi}{3}$, the arc length is $6 \cdot \frac{2\pi}{3} = 4\pi$.

One more fact is worth remembering. An angle whose vertex lies **on** the circle is half the central angle over the same arc. If the central angle is $80^\circ$, the inscribed angle is $40^\circ$. An angle that stands on a diameter is therefore always $90^\circ$.

## Sine, cosine and the complementary angle

In a right triangle,

$$\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}} \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}} \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}$$

The two acute angles of a right triangle add up to $90^\circ$. The side opposite one of them is adjacent to the other. It follows that

$$\sin(x^\circ) = \cos(90^\circ - x^\circ)$$

So $\sin 35^\circ = \cos 55^\circ$, with no calculation. If a question says that $\sin A = \cos B$ for two **acute** angles, then $A + B = 90^\circ$.

:::example The identity with expressions
*In a right triangle, $\sin(2x + 10)^\circ = \cos(3x - 5)^\circ$, and both angles are acute. What is $x$?*

The angles are complementary: $(2x + 10) + (3x - 5) = 90$. So $5x + 5 = 90$ and $x = 17$. Check: the angles are $44^\circ$ and $46^\circ$, which add up to $90^\circ$. Setting the two expressions equal to **each other** gives $x = 15$, the trap answer.
:::

:::tip Similar triangles share their ratios
If triangle $ABC$ is similar to triangle $DEF$ and $A$ corresponds to $D$, then $\sin A = \sin D$, whatever the sizes of the triangles. Trigonometric ratios depend on the **angle** and never on the scale. When a question gives you the sides of one triangle and asks for the sine of an angle in a larger similar one, do not multiply by anything.
:::

If you know one ratio, you can build the others. From $\tan\theta = \frac{5}{12}$, draw a right triangle with legs 5 and 12. The hypotenuse is 13, so $\sin\theta = \frac{5}{13}$ and $\cos\theta = \frac{12}{13}$. Triples such as 3-4-5, 5-12-13 and 8-15-17 appear so often that it pays to recognize them.

## Routine

1. Draw the figure, even if it takes ten seconds. Mark every right angle and equal length.
2. For a circle equation, complete the square, and remember to take the root for the radius.
3. For similar figures, find the ratio of **lengths** before anything else.
4. For arcs and sectors, find the fraction of the circle.
5. If sine and cosine are equal, add the angles to $90^\circ$.

=== QUIZ
Q: What is the radius of the circle $x^2 + y^2 - 8x + 4y = 5$?
A) $25$
B) $\sqrt{5}$
C) $5$
D) $10$
ANSWER: C
WHY: Completing the squares adds $16 + 4 = 20$ to both sides: $(x - 4)^2 + (y + 2)^2 = 25$. The radius is $\sqrt{25} = 5$.

Q: Two similar pyramids have heights of 6 and 9. The smaller has a volume of 40. What is the volume of the larger?
A) $135$
B) $60$
C) $90$
D) $120$
ANSWER: A
WHY: The length ratio is $\frac{9}{6} = \frac{3}{2}$, so the volume ratio is $\left(\frac{3}{2}\right)^3 = \frac{27}{8}$, and $40 \cdot \frac{27}{8} = 135$. Using $k$ gives 60 and using $k^2$ gives 90.

Q: For an acute angle, $\sin(x^\circ) = 0.6$. What is $\cos(90^\circ - x^\circ)$?
A) $0.4$
B) $0.6$
C) $0.8$
D) $-0.6$
ANSWER: B
WHY: The sine of an angle equals the cosine of its complement, so the value is the same, 0.6. The value 0.8 is $\cos(x^\circ)$.

Q: A circle has radius 9. What is the length of the arc cut off by a central angle of $\frac{4\pi}{9}$ radians?
A) $\frac{4\pi}{81}$
B) $8\pi$
C) $18\pi$
D) $4\pi$
ANSWER: D
WHY: With the angle in radians, the arc length is $r\theta = 9 \cdot \frac{4\pi}{9} = 4\pi$. The full circumference is $18\pi$.

Q: The radius of a cone is multiplied by 3 and its height is not changed. By what factor is the volume multiplied?
A) $3$
B) $6$
C) $27$
D) $9$
ANSWER: D
WHY: In $V = \frac{1}{3}\pi r^2 h$ only the radius changes, and it is squared, so the factor is $3^2 = 9$. The factor 27 would need the height to be tripled as well.
