#!/usr/bin/env python3
"""Pack the clean SAT question bank into full Digital SAT mocks. Standard library only.

  python scripts/assemble_full_sat_mocks.py            # writes supabase/seeds/sat_full_mocks.sql
  python scripts/assemble_full_sat_mocks.py --replan   # picks the questions again from scratch
  python scripts/assemble_full_sat_mocks.py --report   # counts only, writes nothing

One mock holds 147 questions: 27 + 27 + 27 Reading and Writing and 22 + 22 + 22 Math. A student
gets 98 of them, because Module 2 is either the easier or the harder set. No question is used in
two mocks or in both sets of one mock.

A question is used only when it is complete and has a real worked explanation. Reading and Writing
and Algebra are the limits: the clean bank fills 12 complete mocks and no more.
generate_full_sat_mocks.py writes the next ones.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import random
import re
import sys
from collections import Counter, defaultdict

from generate_100_mocks import MATH, RANK, RW, SEEDS, spr_value, tier_of, to_sql, uid

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sat-bank-data")
PLAN = os.path.join(DATA, "full_mocks_plan.json")
NOTES = os.path.join(DATA, "math_notes.json")
OUT = os.path.join(SEEDS, "sat_full_mocks.sql")

FULL = range(1, 13)
FIXED = range(1, 5)  # already taken by students, so --replan leaves them alone
MODULES = ("m1", "m2e", "m2h")
LEVEL = {"easy": 0, "medium": 1, "hard": 2}

# Questions per module (Module 1, easier Module 2, harder Module 2). Either route gives
# 15 + 14 + 14 + 11 Reading and Writing and 15 + 16 + 7 + 6 Math questions.
RW_GROUPS = {
    "Words in Context": (4, 3, 4), "Text Structure and Purpose": (2, 3, 2), "Cross-Text Connections": (2, 1, 1),
    "Central Ideas and Details": (2, 2, 2), "Command of Evidence": (3, 3, 4), "Inferences": (2, 2, 1),
    "Boundaries": (4, 3, 4), "Form, Structure, and Sense": (3, 4, 3),
    "Transitions": (3, 3, 3), "Rhetorical Synthesis": (2, 3, 3),
}
MATH_GROUPS = {
    "Algebra": (8, 7, 7), "Advanced Math": (8, 8, 8),
    "Problem-Solving and Data Analysis": (3, 4, 4), "Geometry and Trigonometry": (3, 3, 3),
}
MIX = {  # easy, medium, hard
    "standard": {RW: {"m1": (7, 13, 7), "m2e": (15, 9, 3), "m2h": (3, 10, 14)},
                 MATH: {"m1": (7, 8, 7), "m2e": (12, 8, 2), "m2h": (2, 8, 12)}},
    "hard": {RW: {"m1": (6, 14, 7), "m2e": (14, 10, 3), "m2h": (2, 11, 14)},
             MATH: {"m1": (5, 8, 9), "m2e": (10, 9, 3), "m2h": (1, 7, 14)}},
    "elite": {RW: {"m1": (4, 14, 9), "m2e": (12, 11, 4), "m2h": (0, 10, 17)},
              MATH: {"m1": (3, 8, 11), "m2e": (8, 10, 4), "m2h": (0, 5, 17)}},
}
ROUNDS = 60_000
NONE: set[str] = set()
GRID_INS = {"m1": 6, "m2e": 5, "m2h": 5}
WORDING = {  # two questions name something the student cannot see
    "00000000-0000-4000-b001-000000000011": ("underlined detail about", "detail about"),
    "00000000-0000-4000-b002-000000000009": ("figure from the table", "result from the study"),
}
TEMPLATE = re.compile(r"Applying Digital SAT .* principles directly")
CHOICE_STEM = re.compile(r"\b(which|following|closest|approximately|about how|best|possible|could|nearest)\b", re.I)


# ------------------------------------------------------------------ reading the seeds
TOKEN = re.compile(r"\s+|--[^\n]*|\$(\w*)\$(.*?)\$\1\$|'((?:[^']|'')*)'|::\w+(?:\[\])?|([(),;])|([A-Za-z_]+|-?\d+(?:\.\d+)?)", re.S)


NAMES_OPTION = re.compile(r"\b(choices?|options?|traps?|distractors?)\b", re.I)
with open(NOTES, encoding="utf-8") as _f:  # solutions rewritten without the options, and Desmos steps
    SOLVED = {q for q, note in json.load(_f).items() if note.get("solution")}
ORIGINAL = re.compile(r"question_text = \$om\$(.*?)\$om\$, options_json = \$om\$(.*?)\$om\$::jsonb, correct_option = '([A-D])', "
                      r"explanation = \$om\$(.*?)\$om\$, passage = NULL WHERE id = '([^']+)'", re.S)


def read_questions(path: str) -> list[dict]:
    sql, out = open(path, encoding="utf-8").read(), []
    for head in re.finditer(r"INSERT INTO public\.questions\s*\(([^)]*)\)\s*VALUES", sql, re.I):
        cols = [c.strip() for c in head.group(1).split(",")]
        pos, row = head.end(), None
        while True:
            m = TOKEN.match(sql, pos)
            if not m:
                sys.exit(f"{os.path.basename(path)}: cannot read near {sql[pos:pos + 60]!r}")
            pos = m.end()
            if m.group(4) == "(":
                row = []
            elif m.group(4) == ")":
                out.append(dict(zip(cols, row, strict=True)))
                row = None
            elif row is None:
                if m.group(4) == ";" or m.group(5):  # end of statement, or ON CONFLICT
                    break
            elif m.group(2) is not None:
                row.append(m.group(2))
            elif m.group(3) is not None:
                row.append(m.group(3).replace("''", "'"))
            elif m.group(5):
                row.append(None if m.group(5).upper() == "NULL" else m.group(5))
    return out


def load_bank() -> dict[str, dict]:
    files = [os.path.join(os.path.dirname(SEEDS), f) for f in ("seed.sql", "seed_production_bank.sql")]
    files += [p for p in sorted(glob.glob(os.path.join(SEEDS, "*.sql")))
              if re.match(r"(batch_|books_batch|sat_rw_batch|sat_math_gap)", os.path.basename(p))]
    bank: dict[str, dict] = {}
    for path in files:
        for q in read_questions(path):
            q["options"] = json.loads(q.pop("options_json"))
            bank.setdefault(q["id"], q)
    for m in ORIGINAL.finditer(open(os.path.join(SEEDS, "original_math.sql"), encoding="utf-8").read()):
        text, options, key, why, qid = m.groups()
        bank[qid] |= {"question_text": text, "options": json.loads(options), "correct_option": key, "explanation": why,
                      "passage": None, "original": True}
    return bank


# ------------------------------------------------------------------ what counts as clean
def words(q: dict) -> set[str]:
    text = re.sub(r"[\d.,]+", "#", re.sub(r"[^\w.,]+", " ", f"{q['passage'] or ''} {q['question_text']}".lower())).split()
    return {" ".join(text[i:i + 5]) for i in range(len(text) - 4)}


def fault(q: dict) -> str | None:
    texts = [q["passage"] or "", q["question_text"], q["explanation"] or "", *q["options"].values()]
    plain = " ".join(re.sub(r"\$\$.*?\$\$|\$[^$]*\$", "", t.replace("\\$", ""), flags=re.S) for t in texts)
    if TEMPLATE.search(q["explanation"] or ""):
        return "template sentence instead of a solution"
    if len(q["explanation"] or "") < 60:
        return "explanation too short"
    if sorted(q["options"]) != list("ABCD") or q["correct_option"] not in q["options"]:
        return "options or key"
    if len({re.sub(r"\s+", "", o) for o in q["options"].values()}) != 4 or not all(o.strip() for o in q["options"].values()):
        return "options repeat"
    if any(t.replace("\\$", "").count("$") % 2 for t in texts) or re.search(r"\\(frac|sqrt|pi|cdot)", plain):
        return "broken math"
    if "\ufffd" in "".join(texts) or re.search(r"\b(figure|diagram|graph) (above|below|shown)\b|\bshown (above|below)\b", plain, re.I):
        return "refers to a missing figure or has bad characters"
    if q["section"] == RW and not (q["passage"] or "").strip():
        return "no passage"
    return None


def split_stem(q: dict) -> bool:
    """18 early grammar questions keep the passage inside the question."""
    m = re.match(r"(.+?)\s*(Which choice completes the text so that .+)$", q["question_text"], re.S)
    if q["section"] != RW or q["passage"] or not m:
        return False
    q["passage"] = re.sub(r"_{3,}", "______", m.group(1).strip())
    q["question_text"] = m.group(2).strip()
    return True


def grid_answer(q: dict) -> str | None:
    """The key as a grid-in entry, when the question makes sense without its options."""
    if CHOICE_STEM.search(q["question_text"]) or (q["id"] not in SOLVED and NAMES_OPTION.search(q["explanation"])):
        return None
    key = q["options"][q["correct_option"]].strip().strip("$").replace(",", "")
    key = re.sub(r"^(-?)\\d?frac\{(\d+)\}\{(\d+)\}$", r"\1\2/\3", key)
    return key if spr_value(key) is not None else None


def clean_bank() -> tuple[dict[str, dict], list[str], Counter]:
    bank, why, moved = load_bank(), Counter(), []
    good: dict[str, dict] = {}
    index: dict[str, list[str]] = defaultdict(list)
    shapes: dict[str, set[str]] = {}
    common = Counter(w for q in bank.values() if not q.get("original") for w in words(q))
    exact: set[str] = set()
    for qid in sorted(bank):
        q = bank[qid]
        if split_stem(q):
            moved.append(qid)
        if qid in WORDING:
            q["question_text"] = q["question_text"].replace(*WORDING[qid])
        problem = fault(q)
        text = re.sub(r"\s+", " ", f"{q['passage'] or ''} {q['question_text']}".lower())
        if not problem and text in exact:
            problem = "same text as another question"
        if not problem and q.get("original"):  # versions of one template are kept apart in `choose`
            exact.add(text)
            good[qid] = q
            continue
        shape = {w for w in words(q) if common[w] < 25}
        if not problem:
            shared = Counter(o for w in shape for o in index[w])
            if any(n > 5 and n > 0.6 * min(len(shape), len(shapes[o])) for o, n in shared.items()):
                problem = "same question with other numbers"
        if problem:
            why[f"{q['section']}: {problem}"] += 1
            continue
        exact.add(text)
        good[qid], shapes[qid] = q, shape
        for w in shape:
            index[w].append(qid)
    return good, moved, why


# ------------------------------------------------------------------ choosing the questions
def group_of(q: dict) -> str:
    if q["section"] == MATH:
        return q["domain"]
    return "Command of Evidence" if q["skill"] == "Quantitative Evidence" else q["skill"]


def lookalikes(bank: dict[str, dict], ids: list[str]) -> dict[str, set[str]]:
    """Questions that differ mostly in their numbers. One mock never holds two of them."""
    by_skill: dict[str, list[tuple[str, set[str]]]] = defaultdict(list)
    alike: dict[str, set[str]] = defaultdict(set)
    for qid in ids:
        # Numbers and signs become marks: "3x - 2 = 7" and "7x + 1 = 29" are the same formula.
        text = re.sub(r"\d+(?:\.\d+)?", "#", bank[qid]["question_text"].lower().replace("-", "+"))
        shape = {re.sub(r"\s", "", f) for f in re.findall(r"\$[^$]*\$", text)}
        shape |= set(re.findall(r"[a-z]+", re.sub(r"\$[^$]*\$", " ", text)))
        for other, there in by_skill[bank[qid]["skill"].lower()]:
            if len(shape & there) >= 0.75 * len(shape | there):
                alike[qid].add(other)
                alike[other].add(qid)
        by_skill[bank[qid]["skill"].lower()].append((qid, shape))
    return alike


def choose(bank: dict[str, dict], section: str, mocks: range, taken: set[str]) -> dict[str, list[str]]:
    """Fills every module, then swaps questions of the same kind until the difficulty mix fits."""
    rng = random.Random(f"orbis-{section}")
    groups = RW_GROUPS if section == RW else MATH_GROUPS
    slots: list[tuple[str, str]] = []  # (module key, group)
    picked: list[str] = []
    spare: dict[str, list[str]] = {}
    for group, counts in groups.items():
        pool = sorted(q for q in bank if q not in taken and bank[q]["section"] == section and group_of(bank[q]) == group)
        rng.shuffle(pool)
        mine = [(f"{n:02d}_{mod}", group) for n in mocks for mod, k in zip(MODULES, counts) for _ in range(k)]
        if len(pool) < len(mine):
            sys.exit(f"{group}: {len(mine)} questions needed, {len(pool)} clean")
        slots += mine
        picked += pool[:len(mine)]
        spare[group] = pool[len(mine):]
    alike = lookalikes(bank, picked + [q for pool in spare.values() for q in pool]) if section == MATH else {}

    members: dict[str, list[int]] = defaultdict(list)
    by_group: dict[str, list[int]] = defaultdict(list)
    for i, (key, group) in enumerate(slots):
        members[key].append(i)
        by_group[group].append(i)

    def module_cost(key: str) -> float:
        qs = [bank[picked[i]] for i in members[key]]
        levels = Counter(q["difficulty"] for q in qs)
        total = sum((levels[d] - want) ** 2 for d, want in zip(LEVEL, MIX[tier_of(int(key[:2]))][section][key[3:]]))
        if section == MATH:  # variety of skills, enough grid-ins, harder topics not all in one domain
            total += 0.4 * sum((n - 2) ** 2 for n in Counter(q["skill"].lower() for q in qs).values() if n > 2)
            total += 3 * max(0, GRID_INS[key[3:]] + 2 - sum(grid_answer(q) is not None for q in qs))
        return total

    def repeats(mock: str) -> float:
        ids = {picked[i] for mod in MODULES for i in members[f"{mock}_{mod}"]}
        return 4 * sum(len(alike.get(q, NONE) & ids) for q in ids)

    costs = {key: module_cost(key) for key in members}
    same = {key[:2]: repeats(key[:2]) for key in members}

    def try_swap(keys: set[str], swap) -> None:
        swap()
        after = {k: module_cost(k) for k in keys}
        then = {k[:2]: repeats(k[:2]) for k in keys} if alike else {}
        if sum(after.values()) + sum(then.values()) <= sum(costs[k] for k in keys) + sum(same[m] for m in then):
            costs.update(after)
            same.update(then)
        else:
            swap()  # back again

    for _ in range(ROUNDS):
        i = rng.randrange(len(slots))
        key, group = slots[i]
        if spare[group] and rng.random() < 0.4:
            j, pool = rng.randrange(len(spare[group])), spare[group]

            def with_spare() -> None:
                picked[i], pool[j] = pool[j], picked[i]
            try_swap({key}, with_spare)
            continue
        j = rng.choice(by_group[group])
        if slots[j][0] == key:
            continue

        def with_other() -> None:
            picked[i], picked[j] = picked[j], picked[i]
        try_swap({key, slots[j][0]}, with_other)
    if any(same.values()):
        sys.exit(f"Lookalike questions left in mocks {[m for m, n in same.items() if n]}")
    return {key: [picked[i] for i in idx] for key, idx in members.items()}


def pick_grid_ins(bank: dict[str, dict], ids: list[str], count: int) -> list[str]:
    """Spread over the domains and over the module, as on the real test."""
    able = [q for q in ids if grid_answer(bank[q])]
    chosen: list[str] = []
    while len(chosen) < count:
        used = Counter(bank[q]["domain"] for q in chosen)
        levels = Counter(bank[q]["difficulty"] for q in chosen)
        chosen.append(min((q for q in able if q not in chosen),
                          key=lambda q: (used[bank[q]["domain"]], levels[bank[q]["difficulty"]], q)))
    return chosen


def in_order(bank: dict[str, dict], ids: list[str]) -> list[str]:
    def rank(qid: str) -> tuple:
        q = bank[qid]
        level = LEVEL[q["difficulty"]]
        return (level, qid[-3:], qid) if q["section"] == MATH else (RANK[group_of(q)], level, qid)
    return sorted(ids, key=rank)


def make_plan(bank: dict[str, dict], old: dict) -> dict:
    keep = {part: {k: v for k, v in old[part].items() if int(k[:2]) in FIXED} for part in ("rw", "math", "grid_ins")}
    taken = {q for part in ("rw", "math") for ids in keep[part].values() for q in ids}
    rw = choose(bank, RW, range(FIXED.stop, FULL.stop), taken)
    math = choose(bank, MATH, range(FIXED.stop, FULL.stop), taken)
    return {"rw": keep["rw"] | {k: in_order(bank, v) for k, v in sorted(rw.items())},
            "math": keep["math"] | {k: in_order(bank, v) for k, v in sorted(math.items())},
            "grid_ins": keep["grid_ins"] | {k: sorted(pick_grid_ins(bank, v, GRID_INS[k[3:]])) for k, v in sorted(math.items())}}


def check_plan(plan: dict, bank: dict[str, dict]) -> list[str]:
    bad = []
    used = Counter(q for part in ("rw", "math") for ids in plan[part].values() for q in ids)
    bad += [f"{q} is used {n} times" for q, n in used.items() if n > 1]
    bad += [f"{q} is not in the clean bank" for q in used if q not in bank]
    if bad:
        return bad
    for part, groups, size, mocks in (("rw", RW_GROUPS, 27, FULL), ("math", MATH_GROUPS, 22, FULL)):
        for n in mocks:
            for i, mod in enumerate(MODULES):
                key = f"{n:02d}_{mod}"
                ids = plan[part].get(key, [])
                have = Counter(group_of(bank[q]) for q in ids)
                if len(ids) != size or any(have[g] != c[i] for g, c in groups.items()):
                    bad.append(f"{part} {key}: {len(ids)} questions, {dict(have)}")
                if ids != in_order(bank, ids):
                    bad.append(f"{part} {key}: not in official order")
    for key, ids in plan["grid_ins"].items():
        if len(ids) != GRID_INS[key[3:]] or not set(ids) <= set(plan["math"][key]) or not all(grid_answer(bank[q]) for q in ids):
            bad.append(f"grid-ins {key}")
    return bad


# ------------------------------------------------------------------ writing the seed
def quote(s: str) -> str:
    return "'" + s.replace("'", "''") + "'"


def grid_id(qid: str) -> str:
    """Grid-in copy of a bank question. The original keeps old answers valid but leaves practice."""
    return "f5" + qid[2:]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--replan", action="store_true")
    ap.add_argument("--report", action="store_true")
    a = ap.parse_args()
    bank, moved, why = clean_bank()
    counts = Counter((q["section"], q["domain"], q["difficulty"]) for q in bank.values())
    print(f"Clean questions: {len(bank)}")
    for (section, domain, level), n in sorted(counts.items()):
        print(f"  {section:16} {domain:34} {level:7} {n}")
    print("Not used:", *(f"\n  {n:4} {w}" for w, n in why.most_common()))

    if a.replan:
        with open(PLAN, encoding="utf-8") as f:
            plan = make_plan(bank, json.load(f))
        with open(PLAN, "w", encoding="utf-8", newline="\n") as f:
            json.dump(plan, f, indent=1)
    with open(PLAN, encoding="utf-8") as f:
        plan = json.load(f)
    bad = check_plan(plan, bank)
    with open(NOTES, encoding="utf-8") as f:
        notes = json.load(f)
    grid = {q for ids in plan["grid_ins"].values() for q in ids}
    math_ids = [q for ids in plan["math"].values() for q in ids]
    if bad:
        print(f"{len(bad)} problems:", *bad[:20], sep="\n  ")
        return 1

    exams, rows = [], []
    for q in math_ids:
        if q in grid:
            b, note = bank[q], notes.get(q, {})
            rows.append({"id": grid_id(q), "section": MATH, "domain": b["domain"], "skill": b["skill"], "difficulty": b["difficulty"],
                         "passage": b["passage"], "question_text": b["question_text"], "options_json": {}, "correct_option": None,
                         "explanation": "\n\nDesmos: ".join([note.get("solution") or b["explanation"], *([note["desmos"]] if "desmos" in note else [])]), "is_math": True,
                         "canonical_skill_rank": LEVEL[b["difficulty"]] + 1, "question_format": "spr",
                         "accepted_answers": [grid_answer(b)], "mock_only": True})
    for n in FULL:
        ids = {f"rw_{m}": plan["rw"][f"{n:02d}_{m}"] for m in MODULES}
        ids |= {f"math_{m}": [grid_id(q) if q in grid else q for q in plan["math"][f"{n:02d}_{m}"]] for m in MODULES}
        label = {"standard": "Full-length", "hard": "Hard full-length", "elite": "Elite Hard full-length"}[tier_of(n)]
        exams.append({"id": uid("30000000", n, 100 + n), "title": f"Full Mock #{n}",
                      "description": f"{label} Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.",
                      "rw_m1_ids": ids["rw_m1"], "rw_m2_easy_ids": ids["rw_m2e"], "rw_m2_hard_ids": ids["rw_m2h"],
                      "math_m1_ids": ids["math_m1"], "math_m2_easy_ids": ids["math_m2e"], "math_m2_hard_ids": ids["math_m2h"],
                      "sort_order": n, "is_published": True})

    fixes = [f"UPDATE public.questions SET passage = {quote(bank[q]['passage'])}, question_text = {quote(bank[q]['question_text'])} "
             f"WHERE id = '{q}' AND passage IS NULL;" for q in moved if q in bank]
    fixes += [f"UPDATE public.questions SET question_text = {quote(bank[q]['question_text'])} WHERE id = '{q}';" for q in WORDING]
    fixes += [f"UPDATE public.questions SET explanation = explanation || {quote(chr(10) * 2 + 'Desmos: ' + notes[q]['desmos'])} "
              f"WHERE id = '{q}' AND explanation NOT LIKE '%Desmos: %';" for q in math_ids if q not in grid and q in notes]
    fixes.append("-- Practice would give away the answers of the grid-in copies.\nUPDATE public.questions SET mock_only = true WHERE id IN ("
                 + ", ".join(quote(q) for q in sorted(grid)) + ");")
    retire = ("-- Earlier mocks reuse each other's questions. They stay for students who took them, but leave the catalog.\n"
              "UPDATE public.mock_exams SET is_published = false,\n"
              "  title = CASE WHEN title LIKE '%(archived)' THEN title ELSE title || ' (archived)' END\n"
              "WHERE id::text LIKE '30000000-0000-4000-8000-%';")
    sql = to_sql("SAT Full Mocks #1-#12 from the clean question bank", [("questions", rows), ("mock_exams", exams)])
    sql = sql.replace("generate_100_mocks.py; needs migration 030", "assemble_full_sat_mocks.py; needs migration 035 and original_math.sql")
    sql = sql.replace("BEGIN;\n", "BEGIN;\n" + "\n".join([retire, *fixes]) + "\n", 1)
    if not a.report:
        with open(OUT, "w", encoding="utf-8", newline="\n") as f:
            f.write(sql)
        print(f"Wrote {os.path.relpath(OUT)}")
    print(f"Complete mocks: {len(exams)}")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
