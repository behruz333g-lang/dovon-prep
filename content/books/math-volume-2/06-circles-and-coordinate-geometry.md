Circle questions on the Digital SAT® come in two kinds: geometry questions about arcs, sectors, tangents and inscribed angles, and coordinate questions about the equation of a circle. The second kind often hides the center and radius inside an expanded equation that you must rewrite by completing the square. This chapter covers both kinds, along with radian measure.

## Concept Blueprint: Parts and Measures of a Circle

| Quantity | Formula | Notes |
| --- | --- | --- |
| Circumference | $C = 2\pi r$ | Also $\pi d$ |
| Area | $A = \pi r^2$ | |
| Arc length for central angle $\theta^\circ$ | $\frac{\theta}{360} \cdot 2\pi r$ | A fraction of the circumference |
| Sector area for central angle $\theta^\circ$ | $\frac{\theta}{360} \cdot \pi r^2$ | A fraction of the area |
| Arc length for central angle $\theta$ radians | $s = r\theta$ | The simplest formula of all |
| Sector area for central angle $\theta$ radians | $\frac{1}{2}r^2\theta$ | |

**Radians.** A full turn is $360^\circ$, or $2\pi$ radians. To convert, multiply degrees by $\frac{\pi}{180}$, or radians by $\frac{180}{\pi}$. So $60^\circ = \frac{\pi}{3}$ radians and $\frac{3\pi}{4}$ radians $= 135^\circ$.

**Angle facts.**

| Fact | Statement |
| --- | --- |
| Central angle | Equals the measure of its intercepted arc |
| Inscribed angle | Equals half of its intercepted arc |
| Angle inscribed in a semicircle | Is a right angle |
| Tangent line | Is perpendicular to the radius at the point of tangency |
| Two tangents from one outside point | Have equal lengths |

## Exact Rules: The Equation of a Circle

A circle with center $(h, k)$ and radius $r$ has the equation

$$(x - h)^2 + (y - k)^2 = r^2$$

As with vertex form, the signs are reversed: $(x + 3)^2 + (y - 5)^2 = 49$ has center $(-3, 5)$ and radius 7.

**Expanded form.** The test often gives an equation such as

$$x^2 + y^2 - 8x + 6y - 11 = 0$$

To find the center and radius, group the $x$ terms and the $y$ terms and complete the square for each:

$$(x^2 - 8x + 16) + (y^2 + 6y + 9) = 11 + 16 + 9$$
$$(x - 4)^2 + (y + 3)^2 = 36$$

The center is $(4, -3)$ and the radius is 6. Whatever you add inside the groups, you must add to the right side too.

**Points and circles.** A point $(a, b)$ lies on the circle if substituting it makes the two sides equal, inside if the left side is smaller than $r^2$, and outside if it is larger.

**Tangent lines.** Because a tangent is perpendicular to the radius, the slope of the tangent at a point is the negative reciprocal of the slope of the radius to that point.

## Why Students Miss This: Exam Traps

**Trap 1: Reporting $r^2$ as the radius.** In $(x - 1)^2 + (y + 2)^2 = 20$, the radius is $\sqrt{20} = 2\sqrt{5}$, not 20.

**Trap 2: Sign errors in the center.** $(x + 4)^2$ means $h = -4$.

**Trap 3: Forgetting to balance the equation.** When completing the square, the added constants must also be added to the right side.

**Trap 4: Using degrees in a radian formula.** $s = r\theta$ works only when $\theta$ is in radians. With degrees, use the fraction of the circumference.

## Worked Examples

### Example 1: Center and radius from an expanded equation

*The equation $x^2 + y^2 + 10x - 4y = 7$ defines a circle. What is its radius?*

**Algebraic method.** Complete the squares: $(x^2 + 10x + 25) + (y^2 - 4y + 4) = 7 + 25 + 4 = 36$. So $(x + 5)^2 + (y - 2)^2 = 36$: center $(-5, 2)$, radius 6.

**Desmos 15-second method.** Type the equation as given. Desmos draws the circle; click its leftmost and rightmost points, $(-11, 2)$ and $(1, 2)$, which are 12 apart, so the radius is 6.

### Example 2: Arc length in radians

*A circle has radius 9. A central angle of $\frac{2\pi}{3}$ radians intercepts an arc. What is the arc length?*

**Algebraic method.** $s = r\theta = 9 \times \frac{2\pi}{3} = 6\pi$.

**Check in degrees.** $\frac{2\pi}{3}$ radians is $120^\circ$, one third of the circle, and one third of the circumference $18\pi$ is $6\pi$.

**Desmos 15-second method.** Type `9 * 2pi/3` to get about 18.85, then compare with $6\pi \approx 18.85$.

### Example 3: Sector area from an inscribed angle

*Points $A$, $B$ and $C$ lie on a circle with center $O$ and radius 12. Inscribed angle $ABC$ measures $40^\circ$. What is the area of the sector formed by central angle $AOC$?*

**Algebraic method.** The central angle is twice the inscribed angle: $80^\circ$. The sector area is $\frac{80}{360} \cdot \pi (12)^2 = \frac{2}{9} \cdot 144\pi = 32\pi$.

**Desmos 15-second method.** Type `80/360 * pi * 12^2` to get about 100.53, which matches $32\pi$.

### Example 4: A tangent line

*The circle $(x - 2)^2 + (y - 1)^2 = 25$ passes through $(5, 5)$. What is the slope of the line tangent to the circle at $(5, 5)$?*

**Algebraic method.** The radius from $(2, 1)$ to $(5, 5)$ has slope $\frac{4}{3}$. The tangent is perpendicular, so its slope is $-\frac{3}{4}$.

**Desmos 15-second method.** Graph the circle and `y - 5 = -3/4 (x - 5)`. The line touches the circle at exactly one point, confirming the tangent.

## Circles and Other Figures

Hard questions combine a circle with a triangle or a square. A square inscribed in a circle has a diagonal equal to the diameter, so a square with side $s$ sits in a circle of radius $\frac{s\sqrt{2}}{2}$. A triangle inscribed in a semicircle, with the diameter as one side, is a right triangle, which lets you use the Pythagorean theorem. When a question involves both shapes, look first for the segment they share: a diameter, a radius or a chord.

## Distance and Midpoint

Coordinate geometry questions often need two formulas that come straight from the Pythagorean theorem. The distance between $(x_1, y_1)$ and $(x_2, y_2)$ is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, and the midpoint is $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$. If the endpoints of a diameter are $(-1, 4)$ and $(7, -2)$, the center is the midpoint, $(3, 1)$, and the radius is half the distance, $\frac{1}{2}\sqrt{64 + 36} = 5$. The circle's equation is therefore $(x - 3)^2 + (y - 1)^2 = 25$.

## Quick Reference

- $(x - h)^2 + (y - k)^2 = r^2$: center $(h, k)$, radius $r$; watch the reversed signs.
- Complete the square for $x$ and $y$ separately, and add the same amounts to both sides.
- The radius is $\sqrt{r^2}$, never the number on the right side itself.
- Arc length: $\frac{\theta}{360} \cdot 2\pi r$ in degrees, or $r\theta$ in radians.
- Sector area: $\frac{\theta}{360} \cdot \pi r^2$ in degrees, or $\frac{1}{2}r^2\theta$ in radians.
- $180^\circ = \pi$ radians.
- An inscribed angle is half the central angle that intercepts the same arc.
- A tangent is perpendicular to the radius at the point of tangency.
