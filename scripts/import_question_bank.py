"""Local bulk importer for the Orbis SAT Question Bank.

Reads question files from data/question-bank-imports/ (JSON array, JSON Lines or CSV), checks
every question, and writes one SQL file per batch to data/question-bank-imports/out/. Run that
file in the Supabase SQL editor (or psql). Nothing is sent anywhere by this script.

The SQL skips questions that are already in the bank (same content fingerprint, or the same
passage and stem), files each question under its official skill (the database normalizes the
label), marks the rows source_pool = 'imported', and tops up the free preview set.

Usage:
  python scripts/import_question_bank.py                 # every file in the inbox
  python scripts/import_question_bank.py my_batch.json   # one file
  python scripts/import_question_bank.py --check         # validate only, write nothing

See data/question-bank-imports/README.md for the file format.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INBOX = ROOT / "data" / "question-bank-imports"
OUT = INBOX / "out"

DOMAINS = {
    "reading_writing": {
        "Craft and Structure", "Information and Ideas", "Standard English Conventions", "Expression of Ideas",
    },
    "math": {"Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"},
}
DIFFICULTIES = {"easy", "medium", "hard"}
BANNED = re.compile(
    r"[\u0400-\u04FF]|\b(dovon|ielts|multilevel|cefr|uzs|o'zbek|uzbek)\b|8600\s?\d{4}|\bdelve\b|\bin essence\b",
    re.IGNORECASE,
)
NUMBER = re.compile(r"^-?(\d+(\.\d+)?|\.\d+|\d+/\d+)$")


def load_file(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8-sig")
    if path.suffix == ".json":
        data = json.loads(text)
        return data if isinstance(data, list) else [data]
    if path.suffix == ".jsonl":
        return [json.loads(line) for line in text.splitlines() if line.strip()]
    if path.suffix == ".csv":
        rows = []
        for row in csv.DictReader(text.splitlines()):
            options = {k: row.get(f"option_{k.lower()}", "") for k in "ABCD"}
            rows.append({
                **row,
                "options": options if any(options.values()) else {},
                "accepted_answers": [a.strip() for a in (row.get("accepted_answers") or "").split("|") if a.strip()],
            })
        return rows
    raise ValueError(f"unsupported file type: {path.name}")


def norm(text: str) -> str:
    return re.sub(r"\s+", "", text or "").lower()


def check(q: dict) -> tuple[dict | None, str | None]:
    """Returns (clean question, None) or (None, reason)."""
    section = (q.get("section") or "").strip()
    if section not in DOMAINS:
        return None, f"section must be reading_writing or math, got {section!r}"
    domain = (q.get("domain") or "").strip()
    if domain not in DOMAINS[section]:
        return None, f"domain {domain!r} is not an official {section} domain"
    skill = (q.get("skill") or "").strip()
    if not skill:
        return None, "skill is missing"
    difficulty = (q.get("difficulty") or "").strip().lower()
    if difficulty not in DIFFICULTIES:
        return None, "difficulty must be easy, medium or hard"
    fmt = (q.get("question_format") or q.get("format") or "mcq").strip().lower()
    if fmt not in {"mcq", "spr"} or (fmt == "spr" and section != "math"):
        return None, "question_format must be mcq, or spr for math"
    stem = (q.get("question_text") or "").strip()
    passage = (q.get("passage") or "").strip() or None
    explanation = (q.get("explanation") or "").strip()
    if len(stem) < 10:
        return None, "question_text is too short"
    if len(explanation) < 40:
        return None, "explanation must be at least 40 characters"
    options, correct, accepted = {}, None, []
    if fmt == "mcq":
        raw = q.get("options") or q.get("options_json") or {}
        options = {k: str(raw.get(k, "")).strip() for k in "ABCD"}
        if not all(options.values()):
            return None, "multiple choice needs four non-empty options A-D"
        if len({norm(v) for v in options.values()}) < 4:
            return None, "two options are the same"
        correct = (q.get("correct_option") or q.get("answer") or "").strip().upper()
        if correct not in options:
            return None, "correct_option must be A, B, C or D"
    else:
        accepted = [str(a).strip() for a in (q.get("accepted_answers") or []) if str(a).strip()]
        if not accepted or not all(NUMBER.match(a) for a in accepted):
            return None, "grid-in needs accepted_answers written as numbers or fractions"
    blob = " ".join([passage or "", stem, explanation, *options.values()])
    if BANNED.search(blob):
        return None, "contains banned text (non-English script, other exams, or banned words)"
    if len(re.findall(r"(?<!\\)\$", blob)) % 2:
        return None, "unbalanced $ in math markup"
    return {
        "section": section, "domain": domain, "skill": skill, "difficulty": difficulty,
        "question_format": fmt, "passage": passage, "question_text": stem, "options": options,
        "correct_option": correct, "accepted_answers": accepted, "explanation": explanation,
        "is_math": section == "math",
    }, None


def lit(value: str | None) -> str:
    return "NULL" if value is None else "'" + value.replace("'", "''") + "'"


def row_sql(q: dict) -> str:
    answers = "ARRAY[" + ", ".join(lit(a) for a in q["accepted_answers"]) + "]::text[]" if q["accepted_answers"] else "NULL::text[]"
    options = lit(json.dumps(q["options"], ensure_ascii=False)) + "::jsonb"
    return (
        f"({lit(q['section'])}, {lit(q['domain'])}, {lit(q['skill'])}, {lit(q['difficulty'])}, {lit(q['passage'])}, "
        f"{lit(q['question_text'])}, {options}, {lit(q['correct_option'])}, {answers}, {lit(q['explanation'])}, "
        f"{'true' if q['is_math'] else 'false'}, {lit(q['question_format'])})"
    )


def build_sql(batch: str, questions: list[dict]) -> str:
    rows = ",\n".join(row_sql(q) for q in questions)
    return f"""-- Orbis Question Bank import '{batch}': {len(questions)} checked questions.
