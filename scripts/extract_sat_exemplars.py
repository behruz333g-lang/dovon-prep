#!/usr/bin/env python3
"""Phase 1: audit the SAT bank and pick style examples for generate_57_sat_mocks.py.

  python scripts/extract_sat_exemplars.py   # writes scripts/.gen_cache/sat_blueprints.json (not in git)

Only questions written for Orbis are used, never the ones taken from books. Some skills are missing
in the bank; for those the generator works from its written rules alone.
"""
from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict

from assemble_full_sat_mocks import PLAN, clean_bank, group_of
from generate_57_sat_mocks import ANGLES, BLUEPRINTS, MATH, RW, write_json

PER_SKILL = 6
BOOK = "00000000-0000-4000-c"  # these ids came from books; `original` marks the ones rewritten since
PLAN_SKILL = [  # the bank names its Math skills freely; first match wins
    (r"margin of error|inference from", "Inference from sample statistics and margin of error"), (r"sampling|statistical claim", "Evaluating statistical claims"),
    (r"two-variable data|scatter", "Two-variable data: models and scatterplots"), (r"percent", "Percentages"), (r"probabilit", "Probability"),
    (r"mean|median|deviation|one-variable data", "One-variable data"), (r"trigonometr", "Right triangles and trigonometry"), (r"circle|arc length", "Circles"),
    (r"similar solids|volume", "Area and volume"), (r"similar triangles|segment ratios|angles", "Lines, angles, and triangles"),
    (r"speed|ratio|rates|units|mixture", "Ratios, rates, proportional relationships, and units"),
    (r"nonlinear functions|exponential|composition|inverse|optimization|higher-degree", "Nonlinear functions"),
    (r"equivalent|polynomial|rational expressions|completing the square", "Equivalent expressions"),
    (r"nonlinear|quadratic|radical|rational|absolute|discriminant|literal|roots", "Nonlinear equations"),
    (r"inequalit", "Linear inequalities"), (r"system|infinitely", "Systems of two linear equations"), (r"one variable", "Linear equations in one variable"),
    (r"linear functions|modeling", "Linear functions"), (r"two variables|coordinate|lines|bisector", "Linear equations in two variables"),
]


def skill_of(q: dict) -> str:
    if q["section"] == RW:
        return group_of(q)
    return next((skill for rule, skill in PLAN_SKILL if re.search(rule, q["skill"].lower())), q["skill"])


def main() -> int:
    bank, _, why = clean_bank()
    with open(PLAN, encoding="utf-8") as f:
        plan = json.load(f)
    used = {q for part in ("rw", "math") for ids in plan[part].values() for q in ids}
    print(f"Clean questions {len(bank)}; in mocks #1-#12 {len(used)}; free {len(bank) - len(used)}; refused {sum(why.values())}")
    for section in (RW, MATH):
        free = Counter(group_of(q) for i, q in bank.items() if q["section"] == section and i not in used)
        print(f"  free {section}: {sum(free.values())} {dict(free.most_common())}")

    pools: dict[str, list[dict]] = defaultdict(list)
    for qid, q in sorted(bank.items()):
        if q["difficulty"] == "hard" and (not qid.startswith(BOOK) or q.get("original")):
            pools[skill_of(q)].append(q)
    out = {}
    for skill, pool in sorted(pools.items()):
        # Middle lengths are typical of the skill; spread the picks over that range.
        pool.sort(key=lambda q: len(q["passage"] or "") + len(q["question_text"]))
        middle = pool[len(pool) // 5: max(len(pool) // 5 + PER_SKILL, len(pool) * 4 // 5)]
        step = max(1, len(middle) // PER_SKILL)
        out[skill] = [{"passage": q["passage"], "question": q["question_text"], "options": [q["options"][k] for k in "ABCD"]}
                      for q in middle[::step][:PER_SKILL]]
    write_json(BLUEPRINTS, out)
    print(f"Examples: {sum(map(len, out.values()))} for {len(out)} skills")
    print("  skills with none:", ", ".join(s for s in ANGLES if s not in out) or "none")
    print("  bank skills outside the plan:", ", ".join(s for s in out if s not in ANGLES and pools[s][0]["section"] == MATH) or "none")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
