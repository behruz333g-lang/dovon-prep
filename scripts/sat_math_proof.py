#!/usr/bin/env python3
"""Checks a Math question with SymPy. Needs: pip install sympy

A solver that never sees the key writes a short SymPy program. It must set
  answer   the exact value the question asks for (a list when a grid-in has several correct values)
  choices  for multiple choice, the four options A-D as SymPy values, or as computed True/False
The program is accepted only when exactly the keyed option equals `answer`.

The program comes from a language model, so it is never trusted: only a short list of syntax, names
and methods is allowed, it cannot import, open or print anything, and it runs in its own process
with a time limit.
"""
from __future__ import annotations

import ast
import json
import re
import subprocess
import sys
from fractions import Fraction

TIMEOUT = 40
SYMPY = """Abs And Contains E EmptySet Eq FiniteSet Ge Gt Integer Intersection Interval Le Lt Matrix Max Min Mod Ne Not Or Poly Rational Reals
Symbol Union acos apart asin atan binomial cancel cbrt ceiling cos deg denom diff discriminant div exp expand factor factorial floor fraction
gcd integrate lcm limit linsolve ln log nan nonlinsolve nsimplify numer oo pi powsimp rad radsimp ratsimp real_roots reduce_inequalities rem root roots
simplify sin solve solve_univariate_inequality solveset sqrt symbols tan together trigsimp""".split()
BUILTINS = {"abs": abs, "all": all, "any": any, "bool": bool, "enumerate": enumerate, "int": int, "len": len, "list": list, "max": max,
            "min": min, "range": range, "round": round, "set": set, "sorted": sorted, "sum": sum, "tuple": tuple, "zip": zip}
METHODS = set("""LC Lopen Ropen all_coeffs append args as_expr cancel coeff coeffs contains count degree det discriminant doit equals eval evalf expand
factor free_symbols has index intersect inv is_integer is_negative is_nonnegative is_positive is_real is_subset items keys lhs n open p q
remove rhs simplify subs together union values""".split())
NODES = (ast.Module, ast.Assign, ast.AugAssign, ast.Expr, ast.Call, ast.Name, ast.Load, ast.Store, ast.Constant, ast.BinOp, ast.UnaryOp,
         ast.Compare, ast.BoolOp, ast.operator, ast.unaryop, ast.cmpop, ast.boolop, ast.List, ast.Tuple, ast.Set, ast.Dict,
         ast.Subscript, ast.Slice, ast.ListComp, ast.SetComp, ast.GeneratorExp, ast.DictComp, ast.comprehension, ast.IfExp, ast.Attribute,
         ast.keyword, ast.For, ast.If, ast.Starred)
PLAIN_NUMBER = re.compile(r"-?(\d+(\.\d+)?|\.\d+|\d+/\d+)")


def unsafe(code: str) -> str | None:
    """Why the program may not run, or None."""
    if not isinstance(code, str) or not 5 < len(code) < 6000:
        return "no proof program"
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError):
        return "the proof is not valid Python"
    known = set(SYMPY) | set(BUILTINS) | {"True", "False"}
    known |= {n.id for n in ast.walk(tree) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
    for n in ast.walk(tree):
        if not isinstance(n, NODES):
            return f"the proof uses {type(n).__name__}, which is not allowed"
        if isinstance(n, ast.Name) and (n.id not in known or n.id.startswith("_")):
            return f"the proof uses the unknown name {n.id}"
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store) and n.id in BUILTINS:
            return f"the proof redefines {n.id}"
        if isinstance(n, ast.Attribute) and n.attr not in METHODS:
            return f"the proof uses .{n.attr}, which is not allowed"
        # SymPy evaluates strings, so a string may only be a list of symbol names.
        if isinstance(n, ast.Constant) and not (
                isinstance(n.value, (int, float, bool)) or n.value is None
                or isinstance(n.value, str) and re.fullmatch(r"[A-Za-z0-9_ ,]{1,60}", n.value)):
            return "the proof contains a text value"
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)) and abs(n.value) > 1e15:
            return "the proof contains a huge number"
    return None


def computes(code: str) -> bool:
    """False when the program only states its result."""
    return any(isinstance(n, (ast.BinOp, ast.Compare)) for n in ast.walk(ast.parse(code)))


