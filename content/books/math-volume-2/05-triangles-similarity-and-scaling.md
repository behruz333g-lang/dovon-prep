Geometry on the Digital SAT® is compact: a few facts about angles, triangles, similarity and scaling answer most questions. The difficulty lies in seeing which fact applies and in avoiding the scaling trap, where students multiply an area by the same factor as a length. This chapter collects the essential facts and shows how they combine.

## Concept Blueprint: Angles and Triangles

**Angle facts.**

| Situation | Fact |
| --- | --- |
| Angles on a straight line | Sum to $180^\circ$ |
| Vertical angles | Are equal |
| Angles in a triangle | Sum to $180^\circ$ |
| Exterior angle of a triangle | Equals the sum of the two remote interior angles |
| Parallel lines cut by a transversal | Corresponding and alternate interior angles are equal; same-side interior angles sum to $180^\circ$ |
| Interior angles of an $n$-sided polygon | Sum to $(n - 2) \times 180^\circ$ |

**Right triangles.** The Pythagorean theorem, $a^2 + b^2 = c^2$, relates the legs $a$ and $b$ to the hypotenuse $c$. Common whole-number triples save time: $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$, and their multiples, such as $6$-$8$-$10$.

**Special right triangles.** These appear on the reference sheet, but you should know them by heart.

| Triangle | Side ratio |
| --- | --- |
| $45^\circ$-$45^\circ$-$90^\circ$ | $x : x : x\sqrt{2}$ |
| $30^\circ$-$60^\circ$-$90^\circ$ | $x : x\sqrt{3} : 2x$ (short leg : long leg : hypotenuse) |

In the $30^\circ$-$60^\circ$-$90^\circ$ triangle, the shortest side is opposite the $30^\circ$ angle, and the hypotenuse is twice as long.

## Exact Rules: Congruence, Similarity and Scaling

**Congruent** triangles have equal corresponding sides and angles. **Similar** triangles have equal corresponding angles and proportional corresponding sides. Two triangles are similar if two pairs of angles are equal (AA similarity). A line drawn parallel to one side of a triangle creates a smaller triangle similar to the original.

If two similar figures have a **scale factor** $k$ (each length in the second is $k$ times the corresponding length in the first), then:

| Measurement | Scales by |
| --- | --- |
| Lengths, perimeters, heights | $k$ |
| Areas, surface areas | $k^2$ |
| Volumes | $k^3$ |
| Angles | Not at all |

Doubling every length of a box multiplies its surface area by 4 and its volume by 8.

**Area and volume formulas** you should know without the reference sheet: triangle $\frac{1}{2}bh$; rectangle $\ell w$; circle $\pi r^2$; rectangular prism $\ell wh$; cylinder $\pi r^2 h$; cone $\frac{1}{3}\pi r^2 h$; sphere $\frac{4}{3}\pi r^3$; pyramid $\frac{1}{3}\ell wh$.

## Why Students Miss This: Exam Traps

**Trap 1: Scaling area by $k$.** If a photo's sides are enlarged by a factor of 3, its area grows by a factor of 9.

**Trap 2: Matching the wrong sides in similar triangles.** Corresponding sides are opposite equal angles. Label the angles before writing a proportion.

**Trap 3: Mixing up the legs of a $30^\circ$-$60^\circ$-$90^\circ$ triangle.** The side opposite $60^\circ$ is $x\sqrt{3}$, the longer leg, not the hypotenuse.

**Trap 4: Reversing a volume ratio.** If two similar solids have volumes in the ratio $8 : 27$, their lengths are in the ratio $2 : 3$, the cube roots, and their surface areas in the ratio $4 : 9$.

## Worked Examples

### Example 1: Similar triangles

*In triangle $ABC$, point $D$ lies on $\overline{AB}$ and point $E$ lies on $\overline{AC}$, with $\overline{DE}$ parallel to $\overline{BC}$. If $AD = 6$, $DB = 9$ and $DE = 8$, what is $BC$?*

