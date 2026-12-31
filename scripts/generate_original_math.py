"""Writes 738 original SAT Math questions that replace the ones taken from books.

Every question is built from a template written for Orbis. The answer is computed with
exact fractions and re-checked by substitution (`ok`), so no AI model is involved.
Each replacement keeps the id, domain, skill and difficulty of the row it replaces:
mock tests that use the id stay complete and balanced.

    python scripts/generate_original_math.py     # writes supabase/seeds/original_math.sql
"""
from __future__ import annotations

import json
import math
import random
import re
import sys
from collections import Counter, defaultdict
from fractions import Fraction as Fr
from itertools import combinations
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "supabase" / "seeds" / "original_math.sql"
SLOTS = ROOT / "scripts" / "original-math-slots.json"
T: dict[tuple[str, str], list] = defaultdict(list)


def t(skill: str, levels: str):
    def add(fn):
        for level in levels.split():
            T[(skill, level)].append(fn)
        return fn
    return add


def n(v) -> str:
    """A number as LaTeX without dollar signs."""
    v = Fr(v)
    if v.denominator == 1:
        return f"{v.numerator:,}".replace(",", "{,}") if abs(v) >= 10000 else str(v.numerator)
    d = v.denominator
    while d % 2 == 0:
        d //= 2
    while d % 5 == 0:
        d //= 5
    if d == 1 and v.denominator in (2, 4, 5, 10, 20, 25, 50, 100) and v.denominator != 2:
        return f"{float(v):g}"
    return ("-" if v < 0 else "") + f"\\frac{{{abs(v.numerator)}}}{{{v.denominator}}}"


def m(s) -> str:
    return f"${s if isinstance(s, str) else n(s)}$"


def term(c, s: str, first=False) -> str:
    if c == 0:
        return ""
    body = (n(abs(c)) if abs(c) != 1 or not s else "") + s
    if first:
        return ("-" if c < 0 else "") + body
    return (" - " if c < 0 else " + ") + body


def poly(*cs, v="x") -> str:
    """poly(1, -3, 2) -> x^2 - 3x + 2"""
    out, deg = "", len(cs) - 1
    for i, c in enumerate(cs):
        p = deg - i
        out += term(c, "" if p == 0 else v if p == 1 else f"{v}^{p}", first=not out)
    return out or "0"


def fac(a, v="x") -> str:
    """(x - a)"""
    return f"({poly(1, -a, v=v)})" if a else v


NAMES = ["Maya", "Jordan", "Priya", "Lucas", "Elena", "Marcus", "Naomi", "Owen", "Sofia", "Caleb", "Hana", "Diego"]
nz = lambda r, a, b: r.choice([i for i in range(a, b + 1) if i])

EQ, NE, NF = "Equivalent expressions", "Nonlinear equations", "Nonlinear functions"
L1, L2, LF, LI, SY = ("Linear equations in one variable", "Linear equations in two variables", "Linear functions",
                      "Linear inequalities", "Systems of two linear equations")
AV, CI, AN, RT = "Area and volume", "Circles", "Lines, angles, and triangles", "Right triangles and trigonometry"
IN, OV, PC, PR, RA, TV = ("Inference from sample statistics", "One-variable data", "Percentages", "Probability",
                          "Ratios, rates, proportional relationships, and units", "Two-variable data")
WHICH = "Which expression is equivalent to "


# Each template returns (question, correct, wrong answers in order of preference, explanation, ok).

# ---------------------------------------------------------------- Equivalent expressions
@t(EQ, "easy")
def _(r):
    a, b = r.randint(2, 9), r.randint(2, 9)
    f = lambda p, q: m(poly(1, p, q))
    return (WHICH + f"$(x + {a})(x - {b})$?", f(a - b, -a * b), [f(b - a, -a * b), f(a - b, a * b), f(a + b, -a * b), f(0, -a * b)],
            f"Multiply each term: $x^2 - {b}x + {a}x - {a * b}$. Combining the $x$-terms gives {f(a - b, -a * b)}.", (3 + a) * (3 - b) == 9 + 3 * (a - b) - a * b)


@t(EQ, "easy")
def _(r):
    a, b, c, d, e, g = r.randint(2, 9), nz(r, -9, 9), nz(r, -9, 9), r.randint(2, 9), nz(r, -9, 9), nz(r, -9, 9)
    f = lambda *k: m(poly(*k))
    return (WHICH + f"$({poly(a, b, c)}) + ({poly(d, e, g)})$?", f(a + d, b + e, c + g), [f(a + d, b - e, c + g), f(a + d, b + e, c - g), f(a * d, b + e, c + g), f(a - d, b + e, c + g)],
            f"Add like terms: ${a} + {d} = {a + d}$ for $x^2$, ${b} + ({e}) = {b + e}$ for $x$, and ${c} + ({g}) = {c + g}$ for the constants.", True)


@t(EQ, "easy")
def _(r):
    a, b, p, q = r.randint(2, 9), r.randint(2, 9), r.randint(2, 8), r.randint(3, 9)
    return (WHICH + f"$({a}x^{{{p}}})({b}x^{{{q}}})$?", f"${a * b}x^{{{p + q}}}$", [f"${a * b}x^{{{p * q}}}$", f"${a + b}x^{{{p + q}}}$", f"${a + b}x^{{{p * q}}}$"],
            f"Multiply the coefficients (${a} \\cdot {b} = {a * b}$) and add the exponents (${p} + {q} = {p + q}$).", True)


@t(EQ, "easy")
def _(r):
    g, a, b = r.randint(2, 9), r.randint(2, 7), r.randint(2, 9)
    if math.gcd(a, b) > 1:
        return None
    return (WHICH + f"${g * a}x^2 + {g * b}x$?", f"${g}x({a}x + {b})$", [f"${g}x({a}x + {g * b})$", f"${g}({a}x + {b})$", f"${g * a}x(x + {g * b})$", f"${g}x({a} + {b}x)$"],
            f"The greatest common factor of the two terms is ${g}x$. Factoring it out leaves ${a}x + {b}$.", True)


@t(EQ, "easy medium")
def _(r):
    a, b = r.randint(2, 9), r.randint(2, 11)
    if math.gcd(a, b) > 1:
        return None
    return (WHICH + f"${a * a}x^2 - {b * b}$?", f"$({a}x - {b})({a}x + {b})$", [f"$({a}x - {b})^2$", f"$({a * a}x - {b})(x + {b})$", f"$({a}x + {b})^2$"],
            f"This is a difference of squares: ${a * a}x^2 = ({a}x)^2$ and ${b * b} = {b}^2$, so it factors as $({a}x - {b})({a}x + {b})$.", True)


@t(EQ, "medium")
def _(r):
    a, b = r.randint(2, 7), nz(r, -9, 9)
    f = lambda *k: m(poly(*k))
    return (WHICH + f"$({poly(a, b)})^2$?", f(a * a, 2 * a * b, b * b), [f(a * a, 0, b * b), f(a * a, a * b, b * b), f(a, 2 * a * b, b * b), f(a * a, 2 * a * b, -b * b)],
            f"Use $(p + q)^2 = p^2 + 2pq + q^2$. The middle term is $2({a})({b})x = {2 * a * b}x$ and the constant is $({b})^2 = {b * b}$.", (a * 2 + b) ** 2 == a * a * 4 + 4 * a * b + b * b)


@t(EQ, "medium")
def _(r):
    a, b, c, d, e, g = r.randint(6, 12), nz(r, -9, 9), nz(r, -9, 9), r.randint(2, 5), nz(r, -9, 9), nz(r, -9, 9)
    f = lambda *k: m(poly(*k))
    return (WHICH + f"$({poly(a, b, c)}) - ({poly(d, e, g)})$?", f(a - d, b - e, c - g), [f(a - d, b + e, c + g), f(a - d, b - e, c + g), f(a - d, b + e, c - g), f(a + d, b - e, c - g)],
            f"Subtract every term in the second set of parentheses, not only the first one. The result is {f(a - d, b - e, c - g)}.", True)


@t(EQ, "medium")
def _(r):
    q, p = r.choice([3, 4, 5, 7]), r.randint(2, 9)
    if math.gcd(p, q) > 1:
        return None
    v = r.choice("xywk")
    return (f"For all positive values of ${v}$, which expression is equivalent to ${v}^{{\\frac{{{p}}}{{{q}}}}}$?", f"$\\sqrt[{q}]{{{v}^{{{p}}}}}$",
            [f"$\\sqrt[{p}]{{{v}^{{{q}}}}}$", f"$\\frac{{{v}^{{{p}}}}}{{{q}}}$", f"${v}^{{{p}}} - {v}^{{{q}}}$"],
            f"In a rational exponent the denominator is the index of the root and the numerator is the power, so the expression is the ${q}$th root of ${v}^{{{p}}}$.", True)


@t(EQ, "hard")
def _(r):
    a, c, b, d = r.randint(2, 7), r.randint(2, 7), nz(r, -6, 6), nz(r, -6, 6)
    if b == d:
        return None
    den = f"({poly(1, b)})({poly(1, d)})"
    f = lambda p, q: f"$\\frac{{{poly(p, q)}}}{{{den}}}$"
    s = a * d + c * b
    x = 20
    return (f"Which expression is equivalent to $\\frac{{{a}}}{{{poly(1, b)}}} + \\frac{{{c}}}{{{poly(1, d)}}}$, where the denominators are not $0$?", f(a + c, s),
            [f"$\\frac{{{a + c}}}{{{den}}}$", f"$\\frac{{{a + c}}}{{{poly(2, b + d)}}}$", f(a + c, a * b + c * d), f(a + c, b + d)],
            f"Use the common denominator ${den}$. The numerator is ${a}({poly(1, d)}) + {c}({poly(1, b)}) = {poly(a + c, s)}$.", Fr(a, x + b) + Fr(c, x + d) == Fr((a + c) * x + s, (x + b) * (x + d)))


@t(EQ, "hard")
def _(r):
    a, d, b, rem = r.randint(2, 6), r.randint(2, 7), nz(r, -9, 9), r.randint(2, 15)
    # (ax + b)(x - d) + rem
    q = (a, b - a * d, rem - b * d)
    return (f"The expression $\\frac{{{poly(*q)}}}{{{poly(1, -d)}}}$ is equivalent to ${poly(a, b)} + \\frac{{k}}{{{poly(1, -d)}}}$ for all $x \\neq {d}$, where $k$ is a constant. What is the value of $k$?",
            rem, [q[2], -rem, rem + b, q[2] + b], f"Multiply both sides by ${poly(1, -d)}$ and let $x = {d}$. The term with ${poly(a, b)}$ becomes $0$, so $k$ equals the numerator at $x = {d}$: ${a}({d})^2 + ({q[1]})({d}) + ({q[2]}) = {rem}$.",
            a * d * d + q[1] * d + q[2] == rem)


@t(EQ, "hard")
def _(r):
    a, b, c, d = r.randint(2, 6), r.randint(2, 9), r.randint(2, 6), r.randint(2, 9)
    return (f"The equation $({a}x + {b})({c}x - p) = {a * c}x^2 + qx - {b * d}$ is true for all values of $x$, where $p$ and $q$ are constants. What is the value of $q$?",
            b * c - a * d, [b * c + a * d, d, a * d - b * c, b * c, -a * d], f"Comparing constants, $-{b}p = -{b * d}$, so $p = {d}$. The $x$-coefficient on the left is ${b}({c}) - {a}p = {b * c} - {a * d} = {b * c - a * d}$.",
            (a + b) * (c - d) == a * c + (b * c - a * d) - b * d)


@t(EQ, "hard")
def _(r):
    h, q = r.randint(2, 9), nz(r, -12, 12)
    s = r.choice([1, -1])
    return (f"The expression ${poly(1, 2 * h * s, h * h + q)}$ can be written as $(x {'+' if s > 0 else '-'} {h})^2 + k$, where $k$ is a constant. What is the value of $k$?", q,
            [h * h + q, -q, q + h * h * 2, q - h], f"$(x {'+' if s > 0 else '-'} {h})^2 = {poly(1, 2 * h * s, h * h)}$. The original constant is ${h * h + q}$, so $k = {h * h + q} - {h * h} = {q}$.", True)


@t(EQ, "hard")
def _(r):
    c, i, a, b = r.randint(2, 4), 3, r.randint(1, 4), r.choice([4, 5, 7, 8, 10, 11])
    v = r.choice([("x", "y"), ("a", "b"), ("m", "n")])
    return (f"For all positive values of ${v[0]}$ and ${v[1]}$, which expression is equivalent to $\\sqrt[3]{{{c ** 3}{v[0]}^{{{3 * a}}}{v[1]}^{{{b}}}}}$?", f"${c}{v[0]}^{{{a}}}{v[1]}^{{\\frac{{{b}}}{{3}}}}$".replace("^{1}", ""),
            [f"${c}{v[0]}^{{{3 * a}}}{v[1]}^{{\\frac{{{b}}}{{3}}}}$", f"${c}{v[0]}^{{{a}}}{v[1]}^{{\\frac{{3}}{{{b}}}}}$".replace("^{1}", ""), f"${c ** 3}{v[0]}^{{{a}}}{v[1]}^{{\\frac{{{b}}}{{3}}}}$".replace("^{1}", "")],
            f"Take the cube root of each factor: the cube root of ${c ** 3}$ is ${c}$, and each exponent is divided by $3$.", True)


# ---------------------------------------------------------------- Nonlinear equations
@t(NE, "easy")
def _(r):
    a, b = r.randint(2, 12), r.randint(2, 12)
    if a == b:
        return None
    return (f"What is the positive solution to the equation $(x - {a})(x + {b}) = 0$?", a, [b, a + b, a * b, abs(a - b)],
            f"A product is $0$ when one factor is $0$, so $x = {a}$ or $x = -{b}$. The positive solution is ${a}$.", True)