# ------------------------------------------------------------------ inside the child process
def child() -> None:
    import sympy as sp

    def equal(a, b) -> bool:
        if a is None or b is None:
            return a is b
        truth = (bool, sp.logic.boolalg.BooleanAtom)
        if isinstance(a, truth) or isinstance(b, truth):
            return isinstance(a, truth) and isinstance(b, truth) and bool(a) == bool(b)
        many = (list, tuple, set, sp.FiniteSet, sp.Tuple)
        if isinstance(a, many) or isinstance(b, many):
            if not (isinstance(a, many) and isinstance(b, many)):
                one, group = (b, a) if isinstance(a, many) else (a, b)
                return len(group) == 1 and equal(next(iter(group)), one)
            a, b = list(a), list(b)
            return len(a) == len(b) and all(any(equal(x, y) for y in b) for x in a) and all(any(equal(x, y) for y in a) for x in b)
        a, b = sp.sympify(a), sp.sympify(b)
        if a == b:
            return True
        if isinstance(a, sp.Eq) and isinstance(b, sp.Eq):
            x, y = sp.expand(a.lhs - a.rhs), sp.expand(b.lhs - b.rhs)
            ratio = sp.simplify(x / y) if y != 0 else sp.Integer(0)
            return ratio != 0 and not ratio.free_symbols
        if not (isinstance(a, sp.Expr) and isinstance(b, sp.Expr)):
            return False
        gap = sp.simplify(a - b)
        if gap == 0:
            return True
        if gap.is_number:  # floats, for answers the question asks to round
            return (a.has(sp.Float) or b.has(sp.Float)) and abs(sp.N(gap)) < 1e-9
        return False

    job = json.loads(sys.stdin.read())
    space = {n: getattr(sp, n) for n in SYMPY} | {"__builtins__": BUILTINS}
    exec(compile(ast.parse(job["code"]), "proof", "exec"), space)  # noqa: S102 - checked by unsafe()
    answer = space.get("answer")
    out: dict = {"answer": str(answer)[:200]}
    if job["options"] is not None:
        choices = space.get("choices")
        if not isinstance(choices, (list, tuple)) or len(choices) != 4:
            out["why"] = "the proof does not list four choices"
        else:
            out["hits"] = [i for i, c in enumerate(choices) if equal(answer, c)]
            for text, c in zip(job["options"], choices):
                plain = re.sub(r"[\s$,]|\\%|%", "", re.sub(r"\\d?t?frac\{(\d+)\}\{(\d+)\}", r"\1/\2", text))
                if PLAIN_NUMBER.fullmatch(plain) and not isinstance(c, (bool, sp.logic.boolalg.BooleanAtom)):
                    if not isinstance(c, (list, tuple, set)) and abs(sp.N(sp.sympify(c)) - float(Fraction(plain))) > 1e-6 \
                            and abs(sp.N(sp.sympify(c)) * 100 - float(Fraction(plain))) > 1e-6:
                        out["why"] = f"the proof copied option {text!r} wrongly"
    else:
        values = list(answer) if isinstance(answer, (list, tuple, set, sp.FiniteSet)) else [answer]
        out["values"] = [float(sp.N(v)) for v in values]
        out["exact"] = [str(v) for v in map(sp.nsimplify, values) if v.is_Rational]
    print(json.dumps(out))


# ------------------------------------------------------------------ called by the generator
def grid_forms(value: str) -> list[str]:
    """Ways to enter an exact value in the grid: 3/4 gives 3/4, 0.75 and .75."""
    f = Fraction(value)
    room = 6 if f < 0 else 5
    forms = [str(f)]
    if f.denominator != 1:
        d, places = f.denominator, 0
        while d % 10 == 0 or d % 2 == 0 or d % 5 == 0:
            d, places = (Fraction(d, 10).limit_denominator(10 ** 6) if d % 10 == 0 else d / (2 if d % 2 == 0 else 5)), places + 1
            d = int(d)
        if d == 1:
            text = f"{float(f):.{places}f}".rstrip("0")
            forms += [text, text.replace("0.", ".", 1) if abs(f) < 1 else text]
    return [x for x in dict.fromkeys(forms) if len(x) <= room]


def verify(code: str, options: list[str] | None, key: int | None, accepted: list[str] | None,
           conceptual: bool = False) -> tuple[str | None, dict]:
    """(reason to reject or None, what the program computed). `conceptual` allows stated True/False choices."""
    if isinstance(code, str):  # every name is there already, so this common line is dropped; any other import is refused
        code = re.sub(r"(?m)^from sympy import [\w, *]+$\n?", "", code)
    why = unsafe(code)
    if why:
        return why, {}
    if not conceptual and not computes(code):
        return "the proof states its result instead of computing it", {}
    try:
        run = subprocess.run([sys.executable, "-E", __file__, "--child"], input=json.dumps({"code": code, "options": options}),
                             capture_output=True, text=True, timeout=TIMEOUT, encoding="utf-8")
    except subprocess.TimeoutExpired:
        return "the proof did not finish in time", {}
    if run.returncode:
        return f"the proof failed: {(run.stderr.strip().splitlines() or ['no message'])[-1][:160]}", {}
    out = json.loads(run.stdout)
    if out.get("why"):
        return out["why"], out
    if options is not None:
        if out["hits"] == [key]:
            return None, out
        if not out["hits"]:
            return f"the proof got {out['answer']}, which it could not match to an option", out
        return f"SymPy gets {out['answer']}, which matches option {out['hits']} and not only the keyed one", out
    want = [float(Fraction(str(a).replace(" ", ""))) for a in accepted or []]

    def near(a: float, b: float) -> bool:
        return abs(a - b) < 5e-4 * max(1, abs(b))
    if not out["values"] or not all(any(near(w, v) for v in out["values"]) for w in want) \
            or not all(any(near(w, v) for w in want) for v in out["values"]):
        return f"SymPy gets {out['answer']}, the key says {accepted}", out
    return None, out


if __name__ == "__main__":
    if sys.argv[1:] == ["--child"]:
        child()
    else:
        print(__doc__)
