"""Fill thin skills of the Orbis SAT Question Bank, resumably.

A skill is "thin" when it has fewer than --target questions that appear in no mock (the ones a
student sees with "Exclude Mock Exam Questions" on). For each thin skill this script:

  1. write   - asks the writer model for original questions, in small batches, and stores the
               drafts in data/question-bank-imports/fill/drafts/<skill>.jsonl;
  2. verify  - asks a different checker model to solve every draft blind; only drafts whose
               answer it reproduces move to data/question-bank-imports/fill/<skill>.json;
  3. the verified files are then imported with scripts/import_question_bank.py.

Each step skips work that is already on disk, so it can stop at any time (a quota limit, a
network error, Ctrl+C) and continue later with the same command.

Counts come from a JSON file you export once in the Supabase SQL editor:
  select json_object_agg(skill, n) from (select skill, count(*) n from questions
    where created_by is null and is_active_in_bank and not mock_only and not in_active_mock
    group by skill) x;
Save the result as data/question-bank-imports/fill/counts.json.

Environment: GEMINI_API_KEY (never printed). Writer and checker default to different models.

Usage:
  python scripts/fill_question_bank_skills.py plan
  python scripts/fill_question_bank_skills.py write  [--target 20] [--only "Inferences"]
  python scripts/fill_question_bank_skills.py verify
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from import_question_bank import check  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FILL = ROOT / "data" / "question-bank-imports" / "fill"
DRAFTS = FILL / "drafts"
WRITER = os.environ.get("FILL_WRITER_MODEL", "gemini-2.5-pro")
CHECKER = os.environ.get("FILL_CHECKER_MODEL", "gemini-2.5-flash")

SKILLS: dict[str, tuple[str, str]] = {
    "Words in Context": ("reading_writing", "Craft and Structure"),
    "Text Structure and Purpose": ("reading_writing", "Craft and Structure"),
    "Cross-Text Connections": ("reading_writing", "Craft and Structure"),
    "Central Ideas and Details": ("reading_writing", "Information and Ideas"),
    "Command of Evidence": ("reading_writing", "Information and Ideas"),
    "Inferences": ("reading_writing", "Information and Ideas"),
    "Boundaries": ("reading_writing", "Standard English Conventions"),
    "Form, Structure, and Sense": ("reading_writing", "Standard English Conventions"),
    "Transitions": ("reading_writing", "Expression of Ideas"),
    "Rhetorical Synthesis": ("reading_writing", "Expression of Ideas"),
    "Linear equations in one variable": ("math", "Algebra"),
    "Linear equations in two variables": ("math", "Algebra"),
    "Linear functions": ("math", "Algebra"),
    "Systems of two linear equations": ("math", "Algebra"),
    "Linear inequalities": ("math", "Algebra"),
    "Equivalent expressions": ("math", "Advanced Math"),
    "Nonlinear equations": ("math", "Advanced Math"),
    "Nonlinear functions": ("math", "Advanced Math"),
    "Ratios, rates, proportional relationships, and units": ("math", "Problem-Solving and Data Analysis"),
    "Percentages": ("math", "Problem-Solving and Data Analysis"),
    "One-variable data": ("math", "Problem-Solving and Data Analysis"),
    "Two-variable data: models and scatterplots": ("math", "Problem-Solving and Data Analysis"),
    "Probability": ("math", "Problem-Solving and Data Analysis"),
    "Inference from sample statistics and margin of error": ("math", "Problem-Solving and Data Analysis"),
    "Evaluating statistical claims": ("math", "Problem-Solving and Data Analysis"),
    "Area and volume": ("math", "Geometry and Trigonometry"),
    "Lines, angles, and triangles": ("math", "Geometry and Trigonometry"),
    "Right triangles and trigonometry": ("math", "Geometry and Trigonometry"),
    "Circles": ("math", "Geometry and Trigonometry"),
}
DIFFICULTY_CYCLE = ["easy", "medium", "medium", "hard", "hard"]


def slug(skill: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", skill.lower()).strip("-")


def read_jsonl(path: Path) -> list[dict]:
    if not path.exists():
        return []
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def gemini(model: str, prompt: str) -> str:
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise SystemExit("Set GEMINI_API_KEY first.")
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.9, "responseMimeType": "application/json"},
    }).encode()
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=body, headers={"Content-Type": "application/json", "x-goog-api-key": key},
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as exc:
        if exc.code == 429:
            raise SystemExit("The Gemini quota is used up for now. Run the same command again later.") from exc
        raise SystemExit(f"Gemini returned HTTP {exc.code}. Run the same command again later.") from exc
    return data["candidates"][0]["content"]["parts"][0]["text"]


def write_prompt(skill: str, section: str, domain: str, difficulties: list[str], avoid: list[str]) -> str:
    fmt = ("Each question is multiple choice with options A-D, except that about one in four math "
           "questions may be a student-produced response (question_format \"spr\", options {}, "
           "accepted_answers as numbers or fractions).") if section == "math" else "Each question is multiple choice with options A-D."
    return f"""You write original Digital SAT questions for a prep platform, in American academic English.