@t(NE, "easy")
def _(r):
    a, x = r.randint(2, 6), r.randint(3, 11)
    return (f"If ${a}x^2 = {a * x * x}$ and $x > 0$, what is the value of $x$?", x, [x * x, a * x, 2 * x, a * x * x // 2],
            f"Divide both sides by ${a}$ to get $x^2 = {x * x}$. Because $x > 0$, $x = {x}$.", a * x ** 2 == a * x * x)


@t(NE, "easy")
def _(r):
    a, b = r.randint(2, 15), r.randint(3, 11)
    return (f"What value of $x$ satisfies the equation $\\sqrt{{x + {a}}} = {b}$?", b * b - a, [b - a, b * b + a, b * b, 2 * b - a],
            f"Square both sides: $x + {a} = {b * b}$. Then $x = {b * b - a}$.", math.isqrt(b * b - a + a) == b)


@t(NE, "easy medium")
def _(r):
    a, b = r.randint(2, 12), r.randint(3, 14)
    if a == b:
        return None
    return (f"What is the sum of the solutions to the equation $|x - {a}| = {b}$?", 2 * a, [a + b, 2 * b, a, 0],
            f"The solutions are $x = {a} + {b} = {a + b}$ and $x = {a} - {b} = {a - b}$. Their sum is ${2 * a}$.", (a + b) + (a - b) == 2 * a)


@t(NE, "medium")
def _(r):
    p, q = r.randint(2, 11), -r.randint(2, 11)
    if p + q == 0:
        return None
    return (f"What is the greater solution to the equation ${poly(1, -(p + q), p * q)} = 0$?", p, [-q, q, p + q, -p],
            f"Factor the left side: $(x - {p})(x + {-q}) = 0$. The solutions are ${p}$ and ${q}$, and the greater one is ${p}$.", p * p - (p + q) * p + p * q == 0)


@t(NE, "medium")
def _(r):
    b, c, x = r.randint(1, 8), r.randint(2, 9), r.randint(2, 9)
    a = c * x
    return (f"What is the solution to the equation $\\frac{{{a}}}{{x - {b}}} = {c}$?", x + b, [x, x - b, a + b, a * c + b],
            f"Multiply both sides by $x - {b}$ and divide by ${c}$: $x - {b} = {x}$. So $x = {x + b}$, which does not make the denominator $0$.", Fr(a, x) == c)


@t(NE, "medium")
def _(r):
    a, p, q = r.randint(2, 5), nz(r, -7, 9), nz(r, -7, 9)
    if p == q or p + q == 0:
        return None
    return (f"What is the sum of the solutions to the equation ${poly(a, -a * (p + q), a * p * q)} = 0$?", p + q, [-(p + q), a * (p + q), p * q, -p * q],
            f"For $ax^2 + bx + c = 0$ the sum of the solutions is $-\\frac{{b}}{{a}}$. Here it is $-\\frac{{{-a * (p + q)}}}{{{a}}} = {p + q}$.", True)


@t(NE, "hard")
def _(r):
    a, h = r.choice([1, 4, 9]), r.randint(2, 9)
    s = math.isqrt(a)
    b = 2 * s * h
    return (f"In the equation ${poly(a, -b, 0)} + c = 0$, $c$ is a constant. The equation has exactly one real solution. What is the value of $c$?", h * h, [b, h, b * b, 4 * h * h, -h * h],
            f"A quadratic equation has exactly one real solution when $b^2 - 4ac = 0$. So $({-b})^2 - 4({a})c = 0$, and $c = \\frac{{{b * b}}}{{{4 * a}}} = {h * h}$.", b * b == 4 * a * h * h)


@t(NE, "hard")
def _(r):
    k, h, c = r.randint(1, 6), nz(r, -5, 6), r.randint(1, 12)
    # x^2 + bx + c = mx + d touching at x = h
    mm = r.randint(1, 8)
    b = mm - 2 * h
    d = c - h * h
    if b == 0 or d == 0:
        return None
    return (f"In the $xy$-plane, the line $y = {poly(mm, 0)} + d$ intersects the parabola $y = {poly(1, b, c)}$ at exactly one point, where $d$ is a constant. What is the value of $d$?", d, [c, c + h * h, -d, h * h, h],
            f"Set the equations equal: ${poly(1, b - mm, c)} - d = 0$. One intersection means the discriminant is $0$: $({b - mm})^2 - 4({c} - d) = 0$, so ${c} - d = {h * h}$ and $d = {d}$.", (b - mm) ** 2 == 4 * (c - d))


@t(NE, "hard")
def _(r):
    x, b = r.randint(5, 14), r.randint(1, 4)
    a = (x - b) ** 2 - x
    # x^2 - (2b+1)x + b^2 - a = 0
    other = 2 * b + 1 - x
    if a <= 0 or other + a < 0 or other - b >= 0:
        return None
    return (f"What is the solution to the equation $\\sqrt{{x + {a}}} = x - {b}$?", f"${x}$ only", [f"${other}$ only", f"${other}$ and ${x}$", f"${x - b}$ only"],
            f"Squaring gives $x + {a} = (x - {b})^2$, whose solutions are ${x}$ and ${other}$. For $x = {other}$ the right side is negative, so that value is extraneous. Only $x = {x}$ works.", (x - b) ** 2 == x + a and (other - b) ** 2 == other + a)


@t(NE, "hard")
def _(r):
    b, c = r.choice([3, 5, 7, 9, 11]), r.randint(1, 9)
    k = b * b - 4 * c
    if k <= 0 or math.isqrt(k) ** 2 == k:
        return None
    return (f"The solutions to ${poly(1, b, c)} = 0$ can be written as $x = \\frac{{-{b} \\pm \\sqrt{{k}}}}{{2}}$, where $k$ is a constant. What is the value of $k$?", k, [b * b + 4 * c, b * b - c, b * b, 4 * c],
            f"By the quadratic formula, $k = b^2 - 4ac = {b * b} - 4(1)({c}) = {k}$.", True)


@t(NE, "hard")
def _(r):
    a, p, q = r.randint(2, 5), r.randint(2, 9), r.randint(2, 9)
    return (f"The equation ${a}x^2 - {a * (p + q)}x + {a}w = 0$, where $w$ is a constant, has solutions ${p}$ and $t$. What is the value of $w$?", p * q, [q, p + q, a * p * q, a * q],
            f"The sum of the solutions is $\\frac{{{a * (p + q)}}}{{{a}}} = {p + q}$, so $t = {q}$. Their product is $\\frac{{{a}w}}{{{a}}} = w$, so $w = {p} \\cdot {q} = {p * q}$.", p != q or None)


# ---------------------------------------------------------------- Nonlinear functions
@t(NF, "easy")
def _(r):
    a, b, c, x = r.randint(2, 5), nz(r, -6, 6), nz(r, -9, 9), r.choice([-3, -2, 2, 3, 4])
    v = a * x * x + b * x + c
    return (f"The function $f$ is defined by $f(x) = {poly(a, b, c)}$. What is the value of $f({x})$?", v, [a * a * x * x + b * x + c, a * x * 2 + b * x + c, a * x * x - b * x + c, v - c, -v],
            f"Substitute $x = {x}$: ${a}({x * x}) + ({b})({x}) + ({c}) = {v}$.", True)


@t(NF, "easy")
def _(r):
    a, p, th = r.randint(12, 95) * 10, r.randint(2, 9), r.choice([("bacteria in a sample", "hours"), ("followers of a science podcast", "months"), ("trees in a restored forest", "years"), ("members of an online chess club", "weeks")])
    return (f"The function $P(t) = {a}({n(1 + Fr(p, 100))})^t$ models the number of {th[0]} $t$ {th[1]} after observations began. What does ${a}$ represent in this model?",
            f"The number of {th[0]} when observations began", [f"The number of {th[0]} added each {th[1][:-1]}", f"The percent increase in the number of {th[0]} each {th[1][:-1]}", f"The number of {th[0]} after $1$ {th[1][:-1]}"],
            f"When $t = 0$, $P(0) = {a} \\cdot 1 = {a}$, so ${a}$ is the starting number.", True)


@t(NF, "easy")
def _(r):
    a, b, e = r.randint(2, 9), r.randint(2, 5), r.randint(2, 4)
    return (f"The function $g$ is defined by $g(x) = {a}({b})^x$. What is the value of $g({e})$?", a * b ** e, [(a * b) ** e, a * b * e, a + b ** e, b ** e],
            f"Raise ${b}$ to the power first: ${b}^{e} = {b ** e}$. Then ${a} \\cdot {b ** e} = {a * b ** e}$.", True)


@t(NF, "easy")
def _(r):
    a, b = r.randint(2, 9), r.randint(2, 9)
    if a == b:
        return None
    return (f"The function $h$ is defined by $h(x) = (x - {a})(x + {b})$. At which points does the graph of $y = h(x)$ in the $xy$-plane cross the $x$-axis?", f"$({a}, 0)$ and $(-{b}, 0)$",
            [f"$(-{a}, 0)$ and $({b}, 0)$", f"$({a}, 0)$ and $({b}, 0)$", f"$(0, {a})$ and $(0, -{b})$"], f"The graph crosses the $x$-axis where $h(x) = 0$, which happens at $x = {a}$ and $x = -{b}$.", True)


@t(NF, "easy")
def _(r):
    a, k, c = r.randint(2, 9), r.randint(2, 6), nz(r, -9, 9)
    return (f"What is the $y$-intercept of the graph of $y = {a}({k})^x {'+' if c > 0 else '-'} {abs(c)}$ in the $xy$-plane?", f"$(0, {a + c})$", [f"$(0, {c})$", f"$(0, {a})$", f"$(0, {a * k + c})$", f"$({a + c}, 0)$"],
            f"At $x = 0$, ${k}^0 = 1$, so $y = {a} + ({c}) = {a + c}$.", True)


@t(NF, "medium")
def _(r):
    a, h, k = r.randint(1, 4), r.randint(2, 7), nz(r, -15, 15)
    return (f"The function $f$ is defined by $f(x) = {poly(a, -2 * a * h, a * h * h + k)}$. What is the minimum value of $f(x)$?", k, [h, a * h * h + k, -h, -k, k - a * h],
            f"The minimum is at $x = -\\frac{{b}}{{2a}} = {h}$. Then $f({h}) = {k}$. Note that ${h}$ is where the minimum occurs, not the minimum value.", a * h * h - 2 * a * h * h + a * h * h + k == k)


@t(NF, "medium")
def _(r):
    p, a = r.choice([3, 4, 6, 7, 8, 12, 15, 25]), r.randint(12, 90) * 100
    up = r.random() < .5
    th, w = r.choice([("The population of a town", "year"), ("The value of a savings account, in dollars,", "year"), ("The number of downloads of an app", "month"), ("The attendance at a festival", "year")]) if up else r.choice([("The value of a delivery van, in dollars,", "year"), ("The number of fish in a lake", "year"), ("The number of print subscribers to a newspaper", "month")])
    f = lambda b: f"$N(t) = {n(a)}({n(b)})^t$"
    q = Fr(p, 100)
    g = 1 + q if up else 1 - q
    return (f"{th} is ${n(a)}$ now and {'increases' if up else 'decreases'} by ${p}\\%$ each {w}. Which function $N$ models this quantity $t$ {w}s from now?", f(g), [f(1 - q if up else 1 + q), f(q), f(1 + q * 10 if up and p < 10 else 1 + p if up else 1 - q / 10), f"$N(t) = {n(a)} {'+' if up else '-'} {n(q)}t$"],
            f"A change of ${p}\\%$ each {w} means multiplying by $1 {'+' if up else '-'} {n(q)} = {n(g)}$ each {w}.", True)


@t(NF, "medium")
def _(r):
    h0, v = r.randint(3, 40), r.choice([32, 48, 64, 80, 96])
    who = r.choice(["ball is thrown upward from a platform", "small rocket is launched from a rooftop", "beanbag is tossed upward from a balcony", "flare is fired upward from a boat deck"])
    return (f"A {who}. Its height above the ground, in feet, $t$ seconds later is given by $h(t) = -16t^2 + {v}t + {h0}$. What is the best interpretation of ${h0}$ in this context?",
            f"The object starts ${h0}$ feet above the ground.", [f"The object reaches a maximum height of ${h0}$ feet.", f"The object hits the ground after ${h0}$ seconds.", f"The object starts with a speed of ${h0}$ feet per second."],
            f"At $t = 0$, $h(0) = {h0}$, which is the height at the moment of launch.", True)


@t(NF, "medium")
def _(r):
    a, b, c, k = r.randint(1, 3), nz(r, -5, 5), r.randint(2, 6), nz(r, -8, 8)
    sg = lambda s: "+" if s > 0 else "-"
    f = lambda s, u: f"$y = f(x {sg(s)} {abs(s)}) {sg(u)} {abs(u)}$"
    d1, d2 = r.choice(["right", "left"]), "up" if k > 0 else "down"
    s = -c if d1 == "right" else c
    return (f"The graph of $y = f(x)$ in the $xy$-plane is shifted ${c}$ units {d1} and ${abs(k)}$ units {d2}. Which equation represents the new graph?", f(s, k), [f(-s, k), f(s, -k), f(-s, -k)],
            f"A shift to the {d1} by ${c}$ replaces $x$ with $x {sg(s)} {c}$. A shift {d2} by ${abs(k)}$ {'adds' if k > 0 else 'subtracts'} ${abs(k)}$ outside the function.", True)


@t(NF, "medium")
def _(r):
    h, k, a = r.choice([3, 4, 5, 6, 8, 12]), r.randint(2, 4), r.choice([160, 240, 320, 400, 480, 640, 800, 960])
    s, u = r.choice([("medicine in a patient's bloodstream, in milligrams,", "hours"), ("radioactive tracer in a sample, in milligrams,", "days"), ("cleaning agent left in a tank, in grams,", "hours")])
    return (f"The amount of a {s} is halved every ${h}$ {u}. If the amount is ${a}$ now, what will it be ${h * k}$ {u} from now?", Fr(a, 2 ** k), [Fr(a, 2 * k), Fr(a, 2 ** (k - 1)), Fr(a, 2 ** (k + 1)), Fr(a, h)],
            f"${h * k}$ {u} is ${k}$ half-lives, so the amount is ${a} \\cdot \\left(\\frac{{1}}{{2}}\\right)^{k} = {n(Fr(a, 2 ** k))}$.", True) if a % 2 ** (k + 1) == 0 else None


@t(NF, "medium")
def _(r):
    a, b = r.randint(2, 9), r.randint(2, 5)
    return (f"For the exponential function $f$, $f(0) = {a}$, $f(1) = {a * b}$, and $f(2) = {a * b * b}$. Which equation defines $f$?", f"$f(x) = {a}({b})^x$", [f"$f(x) = {b}({a})^x$", f"$f(x) = {a * b}({b})^x$", f"$f(x) = ({a * b})^x$", f"$f(x) = {a}x^{{{b}}}$"],
            f"$f(0) = {a}$ gives the initial value ${a}$. Each time $x$ increases by $1$ the output is multiplied by ${b}$, so $f(x) = {a}({b})^x$.", a != b or None)


@t(NF, "hard")
def _(r):
    a, p, q = r.randint(1, 4), r.randint(3, 11), -r.randint(1, 9)
    mid = Fr(p + q, 2)
    if (p + q) % 2 or p + q == 0:
        return None
    lead = "" if a == 1 else str(a)
    k = a * (mid - p) * (mid - q)
    return (f"The function $f$ is defined by $f(x) = {lead}(x - {p})(x + {-q})$. What is the minimum value of $f(x)$?", k, [mid, a * p * q, -k, k / a if a > 1 else k - mid, p * q],
            f"The minimum is halfway between the zeros ${p}$ and ${q}$, at $x = {n(mid)}$. Then $f({n(mid)}) = {a}({n(mid - p)})({n(mid - q)}) = {n(k)}$.", True)


@t(NF, "hard")
def _(r):
    p, q, a, x = nz(r, -6, 6), nz(r, -6, 6), r.choice([-3, -2, 2, 3, 4]), 0
    if p >= q:
        return None
    y = a * p * q
    x2 = q + r.randint(1, 3)
    v = a * (x2 - p) * (x2 - q)
    return (f"In the $xy$-plane, the graph of a quadratic function $f$ crosses the $x$-axis at ${p}$ and ${q}$ and passes through the point $(0, {y})$. What is the value of $f({x2})$?", v, [Fr(v, a), -v, v + y, y, a * x2],
            f"Write $f(x) = a{fac(p)}{fac(q)}$. From $f(0) = {y}$, $a = {a}$. Then $f({x2}) = {a}({x2 - p})({x2 - q}) = {v}$.", a * (0 - p) * (0 - q) == y)


@t(NF, "hard")
def _(r):
    a, p, k = r.randint(11, 80) * 10, r.choice([5, 8, 12, 15, 20, 30]), r.choice([2, 3, 4, 5, 6])
    u, th = r.choice([("years", "the number of visitors to a national park"), ("months", "the number of users of a language app"), ("weeks", "the number of plants in a greenhouse"), ("hours", "the number of cells in a culture")])
    return (f"The function $M(t) = {a}({n(1 + Fr(p, 100))})^{{\\frac{{t}}{{{k}}}}}$ gives {th} $t$ {u} after a study began. Which statement is the best interpretation of the model?",
            f"The quantity increases by ${p}\\%$ every ${k}$ {u}.", [f"The quantity increases by ${p}\\%$ every {u[:-1]}.", f"The quantity increases by ${k}\\%$ every ${p}$ {u}.", f"The quantity increases by ${p}$ every ${k}$ {u}."],
            f"The exponent $\\frac{{t}}{{{k}}}$ grows by $1$ each time $t$ grows by ${k}$. Each such step multiplies the quantity by ${n(1 + Fr(p, 100))}$, an increase of ${p}\\%$.", True)


@t(NF, "hard")
def _(r):
    p, d = nz(r, -5, 8), r.choice([4, 6, 8, 10, 12])
    q, h = p + d, p + d // 2
    return (f"For the quadratic function $f$, $f({p}) = f({q})$. The graph of $y = f(x)$ in the $xy$-plane has its vertex at the point $(h, k)$. What is the value of $h$?", h, [p + q, d, d // 2, Fr(d, 4), -h],
            f"A parabola is symmetric about the vertical line through its vertex. Points with equal outputs are the same distance from it, so $h = \\frac{{{p} + {q}}}{{2}} = {h}$.", h - p == q - h)


@t(NF, "hard")
def _(r):
    base, step, sold, drop = r.choice([(10, 1, 200, 10), (12, 1, 180, 10), (20, 1, 300, 10), (15, 1, 250, 10), (8, 1, 160, 10), (30, 2, 240, 8), (24, 2, 200, 10), (16, 1, 280, 14)])
    item = r.choice(["museum ticket", "handmade mug", "concert poster", "guided tour", "sketchbook", "used textbook"])
    # (base + step x)(sold - drop x)
    x = Fr(sold * step - base * drop, 2 * step * drop)
    if x.denominator != 1 or x <= 0:
        return None
    best = base + step * x
    return (f"At a price of ${base}$ dollars, a shop sells ${sold}$ {item}s each month. For every increase of ${step}$ {'dollar' if step == 1 else 'dollars'} in the price, it sells ${drop}$ fewer. What price, in dollars, gives the greatest monthly revenue?",
            best, [x, base + x * 2 * step, best + step, Fr(sold, drop), best - step * 2], f"After $x$ increases the revenue is $({base} + {step}x)({sold} - {drop}x)$. Its zeros are $x = {n(Fr(-base, step))}$ and $x = {n(Fr(sold, drop))}$, so the maximum is at the midpoint $x = {n(x)}$. The price is ${base} + {step}({n(x)}) = {n(best)}$ dollars.",
            all((base + step * x) * (sold - drop * x) >= (base + step * y) * (sold - drop * y) for y in range(0, sold // drop)))


@t(NF, "hard")
def _(r):
    b, c, s = r.choice([-10, -8, -6, -4, 4, 6, 8, 10]), nz(r, -9, 9), r.randint(1, 6)
    h = -b // 2
    return (f"The function $f$ is defined by $f(x) = {poly(1, b, c)}$, and $g(x) = f(x + {s})$. For what value of $x$ does $g(x)$ reach its minimum?", h - s, [h, h + s, c - h * h, s - h],
            f"$f$ reaches its minimum at $x = -\\frac{{{b}}}{{2}} = {h}$. Replacing $x$ with $x + {s}$ shifts the graph ${s}$ units left, so the minimum of $g$ is at $x = {h} - {s} = {h - s}$.", True)


@t(NF, "hard")
def _(r):
    b, k, a = r.choice([2, 3, 4, 5]), r.choice([2, 3]), r.randint(2, 9)
    return (f"For an exponential function $f$, the value of $f(x)$ is multiplied by ${b ** k}$ each time $x$ increases by ${k}$. If $f(0) = {a}$, what is the value of $f(1)$?", a * b, [a * b ** k, a + b, Fr(a * b ** k, k), a * k],
            f"If $f(x) = {a}(b)^x$, then $b^{k} = {b ** k}$, so $b = {b}$. Therefore $f(1) = {a} \\cdot {b} = {a * b}$.", True)


@t(NF, "hard")
def _(r):
    c, a, b = nz(r, -4, 4), nz(r, -5, 5), nz(r, -9, 9)
    # p(x) = x^3 + ax^2 + bx + k, factor (x - c)
    k = -(c ** 3 + a * c * c + b * c)
    if k == 0 or c in (1, -1) and r.random() < .5:
        return None
    return (f"The polynomial $p(x) = {poly(1, a, b, 0)} + k$ has ${poly(1, -c)}$ as a factor, where $k$ is a constant. What is the value of $k$?", k, [-k, c, k + c, -k + 2 * b, k - b],
            f"If ${poly(1, -c)}$ is a factor, then $p({c}) = 0$. So ${c ** 3} + ({a * c * c}) + ({b * c}) + k = 0$, and $k = {k}$.", c ** 3 + a * c * c + b * c + k == 0)


@t(NF, "hard")
def _(r):
    a, b, c, x = r.randint(2, 5), nz(r, -7, 7), nz(r, -9, 9), r.randint(1, 4)
    g = a * x + b
    v = g * g + c
    return (f"The functions $f$ and $g$ are defined by $f(x) = {poly(1, 0, c)}$ and $g(x) = {poly(a, b)}$. What is the value of $f(g({x}))$?", v, [a * (x * x + c) + b, g * (x * x + c), g * g, 2 * g + c, g + x * x + c],
            f"First find $g({x}) = {g}$. Then $f({g}) = {g}^2 + ({c}) = {v}$.".replace(f"{g}^2", f"({g})^2"), True)


# ---------------------------------------------------------------- Linear equations in one variable
@t(L1, "easy")
def _(r):
    a, x, b = r.randint(3, 9), r.randint(2, 14), nz(r, -15, 15)
    return (f"If ${poly(a, b)} = {a * x + b}$, what is the value of $x$?", x, [a * x, x + b, x + 1, a * x + 2 * b, x - 2],
            f"{'Subtract' if b > 0 else 'Add'} ${abs(b)}$ {'from' if b > 0 else 'to'} both sides to get ${a}x = {a * x}$, then divide by ${a}$: $x = {x}$.", True)


@t(L1, "easy")
def _(r):
    f, c, k = r.randint(5, 40), r.randint(3, 15), r.randint(4, 15)
    s = r.choice([("bike shop charges {f} dollars plus {c} dollars per hour to rent a bike", "hours was the bike rented"), ("print shop charges a setup fee of {f} dollars plus {c} dollars per poster", "posters were ordered"), ("climbing gym charges a joining fee of {f} dollars plus {c} dollars per visit", "visits were made")])
    return (f"A {s[0].format(f=m(f), c=m(c))}. If the total charge was ${f + c * k}$ dollars, how many {s[1]}?".replace("how many hours was", "for how many hours was"), k, [k + 1, f + c * k - c, k - 1, k + 3, (f + c * k) // c + 2],
            f"Solve ${f} + {c}x = {f + c * k}$. Subtracting ${f}$ gives ${c}x = {c * k}$, so $x = {k}$.", True)


@t(L1, "medium")
def _(r):
    a, b, c, x = r.randint(4, 9), nz(r, -6, 6), r.randint(2, 3), nz(r, -8, 9)
    d = a * (x + b) - c * x
    return (f"What is the solution to the equation ${a}({poly(1, b)}) = {poly(c, d)}$?", x, [-x, x + b, Fr(d - b, a - c), Fr(d + a * b, a - c), x + 1],
            f"Distribute: ${poly(a, a * b)} = {poly(c, d)}$. Then ${a - c}x = {d - a * b}$, so $x = {x}$.", d != 0 or None)


@t(L1, "medium")
def _(r):
    a, b, k, x = r.randint(2, 7), r.randint(2, 9), r.randint(2, 5), r.randint(2, 12)
    c = r.randint(1, 10)
    return (f"If ${a}x + {b} = {a * x + b}$, what is the value of ${a * k}x + {b * k + c}$?", k * (a * x + b) + c, [k * (a * x + b), (a * x + b) + c, k * a * x + c, x],
            f"Notice that ${a * k}x + {b * k} = {k}({a}x + {b}) = {k}({a * x + b}) = {k * (a * x + b)}$. Adding ${c}$ gives ${k * (a * x + b) + c}$.", a * k * x + b * k + c == k * (a * x + b) + c)


@t(L1, "medium")
def _(r):
    f1, c1, d, k = r.randint(10, 30), r.randint(6, 12), r.randint(2, 5), r.randint(3, 14)
    c2 = c1 - d
    f2 = f1 + d * k
    p = r.choice(["streaming", "parking", "tutoring", "kayak rental", "coworking"])
    unit = {"streaming": "movie", "parking": "day", "tutoring": "session", "kayak rental": "hour", "coworking": "day"}[p]
    return (f"One {p} plan costs ${f1}$ dollars plus ${c1}$ dollars per {unit}. Another costs ${f2}$ dollars plus ${c2}$ dollars per {unit}. For how many {unit}s do the two plans cost the same?", k, [f2 - f1, d, k + d, Fr(f1 + f2, c1 + c2), k * 2],
            f"Set the costs equal: ${f1} + {c1}x = {f2} + {c2}x$. Then ${d}x = {f2 - f1}$, so $x = {k}$.", f1 + c1 * k == f2 + c2 * k and c2 > 0)


@t(L1, "hard")
def _(r):
    a, b, c, inf = r.randint(2, 7), r.randint(2, 9), r.randint(2, 6), r.random() < .5
    if inf:
        return (f"In the equation ${a}({c}x + {b}) = {a * c}x + k$, $k$ is a constant. If the equation has infinitely many solutions, what is the value of $k$?", a * b, [b, a * c, a + b, 0],
                f"Distributing gives ${a * c}x + {a * b} = {a * c}x + k$. This is true for every $x$ only when $k = {a * b}$.", True)
    d = a * b + r.randint(1, 9)
    return (f"In the equation ${a}({c}x + {b}) = kx + {d}$, $k$ is a constant. If the equation has no solution, what is the value of $k$?", a * c, [c, a + c, a * b, d, a],
            f"The left side is ${a * c}x + {a * b}$. There is no solution when the $x$-coefficients match and the constants differ, so $k = {a * c}$ (and ${a * b} \\neq {d}$).", True)


@t(L1, "hard")
def _(r):
    p, q, x, a = r.choice([(2, 3), (3, 4), (2, 5), (3, 5), (4, 5)]) + (nz(r, -9, 9), r.randint(1, 7))
    x *= p * q
    s = Fr(x, p) - Fr(x - 0, q) + a
    return (f"What value of $x$ satisfies the equation $\\frac{{x}}{{{p}}} + {a} = \\frac{{x}}{{{q}}} + {n(s)}$?" if s > 0 else f"What value of $x$ satisfies the equation $\\frac{{x}}{{{p}}} + {a} = \\frac{{x}}{{{q}}} - {n(-s)}$?", x, [-x, Fr(x, p), Fr(x, q), Fr(x, p * q), x + p * q],
            f"Multiply both sides by ${p * q}$: ${q}x + {a * p * q} = {p}x {'+' if s > 0 else '-'} {n(abs(s) * p * q)}$. Then ${q - p if q - p > 1 else ''}x = {n((s - a) * p * q)}$, so $x = {x}$.", Fr(x, p) + a == Fr(x, q) + s and s != 0)


# ---------------------------------------------------------------- Linear equations in two variables
@t(L2, "easy medium")
def _(r):
    a, b = r.sample(range(3, 15), 2)
    x, y = r.randint(3, 9), r.randint(3, 9)
    p = r.choice([("adult tickets", "student tickets"), ("large boxes", "small boxes"), ("notebooks", "sketchbooks")])
    f = lambda s: f"${s}$"
    tot = a * x + b * y
    return (f"A club bought $x$ {p[0]} at ${a}$ dollars each and $y$ {p[1]} at ${b}$ dollars each for a total of ${tot}$ dollars. Which equation represents this situation?", f(f"{a}x + {b}y = {tot}"),
            [f(f"{b}x + {a}y = {tot}"), f(f"x + y = {tot}"), f(f"{a + b}xy = {tot}")], f"The {p[0]} cost ${a}x$ dollars and the {p[1]} cost ${b}y$ dollars. Together they cost ${tot}$ dollars.", True)


@t(L2, "medium")
def _(r):
    a, b, k = r.randint(2, 7), r.randint(2, 7), r.randint(2, 6)
    if a == b:
        return None
    c = a * b * k
    return (f"The graph of ${a}x + {b}y = {c}$ in the $xy$-plane crosses the $x$-axis at $(p, 0)$. What is the value of $p$?", b * k, [a * k, c, -b * k, Fr(a, b)],
            f"On the $x$-axis $y = 0$, so ${a}p = {c}$ and $p = {b * k}$.", a * b * k == c)


@t(L2, "hard")
def _(r):
    a, b, x0, y0 = r.randint(2, 7), r.randint(2, 7), nz(r, -5, 6), nz(r, -5, 6)
    if math.gcd(a, b) > 1:
        return None
    f = lambda p, q, c: f"${p}x {'+' if q > 0 else '-'} {abs(q)}y = {c}$"
    return (f"In the $xy$-plane, line $k$ is perpendicular to the line ${a}x + {b}y = {a * b}$ and passes through the point $({x0}, {y0})$. Which equation defines line $k$?", f(b, -a, b * x0 - a * y0),
            [f(a, b, a * x0 + b * y0), f(b, a, b * x0 + a * y0), f(a, -b, a * x0 - b * y0)], f"The given line has slope $-\\frac{{{a}}}{{{b}}}$, so line $k$ has slope $\\frac{{{b}}}{{{a}}}$. That matches ${b}x - {a}y = c$, and the point gives $c = {b * x0} - ({a * y0}) = {b * x0 - a * y0}$.", True)


# ---------------------------------------------------------------- Linear functions
@t(LF, "easy")
def _(r):
    a, b, x = nz(r, -9, 9), nz(r, -20, 20), nz(r, -6, 9)
    if abs(a) == 1:
        return None
    return (f"The function $f$ is defined by $f(x) = {poly(a, b)}$. What is the value of $f({x})$?", a * x + b, [a * x - b, a + x + b, -a * x + b, a * (x + b), x + b],
            f"Substitute $x = {x}$: ${a}({x}) + ({b}) = {a * x + b}$.", True)


@t(LF, "easy")
def _(r):
    c, f0, (th, u, what) = r.randint(3, 25), r.randint(20, 150), r.choice([("the total cost, in dollars, of renting a hall for $x$ hours", "hour", "cost"), ("the height, in centimeters, of a plant $x$ weeks after it was measured", "week", "height"), ("the amount, in dollars, in a savings jar after $x$ weeks", "week", "amount"), ("the number of gallons in a tank $x$ minutes after a pump starts", "minute", "volume")])
    return (f"The function $g(x) = {c}x + {f0}$ gives {th}. What is the best interpretation of ${c}$ in this context?", f"The {what} increases by ${c}$ for each additional {u}.",
            [f"The {what} is ${c}$ when $x = 0$.", f"The {what} increases by ${f0}$ for each additional {u}.", f"The {what} is ${c}$ after ${f0}$ {u}s."], f"The coefficient of $x$ is the slope, the change in the output each time $x$ increases by $1$ {u}.", True)


@t(LF, "easy")
def _(r):
    a, c = r.randint(15, 90), r.randint(3, 14)
    nm = r.choice(NAMES)
    s = r.choice([f"{nm} has {m(a)} dollars saved and saves {m(c)} more dollars each week", f"A tank holds {m(a)} liters of water and is filled at {m(c)} liters per minute", f"A courier charges {m(a)} dollars plus {m(c)} dollars per mile", f"{nm} has read {m(a)} pages and reads {m(c)} more pages each day"])
    f = lambda p, q: f"$f(x) = {p}x + {q}$"
    u = {"saves": "weeks", "filled": "minutes", "courier": "miles", "read": "days"}[next(k for k in ("saves", "filled", "courier", "read") if k in s)]
    return (f"{s}. Which function gives the total amount for $x$ {u}?", f(c, a), [f(a, c), f"$f(x) = {a + c}x$", f"$f(x) = {a} - {c}x$", f"$f(x) = {c}x - {a}$"],
            f"The starting amount ${a}$ is the constant, and the rate ${c}$ multiplies the number of {u}.", True)


@t(LF, "easy medium")
def _(r):
    a, b, x = r.randint(2, 9), nz(r, -15, 15), r.randint(2, 12)
    return (f"The function $h$ is defined by $h(x) = {poly(a, b)}$. For what value of $x$ is $h(x) = {a * x + b}$?", x, [a * (a * x + b) + b, x + b, a * x, x + 2, x - 1],
            f"Solve ${poly(a, b)} = {a * x + b}$: ${a}x = {a * x}$, so $x = {x}$.", True)


@t(LF, "medium")
def _(r):
    a, b, x1, d, x3 = nz(r, -6, 7), nz(r, -9, 9), r.randint(1, 4), r.randint(2, 4), r.randint(9, 14)
    x2 = x1 + d
    f = lambda x: a * x + b
    return (f"For the linear function $f$, $f({x1}) = {f(x1)}$ and $f({x2}) = {f(x2)}$. What is the value of $f({x3})$?", f(x3), [f(x3) - b, f(x3 - 1), f(x2) + a, a * x3 - b, f(x3) + d],
            f"The slope is $\\frac{{{f(x2)} - ({f(x1)})}}{{{x2} - {x1}}} = {a}$, so $f(x) = {poly(a, b)}$. Then $f({x3}) = {f(x3)}$.", True)


@t(LF, "medium")
def _(r):
    s, d, k = r.randint(20, 60) * 10, r.randint(6, 25), r.randint(5, 16)
    th = r.choice([("A water tank contains {s} gallons", "gallons", "hour"), ("A printer starts with {s} sheets of paper", "sheets", "minute"), ("A prepaid card holds {s} points", "points", "day")])
    if s - d * k <= 0:
        return None
    return (f"{th[0].format(s=m(s))} and loses ${d}$ {th[1]} each {th[2]}. How many {th[1]} remain after ${k}$ {th[2]}s?", s - d * k, [d * k, s - d, s + d * k, s - d * (k - 1), s - k],
            f"The amount after $x$ {th[2]}s is ${s} - {d}x$. For $x = {k}$ this is ${s} - {d * k} = {s - d * k}$.", True)


@t(LF, "hard")
def _(r):
    a, b, c = r.randint(2, 7), nz(r, -9, 9), r.randint(2, 6)
    f = lambda p, q: f"$g(x) = {poly(p, q)}$"
    s = r.choice([1, -1])
    return (f"The function $f$ is defined by $f(x) = {poly(a, b)}$, and $g(x) = f({poly(1, s * c)}) $. Which equation defines $g$?".replace(") $", ")$"), f(a, b + s * a * c), [f(a, b + s * c), f(a, b - s * a * c), f(a + s * c, b), f(a, b - s * c)],
            f"Replace $x$ with ${poly(1, s * c)}$: ${a}({poly(1, s * c)}) + ({b}) = {poly(a, b + s * a * c)}$.", a * (1 + s * c) + b == a + b + s * a * c)


@t(LF, "hard")
def _(r):
    p, q, k, off = r.choice([(9, 5), (3, 2), (5, 4), (7, 4), (12, 5), (8, 3)]) + (r.randint(3, 12), r.randint(10, 60))
    a, b = r.choice([("Scale $A$", "Scale $B$"), ("Sensor $A$", "Sensor $B$"), ("Meter $A$", "Meter $B$")])
    return (f"A reading of $x$ on {a} corresponds to a reading of $y = \\frac{{{p}}}{{{q}}}x + {off}$ on {b}. If a reading on {a} increases by ${q * k}$, by how much does the reading on {b} increase?", p * k, [p * k + off, q * k, Fr(q * q * k, p), off, q * k + off],
            f"A change in $x$ is multiplied by the slope; the constant ${off}$ does not affect a change. So the increase is $\\frac{{{p}}}{{{q}}} \\cdot {q * k} = {p * k}$.", True)


@t(LF, "hard")
def _(r):
    a, b, x0, up = r.randint(2, 6), r.randint(2, 5), nz(r, -6, 6), r.randint(2, 9)
    # line y = a x + c, x-intercept x0, shifted up by a*k
    k = up
    c = -a * x0
    return (f"In the $xy$-plane, the graph of $y = {poly(a, c)}$ is shifted up ${a * k}$ units. What is the $x$-intercept of the new graph?", f"$({x0 - k}, 0)$", [f"$({x0 + k}, 0)$", f"$({x0}, 0)$", f"$({x0 - a * k}, 0)$", f"$({x0 + a * k}, 0)$"],
            f"The new equation is $y = {poly(a, c + a * k)}$. Setting $y = 0$ gives $x = {x0 - k}$.", a * (x0 - k) + c + a * k == 0)


@t(LF, "hard")
def _(r):
    a, b, x1, x2 = nz(r, -5, 6), nz(r, -9, 9), r.randint(1, 5), r.randint(6, 10)
    if abs(a) == 1:
        return None
    f = lambda x: a * x + b
    return (f"The linear function $f$ satisfies $f({x1}) = {f(x1)}$ and $f({x2}) = {f(x2)}$. In the $xy$-plane, line $\\ell$ is perpendicular to the graph of $y = f(x)$. What is the slope of line $\\ell$?", f"${n(Fr(-1, a))}$" if abs(a) not in (4, 5) else f"${'-' if a > 0 else ''}\\frac{{1}}{{{abs(a)}}}$",
            [f"${a}$", f"${-a}$", f"${'' if a > 0 else '-'}\\frac{{1}}{{{abs(a)}}}$"], f"The slope of the graph of $f$ is $\\frac{{{f(x2)} - ({f(x1)})}}{{{x2} - {x1}}} = {a}$. A perpendicular line has the opposite reciprocal slope.", Fr(f(x2) - f(x1), x2 - x1) == a)


@t(LF, "hard")
def _(r):
    d1, d2, rate, k = r.randint(2, 4), r.randint(6, 9), r.randint(5, 18), r.randint(3, 8)
    s = rate * (d2 + k)
    th, u, w = r.choice([("candle, in millimeters,", "hours", "burn out"), ("water tank's level, in liters,", "minutes", "be empty"), ("phone battery's charge, in minutes of use,", "hours", "run out")])
    return (f"The measured amount left in a {th.split(',')[0].replace(chr(39) + 's level', '').replace(chr(39) + 's charge', '')} decreases at a constant rate. It is ${s - rate * d1}$ units after ${d1}$ {u} and ${s - rate * d2}$ units after ${d2}$ {u}. How many {u} after the start will it {w}?", d2 + k, [k, d2 + k - d1, rate, d2 + k + 1, d1 + d2 + k],
            f"The rate is $\\frac{{{s - rate * d1} - {s - rate * d2}}}{{{d2} - {d1}}} = {rate}$ units per {u[:-1]}. From ${d2}$ {u}, the remaining ${s - rate * d2}$ units last ${k}$ more {u}, for a total of ${d2 + k}$ {u}.", s - rate * (d2 + k) == 0)


@t(LF, "hard")
def _(r):
    a, b, p = r.randint(2, 6), nz(r, -9, 9), r.randint(2, 6)
    # f(p x) = a p x + b known
    v = r.randint(2, 9)
    return (f"The function $f$ is linear, and $f({p}x) = {poly(a * p, b)}$ for all values of $x$. What is the value of $f({v})$?", a * v + b, [a * p * v + b, a * v, a * p * v, a * v - b, v + b],
            f"Because $f({p}x) = {a}({p}x) + ({b})$, the function is $f(x) = {poly(a, b)}$. So $f({v}) = {a * v + b}$.", v != p or None)


# ---------------------------------------------------------------- Linear inequalities
@t(LI, "easy")
def _(r):
    a, x, b = r.randint(2, 8), r.randint(2, 12), nz(r, -12, 12)
    s, o = r.choice([("<", ">"), (">", "<"), ("\\le", "\\ge"), ("\\ge", "\\le")])
    return (f"Which inequality is equivalent to ${poly(a, b)} {s} {a * x + b}$?", f"$x {s} {x}$", [f"$x {o} {x}$", f"$x {s} {a * x}$", f"$x {s} {n(Fr(a * x + 2 * b, a))}$", f"$x {o} {a * x}$"],
            f"{'Subtract' if b > 0 else 'Add'} ${abs(b)}$ to isolate the $x$-term, then divide by the positive number ${a}$. The direction of the inequality does not change.".replace("Subtract $", "Subtract $"), True)


@t(LI, "easy medium")
def _(r):
    c, f, k, ex = r.randint(6, 19), r.randint(10, 45), r.randint(4, 14), 0
    ex = r.randint(1, c - 1)
    b = f + c * k + ex
    s = r.choice([("A bowling alley charges {f} dollars for a lane and {c} dollars per player", "players"), ("A pottery studio charges {f} dollars for clay and {c} dollars per hour", "whole hours"), ("A caterer charges {f} dollars for delivery and {c} dollars per meal", "meals")])
    return (f"{s[0].format(f=m(f), c=m(c))}. What is the greatest number of {s[1]} that a group can pay for with ${b}$ dollars?", k, [k + 1, b // c + (1 if b // c == k else 0), k - 1, k + 3],
            f"Solve ${f} + {c}x \\le {b}$: $x \\le \\frac{{{b - f}}}{{{c}}} \\approx {(b - f) / c:.2f}$. The greatest whole number is ${k}$.", f + c * k <= b < f + c * (k + 1))


@t(LI, "medium")
def _(r):
    a, x, b = r.randint(2, 8), nz(r, -9, 9), nz(r, -12, 12)
    s, o = r.choice([("<", ">"), (">", "<"), ("\\le", "\\ge"), ("\\ge", "\\le")])
    return (f"Which inequality represents all values of $x$ for which ${poly(-a, b)} {s} {-a * x + b}$?", f"$x {o} {x}$", [f"$x {s} {x}$", f"$x {o} {-x}$", f"$x {s} {-x}$"],
            f"Moving the constant gives $-{a}x {s} {-a * x}$. Dividing by $-{a}$ reverses the inequality sign, so $x {o} {x}$.", True)


@t(LI, "medium")
def _(r):
    a, b = r.sample(range(3, 16), 2)
    lim, cnt = r.randint(10, 30) * 10, r.randint(8, 25)
    x, y = r.choice([("shirts", "hats"), ("chairs", "tables"), ("roses", "tulips"), ("sandwiches", "salads")])
    f = lambda s1, p, q, s2: f"$x + y {s1} {cnt}$ and ${p}x + {q}y {s2} {lim}$"
    return (f"A buyer needs at least ${cnt}$ items in total and can spend no more than ${lim}$ dollars. Each of the $x$ {x} costs ${a}$ dollars and each of the $y$ {y} costs ${b}$ dollars. Which system of inequalities represents this situation?", f("\\ge", a, b, "\\le"),
            [f("\\le", a, b, "\\ge"), f("\\ge", b, a, "\\le"), f("\\le", a, b, "\\le"), f("\\ge", a, b, "\\ge")], f"\"At least\" means $\\ge$ for the number of items, and \"no more than\" means $\\le$ for the cost ${a}x + {b}y$.", True)


@t(LI, "hard")
def _(r):
    p1, p2, nT, k = r.randint(4, 9), r.randint(12, 20), r.randint(15, 40), 0
    goal = r.randint(p1 * nT + 20, p2 * nT - 20)
    k = -((p1 * nT - goal) // (p2 - p1)) if (goal - p1 * nT) % (p2 - p1) else (goal - p1 * nT) // (p2 - p1)
    k = math.ceil(Fr(goal - p1 * nT, p2 - p1))
    a, b, g = r.choice([("standard seats", "premium seats", "theater"), ("small candles", "large candles", "craft stall"), ("basic lessons", "private lessons", "tennis club")])
    return (f"A {g} will sell a total of ${nT}$ {a} and {b}. Each of the {a} brings in ${p1}$ dollars and each of the {b} brings in ${p2}$ dollars. What is the least number of {b} it must sell to bring in at least ${goal}$ dollars?", k, [k - 1, nT - k, math.ceil(Fr(goal, p2)), k + 2],
            f"With $x$ {b}, the income is ${p2}x + {p1}({nT} - x) \\ge {goal}$. So ${p2 - p1}x \\ge {goal - p1 * nT}$ and $x \\ge {float(Fr(goal - p1 * nT, p2 - p1)):.4g}$. The least whole number is ${k}$.", p2 * k + p1 * (nT - k) >= goal > p2 * (k - 1) + p1 * (nT - k + 1))


@t(LI, "hard")
def _(r):
    a, b, c, d = r.randint(1, 4), nz(r, -5, 5), r.randint(1, 4), nz(r, 3, 12)
    good = lambda x, y: y > a * x + b and y <= -c * x + d
    pts = [(x, y) for x in range(-5, 7) for y in range(-9, 13)]
    yes = [p for p in pts if good(*p)]
    no = [p for p in pts if not good(*p) and (p[1] > a * p[0] + b or p[1] <= -c * p[0] + d)]
    if len(yes) < 4 or len(no) < 3:
        return None
    f = lambda p: f"$({p[0]}, {p[1]})$"
    u = r.choice(yes)
    return (f"In the $xy$-plane, which point $(x, y)$ is a solution to the system $y > {poly(a, b)}$ and $y \\le {poly(-c, d)}$?", f(u), [f(p) for p in r.sample(no, 3)],
            f"Check {f(u)}: ${u[1]} > {a * u[0] + b}$ and ${u[1]} \\le {-c * u[0] + d}$ are both true. Each other point fails at least one inequality.", good(*u))


@t(LI, "hard")
def _(r):
    a, b, x = r.randint(1, 4), nz(r, -8, 8), r.randint(2, 7)
    c, y = r.randint(1, 4), a * x + b
    d = y + c * x
    f = f"In the $xy$-plane, the point $(p, q)$ is in the solution set of the system $y \\ge {poly(a, b)}$ and $y \\le {poly(-c, d)}$. What is the greatest possible value of $p$?"
    return (f, x, [y, d, x + 1, Fr(d - b, max(1, a)) if a != 1 else x + 3, x - 1], f"Both conditions need ${poly(a, b)} \\le {poly(-c, d)}$, so ${a + c}x \\le {d - b}$ and $x \\le {x}$. The point $({x}, {y})$, where the boundary lines meet, is included.", a * x + b == -c * x + d)


@t(LI, "hard")
def _(r):
    lo, hi, a, b = r.randint(-5, 2), 0, r.randint(2, 5), nz(r, -7, 7)
    hi = lo + r.randint(4, 9)
    return (f"If ${a * lo + b} < {poly(a, b)} \\le {a * hi + b}$, how many integer values of $x$ satisfy the inequality?", hi - lo, [hi - lo + 1, hi - lo - 1, a * (hi - lo), hi - lo + 2],
            f"Subtract ${b}$ and divide by ${a}$: ${lo} < x \\le {hi}$. The integers run from ${lo + 1}$ to ${hi}$, which is ${hi - lo}$ values.", sum(a * lo + b < a * x + b <= a * hi + b for x in range(-50, 50)) == hi - lo)


# ---------------------------------------------------------------- Systems
@t(SY, "easy")
def _(r):
    a, x, b, c = r.randint(2, 5), r.randint(2, 8), r.randint(1, 6), r.randint(1, 4)
    y = a * x
    return (f"If $y = {a}x$ and ${c if c > 1 else ''}x + y = {c * x + y}$, what is the value of $y$?", y, [x, c * x + y, y - x, y + a, a],
            f"Substitute ${a}x$ for $y$: ${c + a}x = {c * x + y}$, so $x = {x}$. Then $y = {a}({x}) = {y}$.", True)


@t(SY, "easy medium")
def _(r):
    x, y = r.randint(3, 14), r.randint(1, 12)
    if x <= y:
        return None
    return (f"If $x + y = {x + y}$ and $x - y = {x - y}$, what is the value of $xy$?", x * y, [x + y + (x - y), x, y, (x + y) * (x - y)],
            f"Adding the equations gives $2x = {2 * x}$, so $x = {x}$ and $y = {y}$. The product is ${x * y}$.", True)


@t(SY, "medium")
def _(r):
    p, q = r.sample(range(4, 16), 2)
    x, y = r.randint(5, 25), r.randint(5, 25)
    if x == y or p < q:
        return None
    a, b = r.choice([("adult", "child"), ("reserved", "general"), ("evening", "matinee")])
    return (f"A theater sold ${x + y}$ tickets for a total of ${p * x + q * y}$ dollars. Each {a} ticket cost ${p}$ dollars and each {b} ticket cost ${q}$ dollars. How many {a} tickets were sold?", x, [y, x + 2, x - 3, abs(x - y)],
            f"Let $a$ be the number of {a} tickets. Then ${p}a + {q}({x + y} - a) = {p * x + q * y}$, so ${p - q}a = {(p - q) * x}$ and $a = {x}$.", True)


@t(SY, "medium")
def _(r):
    a, b, c, d, x, y = r.randint(2, 5), r.randint(2, 6), r.randint(2, 6), r.randint(2, 5), nz(r, -5, 7), nz(r, -5, 7)
    if a * d + b * c == 0 or x == y:
        return None
    return (f"The solution to the system ${a}x + {b}y = {a * x + b * y}$ and ${c}x - {d}y = {c * x - d * y}$ is $(x, y)$. What is the value of $x + y$?", x + y, [x, y, x - y, x * y, y - x],
            f"Eliminating $y$ gives ${a * d + b * c}x = {(a * d + b * c) * x}$, so $x = {x}$ and then $y = {y}$. The sum is ${x + y}$.", True)


@t(SY, "hard")
def _(r):
    a, b, k, c = r.randint(2, 7), r.randint(2, 7), r.randint(2, 5), r.randint(3, 15)
    if math.gcd(a, b) > 1:
        return None
    d = c * k + r.randint(1, 9)
    return (f"In the system ${a}x - {b}y = {c}$ and $px - {b * k}y = {d}$, $p$ is a constant. If the system has no solution, what is the value of $p$?", a * k, [a, k, -a * k, a + k, b * k],
            f"The lines must be parallel, so the coefficients are proportional: $\\frac{{p}}{{{a}}} = \\frac{{{b * k}}}{{{b}}} = {k}$. So $p = {a * k}$, and ${d} \\neq {k}({c})$ confirms the lines are different.", True)


@t(SY, "hard")
def _(r):
    a, b, k, c = r.randint(2, 7), r.randint(2, 7), r.randint(2, 5), r.randint(3, 12)
    return (f"The system ${a}x + {b}y = {c}$ and ${a * k}x + ry = s$, where $r$ and $s$ are constants, has infinitely many solutions. What is the value of $r + s$?", b * k + c * k, [b + c, b * k, c * k, b * k * c, k * (a + b)],
            f"The second equation must be ${k}$ times the first, so $r = {b * k}$ and $s = {c * k}$. Their sum is ${b * k + c * k}$.", True)


@t(SY, "hard")
def _(r):
    a, b, c, d, x, y = r.randint(3, 8), r.randint(2, 6), r.randint(1, 3), r.randint(3, 8), r.randint(2, 9), r.randint(2, 9)
    s = lambda q: "" if q == 1 else str(q)
    return (f"If ${a}x + {b}y = {a * x + b * y}$ and ${s(c)}x + {d}y = {c * x + d * y}$, what is the value of ${a + c}x + {b + d}y$?", a * x + b * y + c * x + d * y, [a * x + b * y - c * x - d * y, x + y, (a + c) * x, a * x + b * y],
            f"Add the two equations directly: the left side becomes ${a + c}x + {b + d}y$, and the right side is ${a * x + b * y} + {c * x + d * y} = {a * x + b * y + c * x + d * y}$. There is no need to find $x$ and $y$.", True)


# ---------------------------------------------------------------- Area and volume
@t(AV, "easy")
def _(r):
    w, l = r.randint(3, 12), r.randint(5, 18)
    if w >= l:
        return None
    return (f"A rectangular {r.choice(['garden', 'rug', 'poster', 'patio', 'screen'])} has a length of ${l}$ feet and a perimeter of ${2 * (l + w)}$ feet. What is its area, in square feet?", l * w, [w, l * (l + w), 2 * l * w, l * 2 * w + l, l + w],
            f"The width is $\\frac{{{2 * (l + w)}}}{{2}} - {l} = {w}$ feet, so the area is ${l} \\cdot {w} = {l * w}$ square feet.", True)


@t(AV, "easy")
def _(r):
    a, b, c = r.randint(3, 12), r.randint(3, 12), r.randint(3, 12)
    return (f"A {r.choice(['storage box', 'fish tank', 'shipping crate', 'planter'])} is a right rectangular prism with a length of ${a}$ inches, a width of ${b}$ inches, and a height of ${c}$ inches. What is its volume, in cubic inches?", a * b * c, [a + b + c, 2 * (a * b + b * c + a * c), a * b, a * b * c // 2 + 1],
            f"The volume is length times width times height: ${a} \\cdot {b} \\cdot {c} = {a * b * c}$.", True)


@t(AV, "easy")
def _(r):
    b, h = r.randint(4, 20), r.randint(3, 18)
    if b * h % 2:
        return None
    return (f"A triangular {r.choice(['sail', 'flag', 'garden bed', 'road sign'])} has a base of ${b}$ feet and a height of ${h}$ feet. What is its area, in square feet?", b * h // 2, [b * h, b + h, 2 * b * h, Fr(b * h, 4)],
            f"The area of a triangle is $\\frac{{1}}{{2}}bh = \\frac{{1}}{{2}}({b})({h}) = {b * h // 2}$.", True)


@t(AV, "easy")
def _(r):
    R, h = r.randint(2, 9), r.randint(3, 15)
    f = lambda v: f"${v}\\pi$"
    return (f"A right circular cylinder has a radius of ${R}$ centimeters and a height of ${h}$ centimeters. What is its volume, in cubic centimeters?", f(R * R * h), [f(R * h), f(2 * R * h), f(R * R * h * 4), f(R * h * h)],
            f"$V = \\pi r^2 h = \\pi({R * R})({h}) = {R * R * h}\\pi$.", True)


@t(AV, "easy")
def _(r):
    s = r.randint(4, 25)
    return (f"A square {r.choice(['tile', 'field', 'courtyard', 'canvas'])} has an area of ${s * s}$ square meters. What is its perimeter, in meters?", 4 * s, [s, 2 * s, s * s * 4, s * s // 2],
            f"Each side is $\\sqrt{{{s * s}}} = {s}$ meters, so the perimeter is $4({s}) = {4 * s}$ meters.", True)


@t(AV, "medium")
def _(r):
    R, h = r.randint(2, 9), r.randint(3, 15)
    if R * R * h % 3:
        return None
    f = lambda v: f"${n(v)}\\pi$"
    return (f"A paper cup is a right circular cone with a diameter of ${2 * R}$ centimeters and a height of ${h}$ centimeters. What is its volume, in cubic centimeters?", f(R * R * h // 3), [f(R * R * h), f(4 * R * R * h // 3), f(Fr(R * R * h, 2) if R * R * h % 2 == 0 else R * h), f(R * h)],
            f"The radius is ${R}$. $V = \\frac{{1}}{{3}}\\pi r^2 h = \\frac{{1}}{{3}}\\pi({R * R})({h}) = {R * R * h // 3}\\pi$.", True)


@t(AV, "medium")
def _(r):
    a, b, w = r.randint(8, 20), r.randint(6, 16), r.randint(1, 3)
    A = (a + 2 * w) * (b + 2 * w) - a * b
    return (f"A rectangular {r.choice(['pool', 'painting', 'lawn', 'stage'])} measures ${a}$ feet by ${b}$ feet. It is surrounded by a border that is ${w}$ {'foot' if w == 1 else 'feet'} wide on every side. What is the area of the border, in square feet?", A, [(a + w) * (b + w) - a * b, (a + 2 * w) * (b + 2 * w), 2 * w * (a + b), 4 * w * w],
            f"The outer rectangle is ${a + 2 * w}$ by ${b + 2 * w}$ feet. The border area is ${(a + 2 * w) * (b + 2 * w)} - {a * b} = {A}$ square feet.", A == 2 * w * (a + b) + 4 * w * w)


@t(AV, "medium")
def _(r):
    R, h = r.randint(2, 9), r.randint(3, 16)
    if R == h:
        return None
    return (f"The volume of a right circular cylinder is ${R * R * h}\\pi$ cubic inches and its radius is ${R}$ inches. What is its height, in inches?", h, [R * h, 2 * h, Fr(h, 2), h + R],
            f"$\\pi({R})^2h = {R * R * h}\\pi$, so $h = \\frac{{{R * R * h}}}{{{R * R}}} = {h}$.", True)


@t(AV, "hard")
def _(r):
    k, a = r.randint(2, 6), r.randint(4, 30)
    s = r.choice(["triangle", "pentagon", "rectangle", "hexagon"])
    return (f"{s.capitalize()} $B$ is similar to {s} $A$. Each side of {s} $B$ is ${k}$ times as long as the corresponding side of {s} $A$. If the area of {s} $A$ is ${a}$ square units, what is the area of {s} $B$, in square units?", a * k * k, [a * k, a * k ** 3, a * 2 * k, a + k * k],
            f"When lengths are multiplied by ${k}$, areas are multiplied by ${k}^2 = {k * k}$. So the area is ${a} \\cdot {k * k} = {a * k * k}$.", k != 2 or None)


@t(AV, "hard")
def _(r):
    p, q = r.choice([(2, 3), (3, 4), (2, 5), (3, 5), (1, 3), (1, 4), (4, 5)])
    k = r.randint(2, 6)
    s = r.choice(["cones", "cylinders", "pyramids", "rectangular prisms"])
    return (f"Two similar right {s} have heights of ${p * k}$ inches and ${q * k}$ inches. The volume of the smaller one is ${p ** 3 * k}$ cubic inches. What is the volume of the larger one, in cubic inches?", q ** 3 * k, [q * q * p * k, q * p * p * k, q ** 3, p ** 3 * k + q * k],
            f"The ratio of the lengths is $\\frac{{{q}}}{{{p}}}$, so the ratio of the volumes is $\\frac{{{q ** 3}}}{{{p ** 3}}}$. The larger volume is ${p ** 3 * k} \\cdot \\frac{{{q ** 3}}}{{{p ** 3}}} = {q ** 3 * k}$.", True)


@t(AV, "hard")
def _(r):
    R, h, c = r.choice([3, 6, 9]), r.randint(5, 14), r.randint(2, 9)
    f = lambda v: f"${v}\\pi$"
    v = R * R * h + R * R * c // 3
    return (f"A {r.choice(['silo', 'toy rocket', 'wooden post'])} is a right circular cylinder with a cone on top. Both have a radius of ${R}$ feet. The cylinder is ${h}$ feet tall and the cone is ${c}$ feet tall. What is the total volume, in cubic feet?", f(v), [f(R * R * (h + c)), f(R * R * h), f(R * R * (h + c) // 3), f(R * (h + c))],
            f"The cylinder holds ${R * R * h}\\pi$ and the cone holds $\\frac{{1}}{{3}}\\pi({R * R})({c}) = {R * R * c // 3}\\pi$. The total is ${v}\\pi$.", R * R * c % 3 == 0)


@t(AV, "hard")
def _(r):
    s = r.choice([4, 6, 8, 10, 12, 14, 16, 18, 20])
    f = lambda v: f"${v}\\sqrt{{3}}$"
    return (f"An equilateral triangle has a perimeter of ${3 * s}$ inches. What is its area, in square inches?", f(s * s // 4), [f(s * s // 2), f(s * s), f"${s * s // 2}$", f(3 * s)],
            f"Each side is ${s}$ inches, and the height is ${s // 2}\\sqrt{{3}}$ inches. The area is $\\frac{{1}}{{2}}({s})({s // 2}\\sqrt{{3}}) = {s * s // 4}\\sqrt{{3}}$.", True)


@t(AV, "hard")
def _(r):
    s = r.randint(3, 12)
    if r.random() < .5:
        return (f"A cube has a volume of ${s ** 3}$ cubic centimeters. What is its surface area, in square centimeters?", 6 * s * s, [s * s, 4 * s * s, 6 * s, s ** 3 * 6], f"Each edge is ${s}$ centimeters, so each of the $6$ faces has area ${s * s}$. The total is ${6 * s * s}$.", True)
    return (f"A cube has a surface area of ${6 * s * s}$ square centimeters. What is its volume, in cubic centimeters?", s ** 3, [s * s, 6 * s ** 3, s, 3 * s * s], f"Each face has area $\\frac{{{6 * s * s}}}{{6}} = {s * s}$, so each edge is ${s}$. The volume is ${s}^3 = {s ** 3}$.", True)


@t(AV, "hard")
def _(r):
    a, b, h, d = r.randint(2, 9), r.randint(2, 9), r.randint(5, 20), r.choice([2, 3, 5, 8])
    mat = r.choice(["metal bar", "stone block", "glass slab", "wooden beam"])
    M = a * b * h * d
    return (f"A {mat} is a right rectangular prism with a base of ${a}$ centimeters by ${b}$ centimeters. Its density is ${d}$ grams per cubic centimeter and its mass is ${n(M)}$ grams. What is its height, in centimeters?", h, [h * d, a * b * h, Fr(h, 1) + d, a * h],
            f"The volume is $\\frac{{{n(M)}}}{{{d}}} = {n(a * b * h)}$ cubic centimeters. Dividing by the base area ${a * b}$ gives a height of ${h}$ centimeters.", True)


# ---------------------------------------------------------------- Circles
@t(CI, "easy")
def _(r):
    R = r.randint(3, 15)
    f = lambda v: f"${v}\\pi$"
    return (f"A circle has a circumference of ${2 * R}\\pi$ inches. What is its area, in square inches?", f(R * R), [f(2 * R), f(4 * R * R), f(R), f(2 * R * R)], f"$2\\pi r = {2 * R}\\pi$, so $r = {R}$. The area is $\\pi({R})^2 = {R * R}\\pi$.", True)


@t(CI, "easy medium")
def _(r):
    h, k, R = nz(r, -9, 9), nz(r, -9, 9), r.randint(3, 12)
    if abs(h) == abs(k):
        return None
    sq = lambda v, a: f"({poly(1, -a, v=v)})^2"
    return (f"In the $xy$-plane, a circle is defined by ${sq('x', h)} + {sq('y', k)} = {R * R}$. What are the center and radius of the circle?", f"Center $({h}, {k})$, radius ${R}$", [f"Center $({-h}, {-k})$, radius ${R}$", f"Center $({h}, {k})$, radius ${R * R}$", f"Center $({-h}, {-k})$, radius ${R * R}$"],
            f"In $(x - h)^2 + (y - k)^2 = r^2$ the center is $(h, k)$. Here it is $({h}, {k})$ and $r = \\sqrt{{{R * R}}} = {R}$.", True)


@t(CI, "medium")
def _(r):
    R, a = r.choice([6, 9, 12, 15, 18, 24]), r.choice([30, 40, 45, 60, 80, 120, 135, 150])
    L, S = Fr(2 * R * a, 360), Fr(R * R * a, 360)
    if L.denominator > 1 or S.denominator > 1:
        return None
    f = lambda v: f"${n(v)}\\pi$"
    if r.random() < .5:
        return (f"In a circle with a radius of ${R}$, a central angle of ${a}^\\circ$ intercepts an arc. What is the length of the arc?", f(L), [f(S), f(2 * R), f(Fr(L, 2)), f(2 * L)], f"The arc is $\\frac{{{a}}}{{360}}$ of the circumference ${2 * R}\\pi$, which is ${n(L)}\\pi$.", True)
    return (f"A sector of a circle has a central angle of ${a}^\\circ$. The radius of the circle is ${R}$. What is the area of the sector?", f(S), [f(L), f(R * R), f(2 * S), f(Fr(S, 2))], f"The sector is $\\frac{{{a}}}{{360}}$ of the area ${R * R}\\pi$, which is ${n(S)}\\pi$.", True)


@t(CI, "medium")
def _(r):
    a = r.choice([20, 40, 50, 70, 75, 80, 100, 105, 110, 140, 160, 165, 200, 220, 250, 280, 300])
    q = Fr(a, 180)
    f = lambda v: f"$\\frac{{{Fr(v).numerator if Fr(v).numerator > 1 else ''}\\pi}}{{{Fr(v).denominator}}}$"
    return (f"An angle has a measure of ${a}^\\circ$. What is its measure in radians?", f(q), [f(q / 2), f(Fr(a, 90)) if Fr(a, 90).denominator > 1 else f(q / 4), f(Fr(a, 270)), f(Fr(180, a))], f"Multiply by $\\frac{{\\pi}}{{180}}$: ${a} \\cdot \\frac{{\\pi}}{{180}}$ simplifies to {f(q)}.", Fr(180, a).denominator > 1 or None)


@t(CI, "hard")
def _(r):
    h, k, R = nz(r, -7, 7), nz(r, -7, 7), r.randint(2, 11)
    c = R * R - h * h - k * k
    if c == 0:
        return None
    return (f"The equation $x^2{term(-2 * h, 'x')} + y^2{term(-2 * k, 'y')} = {c}$ defines a circle in the $xy$-plane. What is the radius of the circle?", R, [R * R, abs(c), 2 * R, abs(h) + abs(k)],
            f"Complete both squares by adding ${h * h}$ and ${k * k}$ to each side: $({poly(1, -h)})^2 + ({poly(1, -k, v='y')})^2 = {R * R}$. The radius is ${R}$.", c + h * h + k * k == R * R)


@t(CI, "hard")
def _(r):
    h, k, (p, q, R) = nz(r, -4, 5), nz(r, -4, 5), r.choice([(3, 4, 5), (4, 3, 5), (6, 8, 10), (5, 12, 13), (8, 6, 10)])
    f = lambda a, b, c: f"$({poly(1, -a)})^2 + ({poly(1, -b, v='y')})^2 = {c}$"
    return (f"In the $xy$-plane, the points $({h - p}, {k - q})$ and $({h + p}, {k + q})$ are the endpoints of a diameter of a circle. Which equation defines the circle?", f(h, k, R * R), [f(h, k, 4 * R * R), f(-h, -k, R * R), f(h, k, R)],
            f"The center is the midpoint $({h}, {k})$. The distance from it to an endpoint is $\\sqrt{{{p}^2 + {q}^2}} = {R}$, so $r^2 = {R * R}$.", p * p + q * q == R * R)


@t(CI, "hard")
def _(r):
    a, b, c = r.choice([(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)])
    k = r.randint(1, 3)
    a, b, c = (a * k, b * k, c * k) if r.random() < .5 else (b * k, a * k, c * k)
    return (f"Line segment $PT$ is tangent to a circle with center $O$ at point $T$. The radius of the circle is ${a}$ and $OP = {c}$. What is the length of $PT$?", b, [c - a, c + a, a, c],
            f"A tangent is perpendicular to the radius at the point of contact, so triangle $OTP$ is right with hypotenuse $OP$. $PT = \\sqrt{{{c}^2 - {a}^2}} = {b}$.", a * a + b * b == c * c)


# ---------------------------------------------------------------- Lines, angles, triangles
@t(AN, "easy")
def _(r):
    a, b = r.randint(25, 85), r.randint(25, 85)
    if a == b:
        return None
    return (f"In triangle $ABC$, angle $A$ measures ${a}^\\circ$ and angle $B$ measures ${b}^\\circ$. What is the measure of angle $C$?", f"${180 - a - b}^\\circ$", [f"${a + b}^\\circ$", f"${180 - a}^\\circ$", f"${360 - a - b}^\\circ$", f"${180 - b}^\\circ$"],
            f"The angles of a triangle add up to $180^\\circ$: $180 - {a} - {b} = {180 - a - b}$.", True)


@t(AN, "medium")
def _(r):
    a, x, c, alt = r.randint(3, 8), r.randint(8, 20), r.randint(1, 2), r.random() < .5
    b = nz(r, -15, 20)
    ang = a * x + b
    d = ang - c * x if alt else 180 - ang - c * x
    if not 20 < ang < 160 or d == 0 or a == c:
        return None
    kind = "alternate interior angles" if alt else "same-side interior angles"
    return (f"Two parallel lines are cut by a transversal. Two {kind} measure $({poly(a, b)})^\\circ$ and $({poly(c, d)})^\\circ$. What is the value of $x$?", x, [ang, x + 5, x - 3, 2 * x],
            (f"Alternate interior angles are equal: ${poly(a, b)} = {poly(c, d)}$, so $x = {x}$." if alt else f"Same-side interior angles add up to $180^\\circ$: ${poly(a + c, b + d)} = 180$, so $x = {x}$."), (ang == c * x + d) if alt else ang + c * x + d == 180)


@t(AN, "medium")
def _(r):
    v = r.choice(range(20, 141, 2))
    b = (180 - v) // 2
    return (f"In triangle $PQR$, $PQ = PR$ and angle $P$ measures ${v}^\\circ$. What is the measure of angle $Q$?", f"${b}^\\circ$", [f"${180 - v}^\\circ$", f"${v}^\\circ$", f"${180 - 2 * v if v < 85 else 180 - b}^\\circ$", f"${v // 2}^\\circ$"],
            f"The angles opposite the equal sides are equal, so angle $Q$ equals angle $R$. Each is $\\frac{{180 - {v}}}{{2}} = {b}$ degrees.", True)


@t(AN, "medium hard")
def _(r):
    a, k, c = r.randint(3, 9), r.randint(2, 5), r.randint(4, 12)
    e = r.randint(1, 9)
    AD, DB, DE = a, a * (k - 1), c
    return (f"In triangle $ABC$, point $D$ is on side $AB$ and point $E$ is on side $AC$ so that $DE$ is parallel to $BC$. If $AD = {AD}$, $DB = {DB}$, and $DE = {DE}$, what is the length of $BC$?", c * k, [c * (k - 1), c + DB, c * k + a, AD + DB, c],
            f"Triangles $ADE$ and $ABC$ are similar, and $AB = {AD} + {DB} = {AD + DB}$. So $BC = {DE} \\cdot \\frac{{{AD + DB}}}{{{AD}}} = {c * k}$.", Fr(AD + DB, AD) * DE == c * k)


@t(AN, "hard")
def _(r):
    nS = r.choice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24])
    i = 180 - 360 // nS
    return (f"Each interior angle of a regular polygon measures ${i}^\\circ$. How many sides does the polygon have?", nS, [nS - 2, nS + 2, 360 // nS, nS + 1],
            f"Each exterior angle is $180 - {i} = {180 - i}$ degrees. The exterior angles add up to $360^\\circ$, so there are $\\frac{{360}}{{{180 - i}}} = {nS}$ sides.", (nS - 2) * 180 == i * nS)


@t(AN, "hard")
def _(r):
    a, b, x = r.randint(2, 5), r.randint(2, 5), r.randint(8, 18)
    p, q = nz(r, -9, 12), nz(r, -9, 12)
    A, B = a * x + p, b * x + q
    if A < 15 or B < 15 or A + B > 165 or p + q == 0:
        return None
    return (f"In triangle $JKL$, side $KL$ is extended past $L$ to point $M$. Angle $J$ measures $({poly(a, p)})^\\circ$, angle $K$ measures $({poly(b, q)})^\\circ$, and angle $JLM$ measures ${A + B}^\\circ$. What is the measure of angle $J$?", f"${A}^\\circ$", [f"${B}^\\circ$", f"${x}^\\circ$", f"${180 - A - B}^\\circ$", f"${A + 10}^\\circ$"],
            f"An exterior angle equals the sum of the two remote interior angles: ${poly(a + b, p + q)} = {A + B}$, so $x = {x}$. Angle $J$ is ${a}({x}) + ({p}) = {A}$ degrees.", A != B or None)


@t(AN, "easy hard")
def _(r):
    p, q, s = r.randint(1, 5), r.randint(2, 6), r.randint(3, 9)
    tot = p + q + s
    if 180 % tot or len({p, q, s}) < 3 or math.gcd(math.gcd(p, q), s) > 1:
        return None
    u = 180 // tot
    g = max(p, q, s)
    return (f"The measures of the three angles of a triangle are in the ratio ${p} : {q} : {s}$. What is the measure of the largest angle?", f"${g * u}^\\circ$", [f"${min(p, q, s) * u}^\\circ$", f"${sorted((p, q, s))[1] * u}^\\circ$", f"${u}^\\circ$", f"${180 - g * u}^\\circ$"],
            f"The angles are ${p}x$, ${q}x$, and ${s}x$, so ${tot}x = 180$ and $x = {u}$. The largest is ${g}({u}) = {g * u}$ degrees.", True)


# ---------------------------------------------------------------- Right triangles
TRIP = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (9, 40, 41), (12, 35, 37)]


@t(RT, "easy")
def _(r):
    a, b, c = r.choice(TRIP)
    k = r.randint(1, 4)
    a, b, c = a * k, b * k, c * k
    if r.random() < .5:
        return (f"The legs of a right triangle have lengths ${a}$ and ${b}$. What is the length of the hypotenuse?", c, [a + b, b + k, c + 2, b - a], f"$\\sqrt{{{a}^2 + {b}^2}} = \\sqrt{{{a * a + b * b}}} = {c}$.", a * a + b * b == c * c)
    return (f"A ${c}$-foot ladder leans against a vertical wall. The base of the ladder is ${a}$ feet from the wall on level ground. How high up the wall, in feet, does the ladder reach?", b, [c - a, c, b + k, c + a], f"$\\sqrt{{{c}^2 - {a}^2}} = \\sqrt{{{c * c - a * a}}} = {b}$.", a * a + b * b == c * c)


@t(RT, "easy medium")
def _(r):
    a, b, c = r.choice(TRIP)
    if r.random() < .5:
        a, b = b, a
    f = lambda p, q: f"$\\frac{{{p}}}{{{q}}}$"
    fn, ans = r.choice([("sin", (a, c)), ("cos", (b, c)), ("tan", (a, b))])
    w = {"sin": "opposite over hypotenuse", "cos": "adjacent over hypotenuse", "tan": "opposite over adjacent"}[fn]
    return (f"In right triangle $ABC$, angle $C$ is the right angle, $BC = {a}$, $AC = {b}$, and $AB = {c}$. What is the value of $\\{fn} A$?", f(*ans), [f(a, c) if fn != "sin" else f(b, c), f(a, b) if fn != "tan" else f(b, a), f(b, c) if fn == "tan" else f(c, a)],
            f"For angle $A$, the opposite side is $BC = {a}$, the adjacent side is $AC = {b}$, and the hypotenuse is ${c}$. $\\{fn} A$ is {w}, {f(*ans)}.", True)


@t(RT, "hard")
def _(r):
    s = r.randint(3, 15)
    if r.random() < .5:
        return (f"The diagonal of a square has a length of ${s}\\sqrt{{2}}$. What is the perimeter of the square?", 4 * s, [s, 2 * s, s * s, 8 * s], f"The diagonal forms two $45^\\circ$-$45^\\circ$-$90^\\circ$ triangles, so each side is ${s}$ and the perimeter is ${4 * s}$.", True)
    f = lambda v: f"${v}\\sqrt{{3}}$"
    return (f"In right triangle $XYZ$, angle $Z$ is the right angle, angle $X$ measures $30^\\circ$, and $XY = {2 * s}$. What is the length of $XZ$?", f(s), [f"${s}$", f(2 * s), f"${s}\\sqrt{{2}}$"], f"The hypotenuse is ${2 * s}$, so the side opposite the $30^\\circ$ angle is ${s}$. The side $XZ$, opposite the $60^\\circ$ angle, is ${s}\\sqrt{{3}}$.", True)


@t(RT, "hard")
def _(r):
    a, b, x = r.randint(2, 5), r.randint(1, 4), r.randint(6, 14)
    p = r.randint(1, 15)
    q = 90 - a * x - b * x - p
    if q == 0 or a * x + p >= 85 or b * x + q <= 5:
        return None
    return (f"For acute angles with measures $({poly(a, p)})^\\circ$ and $({poly(b, q)})^\\circ$, $\\sin({poly(a, p)})^\\circ = \\cos({poly(b, q)})^\\circ$. What is the value of $x$?", x, [a * x + p, x + 4, x - 2, 90 - x], f"If the sine of one acute angle equals the cosine of another, the angles add up to $90^\\circ$. So ${poly(a + b, p + q)} = 90$ and $x = {x}$.", (a + b) * x + p + q == 90)


@t(RT, "hard")
def _(r):
    a, b, c = r.choice(TRIP[:5])
    k = r.randint(2, 5)
    return (f"In right triangle $DEF$, angle $F$ is the right angle, $DE = {c * k}$, and $\\sin D = \\frac{{{a}}}{{{c}}}$. What is the area of triangle $DEF$?", Fr(a * b * k * k, 2), [a * b * k * k, Fr(a * c * k * k, 2), Fr(a * b, 2), Fr(b * c * k * k, 2)],
            f"$EF = {c * k} \\cdot \\frac{{{a}}}{{{c}}} = {a * k}$, and $DF = \\sqrt{{{c * k}^2 - {a * k}^2}} = {b * k}$. The area is $\\frac{{1}}{{2}}({a * k})({b * k}) = {n(Fr(a * b * k * k, 2))}$.", a * a + b * b == c * c)


# ---------------------------------------------------------------- Inference
SURV = [("residents of Lakeview", "support building a new library"), ("students at Hartwell University", "commute by bicycle"), ("customers of the Greenway grocery chain", "prefer paper bags"),
        ("employees of Nordell Industries", "work from home at least once a week"), ("members of the Pineview gym", "exercise before 8 a.m."), ("voters in Marlow County", "favor a new bus route"),
        ("subscribers to a science magazine", "read it online"), ("homeowners in Fairmont", "own a pet"), ("visitors to the Harbor Museum", "used the audio guide"), ("drivers in Cedar County", "own an electric car")]


@t(IN, "easy")
def _(r):
    (who, does), s, p, N = r.choice(SURV), r.choice([50, 80, 100, 120, 150, 200]), r.choice([10, 15, 20, 30, 35, 40, 45, 60, 70]), r.randint(3, 40) * 1000
    if s * p % 100:
        return None
    return (f"In a random sample of ${s}$ {who}, ${s * p // 100}$ said that they {does}. If there are ${n(N)}$ {who} in total, which is the best estimate of the number who {does}?", N * p // 100, [N * p // 100 // 2, N - N * p // 100, s * p, N // s],
            f"The sample proportion is $\\frac{{{s * p // 100}}}{{{s}}} = {n(Fr(p, 100))}$. Applying it to the population gives ${n(Fr(p, 100))} \\cdot {n(N)} = {n(N * p // 100)}$.", True)


@t(IN, "medium")
def _(r):
    (who, does), p, e = r.choice(SURV), r.randint(24, 76), r.randint(2, 6)
    return (f"Based on a random sample, a researcher estimates that ${p}\\%$ of all {who} {does}, with an associated margin of error of ${e}\\%$. Which conclusion is the most appropriate?",
            f"It is plausible that between ${p - e}\\%$ and ${p + e}\\%$ of all {who} {does}.", [f"Exactly ${p}\\%$ of all {who} {does}.", f"It is plausible that fewer than ${p - e}\\%$ of all {who} {does}.", f"The researcher made an error in ${e}\\%$ of the responses."],
            f"The margin of error gives a range of plausible values for the whole population: ${p}\\% \\pm {e}\\%$, or ${p - e}\\%$ to ${p + e}\\%$.", True)


@t(IN, "medium hard")
def _(r):
    g, big, act = r.choice([("seventh graders at one middle school", "all students in the state", "hours of sleep"), ("members of one tennis club", "all adults in the city", "weekly exercise time"), ("nurses at one hospital", "all hospital workers in the country", "commute time"), ("apple trees in one orchard", "all fruit trees in the region", "yearly yield"), ("cafes in one neighborhood", "all restaurants in the city", "daily number of customers"), ("students in one art program", "all students at the university", "time spent reading"), ("cars parked in one downtown garage", "all cars in the county", "age")])
    s = r.randint(4, 30) * 10
    return (f"A researcher selected ${s}$ {g} at random and recorded the {act} for each. What is the largest population to which the results can be generalized?", f"All {g}", [f"Only the ${s}$ selected", big[0].upper() + big[1:], "No population, because the sample was random"],
            f"Results from a random sample can be generalized only to the population it was drawn from, which is all {g}.", True)


@t(IN, "hard")
def _(r):
    s, (who, does), e = r.choice([80, 100, 150, 200, 250]), r.choice(SURV), r.randint(3, 7)
    return (f"From a random sample of ${s}$ {who}, a researcher estimated the percent who {does}, with a margin of error of ${e}\\%$. The study will be repeated. Which change is most likely to give a smaller margin of error?",
            f"Using a random sample of ${s * 4}$ {who}", [f"Using a random sample of ${s // 2}$ {who}", f"Asking the first ${s}$ {who} who volunteer", f"Using another random sample of ${s}$ {who}"],
            "A larger random sample gives a more precise estimate. Volunteers may be biased, and a sample of the same size gives about the same margin of error.", True)


@t(IN, "hard")
def _(r):
    who, tr, res, un = r.choice([("adults with mild insomnia", "a breathing exercise", "sleep quality", "insomnia"), ("tomato plants of one variety", "a new fertilizer", "average height", ""), ("volunteer runners", "a stretching routine", "average race time", ""), ("students in an online course", "weekly practice quizzes", "average final score", ""), ("office workers", "standing desks", "self-reported energy", ""), ("patients with seasonal allergies", "a new nasal spray", "average symptom score", "")])
    s = r.randint(4, 20) * 10
    return (f"In a study, ${s}$ {who} were randomly assigned to one of two groups. One group used {tr} and the other did not. After eight weeks, the group that used {tr} had a significantly better {res}. The participants were volunteers and were not selected at random. Which conclusion is best supported?",
            f"For the participants in the study, {tr} likely caused the better {res}.", [f"{tr[0].upper() + tr[1:]} will improve {res} for everyone.", f"There is an association, but nothing can be said about cause for the participants.", f"No conclusion is possible, because only ${s}$ participants took part."],
            "Random assignment supports a cause-and-effect conclusion for the participants. Because they were not randomly selected, the result cannot be extended to everyone.", True)


@t(IN, "hard")
def _(r):
    mean, e, (who, act, u) = r.randint(20, 90), r.randint(2, 6), r.choice([("commuters in Lakeview", "the average daily commute", "minutes"), ("batteries from one factory", "the average battery life", "hours"), ("pumpkins on one farm", "the average pumpkin mass", "kilograms"), ("customers of the Corner Cafe", "the average visit length", "minutes"), ("teenagers in Fairmont", "the average weekly reading time", "minutes")])
    f = lambda a: f"${a}$ {u}"
    return (f"From a random sample of {who}, {act} was estimated to be ${mean}$ {u}, with an associated margin of error of ${e}$ {u}. Which of these values is NOT a plausible value for {act} of all {who}?", f(mean + e + r.randint(1, 3)), [f(mean - e + 1), f(mean + e - 1), f(mean)],
            f"Plausible values run from ${mean - e}$ to ${mean + e}$ {u}. Only the correct choice is outside this range.", True)


@t(IN, "hard")
def _(r):
    (who, does), p, e, N = r.choice(SURV), r.randint(5, 16) * 5, r.randint(2, 5), r.randint(2, 30) * 1000
    lo, hi = N * (p - e) // 100, N * (p + e) // 100
    f = lambda a, b: f"Between ${n(a)}$ and ${n(b)}$"
    return (f"A random sample suggests that ${p}\\%$ of the ${n(N)}$ {who} {does}, with a margin of error of ${e}\\%$. Which range best describes the plausible number of {who} who {does}?", f(lo, hi), [f(N * p // 100, hi), f(lo, N * p // 100), f(N * p // 100 - e, N * p // 100 + e)],
            f"The plausible percents are ${p - e}\\%$ to ${p + e}\\%$. Of ${n(N)}$, that is ${n(lo)}$ to ${n(hi)}$.", True)


@t(IN, "hard")
def _(r):
    (who, does), a, d = r.choice(SURV), r.randint(35, 60), r.randint(1, 3)
    s1, s2 = r.choice([(100, 900), (150, 1200), (80, 700), (200, 1500)])
    e1, e2 = r.randint(7, 10), r.randint(2, 4)
    return (f"Two random samples of {who} were surveyed. In Sample $A$, ${a}\\%$ said that they {does}, with a margin of error of ${e1}\\%$. In Sample $B$, the result was ${a + d}\\%$ with a margin of error of ${e2}\\%$. The same method was used for both. Which is the most likely reason that the margins of error differ?",
            "Sample $B$ included more people than Sample $A$.", ["Sample $A$ included more people than Sample $B$.", f"The percent in Sample $B$ was ${d}$ points higher.", "Sample $B$ was not selected at random."],
            "With the same method, a larger random sample gives a smaller margin of error. Sample $B$ has the smaller margin, so it most likely had more people.", True)


@t(IN, "hard")
def _(r):
    who, place, act, topic = r.choice([("shoppers", "at the entrance of a sports store", "all adults in the city", "the average time spent playing sports"), ("people", "leaving a movie theater", "all residents of the town", "the average number of movies seen each year"), ("students", "in the library on a Saturday", "all students at the college", "the average weekly study time"), ("passengers", "on a morning train", "all workers in the region", "the percent who use public transit"), ("diners", "at a vegetarian restaurant", "all adults in the county", "the percent who avoid meat"), ("visitors", "at a technology fair", "all residents of the state", "the average number of devices owned")])
    s = r.randint(5, 40) * 10
    return (f"To estimate {topic} for {act}, a student surveyed ${s}$ {who} {place}. Which statement best describes this method?", "The estimate is likely biased, because the sample does not represent the whole population.", ["The estimate is reliable, because the sample is large.", "The estimate is reliable, because the location is public.", f"The estimate is unreliable only because fewer than ${s * 10}$ people were surveyed."],
            f"The {who} were found in a place linked to the topic, so they are not a random sample of {act}. A larger sample of the same kind would still be biased.", True)


# ---------------------------------------------------------------- One-variable data
@t(OV, "easy")
def _(r):
    d = [r.randint(3, 30) for _ in range(5)]
    s = sum(d)
    if s % 5 or len(set(d)) < 5 or s // 5 == sorted(d)[2]:
        return None
    L = ", ".join(f"${x}$" for x in d)
    if r.random() < .5:
        return (f"What is the mean of the data set {L}?", s // 5, [sorted(d)[2], s, max(d) - min(d), d[2]], f"The sum is ${s}$, and $\\frac{{{s}}}{{5}} = {s // 5}$.", True)
    return (f"What is the median of the data set {L}?", sorted(d)[2], [d[2], s // 5, max(d) - min(d), sorted(d)[3]], f"In order the values are {', '.join(f'${x}$' for x in sorted(d))}. The middle value is ${sorted(d)[2]}$.", True)


@t(OV, "medium")
def _(r):
    k, avg, new = r.randint(4, 7), r.randint(70, 90), 0
    new = avg + r.choice([-3, -2, -1, 1, 2, 3])
    x = new * (k + 1) - avg * k
    nm = r.choice(NAMES)
    if not 40 < x <= 100:
        return None
    return (f"{nm}'s mean score on ${k}$ quizzes is ${avg}$. What score does {nm} need on the next quiz for the mean of all ${k + 1}$ quizzes to be ${new}$?", x, [new, 2 * new - avg, x - 5, x + 4, avg],
            f"The total needed is ${new} \\cdot {k + 1} = {new * (k + 1)}$. The current total is ${avg} \\cdot {k} = {avg * k}$. The difference is ${x}$.", Fr(avg * k + x, k + 1) == new)


@t(OV, "medium")
def _(r):
    f = [r.randint(2, 9) for _ in range(5)]
    tot = sum(f)
    if tot % 2 == 0:
        return None
    vals = [v for v, c in enumerate(f) for _ in range(c)]
    med = vals[tot // 2]
    if med == 2 and r.random() < .7:
        return None
    th = r.choice(["siblings", "books read last month", "trips taken last year", "sports played"])
    return (f"A class was asked about the number of {th}. The results were: $0$ for ${f[0]}$ students, $1$ for ${f[1]}$ students, $2$ for ${f[2]}$ students, $3$ for ${f[3]}$ students, and $4$ for ${f[4]}$ students. What is the median number of {th}?", med, [v for v in (2, 1, 3, 0, 4) if v != med],
            f"There are ${tot}$ students, so the median is the value for student number ${tot // 2 + 1}$ in order. Counting up through the groups, that value is ${med}$.", True)


@t(OV, "hard")
def _(r):
    a, b, x, y = r.randint(10, 30), r.randint(10, 30), r.randint(60, 90), r.randint(60, 90)
    w = Fr(a * x + b * y, a + b)
    if w.denominator > 1 or a == b or x == y or w == Fr(x + y, 2):
        return None
    g = r.choice([("morning class", "evening class", "test score"), ("red team", "blue team", "number of points"), ("first shift", "second shift", "number of orders")])
    return (f"The ${a}$ people in the {g[0]} have a mean {g[2]} of ${x}$. The ${b}$ people in the {g[1]} have a mean {g[2]} of ${y}$. What is the mean {g[2]} of all ${a + b}$ people?", w, [Fr(x + y, 2), w + 1, w - 2, max(x, y)],
            f"Use totals: $\\frac{{{a}({x}) + {b}({y})}}{{{a + b}}} = \\frac{{{a * x + b * y}}}{{{a + b}}} = {n(w)}$. The average of the two means would be correct only for groups of equal size.", True)


@t(OV, "hard")
def _(r):
    c, d1, d2 = r.randint(20, 80), r.randint(1, 3), r.randint(6, 12)
    A, B = [c - d1 * i for i in (2, 1, 0, -1, -2)], [c - d2 * i for i in (2, 1, 0, -1, -2)]
    L = lambda s: ", ".join(f"${x}$" for x in s)
    if r.random() < .5:
        A, B = B, A
        d1, d2 = d2, d1
    big = "A" if d1 > d2 else "B"
    small = "B" if big == "A" else "A"
    return (f"Data set $A$ is {L(A)}. Data set $B$ is {L(B)}. Which statement compares the two data sets correctly?", f"The means are equal, and the standard deviation of data set ${big}$ is greater.", [f"The means are equal, and the standard deviation of data set ${small}$ is greater.", f"The mean of data set ${big}$ is greater, and the standard deviations are equal.", "The means are equal, and the standard deviations are equal."],
            f"Both sets are centered at ${c}$. The values of data set ${big}$ are farther from the mean, so its standard deviation is greater.", sum(A) == sum(B))


@t(OV, "hard")
def _(r):
    base = sorted(r.sample(range(10, 40), 6))
    out = r.randint(90, 160)
    th = r.choice(["ages of members of a choir, in years,", "prices of used books, in dollars,", "daily sales of a stand, in units,", "travel times of couriers, in minutes,"])
    return (f"The {th} are {', '.join(f'${x}$' for x in base + [out])}. If the value ${out}$ is removed, which of the following will change the most?", "The mean", ["The median", "The minimum", "None of them will change"],
            f"The median moves from ${base[3]}$ to ${n(Fr(base[2] + base[3], 2))}$ and the minimum stays ${base[0]}$. The mean drops from about ${(sum(base) + out) / 7:.1f}$ to about ${sum(base) / 6:.1f}$, because ${out}$ is an outlier.", (sum(base) + out) / 7 - sum(base) / 6 > base[3] - (base[2] + base[3]) / 2)


@t(OV, "hard")
def _(r):
    mn, md, c = r.randint(40, 80), r.randint(5, 15), r.randint(3, 12)
    f = lambda a, b: f"Mean ${a}$, range ${b}$"
    rg = r.randint(20, 40)
    return (f"A data set has a mean of ${mn}$ and a range of ${rg}$. Each value in the data set is increased by ${c}$. What are the mean and range of the new data set?", f(mn + c, rg), [f(mn + c, rg + c), f(mn, rg + c), f(mn, rg)],
            f"Adding ${c}$ to every value moves the mean up by ${c}$. The greatest and least values move together, so the range stays ${rg}$.", True)


# ---------------------------------------------------------------- Percentages
@t(PC, "easy")
def _(r):
    p, k = r.choice([5, 15, 20, 30, 35, 40, 60, 65, 70, 80]), r.randint(3, 20) * 20
    if r.random() < .5:
        return (f"What is ${p}\\%$ of ${k}$?", Fr(p * k, 100), [k - Fr(p * k, 100), Fr(p * k, 10), Fr(k, p), Fr(p * k, 200)], f"${n(Fr(p, 100))} \\cdot {k} = {n(Fr(p * k, 100))}$.", True)
    x = p * k // 100
    return (f"A school club has ${k}$ members, and ${x}$ of them play an instrument. What percent of the members play an instrument?", f"${p}\\%$", [f"${100 - p}\\%$", f"${x}\\%$", f"${p + 5}\\%$", f"${p // 2}\\%$"], f"$\\frac{{{x}}}{{{k}}} = {n(Fr(p, 100))}$, which is ${p}\\%$.", x * 100 == p * k)


@t(PC, "medium")
def _(r):
    p, k, up = r.choice([5, 10, 15, 20, 25, 30, 40]), r.randint(3, 30) * 20, r.random() < .5
    v = Fr(k * (100 + p if up else 100 - p), 100)
    s = r.choice(["The monthly rent for a studio", "The price of a train pass, in cents,", "The number of students in a program", "The number of books in a collection"])
    return (f"{s} was ${k}$ and then {'increased' if up else 'decreased'} by ${p}\\%$. What is the new value?", v, [Fr(k * (100 - p if up else 100 + p), 100), k + p if up else k - p, Fr(k * p, 100), v + p],
            f"${k} \\cdot {n(Fr(100 + p if up else 100 - p, 100))} = {n(v)}$.", True)


@t(PC, "medium hard")
def _(r):
    p, k, up = r.choice([10, 20, 25, 30, 40, 50]), r.randint(3, 40) * 10, r.random() < .5
    v = Fr(k * (100 + p if up else 100 - p), 100)
    if v.denominator > 1:
        return None
    s = r.choice(["The price of a jacket", "The price of a keyboard", "The price of a concert ticket", "The price of a desk lamp"])
    return (f"{s} is ${n(v)}$ dollars after {'an increase' if up else 'a discount'} of ${p}\\%$. What was the original price, in dollars?", k, [Fr(v * (100 - p if up else 100 + p), 100), v - p if up else v + p, v, Fr(v * p, 100)],
            f"If the original price is $x$, then ${n(Fr(100 + p if up else 100 - p, 100))}x = {n(v)}$, so $x = {k}$. Taking ${p}\\%$ of the new price is a common mistake.", True)


@t(PC, "hard")
def _(r):
    p, q = r.choice([10, 20, 25, 30, 40, 50, 60]), r.choice([10, 20, 25, 30, 40, 50])
    net = Fr((100 + p) * (100 - q), 100) - 100
    if net == 0 or p == q and r.random() < .5:
        return None
    f = lambda x: f"A{'n increase' if x > 0 else ' decrease'} of ${n(abs(x))}\\%$" if x else "No change"
    th = r.choice(["number of visitors to a website", "price of a stock", "population of a bird colony", "membership of a club"])
    return (f"The {th} increased by ${p}\\%$ in one year and then decreased by ${q}\\%$ the next year. What was the overall percent change over the two years?", f(net), [f(p - q), f(-net), f(p + q), f(net - 5)],
            f"Multiply the factors: ${n(Fr(100 + p, 100))} \\cdot {n(Fr(100 - q, 100))} = {n(Fr(100 + net, 100))}$. Compared with $1$, that is a change of ${n(net)}\\%$.", True)


@t(PC, "hard")
def _(r):
    p, q = r.choice([20, 25, 40, 50, 60, 80]), r.choice([20, 25, 40, 50, 75, 150])
    v = Fr(p * (100 + q), 100)
    a, b, c = r.choice([("a", "b", "c"), ("p", "q", "r"), ("x", "y", "z")])
    if v.denominator > 1:
        return None
    return (f"The positive number ${a}$ is ${p}\\%$ of the number ${b}$, and ${b}$ is ${q}\\%$ greater than the number ${c}$. ${a}$ is what percent of ${c}$?".replace(". $", ". The number $"), f"${n(v)}\\%$", [f"${n(Fr(p * q, 100))}\\%$", f"${p + q}\\%$", f"${n(Fr(p * 100, 100 + q))}\\%$", f"${p}\\%$"],
            f"${b} = {n(Fr(100 + q, 100))}{c}$, so ${a} = {n(Fr(p, 100))} \\cdot {n(Fr(100 + q, 100))}{c} = {n(v / 100)}{c}$. That is ${n(v)}\\%$ of ${c}$.", True)


# ---------------------------------------------------------------- Probability
def frac(a, b):
    v = Fr(a, b)
    return f"$\\frac{{{v.numerator}}}{{{v.denominator}}}$"


@t(PR, "easy medium")
def _(r):
    a, b, c = r.sample(range(3, 16), 3)
    tot = a + b + c
    q = r.choice([("bag", "red marbles", "blue marbles", "green marbles", "marble", "red", "blue"), ("drawer", "black pens", "blue pens", "purple pens", "pen", "black", "blue"), ("box", "mint candies", "lemon candies", "cherry candies", "candy", "mint", "lemon")])
    if r.random() < .5:
        return (f"A {q[0]} contains ${a}$ {q[1]}, ${b}$ {q[2]}, and ${c}$ {q[3]}. One {q[4]} is chosen at random. What is the probability that it is {q[5]}?", frac(a, tot), [frac(a, b + c), frac(b, tot), frac(1, a), frac(tot - a, tot)], f"There are ${tot}$ in total and ${a}$ are {q[5]}, so the probability is {frac(a, tot)}.", True)
    return (f"A {q[0]} contains ${a}$ {q[1]}, ${b}$ {q[2]}, and ${c}$ {q[3]}. One {q[4]} is chosen at random. What is the probability that it is NOT {q[6]}?", frac(a + c, tot), [frac(b, tot), frac(a, tot), frac(b, a + c), frac(c, tot)], f"${a} + {c} = {a + c}$ of the ${tot}$ are not {q[6]}, so the probability is {frac(a + c, tot)}.", True)


TBL = [("students", "juniors", "seniors", "take art", "take music"), ("employees", "part-time workers", "full-time workers", "drive to work", "take the bus"), ("members", "new members", "returning members", "swim", "lift weights"), ("guests", "local guests", "international guests", "chose the tour", "chose the museum")]


@t(PR, "medium hard")
def _(r):
    who, r1, r2, c1, c2 = r.choice(TBL)
    a, b, c, d = (r.randint(8, 60) for _ in range(4))
    return (f"Among ${a + b + c + d}$ {who}, there are ${a}$ {r1} who {c1}, ${b}$ {r1} who {c2}, ${c}$ {r2} who {c1}, and ${d}$ {r2} who {c2}. If one of the {r1} is selected at random, what is the probability that this person is one of those who {c1}?".replace("this person is one of those who", "the person selected is among those who"), frac(a, a + b), [frac(a, a + b + c + d), frac(a, a + c), frac(a + c, a + b + c + d), frac(b, a + b)],
            f"Only the {r1} count: ${a} + {b} = {a + b}$. Of these, ${a}$ {c1}, so the probability is {frac(a, a + b)}.", True)


@t(PR, "hard")
def _(r):
    who, r1, r2, c1, c2 = r.choice(TBL)
    p, q = r.choice([(1, 3), (2, 5), (1, 4), (3, 5), (2, 3), (3, 8), (5, 8)])
    k = r.randint(4, 14)
    a, b = p * k, (q - p) * k
    o = r.randint(10, 60)
    return (f"A group has ${o + q * k}$ {who}: ${o}$ {r2} and the rest {r1}. All of the {r1} either {c1} or {c2}, but not both. If one of the {r1} is selected at random, the probability that the person is among those who {c1} is $\\frac{{{p}}}{{{q}}}$. How many of the {r1} {c2}?", b, [a, q * k, Fr((o + q * k) * p, q) if (o + q * k) * p % q == 0 else a + b + 2, b + k],
            f"There are ${o + q * k} - {o} = {q * k}$ {r1}. Of these, $\\frac{{{p}}}{{{q}}}$ (${a}$ people) {c1}, so ${q * k} - {a} = {b}$ {c2}.", True)


# ---------------------------------------------------------------- Ratios, rates, units
@t(RA, "easy")
def _(r):
    u, a, b = r.randint(3, 15), r.randint(2, 6), r.randint(7, 15)
    s = r.choice([("A machine fills {x} bottles in {a} minutes", "bottles does it fill", "minutes"), ("A printer prints {x} pages in {a} minutes", "pages does it print", "minutes"), ("A cyclist rides {x} miles in {a} hours", "miles does the cyclist ride", "hours")])
    return (f"{s[0].format(x=m(u * a), a=m(a))}. At this rate, how many {s[1]} in ${b}$ {s[2]}?", u * b, [u * a + b, u, u * a * b, u * (b - a)], f"The rate is $\\frac{{{u * a}}}{{{a}}} = {u}$ per {s[2][:-1]}, so the answer is ${u} \\cdot {b} = {u * b}$.", True)


@t(RA, "easy medium")
def _(r):
    p, q, k = r.randint(2, 7), r.randint(2, 7), r.randint(4, 15)
    if math.gcd(p, q) > 1 or p == q:
        return None
    a, b, t0 = r.choice([("flour", "sugar", "cups"), ("sand", "gravel", "pounds"), ("blue paint", "white paint", "ounces")])
    return (f"A mixture contains {a} and {b} in the ratio ${p}$ to ${q}$ by weight or volume. If the mixture has a total of ${(p + q) * k}$ {t0}, how many {t0} of {a} does it contain?".replace(" by weight or volume", ""), p * k, [q * k, k, Fr((p + q) * k, p) if (p + q) * k % p == 0 else p * k + q, (p + q) * k - p],
            f"There are ${p + q}$ equal parts of ${k}$ {t0} each. The {a} makes up ${p}$ parts: ${p} \\cdot {k} = {p * k}$.", True)


@t(RA, "easy")
def _(r):
    f, a, b, k = r.choice([(12, "feet", "inches", 0), (3, "yards", "feet", 0), (16, "pounds", "ounces", 0), (60, "hours", "minutes", 0), (4, "gallons", "quarts", 0), (1000, "kilometers", "meters", 0)])
    k = r.randint(3, 30)
    return (f"How many {b} are in ${k}$ {a}? ($1$ {a[:-1] if a != 'feet' else 'foot'} = ${f}$ {b})", f * k, [k + f, Fr(k, f), f * (k - 1), f * k * 2], f"Multiply by the conversion factor: ${k} \\cdot {f} = {n(f * k)}$.", True)


@t(RA, "medium")
def _(r):
    s, k = r.choice([(1, 20), (1, 25), (2, 15), (1, 40), (2, 35), (4, 50)]), r.randint(3, 9)
    d = Fr(s[1] * k, s[0])
    if d.denominator > 1:
        return None
    return (f"On a map, ${s[0]}$ {'centimeter represents' if s[0] == 1 else 'centimeters represent'} ${s[1]}$ kilometers. Two towns are ${k}$ centimeters apart on the map. What is the actual distance between them, in kilometers?", d, [s[1] * k * 2 if s[0] == 1 else s[1] * k, s[1] + k, Fr(s[1], k), d + s[1]],
            f"Set up a proportion: $\\frac{{{s[1]}}}{{{s[0]}}} \\cdot {k} = {n(d)}$ kilometers.", True)


@t(RA, "medium")
def _(r):
    v = r.choice([15, 30, 45, 60, 75, 90])
    f = Fr(v * 5280, 3600)
    who = r.choice(["car travels", "train travels", "delivery van travels", "bus travels"])
    return (f"A {who} at a constant speed of ${v}$ miles per hour. What is this speed in feet per second? ($1$ mile = $5{{,}}280$ feet)", f, [Fr(v * 3600, 5280) if Fr(v * 3600, 5280).denominator < 50 else v, Fr(v * 5280, 60), Fr(f, 2), f + v],
            f"$\\frac{{{v} \\cdot 5{{,}}280}}{{3{{,}}600}} = {n(f)}$ feet per second.", True)


@t(RA, "medium hard")
def _(r):
    d, l, w = r.randint(20, 90) * 10, r.randint(3, 12), r.randint(2, 9)
    N = d * l * w
    th, u = r.choice([("people", "miles"), ("trees", "kilometers"), ("deer", "miles")])
    return (f"A rectangular region measures ${l}$ {u} by ${w}$ {u} and has a population of ${n(N)}$ {th}. What is the population density, in {th} per square {u[:-1] if u != 'miles' else 'mile'}?", d, [Fr(N, l + w) if N % (l + w) == 0 else d * l, d * w, Fr(N, 2 * (l + w)) if N % (2 * (l + w)) == 0 else d + 10, d * 2],
            f"The area is ${l * w}$ square {u}. The density is $\\frac{{{n(N)}}}{{{l * w}}} = {d}$.", True)


@t(RA, "hard")
def _(r):
    a, b = r.choice([(3, 6), (4, 12), (6, 12), (10, 15), (12, 24), (6, 3), (20, 30), (15, 30), (18, 9), (20, 5), (12, 6), (30, 6)])
    v = Fr(a * b, a + b)
    if v.denominator > 1:
        return None
    s, u = r.choice([("fill a pool", "hours"), ("print an order of flyers", "minutes"), ("paint a fence", "hours"), ("harvest a field", "hours")])
    return (f"Working alone, Machine $A$ can {s} in ${a}$ {u} and Machine $B$ can do it in ${b}$ {u}. Working together at these rates, how many {u} will they need?", v, [Fr(a + b, 2), a + b, abs(a - b), v + 1],
            f"Together they complete $\\frac{{1}}{{{a}}} + \\frac{{1}}{{{b}}} = \\frac{{1}}{{{n(v)}}}$ of the job per {u[:-1]}, so they need ${n(v)}$ {u}.", Fr(1, a) + Fr(1, b) == 1 / v)


@t(RA, "hard")
def _(r):
    a, b = r.randint(2, 12), r.choice([(3, "yards", "feet"), (12, "feet", "inches"), (100, "meters", "centimeters")])
    f, big, small = b
    sing = {"yards": "yard", "feet": "foot", "meters": "meter"}[big]
    return (f"A rug has an area of ${a}$ square {big}. What is its area in square {small}? ($1$ {sing} = ${f}$ {small})", a * f * f, [a * f, a * f * 2, a * a * f, a + f * f],
            f"$1$ square {sing} is ${f}^2 = {n(f * f)}$ square {small}, so the area is ${a} \\cdot {n(f * f)} = {n(a * f * f)}$.", True)


@t(RA, "hard")
def _(r):
    p, q, V = r.choice([10, 20, 25, 30]), r.choice([40, 50, 60, 70, 80]), r.randint(2, 12) * 5
    goal = r.choice([g for g in range(p + 5, q, 5)])
    x = Fr(V * (goal - p), q - goal)
    if x.denominator > 1:
        return None
    s = r.choice(["salt", "acid", "sugar", "alcohol"])
    return (f"A chemist has ${V}$ milliliters of a ${p}\\%$ {s} solution. How many milliliters of a ${q}\\%$ {s} solution must be added to make a ${goal}\\%$ {s} solution?", x, [V, x + 5, Fr(x, 2), x + V],
            f"Solve ${n(Fr(p, 100))}({V}) + {n(Fr(q, 100))}x = {n(Fr(goal, 100))}({V} + x)$. This gives ${n(Fr(q - goal, 100))}x = {n(Fr(V * (goal - p), 100))}$, so $x = {n(x)}$.", p * V + q * x == goal * (V + x))


@t(RA, "hard")
def _(r):
    v1, v2, h = r.randint(30, 60), r.randint(30, 60), r.randint(2, 6)
    if v1 == v2:
        return None
    a, b = r.choice([("trains", "leave stations"), ("trucks", "leave depots"), ("buses", "leave towns")])[0], 0
    return (f"Two {a} that are ${(v1 + v2) * h}$ miles apart start moving toward each other at the same time, at constant speeds of ${v1}$ and ${v2}$ miles per hour. After how many hours will they meet?", h, [h + 1, Fr((v1 + v2) * h, 2 * (v1 + v2)) , 2 * h, h + 3],
            f"The distance between them shrinks by ${v1} + {v2} = {v1 + v2}$ miles each hour. $\\frac{{{(v1 + v2) * h}}}{{{v1 + v2}}} = {h}$ hours.", True)


# ---------------------------------------------------------------- Two-variable data
@t(TV, "easy")
def _(r):
    a, b, x = r.randint(2, 9), r.randint(10, 60), r.randint(5, 15)
    return (f"A line of best fit for a scatterplot of plant height $y$, in centimeters, against time $x$, in weeks, is $y = {a}x + {b}$. What height does the line predict for week ${x}$?", f"${a * x + b}$ centimeters", [f"${a * x}$ centimeters", f"${a + b + x}$ centimeters", f"${b * x + a}$ centimeters"], f"${a}({x}) + {b} = {a * x + b}$.", True)


@t(TV, "hard")
def _(r):
    a, b, x, e = r.randint(2, 9), r.randint(10, 60), r.randint(5, 15), r.randint(2, 9)
    return (f"A line of best fit for the relationship between study time $x$, in hours, and test score $y$ is $y = {a}x + {b}$. One student studied for ${x}$ hours and scored ${a * x + b - e}$. How does the actual score compare with the predicted score?", f"It is ${e}$ points lower than predicted.", [f"It is ${e}$ points higher than predicted.", f"It is ${b}$ points lower than predicted.", "It is equal to the predicted score."], f"The line predicts ${a}({x}) + {b} = {a * x + b}$. The actual score ${a * x + b - e}$ is ${e}$ points lower.", True)


# ---------------------------------------------------------------- build
def build(slots: list[dict]) -> list[dict]:
    r = random.Random(20261231)
    cells: dict[tuple[str, str], list[dict]] = defaultdict(list)
    for s in slots:
        cells[(s["skill"], s["difficulty"])].append(s)
    seen, out, letters_used = set(), [], Counter()
    for key in sorted(cells):
        fns = T[key]
        if not fns:
            sys.exit(f"No template for {key}")
        used, tries = Counter(), 0
        for slot in cells[key]:
            while True:
                tries += 1
                if tries > 200_000:
                    sys.exit(f"Not enough different questions for {key}")
                fn = min(fns, key=lambda f: (used[f], fns.index(f))) if tries % 400 else r.choice(fns)
                res = fn(r)
                if not res or not res[4]:
                    continue
                q, good, bad, why, _ok = res
                # Options and explanation keep changing numbers; the same wording and numbers never repeat.
                if q in seen:
                    continue
                num = not isinstance(good, str)
                if num:
                    good = Fr(good)
                    bad = [Fr(b) for b in bad if not isinstance(b, str)]
                    # a wrong answer that is negative or a fraction gives itself away in a counting question
                    if good > 0 and good.denominator == 1:
                        bad = [b for b in bad if b >= 0 and b.denominator in (1, 2)] if min(bad) < 0 and "$x$" not in q and "f(" not in q else bad
                opts = []
                for b in bad:
                    if b != good and b not in opts:
                        opts.append(b)
                step = 1
                while num and len(opts) < 3:
                    for b in (good + step, good - step):
                        if b != good and b not in opts and (b > 0 or good <= 0) and len(opts) < 3:
                            opts.append(b)
                    step += 1
                if len(opts) < 3:
                    continue
                if num:
                    # Choices are listed in order, so the wrong ones decide the letter: keep the letters even.
                    sets = [sorted([*c, good]) for c in combinations(opts, 3)]
                    opts = min(sets, key=lambda c: letters_used["ABCD"[c.index(good)]])
                else:
                    opts = opts[:3] + [good]
                if num:
                    letters = dict(zip("ABCD", (m(o) for o in opts)))
                    right = m(good)
                else:
                    r.shuffle(opts)
                    letters = dict(zip("ABCD", opts))
                    right = good
                if len(set(letters.values())) < 4:
                    continue
                break
            seen.add(q)
            used[fn] += 1
            letter = next(k for k, v in letters.items() if v == right)
            letters_used[letter] += 1
            out.append({**slot, "question_text": q, "options_json": letters, "correct_option": letter,
                        "explanation": f"{why} The correct answer is {right}" + ("" if right.endswith(".") else ".")})
    return sorted(out, key=lambda x: x["id"])


def sql(rows: list[dict]) -> str:
    q = lambda s: "$om$" + s + "$om$"
    lines = ["-- 738 original SAT Math questions in place of the ones taken from books.", "-- Written by scripts/generate_original_math.py. Same ids, domains, skills and levels, so mocks stay complete.",
             "-- Safe to run twice.", "BEGIN;"]
    for x in rows:
        lines.append(f"UPDATE public.questions SET question_text = {q(x['question_text'])}, options_json = {q(json.dumps(x['options_json'], ensure_ascii=False))}::jsonb, "
                     f"correct_option = '{x['correct_option']}', explanation = {q(x['explanation'])}, passage = NULL WHERE id = '{x['id']}' AND section = 'math';")
    return "\n".join(lines + ["COMMIT;", ""])


if __name__ == "__main__":
    rows = build(json.loads(SLOTS.read_text(encoding="utf-8")))
    OUT.write_text(sql(rows), encoding="utf-8", newline="\n")
    shapes = Counter(re.sub(r"[\d.,{}\\]+", "#", x["question_text"]) for x in rows)
    print(len(rows), "questions;", len(shapes), "different wordings; answers", dict(Counter(x["correct_option"] for x in rows)))