-- Built by scripts/import_question_bank.py on {datetime.now(timezone.utc):%Y-%m-%d %H:%M} UTC. Needs migration 041.
BEGIN;
INSERT INTO public.questions (section, domain, skill, difficulty, passage, question_text, options_json,
  correct_option, accepted_answers, explanation, is_math, question_format, source_pool, import_batch)
SELECT v.section, v.domain, v.skill, v.difficulty, v.passage, v.question_text, v.options_json,
  v.correct_option, v.accepted_answers, v.explanation, v.is_math, v.question_format, 'imported', {lit(batch)}
FROM (VALUES
{rows}
) AS v(section, domain, skill, difficulty, passage, question_text, options_json, correct_option,
       accepted_answers, explanation, is_math, question_format)
WHERE NOT EXISTS (SELECT 1 FROM public.questions q
    WHERE q.content_hash = private.content_fingerprint(v.passage, v.question_text, v.options_json::text))
  AND NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.created_by IS NULL
    AND lower(regexp_replace(COALESCE(q.passage, '') || q.question_text, '\\s+', '', 'g'))
      = lower(regexp_replace(COALESCE(v.passage, '') || v.question_text, '\\s+', '', 'g')));
SELECT private.top_up_free_bank(7) AS free_questions;
COMMIT;
"""


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("files", nargs="*", help="files inside data/question-bank-imports (default: all)")
    parser.add_argument("--check", action="store_true", help="validate only")
    parser.add_argument("--batch", help="batch name (default: file name)")
    args = parser.parse_args()

    INBOX.mkdir(parents=True, exist_ok=True)
    paths = [INBOX / f for f in args.files] if args.files else sorted(
        p for p in INBOX.iterdir() if p.suffix in {".json", ".jsonl", ".csv"})
    if not paths:
        print(f"No files in {INBOX}. See the README there for the format.")
        return 1
    failed = False
    for path in paths:
        try:
            raw = load_file(path)
        except (ValueError, json.JSONDecodeError) as exc:
            print(f"{path.name}: cannot read ({exc})")
            failed = True
            continue
        good, seen = [], set()
        for i, q in enumerate(raw, 1):
            clean, why = check(q)
            if why:
                print(f"{path.name} #{i}: skipped, {why}")
                continue
            key = norm((clean["passage"] or "") + clean["question_text"])
            if key in seen:
                print(f"{path.name} #{i}: skipped, duplicate inside this file")
                continue
            seen.add(key)
            good.append(clean)
        print(f"{path.name}: {len(good)} of {len(raw)} questions passed")
        if args.check or not good:
            continue
        batch = re.sub(r"[^a-z0-9_-]+", "-", (args.batch or path.stem).lower()).strip("-")[:60]
        OUT.mkdir(parents=True, exist_ok=True)
        out = OUT / f"import_{batch}.sql"
        out.write_text(build_sql(batch, good), encoding="utf-8", newline="\n")
        print(f"  wrote {out.relative_to(ROOT)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