Write {len(difficulties)} new questions for the skill "{skill}" (domain "{domain}", section "{section}"),
with these difficulties in order: {", ".join(difficulties)}. {fmt}
Follow the real Digital SAT style for this skill: one short passage (25-150 words) per Reading and Writing
question; concise stems for math with LaTeX between $ signs. Every wrong choice must come from a specific,
plausible mistake. Do not copy any published question. Do not reuse these openings: {json.dumps(avoid[-12:])}.
Return a JSON array; each item has section, domain, skill, difficulty, question_format, passage (or null),
question_text, options (object A-D, or {{}} for spr), correct_option (or null for spr), accepted_answers
(array, or [] for mcq) and explanation (why the answer is right and why each wrong choice fails)."""


def verify_prompt(q: dict) -> str:
    opts = "\n".join(f"{k}) {v}" for k, v in q["options"].items())
    return f"""Solve this Digital SAT question. Think it through, then return JSON only:
{{"answer": "<letter A-D, or the number for a student-produced response>"}}

{q.get("passage") or ""}

{q["question_text"]}
{opts}"""


def load_counts() -> dict[str, int]:
    path = FILL / "counts.json"
    if not path.exists():
        raise SystemExit(f"Export the counts first (see the top of this file) to {path.relative_to(ROOT)}.")
    return {k: int(v) for k, v in json.loads(path.read_text(encoding="utf-8")).items()}


def verified_count(skill: str) -> int:
    path = FILL / f"{slug(skill)}.json"
    return len(json.loads(path.read_text(encoding="utf-8"))) if path.exists() else 0


def cmd_plan(target: int) -> None:
    counts = load_counts()
    for skill in SKILLS:
        have = counts.get(skill, 0) + verified_count(skill)
        drafts = len(read_jsonl(DRAFTS / f"{slug(skill)}.jsonl"))
        if have < target:
            print(f"{skill}: {have}/{target} (drafts on disk {drafts})")


def cmd_write(target: int, only: str | None) -> None:
    counts = load_counts()
    DRAFTS.mkdir(parents=True, exist_ok=True)
    for skill, (section, domain) in SKILLS.items():
        if only and skill != only:
            continue
        path = DRAFTS / f"{slug(skill)}.jsonl"
        drafts = read_jsonl(path)
        need = target - counts.get(skill, 0) - verified_count(skill) - len(drafts)
        while need > 0:
            n = min(5, need)
            diffs = [DIFFICULTY_CYCLE[(len(drafts) + i) % 5] for i in range(n)]
            items = json.loads(gemini(WRITER, write_prompt(skill, section, domain, diffs,
                                                            [d["question_text"][:60] for d in drafts])))
            kept = 0
            with path.open("a", encoding="utf-8") as fh:
                for item in items if isinstance(items, list) else []:
                    clean, why = check({**item, "section": section, "domain": domain, "skill": skill})
                    if clean:
                        fh.write(json.dumps(clean, ensure_ascii=False) + "\n")
                        drafts.append(clean)
                        kept += 1
                    else:
                        print(f"  {skill}: draft dropped, {why}")
            need -= kept
            print(f"{skill}: +{kept} drafts, {max(need, 0)} still to write")
            if kept == 0:
                break
            time.sleep(4)


def cmd_verify() -> None:
    for skill in SKILLS:
        path = DRAFTS / f"{slug(skill)}.jsonl"
        drafts = read_jsonl(path)
        if not drafts:
            continue
        done_path = FILL / f"{slug(skill)}.json"
        verified = json.loads(done_path.read_text(encoding="utf-8")) if done_path.exists() else []
        seen_path = DRAFTS / f"{slug(skill)}.checked.json"
        seen = set(json.loads(seen_path.read_text(encoding="utf-8"))) if seen_path.exists() else set()
        for q in drafts:
            key = q["question_text"][:200]
            if key in seen:
                continue
            answer = str(json.loads(gemini(CHECKER, verify_prompt(q))).get("answer", "")).strip().upper()
            expected = [q["correct_option"]] if q["question_format"] == "mcq" else [a.upper() for a in q["accepted_answers"]]
            if answer in expected:
                verified.append(q)
            else:
                print(f"  {skill}: checker answered {answer!r}, key {expected}; draft set aside")
            seen.add(key)
            done_path.write_text(json.dumps(verified, ensure_ascii=False, indent=1), encoding="utf-8")
            seen_path.write_text(json.dumps(sorted(seen)), encoding="utf-8")
            time.sleep(2)
        print(f"{skill}: {len(verified)} verified")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("step", choices=["plan", "write", "verify"])
    parser.add_argument("--target", type=int, default=20)
    parser.add_argument("--only")
    args = parser.parse_args()
    if WRITER == CHECKER:
        raise SystemExit("The writer and the checker must be different models.")
    if args.step == "plan":
        cmd_plan(args.target)
    elif args.step == "write":
        cmd_write(args.target, args.only)
    else:
        cmd_verify()


if __name__ == "__main__":
    main()