**Algebraic method.** Triangle $ADE$ is similar to triangle $ABC$. The scale factor is $\frac{AB}{AD} = \frac{15}{6} = 2.5$, so $BC = 2.5 \times 8 = 20$. A common wrong answer uses $DB$ instead of $AB$: $\frac{9}{6} \times 8 = 12$.

**Desmos 15-second method.** Type `8 * 15/6` to get 20. The key step is choosing $AB = 15$, the whole side.

### Example 2: A special right triangle

*An equilateral triangle has side length 10. What is its area?*

**Algebraic method.** The altitude splits it into two $30^\circ$-$60^\circ$-$90^\circ$ triangles with short leg 5 and hypotenuse 10, so the altitude is $5\sqrt{3}$. The area is $\frac{1}{2}(10)(5\sqrt{3}) = 25\sqrt{3} \approx 43.3$.

**Desmos 15-second method.** Type `1/2 * 10 * 5 sqrt(3)` to get about 43.30, and compare with the answer choices.

### Example 3: Volume scaling

*Two similar cylinders have heights of 4 centimeters and 10 centimeters. The smaller cylinder has a volume of 32 cubic centimeters. What is the volume of the larger one?*

**Algebraic method.** The scale factor is $\frac{10}{4} = 2.5$, so the volume scales by $2.5^3 = 15.625$. The larger volume is $32 \times 15.625 = 500$ cubic centimeters.

**Desmos 15-second method.** Type `32 * (10/4)^3` to get 500.

### Example 4: Parallel lines and angles

*Two parallel lines are cut by a transversal. One of the angles formed measures $(3x + 10)^\circ$, and its same-side interior angle measures $(5x - 14)^\circ$. What is the value of $x$?*

**Algebraic method.** Same-side interior angles are supplementary: $(3x + 10) + (5x - 14) = 180$, so $8x - 4 = 180$ and $x = 23$. The angles are $79^\circ$ and $101^\circ$.

**Desmos 15-second method.** Type `3x + 10 + 5x - 14 = 180` to see the solution $x = 23$.

## Combining Facts

Many hard geometry questions chain two facts: an angle sum gives a missing angle, which shows that two triangles are similar, which gives a proportion for a missing side. When a figure is described only in words, sketch it and mark every given length and angle. When the figure is "not drawn to scale," trust the numbers, not the picture.

## Working with Composite Figures

Many area and volume questions describe a shape made of simpler pieces: a rectangle with a semicircle on one end, a cylinder topped by a cone, or a square with a triangle cut away. Break the figure into pieces whose formulas you know, compute each piece, then add or subtract. For a running track made of a 100-meter by 60-meter rectangle with a semicircle of diameter 60 meters on each short side, the two semicircles together form one circle of radius 30, so the enclosed area is $100 \times 60 + \pi(30)^2 = 6{,}000 + 900\pi$ square meters.

Volume questions sometimes ask how many small objects fit in a large container. Compare volumes only when the objects can be packed without gaps, such as liquid poured into a tank or small cubes filling a box whose dimensions are multiples of the cube's edge.

## Quick Reference

- Angles in a triangle sum to $180^\circ$; an exterior angle equals the two remote interior angles.
- Parallel lines: corresponding and alternate angles are equal; same-side interior angles sum to $180^\circ$.
- $45^\circ$-$45^\circ$-$90^\circ$: $x : x : x\sqrt{2}$. $30^\circ$-$60^\circ$-$90^\circ$: $x : x\sqrt{3} : 2x$.
- Know the triples $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$ and $7$-$24$-$25$.
- Similar figures: lengths scale by $k$, areas by $k^2$, volumes by $k^3$.
- In similar triangles, corresponding sides are opposite equal angles.
- A line parallel to one side of a triangle cuts off a similar triangle: use the whole side in the ratio.
- Sketch figures described in words, and trust the numbers over the drawing.
