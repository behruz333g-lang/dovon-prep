"""Gives waiting prompts of generate_57_sat_mocks.py --exchange to other models, one at a time.

  python scripts/sat_exchange.py DIR next write|check   waits, claims a request, prints its path
  python scripts/sat_exchange.py DIR submit write|check NNNN   checks DIR/<kind>/NNNN.draft.json and hands it in
"""
import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generate_57_sat_mocks as g  # noqa: E402
from sat_math_proof import verify  # noqa: E402


def take(folder: str, kind: str) -> None:
    where = os.path.join(folder, kind)
    for _ in range(45):  # short enough that a tool never moves it to the background
        if os.path.exists(os.path.join(folder, "stop")):
            print("STOP")
            return
        # Short requests first: they hold the last open questions of a mock that is almost complete.
        for name in sorted((f for f in os.listdir(where) if re.fullmatch(r"\d{4}\.txt", f)), key=lambda f: (os.path.getsize(os.path.join(where, f)), f)):
            if not name.endswith(".txt") or os.path.exists(os.path.join(where, name[:4] + ".json")):
                continue
            try:
                os.close(os.open(os.path.join(where, name[:4] + ".claim"), os.O_CREAT | os.O_EXCL))
            except FileExistsError:
                continue
            print("REQUEST", name[:4], os.path.join(where, name).replace("\\", "/"))
            return
        time.sleep(2)
    print("NOTHING YET: run the same command again")


def own_proof(a: dict, prompt: str, key: str) -> str | None:
    """Does the checker's program run and agree with the checker's own answer? The key is not known here."""
    head, body = re.search(rf"^### {key}([^\n]*)\n(.*?)(?=\n\n### |\Z)", prompt, re.M | re.S).groups()
    grid = "grid-in" in head
    options = None if grid else re.findall(r"^[A-D]\. (.*)$", body, re.M)[-4:]
    try:
        why = verify(a["proof"], options, None if grid else "ABCD".index(str(a["answer"]).strip()[:1]), [str(a["answer"])] if grid else None, conceptual=True)[0]
    except (ValueError, ZeroDivisionError):
        return f"answer {a['answer']!r} is not a letter A-D or a number"
    return why and why.replace("the key says", "your answer says").replace("not only the keyed one", "not only your answer")


def submit(folder: str, kind: str, no: str) -> None:
    base = os.path.join(folder, kind, no)
    prompt = open(base + ".txt", encoding="utf-8").read()
    try:
        data = g.parse_json(open(base + ".draft.json", encoding="utf-8").read())
        assert isinstance(data, list) and all(isinstance(x, dict) for x in data), "must be a JSON array of objects"
    except (OSError, ValueError, AssertionError) as e:
        print("NOT ACCEPTED:", e)
        return
    faults = []
    if kind == "write":
        by = {q.get("slot"): q for q in data}
        for key, domain, skill, level in re.findall(r"^- ((?:rw|math)_\w+): ([^/\n]+) / ([^/\n]+) / ([^\n]*)$", prompt, re.M):
            q = by.get(key)
            slot = {"key": key, "section": g.RW if key.startswith("rw") else g.MATH, "skill": skill.strip(), "spr": "GRID-IN" in level}
            try:
                q = q and json.loads(json.dumps(q))
                if q:
                    g.tidy(q)
                why = "missing" if not q else g.sat_faults(q, slot)
            except (KeyError, TypeError, AttributeError) as e:
                why = f"bad or missing field: {e}"
            if why:
                faults.append(f"{key}: {why}")
    else:
        by = {str(a.get("id")): a for a in data}
        for key in re.findall(r"^### (\S+)", prompt, re.M):
            a = by.get(key)
            need = ["answer", "difficulty", "realism", "proof" if key.startswith("math") else "rival"]
            lost = ["everything"] if not a else [f for f in need if a.get(f) in (None, "")]
            if lost:
                faults.append(f"{key}: missing {', '.join(lost)}")
            elif key.startswith("math") and not a.get("flaw") and (why := own_proof(a, prompt, key)):
                faults.append(f"{key}: {why}")
    if faults:
        print("FIX THESE and submit again:\n" + "\n".join(faults))
        if kind == "check":
            print("(rival = the strongest other option and what in the text rules it out; if nothing does, that is a flaw)")
        return
    os.replace(base + ".draft.json", base + ".json")
    print("ACCEPTED")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if sys.argv[2] == "next":
        take(sys.argv[1], sys.argv[3])
    else:
        submit(sys.argv[1], sys.argv[3], sys.argv[4])
