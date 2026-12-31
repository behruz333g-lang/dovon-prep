#!/usr/bin/env python3
"""Generate original SAT mocks #5-#50 and IELTS mocks #31-#50 with Gemini. Standard library only.

  python scripts/generate_100_mocks.py --exam sat --from 36 --to 36
  python scripts/generate_100_mocks.py --exam all            # everything still missing
  python scripts/generate_100_mocks.py --validate-only       # no network, checks the cache

Every request result is cached in scripts/.gen_cache, so the same command resumes after a
stop or an exhausted daily quota. Each question is solved again by a second call that does
not see the key; a question whose answers disagree is replaced. Only a complete mock that
passes every check is written to supabase/seeds/mocks_<exam>_<NN>.sql, and it is published
to Supabase when SUPABASE_SERVICE_ROLE_KEY is present in .env.local.
"""
from __future__ import annotations

import argparse
import difflib
import concurrent.futures as cf
import glob
import hashlib
import json
import os
import random
import re
import sys
import threading
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "scripts", ".gen_cache")
SEEDS = os.path.join(ROOT, "supabase", "seeds")
FIRST, LAST = {"sat": 5, "ielts": 31}, 50  # SAT #1-#4 come from assemble_full_sat_mocks.py
BANK_RW = range(5, 13)  # these SAT mocks take Reading and Writing from the bank and need Math only
# Strongest first. Only models that answered on this key are listed.
WRITERS = ["gemini-4-hydrogen", "gemini-3-flash-preview", "gemini-3.8-flash", "gemini-4-helium", "gemini-3.5-flash"]
SOLVERS = ["gemini-3-flash-preview", "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash", "gemini-4-helium"]
WORKERS = 4
MAX_ROUNDS = 5

RW, MATH = "reading_writing", "math"
RW_PLAN = [  # one 27-question module in official order
    ("Craft and Structure", "Words in Context", 4),
    ("Craft and Structure", "Text Structure and Purpose", 2),
    ("Craft and Structure", "Cross-Text Connections", 1),
    ("Information and Ideas", "Central Ideas and Details", 2),
    ("Information and Ideas", "Command of Evidence", 3),
    ("Information and Ideas", "Inferences", 2),
    ("Standard English Conventions", "Boundaries", 4),
    ("Standard English Conventions", "Form, Structure, and Sense", 3),
    ("Expression of Ideas", "Transitions", 3),
    ("Expression of Ideas", "Rhetorical Synthesis", 3),
]
RANK = {s: i for i, s in enumerate(
    ["Words in Context", "Text Structure and Purpose", "Cross-Text Connections", "Central Ideas and Details",
     "Command of Evidence", "Inferences", "Boundaries", "Form, Structure, and Sense", "Transitions",
     "Rhetorical Synthesis"], 1)}
MATH_PLAN = [  # one 22-question module; angle lists rotate by mock number
    ("Algebra", "Linear equations in one variable", ["no solution / infinitely many solutions with a constant", "nested fractions with a parameter"]),
    ("Algebra", "Linear equations in two variables", ["intercepts and slope with unknown constants", "perpendicular or parallel lines defined indirectly"]),
    ("Algebra", "Linear functions", ["function given by two transformed inputs", "interpreting a constant after changing units"]),
    ("Algebra", "Systems of two linear equations", ["constant k giving no solution but not infinitely many", "value of a combination such as 5x - 7y without solving fully"]),
    ("Algebra", "Systems of two linear equations", ["mixture or rate context with three linked quantities", "infinitely many solutions with two unknown constants"]),
    ("Algebra", "Linear inequalities", ["least or greatest integer satisfying a compound context", "region defined by a system of inequalities with a parameter"]),
    ("Algebra", "Linear functions", ["table with an unknown entry", "piecewise pricing that is linear on each part"]),
    ("Advanced Math", "Equivalent expressions", ["rational exponents and radicals", "matching coefficients of polynomials with unknown constants"]),
    ("Advanced Math", "Nonlinear equations", ["discriminant condition on an integer constant", "radical equation with an extraneous root"]),
    ("Advanced Math", "Nonlinear equations", ["line tangent to a parabola", "sum or product of solutions using a parameter"]),
    ("Advanced Math", "Nonlinear functions", ["exponential model with a changed time unit", "quadratic in vertex form with a hidden maximum"]),
    ("Advanced Math", "Nonlinear functions", ["polynomial with given zeros and a remainder", "composition or shift of a function given by a table"]),
    ("Advanced Math", "Equivalent expressions", ["rational expression simplified with a restriction", "difference of powers factored twice"]),
    ("Advanced Math", "Nonlinear functions", ["comparing the growth of an exponential and a quadratic", "minimum value expressed as a constant in an equivalent form"]),
    ("Problem-Solving and Data Analysis", "Percentages", ["successive percent changes with an unknown percent", "percent of a percent, reversed"]),
    ("Problem-Solving and Data Analysis", "Ratios, rates, proportional relationships, and units", ["squared or cubed unit conversion", "combined rates with a delayed start"]),
    ("Problem-Solving and Data Analysis", "Probability", ["conditional probability from a two-way table with an unknown cell", "conditional probability stated in words"]),
    ("Problem-Solving and Data Analysis", "One-variable data", ["effect of replacing a value on mean and median", "combined mean of two groups with an unknown size"]),
    ("Geometry and Trigonometry", "Area and volume", ["volume when several dimensions are scaled", "surface area linked to a known volume"]),
    ("Geometry and Trigonometry", "Lines, angles, and triangles", ["similar triangles with an algebraic side", "angles in parallel lines with two variables"]),
    ("Geometry and Trigonometry", "Right triangles and trigonometry", ["sine and cosine of complementary angles with expressions", "special right triangle inside another figure"]),
    ("Geometry and Trigonometry", "Circles", ["circle equation needing completing the square and a tangent", "arc length and sector area with radians"]),
]
SPR_SLOTS = {1, 4, 9, 13, 15, 19}  # 6 grid-ins per module, like the real test
MODULES = {  # difficulty mix (easy, medium, hard) of each module, by series
    "m1": {"standard": (0.32, 0.36, 0.32), "hard": (0.15, 0.55, 0.30), "elite": (0.0, 0.45, 0.55)},
    "m2e": {"standard": (0.55, 0.36, 0.09), "hard": (0.40, 0.50, 0.10), "elite": (0.10, 0.70, 0.20)},
    "m2h": {"standard": (0.09, 0.36, 0.55), "hard": (0.0, 0.30, 0.70), "elite": (0.0, 0.0, 1.0)},
}

THEMES = """lichen growth used to date rockfalls|Andean quipu record keeping|cuttlefish camouflage|Harlem Renaissance theater|tidal power in estuaries|Byzantine mosaics|sleep in migrating birds|Yoruba bronze casting|urban noise and birdsong|early cinema sound effects|soil fungi and drought|the economics of queueing|Inuit cartography|volcanic glass trade|bacterial quorum sensing|Bauhaus weaving|glacier acoustics|Swahili coastal architecture|memory and handwriting|meteorite chemistry|Mughal garden design|sign language emergence|honeybee waggle dances|public housing murals|desert ant navigation|the history of zero|coral spawning cues|Polynesian wayfinding|minimum wage studies|Japanese joinery|octopus arm neurons|letterpress typography|mangrove carbon storage|medieval tide mills|bilingual poetry|exoplanet atmospheres|street vendors and city law|tardigrade survival|Ottoman coffeehouses|ice core dust|crowd behavior in stations|African American quilting|seagrass restoration|the invention of the index|squid propulsion|labor songs|paper money in Song China|frog antifungal bacteria|open-air museums|cave pearl formation|radio drama|whale falls|Nahuatl manuscripts|behavioral nudges in savings|kelp forests and urchins|Shakespearean staging|permafrost microbes|the grammar of rumor|pigment chemistry in frescoes|rooftop runoff|chess expertise|Etruscan metalwork|plant electrical signals|libraries during wartime|mirror test in fish|jazz improvisation and the brain|dark sky reserves|sediment records of floods|early women astronomers|salt marsh migration|children's counterfactual reasoning|Sahel tree regeneration|the standardization of time zones|spider silk proteins|immigrant newspapers|stone tool wear|lake stratification|museum labels|termite mound ventilation|epistolary novels|subway tile design|carbonate caves and climate|dialect leveling|cooperative banks|pterosaur flight|woodblock prints|metabolic scaling|disability design history|cloud seeding|botanical illustration|trust games across cultures|ancient grain storage|neutrino detectors|folk tale transmission|oyster reef breakwaters|prosody in infant speech|architecture of silence|lead isotope sourcing|citizen science and moths|the canning industry|echo location in shrews|oral histories of mining|satellite archaeology|pollinator nectar chemistry|board games in antiquity|river dolphins|photographic retouching|geothermal greenhouses|census categories|sea otter tool use|poetry translation|asteroid spin|heirloom seed exchange|opera subtitles|fog harvesting|rail gauge politics|bird eggshell color|textile dyes and trade|autobiographical comics|deep sea mining rules|counting in crows|landscape painting and weather|tool sharing libraries|sourdough microbiology|cartographic silences|plate boundary tremor|garment repair economies|bamboo flowering|courtroom sketching""".split("|")
FACETS = ["a finding that overturned an earlier assumption", "a method and its limits", "a disagreement between two scholars", "an unexpected side effect", "one neglected figure's contribution", "a comparison of two sites or groups", "a cause that had been misidentified", "how the evidence was collected", "a paradox in the data", "a change over a long period", "why a popular account is incomplete", "an analogy researchers use", "a failed attempt that proved useful", "a trade-off between two goals"]
IELTS_READING = """the engineering of Roman harbours in underwater concrete|how city trees talk to insurers|the rediscovery of lost perfumes|why some languages have no words for left and right|the mathematics of traffic jams|the rise and fall of the ice trade|self-healing building materials|the science of itching|seaweed as a farm crop|how museums detect forgeries|the domestication of the horse reconsidered|sleep before electric light|the hidden cost of free returns in online shopping|mapping the ocean floor by volunteers|why orchestras changed their pitch|the psychology of waiting|reviving peat bogs|the origins of the weekend|animal architects and human design|how handwriting left the classroom|the archaeology of rubbish|desalination and its by-products|the invention of childhood toys|music in hospital wards|beavers returning to European rivers|the social life of public benches|ancient DNA and epidemics|why bridges sing|the economics of repair|night markets and urban planning|the search for a universal flu vaccine|how colour names evolve|tea and empire in botanical gardens|reading faces: evidence and doubt|the lost art of dry stone walling|fungi that eat plastic|chronobiology and school timetables|how islands shape evolution|the standard shipping container|storytelling and scientific persuasion|the return of airships|memory champions and ordinary minds|vertical farming under scrutiny|the politics of place names|glass sponges and optical fibre|the decline of the lighthouse keeper|taste and the shape of food|early weather forecasting at sea|volcano tourism|designing cities for older people|the bicycle and social change|what bats teach engineers|the long history of quarantine|digital archives that disappear|the physics of sand|why we yawn|cork forests and the wine trade|the first computer programmers|noise pollution beneath the waves|the ethics of rewilding""".split("|")
IELTS_P1 = "hiring a narrowboat for a holiday|joining a community pottery studio|reporting a lost instrument case|booking a village hall for a reunion|renting an allotment garden|enrolling a child in a sailing course|arranging furniture storage|a complaint about a coach tour|volunteering at an animal shelter|ordering a custom bicycle|registering with a language exchange|booking a wildlife photography day|changing a home broadband package|enquiring about a part-time archive job|hiring camping equipment|a catering order for a conference|house-sitting arrangements|booking a recording studio|a driving theory course|renting a workshop unit".split("|")
IELTS_P2 = "a guide introducing a restored windmill|changes to a city library|an orientation for festival stewards|a tour of a botanical garden|a new cycle hire scheme|a radio talk on a local museum|an introduction to a nature reserve|plans for a leisure centre|a farm open day|a heritage railway visit|a talk to new hotel staff|a community theatre season|a recycling plant tour|a coastal path project|a science centre briefing|a town market relocation|a charity walk briefing|an adult education college|a sculpture park introduction|a harbour redevelopment".split("|")
IELTS_P3 = "a field trip report on river erosion|a presentation about packaging design|a dissertation on commuter behaviour|a psychology experiment on multitasking|a case study of a failed product launch|a group project on school lunches|an archaeology seminar on pottery dating|a review of a teaching placement|a marketing survey on local shops|a design project for a playground|a debate on biofuel evidence|a history essay on public health posters|a film studies project on documentary editing|a geology assignment on landslides|a sociology interview project|an engineering project on low-cost water filters|a linguistics study of text messages|a business plan for a repair cafe|an ecology survey of hedgerows|a nursing course reflection".split("|")
IELTS_P4 = "the history of synthetic dyes|how sound is used in marketing|the ecology of roadside verges|the development of prosthetic limbs|underground cities|the origins of map projections|the behaviour of urban foxes|the evolution of packaging|the science of baking bread|women in early aviation|traditional boat building|the study of tree rings|the design of hospital buildings|the spread of the potato|robotics in agriculture|the history of sign systems at airports|how snow becomes ice|the psychology of collecting|wool and medieval trade|light pollution and insects".split("|")
SPEAKING = "public spaces|making decisions|traditional skills|weather and mood|technology at home|learning from failure|sharing and borrowing|quiet places|teamwork|letters and messages|local history|patience|unusual journeys|handmade objects|advice|celebrations|rules|teaching others|nature in cities|changing your mind".split("|")
WRITING = "charts on water use by sector|charts on museum visitors by age|charts on commuting methods in four cities|charts on household waste treatment|charts on university subjects chosen|charts on coffee exports|charts on working from home|charts on tourism spending|charts on library loans by format|charts on energy use in buildings|charts on fish catches|charts on online grocery sales|charts on reading habits|charts on housing types|charts on bicycle ownership|charts on exercise habits|charts on film audiences|charts on crop yields|charts on apprenticeships|charts on rail freight".split("|")

log_lock = threading.Lock()


def log(*a: object) -> None:
    with log_lock:
        print(datetime.now().strftime("%H:%M:%S"), *a, flush=True)


class QuotaPause(Exception):
    """Every usable model has spent its daily quota."""


def load_env() -> dict[str, str]:
    env: dict[str, str] = {}
    path = os.path.join(ROOT, ".env.local")
    if os.path.exists(path):
        for line in open(path, encoding="utf-8"):
            if "=" in line and not line.lstrip().startswith("#"):
                k, v = line.strip().split("=", 1)
                env[k] = v.strip().strip('"')
    return env


ENV = load_env()


def read_json(path: str, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def write_json(path: str, value) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = f"{path}.{threading.get_ident()}.tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        json.dump(value, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


# ---------------------------------------------------------------------------- Gemini
class Gemini:
    """Rotates models; remembers which are out of daily quota until midnight Pacific."""

    def __init__(self) -> None:
        self.key = ENV.get("GEMINI_API_KEY", "")
        if not self.key:
            sys.exit("GEMINI_API_KEY is missing in .env.local")
        self.lock = threading.Lock()
        self.state_path = os.path.join(CACHE, "quota.json")
        self.spent: dict[str, float] = read_json(self.state_path, {})
        self.wait: dict[str, float] = {}
        self.busy: dict[str, int] = {}
        self.calls: dict[str, int] = {}

    def pick(self, models: list[str], avoid: set[str]) -> str | None:
        """A free model, None when all are cooling down, QuotaPause when all are spent.
        A model in `avoid` is never used: nobody checks their own questions."""
        now = time.time()
        with self.lock:
            alive = [m for m in models if self.spent.get(m, 0) < now and m not in avoid]
            if not alive:
                raise QuotaPause()
            ready = [m for m in alive if self.wait.get(m, 0) < now and self.busy.get(m, 0) < 2]
            choice = ready[0] if ready else None
            if choice:
                self.busy[choice] = self.busy.get(choice, 0) + 1
            return choice

    def ask(self, prompt: str, models: list[str], check, avoid: set[str] = frozenset()):
        """Returns (value, model); `check` turns parsed JSON into a value or raises ValueError."""
        failures = 0
        while True:
            model = self.pick(models, avoid)
            if model is None:
                time.sleep(3)
                continue
            started = time.time()
            try:
                value = check(parse_json(self.stream(model, prompt)))
                with self.lock:
                    self.calls[model] = self.calls.get(model, 0) + 1
                return value, model
            except urllib.error.HTTPError as e:
                self.on_http_error(model, e)
            except (ValueError, KeyError, TypeError, AttributeError) as e:
                failures += 1
                log(f"  {model}: unusable reply after {time.time() - started:.0f}s ({str(e)[:110]})")
                self.rest(model, 5)
            except (OSError, TimeoutError) as e:
                log(f"  {model}: {type(e).__name__} after {time.time() - started:.0f}s")
                self.rest(model, 90)
            finally:
                with self.lock:
                    self.busy[model] -= 1
            if failures >= 6:
                raise ValueError("no usable reply after 6 tries")

    def rest(self, model: str, seconds: float) -> None:
        with self.lock:
            self.wait[model] = max(self.wait.get(model, 0), time.time() + seconds)

    def on_http_error(self, model: str, e: urllib.error.HTTPError) -> None:
        body = e.read().decode("utf-8", "replace")
        if e.code == 429 and "PerDay" in body:
            # A quota violation may list several limits; retryDelay tells a daily stop apart.
            delay = re.search(r'"retryDelay":\s*"(\d+)', body)
            if delay is None or int(delay.group(1)) > 120 or "PerMinute" not in body:
                pacific = datetime.now(timezone.utc) - timedelta(hours=8)
                reset = (pacific + timedelta(days=1)).replace(hour=0, minute=5, second=0) + timedelta(hours=8)
                with self.lock:
                    self.spent[model] = reset.timestamp()
                    write_json(self.state_path, self.spent)
                log(f"  {model}: daily quota used up")
                return
        delay = re.search(r'"retryDelay":\s*"(\d+)', body)
        self.rest(model, int(delay.group(1)) + 2 if delay else (60 if e.code == 429 else 45))
        if e.code not in (429, 500, 503, 504):
            with self.lock:
                self.spent[model] = time.time() + 86400
        log(f"  {model}: HTTP {e.code}, waiting")

    def stream(self, model: str, prompt: str) -> str:
        body = {"contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"responseMimeType": "application/json", "maxOutputTokens": 60000}}
        req = urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/models/{model}:streamGenerateContent?alt=sse",
            data=json.dumps(body).encode(), headers={"x-goog-api-key": self.key, "content-type": "application/json"})
        text, finish, started = [], None, time.time()
        with urllib.request.urlopen(req, timeout=420) as res:
            for line in res:
                if time.time() - started > 900:
                    raise TimeoutError()
                if not line.startswith(b"data:"):
                    continue
                for c in json.loads(line[5:]).get("candidates", []):
                    finish = c.get("finishReason", finish)
                    for p in c.get("content", {}).get("parts", []):
                        if not p.get("thought"):
                            text.append(p.get("text", ""))
        if finish != "STOP":
            raise ValueError(f"stopped early: {finish}")
        return "".join(text)


def parse_json(text: str):
    text = re.sub(r"^```(?:json)?|```$", "", text.strip()).strip()
    # LaTeX commands whose first letters look like JSON escapes: \frac \theta \beta \neq \right
    text = re.sub(r"(?<!\\)\\(?=(?:frac|theta|times|text|tan|triangle|to\b|beta|bar|binom|neq(?![a-z])|ne\b|nu\b|right|rightarrow|rho|forall|big|begin|tfrac|dfrac))", r"\\\\", text)
    text = re.sub(r'(?<!\\)\\(?!["\\/bfnrtu])', r"\\\\", text)
    return json.loads(text)


# ---------------------------------------------------------------------------- shared checks
def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def fingerprint(*parts: str) -> str:
    return hashlib.sha256(re.sub(r"[^a-z0-9|+*/=<>^.-]+", "", "|".join(parts).lower()).encode()).hexdigest()


def shingles(s: str, n: int = 9) -> set[int]:
    w = norm(s).split()
    return {hash(" ".join(w[i:i + n])) for i in range(len(w) - n + 1)}


class Library:
    """Everything already written: repo seeds, live rows when readable, and the cache."""

    def __init__(self) -> None:
        self.hashes: set[str] = set()
        self.seen: set[int] = set()
        self.shapes: dict[str, str] = {}
        self.lock = threading.Lock()
        for path in glob.glob(os.path.join(SEEDS, "*.sql")):
            name = os.path.basename(path)
            if name.startswith(("mocks_", "sat_full_mocks", "vocab", "ml_", "ielts_vocab", "deep_")):
                continue
            sql = open(path, encoding="utf-8", errors="replace").read()
            for m in re.finditer(r"\$(\w*)\$(.*?)\$\1\$|'((?:[^']|'')*)'", sql, re.S):
                s = m.group(2) or (m.group(3) or "").replace("''", "'")
                if len(s) > 60 and not s.startswith(("{", "[")):
                    self.hashes.add(fingerprint(s))
                    self.seen |= shingles(s)

    def problem(self, key: str, text: str, is_math: bool) -> str | None:
        """Registers `text` for `key`; returns why it is a repeat, if it is."""
        fp, sh = fingerprint(text), shingles(text)
        shape = re.sub(r"\d+(?:\.\d+)?", "#", norm(text)) if is_math else fp
        with self.lock:
            if self.shapes.get(shape, key) != key:
                return "repeats another generated question"
            if is_math:
                for other, k in self.shapes.items():
                    if k == key or not k.startswith("sat"):
                        continue
                    limit = 0.8 if k[:5] == key[:5] else 0.92
                    m = difflib.SequenceMatcher(None, shape, other, autojunk=False)
                    if m.real_quick_ratio() > limit and m.quick_ratio() > limit and m.ratio() > limit:
                        return "asks the same thing as another question with new numbers"
            if fp in self.hashes:
                return "already in the question bank"
            if sh and len(sh & self.seen) > 0.25 * len(sh):
                return "too close to an existing text"
            self.shapes[shape] = key
        return None


def text_faults(q: dict, fields: list[str]) -> str | None:
    for f in fields:
        v = q.get(f)
        if not isinstance(v, str) or not v.strip():
            return f"{f} is empty"
        if v.count("$") % 2:
            return f"unbalanced $ in {f}"
        if re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ufffd]", v) or "\\$" in v:
            return f"bad characters in {f}"
        if re.search(r"[\u0400-\u04ff]", v) or re.search(r"\*\*|<[a-z]+>", v):
            return f"markup or foreign script in {f}"
    return None


LETTER = re.compile(r"\b(?:option|choice|answer)s?\s+\(?[A-D]\b(?!\w)", re.I)


POSITION = re.compile(r"\b(options?|choices?|answers?)\s+\(?([0-4])\)?(?![\d.,/]*\d)", re.I)
ORDINAL = re.compile(r"\b(?:first|second|third|fourth|last|final)\s+(?:answer\s+)?(?:option|choice)\b", re.I)


def name_options(q: dict, original: list[str]) -> None:
    """Options are reordered, so "Option 2" in a solution becomes the text of that option."""
    fields = [f for f in ("explanation", "trap", "desmos") if isinstance(q.get(f), str)]
    used = {int(m.group(2)) for f in fields for m in POSITION.finditer(q[f])}
    if not used or used >= {0, 4} or not used & {0, 4}:
        return  # nothing to do, or it is unclear whether counting starts at 0 or 1
    base = 0 if 0 in used else 1

    def label(m: re.Match) -> str:
        text = original[int(m.group(2)) - base].strip().rstrip(".")
        words = text.split()
        if len(words) <= 7 or "$" in text:
            return f"“{text}”"
        starts = re.search(r"(?:^|[.!?:]\s+|\n)$", m.string[:m.start()])
        return ("The" if starts else "the") + f" choice beginning “{' '.join(words[:6])}…”"
    for f in fields:
        q[f] = POSITION.sub(label, q[f])


def tidy(q: dict) -> None:
    """Repairs harmless formatting slips before the checks."""
    if isinstance(q.get("passage"), str):
        # Markdown separator rows are not data, and the question must not be repeated in the passage.
        q["passage"] = re.sub(r"(?m)^\s*\|(?:\s*:?-{2,}:?\s*\|)+\s*\n", "", q["passage"])
        ask = str(q.get("question") or "").strip()
        if ask and q["passage"].rstrip().endswith(ask):
            q["passage"] = q["passage"].rstrip()[:-len(ask)].rstrip()
    for f in ("explanation", "trap", "desmos"):  # a line break that arrived as the two characters "\\n"
        if isinstance(q.get(f), str):
            q[f] = re.sub(r"\\n(?=[A-Z\d\s$-]|$)", "\n", q[f])
    if isinstance(q.get("options"), list):
        q["options"] = [f"${o.strip()}$" if isinstance(o, str) and "$" not in o and re.search(r"\\[a-z]|\^", o) else o
                        for o in q["options"]]


def raw_math(s: str, typed: bool = False) -> bool:
    """True when LaTeX would reach the student as code. `typed` text is calculator input, where x^2 is right."""
    if "{tabular}" in s:
        return True
    return bool(re.search(r"\\[a-zA-Z]+" if typed else r"\\[a-zA-Z]+|\^", re.sub(r"\$\$.+?\$\$|\$[^$\n]+\$", "", s, flags=re.S)))


def boundary_fault(q: dict) -> str | None:
    """Two marks that can both join these clauses make two correct answers."""
    def mark(o: str) -> str | None:
        found = re.search(r"[;:—]|\.\s+[A-Z]|\.$", o)
        return found.group(0)[0] if found else None
    key = mark(q["options"][q["correct_index"]])
    others = {mark(o) for i, o in enumerate(q["options"]) if i != q["correct_index"]} - {None}
    if key and others - {key}:
        return "two options use marks that can both join these clauses (; : — or a period)"
    return None


def sat_faults(q: dict, slot: dict) -> str | None:
    math = slot["section"] == MATH
    bad = text_faults(q, ["question", "explanation", "trap"] + (["desmos"] if math else ["passage"]))
    if bad:
        return bad
    if len(q["explanation"]) < 160:
        return "explanation too short"
    if any(rule.search(q.get(f) or "") for f in ("explanation", "trap", "desmos") for rule in (LETTER, POSITION, ORDINAL)):
        return "explanation names options by letter or position"
    if re.search(r"\bunderlined\b", q["question"], re.I):
        return "nothing can be underlined: quote the sentence in the question instead"
    if len(q["trap"]) < 40:
        return "trap analysis too short"
    if not math:
        n = len(q["passage"].split())
        lo, hi = (45, 190) if slot["skill"] in ("Cross-Text Connections", "Rhetorical Synthesis") else (22, 165)
        if not lo <= n <= hi:
            return f"passage has {n} words"
        blank = slot["skill"] in ("Words in Context", "Boundaries", "Form, Structure, and Sense", "Transitions", "Inferences")
        if blank != ("______" in q["passage"]):
            return "blank missing or unexpected"
        if slot["skill"] == "Cross-Text Connections" and not ("Text 1" in q["passage"] and "Text 2" in q["passage"]):
            return "needs Text 1 and Text 2"
        if slot["skill"] == "Rhetorical Synthesis" and "taken the following notes:" not in q["passage"]:
            return "needs the student notes format"
        before = re.search(r"([A-Za-z]+)[ ,;:]*______", q["passage"])
        if before and isinstance(q.get("options"), list) and any(
                re.match(rf"{before.group(1)}\b", str(o).strip(), re.I) for o in q["options"]):
            return "the options repeat the word before the blank"
    if any(raw_math(q[f], f == "desmos") for f in ("passage", "question", "explanation", "trap", "desmos") if isinstance(q.get(f), str)):
        return "LaTeX outside $...$ or an unsupported table (use $$\\begin{array}...$$ in Math)"
    if slot["spr"]:
        keys = q.get("accepted_answers")
        if q.get("options") or not isinstance(keys, list) or not keys:
            return "grid-in needs accepted_answers and no options"
        for k in keys:
            if spr_value(str(k)) is None:
                return f"answer {k!r} does not fit the grid"
        return None
    opts = q.get("options")
    if not isinstance(opts, list) or len(opts) != 4 or not all(isinstance(o, str) and o.strip() for o in opts):
        return "needs four options"
    if any(o.count("$") % 2 for o in opts) or len({re.sub(r"\s+", "", o) for o in opts}) != 4:
        return "options are not distinct or have broken math"
    if any(raw_math(o) for o in opts):
        return "LaTeX outside $...$ in an option"
    if q.get("correct_index") not in (0, 1, 2, 3):
        return "correct_index must be 0-3"
    if slot["skill"] == "Boundaries":
        return boundary_fault(q)
    return None


def spr_value(s: str) -> Fraction | None:
    s = s.strip().replace(" ", "")
    if not re.fullmatch(r"-?(\d+(\.\d+)?|\.\d+|\d+/\d+)", s) or len(s) > (6 if s.startswith("-") else 5):
        return None
    try:
        return Fraction(s)
    except (ValueError, ZeroDivisionError):
        return None


# ---------------------------------------------------------------------------- SAT
def tier_of(n: int) -> str:
    return "standard" if n <= 20 else "hard" if n <= 35 else "elite"


def sat_slots(n: int) -> list[dict]:
    """147 slots: three R&W modules of 27 and three Math modules of 22 (66 when the bank gives R&W)."""
    slots, rng = [], random.Random(f"sat{n}")
    passage_no = (n - 31) % 50 * 81
    for mod in ("m1", "m2e", "m2h"):
        easy, medium, _ = MODULES[mod][tier_of(n)]
        rows = [(RW, d, s, None) for d, s, k in RW_PLAN for _ in range(k)]
        for sec, plan in ((RW, [] if n in BANK_RW else rows), (MATH, [(MATH, d, s, a) for d, s, a in MATH_PLAN])):
            size = len(plan)
            diffs = ["easy"] * round(easy * size) + ["medium"] * round(medium * size)
            diffs += ["hard"] * (size - len(diffs))
            rng.shuffle(diffs)
            for i, (_, domain, skill, angles) in enumerate(plan):
                slot = {"key": f"{'rw' if sec == RW else 'math'}_{mod}_{i:02d}", "module": f"{'rw' if sec == RW else 'math'}_{mod}",
                        "section": sec, "domain": domain, "skill": skill, "difficulty": diffs[i],
                        "spr": sec == MATH and i in SPR_SLOTS}
                if sec == RW:
                    # (theme, facet) pairs do not repeat within any 22 mocks in a row (129 x 14 passages)
                    slot["theme"] = f"{THEMES[passage_no % len(THEMES)]}: {FACETS[(passage_no // len(THEMES) + passage_no % len(THEMES)) % len(FACETS)]}"
                    if skill == "Command of Evidence" and i % 3 == 0:
                        slot["theme"] += " (quantitative: put a small table in the passage)"
                    passage_no += 1
                else:
                    mods = ("m1", "m2e", "m2h").index(mod)
                    slot["theme"] = f"{angles[(n + mods) % len(angles)]}; vary the structure (seed {n}-{mod}-{i})"
                slots.append(slot)
    return slots


SAT_RULES = """You write original Digital SAT questions at the standard of the official Bluebook tests. Write in American English.
Return ONLY a JSON array with one object per slot, in slot order. Keys:
 "slot": the slot key, "passage": string (null for Math), "question": string,
 "options": array of exactly 4 strings, or null for a grid-in slot,
 "correct_index": 0-3, or null for a grid-in, "accepted_answers": null, or for a grid-in an array of every correct value as a string (integer, decimal or fraction, at most 5 characters, 6 if negative),
 "explanation": full step-by-step solution that proves the key and says why each wrong option fails,
 "trap": the exact error that leads a strong student to the most tempting wrong answer,
 "desmos": for Math, the exact Desmos steps that solve or check it (or say plainly that algebra is faster and why); null for Reading and Writing.
Hard requirements:
- Exactly one option is defensible. Solve each question yourself before writing the key, and confirm the other three are wrong.
- Never refer to options by letter, number or position ("Option 2", "the last choice"); quote or describe them. Options get reordered later.
- The correct option must not stand out by length, tone or detail.
- Difficulty: easy = direct; medium = two steps; hard = 700-800 level, needs several linked ideas and has an attractive trap.
- All math in LaTeX inside single $...$, e.g. $\\\\frac{3}{4}x$. In JSON every LaTeX backslash is written twice. Never use a $ sign for money: write "12 dollars".
- A Math table goes in the question as $$\\\\begin{array}{|c|c|}...\\\\end{array}$$, never tabular. Every slot must test a different idea from the other slots, not the same question with new numbers.
- No figures or images: describe any geometry fully in words. No markdown bold, no HTML.
- Invent people and studies where needed, but keep real-world facts accurate. Never copy a published question.
"""
RW_RULES = """Reading and Writing formats:
- Words in Context: passage of 40-90 words with one blank "______"; question "Which choice completes the text with the most logical and precise word or phrase?"; four plausible academic words that differ in precise meaning.
- Text Structure and Purpose: passage 60-120 words; ask for the main purpose, the overall structure, or the function of one quoted sentence.
- Cross-Text Connections: passage starts "Text 1\\n" then "\\n\\nText 2\\n", 55-85 words each; ask how the author of Text 2 would respond to a claim in Text 1.
- Central Ideas and Details: passage 70-130 words; main idea or a precise detail.
- Command of Evidence: a hypothesis or claim, ask which finding or quotation most directly supports or weakens it. When the slot says quantitative, put a table in the passage as lines "| a | b | c |" (header row first, no separator row, 3-5 data rows) followed by a short text, and ask which choice most effectively uses data from the table.
- Inferences: passage 60-120 words ending in "______"; question "Which choice most logically completes the text?".
- Boundaries: 30-70 words with "______"; question "Which choice completes the text so that it conforms to the conventions of Standard English?"; options are the same words with different punctuation. Never offer two marks that both work: if ";" is correct, no option may use ":", a dash or a period there, and the reverse. The passage must not repeat a word that the options start with. Each option is the exact text that fills the blank.
- Form, Structure, and Sense: same question sentence; tests agreement, tense, modifiers, pronouns, possessives or verb form. Each wrong option must be a real grammar error in this sentence, never just a less natural style: two verbs that both agree (such as "points" and "has pointed") may not appear together unless a time marker rules one out.
- Transitions: 40-90 words with "______" where the transition goes; question "Which choice completes the text with the most logical transition?".
- Rhetorical Synthesis: passage starts "While researching a topic, a student has taken the following notes:" then 4-5 lines each starting "- "; question "The student wants to [specific goal]. Which choice most effectively uses relevant information from the notes to accomplish this goal?".
Passages are dense, factual and self-contained, with university-level vocabulary.
"""


def write_sat(g: Gemini, n: int, slots: list[dict], notes: dict[str, str]) -> tuple[dict, str]:
    listing = "\n".join(
        f"- {s['key']}: {s['domain']} / {s['skill']} / {s['difficulty']}{' / GRID-IN' if s['spr'] else ''} / {s['theme']}"
        + (f" / previous version rejected: {notes[s['key']]}" if s["key"] in notes else "") for s in slots)
    prompt = SAT_RULES + (RW_RULES if slots[0]["section"] == RW else "") + f"\nSlots ({len(slots)}):\n{listing}\n"

    def check(data):
        by = {q["slot"]: q for q in data}
        if len(set(by) & {s["key"] for s in slots}) < len(slots) * 0.6:
            raise ValueError("too many slots missing")
        return by
    return g.ask(prompt, WRITERS, check)


SOLVE_RULES = """You are a careful exam checker. Solve every question from scratch. Do not guess what the author intended.
Return ONLY a JSON array of objects: {"id": string, "answer": ..., "flaw": null or string}.
- Multiple choice: "answer" is the letter of the single best option.
- Grid-in: "answer" is the numeric value as a string (integer, decimal or fraction).
- "flaw": use it only for a real defect: no correct option, two defensible options (for grammar questions, try every option in the sentence and report it when a second one is also grammatical), contradictory or missing data, a false statement presented as fact, a grammar error outside the tested point. Name the defect in one sentence. Do not report style preferences.
"""


def solve_sat(g: Gemini, qs: list[tuple[dict, dict]], avoid: set[str]) -> tuple[dict, str]:
    parts = []
    for s, q in qs:
        body = (q["passage"] + "\n\n" if q.get("passage") else "") + q["question"]
        opts = "" if s["spr"] else "\n" + "\n".join(f"{'ABCD'[i]}. {o}" for i, o in enumerate(q["options"]))
        parts.append(f"### {s['key']}{' (grid-in)' if s['spr'] else ''}\n{body}{opts}")
    ids = {s["key"] for s, _ in qs}

    def check(data):
        by = {str(a["id"]): a for a in data}
        if not ids <= set(by):
            raise ValueError("solver skipped questions")
        return by
    return g.ask(SOLVE_RULES + "\n\n" + "\n\n".join(parts), SOLVERS, check, avoid)


def order_options(q: dict, seed: str) -> None:
    """Numbers go in ascending order as on the real test; text options are shuffled."""
    correct = q["options"][q["correct_index"]]

    def value(o: str):
        t = re.sub(r"[\s$,{}%]|\\d?t?frac|\\left|\\right", "", o)
        return float(t) if re.fullmatch(r"-?\d+(\.\d+)?", t) and "frac" not in o else None
    vals = [value(o) for o in q["options"]]
    if all(v is not None for v in vals):
        q["options"] = [o for _, o in sorted(zip(vals, q["options"]))]
    else:
        random.Random(seed).shuffle(q["options"])
    q["correct_index"] = q["options"].index(correct)


def run_rounds(label: str, items: list[dict], path: str, chunk, write, faults, solve, agree) -> dict:
    """Write -> check -> solve blind -> replace, until every item is verified or rounds run out."""
    state = read_json(path, {"done": {}, "draft": {}, "notes": {}, "rounds": 0})
    lock = threading.Lock()

    def save() -> None:
        write_json(path, state)

    def one(batch: list[dict]) -> None:
        todo = [s for s in batch if s["key"] not in state["draft"]]
        if todo:
            replies, writer = write(todo, dict(state["notes"]))
            with lock:
                for s in todo:
                    q = replies.get(s["key"])
                    why = "missing from the reply" if q is None else faults(q, s)
                    if why:
                        state["notes"][s["key"]] = why
                    else:
                        q["writer"] = writer
                        state["draft"][s["key"]] = q
                save()
        ready = [(s, state["draft"][s["key"]]) for s in batch if s["key"] in state["draft"]]
        if not ready:
            return
        for writer in sorted({q["writer"] for _, q in ready}):
            group = [(s, q) for s, q in ready if q["writer"] == writer]
            answers, solver = solve(group, {writer})
            with lock:
                for s, q in group:
                    del state["draft"][s["key"]]
                    a = answers[s["key"]]
                    if a.get("flaw"):
                        state["notes"][s["key"]] = f"checker found a flaw: {str(a['flaw'])[:300]}"
                    elif not agree(q, s, a.get("answer")):
                        state["notes"][s["key"]] = f"an independent solver answered {str(a.get('answer'))[:80]!r}, so the key is wrong or the question is ambiguous"
                    else:
                        q["solver"] = solver
                        state["done"][s["key"]] = q
                        state["notes"].pop(s["key"], None)
                save()

    while True:
        left = [s for s in items if s["key"] not in state["done"]]
        if not left:
            return state["done"]
        if state["rounds"] >= MAX_ROUNDS * 2:
            raise ValueError(f"{len(left)} questions still failing: {[(s['key'], state['notes'].get(s['key'])) for s in left][:3]}")
        batches = chunk(left)
        log(f"{label}: {len(items) - len(left)}/{len(items)} verified, {len(batches)} requests to write")
        with cf.ThreadPoolExecutor(WORKERS) as pool:
            errors = [f.exception() for f in cf.as_completed([pool.submit(one, b) for b in batches])]
        for e in errors:
            if isinstance(e, QuotaPause):
                raise e
            if e is not None:
                log(f"{label}: {type(e).__name__}: {str(e)[:160]}")
        state["rounds"] += 1
        save()


def build_sat(g: Gemini | None, n: int, lib: Library) -> dict:
    slots = sat_slots(n)
    path = os.path.join(CACHE, f"sat_{n:02d}.json")

    def faults(q: dict, s: dict) -> str | None:
        tidy(q)
        if isinstance(q.get("options"), list) and len(q["options"]) == 4 and all(isinstance(o, str) for o in q["options"]):
            name_options(q, list(q["options"]))
        why = sat_faults(q, s)
        if why:
            return why
        if not s["spr"]:
            order_options(q, f"{n}{s['key']}{q['question'][:40]}")
        return lib.problem(f"sat{n}{s['key']}", q["question"] if s["section"] == MATH else q["passage"], s["section"] == MATH)

    def agree(q: dict, s: dict, answer) -> bool:
        if s["spr"]:
            v = spr_value(str(answer)) if len(str(answer)) <= 6 else None
            try:
                v = v if v is not None else Fraction(str(answer).strip())
            except (ValueError, ZeroDivisionError):
                return False
            return any(abs(float(spr_value(str(k)) - v)) < 5e-4 for k in q["accepted_answers"])
        return str(answer).strip().upper()[:1] == "ABCD"[q["correct_index"]]

    def chunk(left: list[dict]) -> list[list[dict]]:
        out = []
        for sec, size in ((RW, 14), (MATH, 11)):
            rows = [s for s in left if s["section"] == sec]
            out += [rows[i:i + size] for i in range(0, len(rows), size)]
        return out

    if g is not None:
        # Checks improve over time, so verified questions go through them again.
        state = read_json(path)
        for s in slots if state else []:
            for part in ("done", "draft"):
                q = state[part].get(s["key"])
                if q is None:
                    continue
                tidy(q)
                why = sat_faults(q, s) or lib.problem(
                    f"sat{n}{s['key']}", q["question"] if s["section"] == MATH else q["passage"], s["section"] == MATH)
                if why:
                    del state[part][s["key"]]
                    state["notes"][s["key"]] = why
                elif part == "done" and q.get("solver") == q["writer"]:
                    state["draft"][s["key"]] = state["done"].pop(s["key"])  # needs a different checker
        if state:
            state["rounds"] = min(state["rounds"], MAX_ROUNDS)
            write_json(path, state)
        run_rounds(f"SAT #{n}", slots, path, chunk, lambda b, notes: write_sat(g, n, b, notes), faults,
                   lambda ready, w: solve_sat(g, ready, w), agree)
    done = (read_json(path) or {}).get("done", {})
    problems = [f"{s['key']}: {'missing' if s['key'] not in done else sat_faults(done[s['key']], s)}" for s in slots
                if s["key"] not in done or sat_faults(done[s["key"]], s)]
    problems += [f"{s['key']}: {w}" for s in slots if s["key"] in done
                 and (w := lib.problem(f"sat{n}{s['key']}", done[s["key"]]["question" if s["section"] == MATH else "passage"], s["section"] == MATH))]
    return {"n": n, "slots": slots, "done": done, "problems": problems}


# ---------------------------------------------------------------------------- IELTS
PARTS = {
    "l1": ("listening", 1, "gap_fill:10"),
    "l2": ("listening", 2, "mcq:5,matching:5"),
    "l3": ("listening", 3, "mcq:5,matching:5"),
    "l4": ("listening", 4, "gap_fill:10"),
    "r1": ("reading", 1, "tfng:6,gap_fill:7"),
    "r2": ("reading", 2, "headings:7,gap_fill:6"),
    "r3": ("reading", 3, "ynng:5,mcq:4,matching:5"),
}
TYPE_RULES = {
    "gap_fill": 'gap_fill: "question" is one note or summary line containing "________" once; "options" null; "answer" is the missing word(s) copied exactly from the text; "accepted" lists other correct spellings or digit/word forms (may be empty). Limit: {limit}. The line paraphrases the text and never repeats its wording around the gap.',
    "mcq": 'mcq: "options" is an object {{"A": ..., "B": ..., "C": ..., "D": ...}}; "answer" is the letter. Every wrong option uses something that is mentioned in the text.',
    "matching": 'matching: every matching question of this part shares ONE identical "options" object with 7 entries "A" to "G" (people, places, features or sentence endings); "answer" is the letter; two letters stay unused and no letter is used twice.',
    "headings": 'headings: seven questions, "question" is "Paragraph A" to "Paragraph G" in order; all share ONE identical "options" object of 10 headings with keys "i" to "x"; "answer" is the numeral; three headings stay unused and are tempting.',
    "tfng": 'tfng: a statement; "options" null; "answer" is "TRUE", "FALSE" or "NOT GIVEN"; use each at least once. FALSE contradicts the text; NOT GIVEN is about something the text raises but does not settle.',
    "ynng": 'ynng: a statement about the writer\'s views or claims; "options" null; "answer" is "YES", "NO" or "NOT GIVEN"; use each at least once.',
}
TRAPS = "Self-Correction Distractor, False vs Not Given, Synonym Paraphrase, Word-Limit Trap, Qualifier Trap, Similar-Sounding Detail, Main Idea vs Detail, Reversed Cause and Effect, Partial Match"


def part_types(part: str) -> list[str]:
    return [t for spec in PARTS[part][2].split(",") for t in [spec.split(":")[0]] * int(spec.split(":")[1])]


def part_topic(n: int, part: str) -> str:
    i = n - FIRST
    if part[0] == "r":
        return IELTS_READING[i * 3 + int(part[1]) - 1]
    return {"l1": IELTS_P1, "l2": IELTS_P2, "l3": IELTS_P3, "l4": IELTS_P4}[part][i]


def limit_of(part: str) -> str:
    return "ONE WORD AND/OR A NUMBER" if PARTS[part][1] == 1 else "ONE WORD ONLY"


def ielts_text_prompt(n: int, part: str, note: str | None) -> str:
    skill, number, _ = PARTS[part]
    types = part_types(part)
    band = "8.0-9.0" if tier_of(n) == "elite" else "7.5-8.0"
    if skill == "listening":
        scene = {1: "a telephone or face-to-face conversation between two people in an everyday setting",
                 2: "a monologue by one speaker in a social or public setting",
                 3: "a discussion between two students and a tutor, or three students, in a university setting",
                 4: "an academic lecture by one lecturer"}[number]
        text = f"""Write a Listening Part {number} script: {scene}. Topic: {part_topic(n, part)}. Length 750-950 words.
"segments" is an array of {{"speaker": name or role, "gender": "male"|"female", "text": what is said}}, in order; split a monologue into 8-12 segments with the same speaker.
Speech must sound like real people: contractions, hesitation, interruptions, someone changing their mind. {"Include at least four self-corrections or changed details, where the first detail is a distractor." if number < 4 else "Include signposting, asides and at least three places where a likely answer is mentioned and then ruled out."}
Never write stage directions, speaker labels inside the text, question numbers, or phrases like "you will hear"."""
        shape = '"segments": [...]'
    else:
        text = f"""Write Academic Reading Passage {number}. Topic: {part_topic(n, part)}. Length 820-980 words in exactly 7 paragraphs.
"paragraphs" is an array of 7 strings (no labels; they become Paragraph A to G). Formal, dense, well-argued journal style with several researchers, dates and competing explanations.{" The writer takes a clear, nuanced position." if number == 3 else ""} Any real fact must be accurate; studies you invent must not be attributed to real people."""
        shape = '"paragraphs": [...]'
    listing = "\n".join(TYPE_RULES[t].format(limit=limit_of(part)) for t in dict.fromkeys(types))
    return f"""You write original IELTS Academic material at Band {band} difficulty. British or international English.
{text}
Then write exactly {len(types)} questions in this order: {", ".join(f"{types.count(t)} {t}" for t in dict.fromkeys(types))}.
{listing}
Within each question type, answers follow the order of the text (except headings and matching).
Return ONLY one JSON object: {{"title": short neutral title, {shape}, "questions": [{{"type", "question", "options", "answer", "accepted", "evidence_quote", "mistake_trap_type", "explanation"}}]}}.
- "evidence_quote": the exact sentence, copied character for character from ONE paragraph or segment, that proves the answer. For NOT GIVEN, the sentence closest to the statement.
- "mistake_trap_type": one of: {TRAPS}.
- "explanation": 40-90 words: how the evidence proves the answer and why the tempting wrong answer fails.
- Exactly one answer is defensible for every question. Check each one against the text before you finish.
- No markdown, no HTML.
{"A previous version was rejected: " + note if note else ""}"""


def squash(s: str) -> str:
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", s).strip().lower()


def ielts_question_fault(q: dict, kind: str, blocks: list[str], part: str) -> str | None:
    bad = text_faults(q, ["question", "answer", "evidence_quote", "mistake_trap_type", "explanation"])
    if bad:
        return bad
    ev = squash(q["evidence_quote"]).strip('". ')
    home = [b for b in blocks if ev in squash(b)]
    if len(ev) < 15 or not home:
        return "evidence_quote is not an exact sentence of the text"
    opts, ans = q.get("options"), q["answer"].strip()
    if kind == "gap_fill":
        if "____" not in q["question"]:
            return "gap missing"
        words = [w for w in ans.split() if not re.search(r"\d", w)]
        if len(ans.split()) > (2 if PARTS[part][1] == 1 else 1) or len(words) > 1:
            return "answer breaks the word limit"
        if squash(ans) not in ev:
            return "gap answer is not in the evidence sentence"
        if not isinstance(q.get("accepted") or [], list):
            return "accepted must be a list"
    elif kind in ("tfng", "ynng"):
        if ans not in (("TRUE", "FALSE", "NOT GIVEN") if kind == "tfng" else ("YES", "NO", "NOT GIVEN")):
            return "answer is not one of the three choices"
    else:
        size = {"mcq": 4, "matching": 7, "headings": 10}[kind]
        if not isinstance(opts, dict) or len(opts) != size or ans not in opts or len({squash(str(v)) for v in opts.values()}) != size:
            return f"needs {size} distinct options that include the answer"
    return None


def ielts_part_fault(d: dict, part: str) -> str | None:
    blocks = [s["text"] for s in d["segments"]] if part[0] == "l" else d["paragraphs"]
    words = sum(len(b.split()) for b in blocks)
    if part[0] == "r" and len(blocks) != 7:
        return "needs 7 paragraphs"
    if not (600 if part[0] == "l" else 740) <= words <= 1250:
        return f"text has {words} words"
    if part[0] == "l":
        speakers = {s["speaker"] for s in d["segments"]}
        if (len(speakers) > 1) != (part in ("l1", "l3")):
            return "wrong number of speakers"
        if any(re.search(r"^\s*(speaker \w+|narrator)\s*:|\[|you will hear", s["text"], re.I) for s in d["segments"]):
            return "script contains labels or stage directions"
    types, qs = part_types(part), d["questions"]
    if [q.get("type") for q in qs] != types:
        return f"question types must be exactly {types}"
    for i, (q, kind) in enumerate(zip(qs, types)):
        why = ielts_question_fault(q, kind, blocks, part)
        if why:
            return f"question {i + 1} ({kind}): {why}"
    for kind in ("matching", "headings"):
        rows = [q for q in qs if q["type"] == kind]
        if rows and (any(q["options"] != rows[0]["options"] for q in rows) or len({q["answer"] for q in rows}) != len(rows)):
            return f"{kind} questions must share one option list and use different answers"
    if any(q["question"].strip() != f"Paragraph {'ABCDEFG'[i]}" for i, q in enumerate([q for q in qs if q["type"] == "headings"])):
        return "headings questions must be Paragraph A to G"
    for kind in ("tfng", "ynng"):
        if kind in types and len({q["answer"] for q in qs if q["type"] == kind}) != 3:
            return f"{kind} must use all three answers"
    return None


def ielts_blocks(d: dict) -> str:
    if "segments" in d:
        return "\n".join(f"{s['speaker']}: {s['text']}" for s in d["segments"])
    return "\n\n".join(f"Paragraph {'ABCDEFG'[i]}\n{p}" for i, p in enumerate(d["paragraphs"]))


def solve_ielts(g: Gemini, d: dict, part: str, avoid: set[str]) -> list[str]:
    """Blind check of one part; returns the problems found."""
    rows = []
    for i, q in enumerate(d["questions"]):
        extra = {"tfng": "Answer TRUE, FALSE or NOT GIVEN.", "ynng": "Answer YES, NO or NOT GIVEN (the writer's views).",
                 "gap_fill": f"Answer with {limit_of(part)} taken from the text."}.get(q["type"], json.dumps(q["options"], ensure_ascii=False))
        rows.append(f"{i + 1}. [{q['type']}] {q['question']}\n   {extra}")
    prompt = f"""You are a senior IELTS examiner. Answer every question using only the text. Return ONLY a JSON array of
{{"id": question number, "answer": string (the key only, for options), "flaw": null or one sentence}}. Use "flaw" only when no answer or two different answers are defensible, or the statement is unclear.

TEXT
{ielts_blocks(d)}

QUESTIONS
""" + "\n".join(rows)

    def check(data):
        by = {int(a["id"]): a for a in data}
        if len(by) != len(d["questions"]):
            raise ValueError("solver skipped questions")
        return by
    answers, solver = g.ask(prompt, SOLVERS, check, avoid)
    d["solver"] = solver
    out = []
    for i, q in enumerate(d["questions"]):
        a = answers[i + 1]
        keys = {squash(q["answer"]), *(squash(str(x)) for x in q.get("accepted") or [])}
        if a.get("flaw"):
            out.append(f"question {i + 1} is flawed: {str(a['flaw'])[:200]}")
        elif squash(str(a["answer"])).rstrip(".") not in keys:
            out.append(f"question {i + 1}: key {q['answer']!r} but an independent examiner answered {str(a['answer'])[:60]!r}")
    return out


def fix_ielts(g: Gemini, d: dict, part: str, problems: list[str]) -> tuple[dict, str]:
    """Rewrites only the disputed questions and keeps the text and the rest."""
    bad = sorted({int(re.match(r"question (\d+)", p).group(1)) for p in problems})
    kinds = part_types(part)
    prompt = f"""You are the senior editor of IELTS Academic material. Some questions on this text failed an independent check. Rewrite ONLY those questions so that exactly one answer is defensible.
TEXT
{ielts_blocks(d)}

ALL QUESTIONS (JSON)
{json.dumps(d["questions"], ensure_ascii=False)}

FAILED
{chr(10).join(problems)}

Rules: {" ".join(TYPE_RULES[t].format(limit=limit_of(part)) for t in {kinds[b - 1] for b in bad})}
Keep the same type and the same shared option list. Do not reuse an answer or a fact that another question already tests. "evidence_quote" is one exact sentence of the text (without the speaker name).
Return ONLY a JSON array of {len(bad)} objects: {{"id": question number, "type", "question", "options", "answer", "accepted", "evidence_quote", "mistake_trap_type", "explanation"}}."""

    def check(data):
        new = json.loads(json.dumps(d))
        for q in data:
            if int(q["id"]) in bad:
                new["questions"][int(q["id"]) - 1] = {k: v for k, v in q.items() if k != "id"}
        why = ielts_part_fault(new, part)
        if why:
            raise ValueError(why)
        return new
    return g.ask(prompt, WRITERS, check)


def build_ielts_part(g: Gemini, n: int, part: str, lib: Library) -> None:
    path = os.path.join(CACHE, f"ielts_{n:02d}", f"{part}.json")
    st = read_json(path, {"ok": False, "data": None, "note": None, "tries": 0})
    while not st["ok"]:
        if st["tries"] >= MAX_ROUNDS * 2:
            raise ValueError(f"IELTS #{n} {part}: not verified after {st['tries']} rounds: {st['note']}")
        st["tries"] += 1
        if st["data"] is None:
            def check(d):
                why = ielts_part_fault(d, part) or lib.problem(f"ielts{n}{part}", ielts_blocks(d), False)
                if why:
                    raise ValueError(why)
                return d
            st["data"], st["data"]["writer"] = g.ask(ielts_text_prompt(n, part, st["note"]), WRITERS, check)
            write_json(path, st)
        problems = solve_ielts(g, st["data"], part, {st["data"]["writer"], st["data"].get("fixer") or ""})
        log(f"IELTS #{n} {part}: {len(st['data']['questions']) - len(problems)}/{len(st['data']['questions'])} verified")
        if not problems:
            st["ok"], st["note"] = True, None
        elif len(problems) > 5:
            st["data"], st["note"] = None, "; ".join(problems)[:600]
        else:
            writer = st["data"]["writer"]
            st["data"], fixer = fix_ielts(g, st["data"], part, problems)
            st["data"]["writer"], st["data"]["fixer"] = writer, fixer
        write_json(path, st)


def production_fault(d: dict) -> str | None:
    t1, t2, s1, s2 = d["task1"], d["task2"], d["part1"], d["part2"]
    for t, w in ((t1, 150), (t2, 250)):
        bad = text_faults(t, ["title", "prompt", "sample_answer"])
        if bad:
            return bad
        if len(t["sample_answer"].split()) < w or len(t["key_features"]) < 3:
            return f"sample answer must have at least {w} words and 3 key features"
    v = t1["visual"]
    if v["chartType"] not in ("bar", "line") or not 2 <= len(v["series"]) <= 4 or not 4 <= len(v["data"]) <= 7:
        return "chart needs type bar or line, 2-4 series and 4-7 rows"
    if any(not isinstance(r.get(s), (int, float)) for r in v["data"] for s in v["series"]) or any("name" not in r for r in v["data"]):
        return "chart rows need a name and a number for every series"
    if len(s1["questions"]) != 4 or len(s2["bullets"]) != 4 or len(s2["part3"]) < 4:
        return "speaking needs 4 Part 1 questions, 4 cue-card lines and 4+ Part 3 questions"
    return text_faults(s1, ["topic", "sample_answer"]) or text_faults(s2, ["topic", "sample_answer"])


def build_production(g: Gemini, n: int, lib: Library) -> None:
    """Writing Tasks 1-2 and Speaking Parts 1-3."""
    path = os.path.join(CACHE, f"ielts_{n:02d}", "ws.json")
    if (read_json(path) or {}).get("ok"):
        return
    i = n - FIRST
    prompt = f"""You write original IELTS Academic Writing and Speaking tasks for candidates aiming at Band {"8.5-9" if tier_of(n) == "elite" else "7.5-8"}.
Return ONLY one JSON object:
{{"task1": {{"title", "prompt", "visual": {{"chartType": "bar"|"line", "title", "unit", "series": [2-4 names], "data": [{{"name": label, "<series name>": number, ...}} 4-7 rows]}}, "sample_answer", "key_features": [3-5 strings]}},
 "task2": {{"title", "prompt", "essay_type", "sample_answer", "key_features": [3-5 strings]}},
 "part1": {{"topic", "questions": [4 questions], "sample_answer"}},
 "part2": {{"topic": "Describe ...", "bullets": ["You should say: ...", "...", "...", "and explain ..."], "sample_answer", "part3": [5 abstract follow-up questions]}}}}
Task 1: {WRITING[i]}; realistic data with a crossover or exception that a strong candidate must notice; the prompt ends "Summarise the information by selecting and reporting the main features, and make comparisons where relevant." The sample answer (170-210 words) uses only numbers in the data.
Task 2: a nuanced question connected to {part_topic(n, "r3")} or a related social issue, essay type number {i % 5 + 1} of: opinion, discuss both views, advantages and disadvantages, problem and solution, two-part question. Sample answer 280-330 words, Band 9.
Speaking theme: {SPEAKING[i]}. Sample answers sound spoken: Part 1 90-120 words, Part 2 200-260 words.
No markdown, no HTML."""

    def check(d):
        why = production_fault(d) or lib.problem(f"ielts{n}t2", d["task2"]["prompt"], False)
        if why:
            raise ValueError(why)
        return d
    data, writer = g.ask(prompt, WRITERS, check)
    data["writer"] = writer
    write_json(path, {"ok": True, "data": data})


def build_ielts(g: Gemini | None, n: int, lib: Library) -> dict:
    if g is not None:
        log(f"IELTS #{n}: starting")
        with cf.ThreadPoolExecutor(WORKERS) as pool:
            jobs = [pool.submit(build_ielts_part, g, n, p, lib) for p in PARTS] + [pool.submit(build_production, g, n, lib)]
            for e in [f.exception() for f in cf.as_completed(jobs)]:
                if isinstance(e, QuotaPause):
                    raise e
                if e is not None:
                    log(f"IELTS #{n}: {type(e).__name__}: {str(e)[:200]}")
    parts, problems = {}, []
    for p in PARTS:
        st = read_json(os.path.join(CACHE, f"ielts_{n:02d}", f"{p}.json")) or {}
        if not st.get("ok"):
            problems.append(f"{p}: missing or not verified")
            continue
        why = ielts_part_fault(st["data"], p) or lib.problem(f"ielts{n}{p}", ielts_blocks(st["data"]), False)
        if why:
            problems.append(f"{p}: {why}")
        parts[p] = st["data"]
    ws = read_json(os.path.join(CACHE, f"ielts_{n:02d}", "ws.json")) or {}
    if not ws.get("ok") or production_fault(ws["data"]):
        problems.append("writing and speaking: missing or invalid")
    return {"n": n, "parts": parts, "ws": ws.get("data"), "problems": problems}


# ---------------------------------------------------------------------------- output rows
def uid(prefix: str, n: int, i: int) -> str:
    return f"{prefix}-0000-4000-8{n:03d}-{i:012d}"


def sat_rows(m: dict) -> list[tuple[str, list[dict]]]:
    n, rows, modules = m["n"], [], {}
    order = {"easy": 1, "medium": 2, "hard": 3}
    for i, s in enumerate(m["slots"]):
        q, qid = m["done"][s["key"]], uid("f1000000", n, i + 1)
        math = s["section"] == MATH
        explanation = q["explanation"].strip() + f"\n\nTrap: {q['trap'].strip()}" + (f"\n\nDesmos: {q['desmos'].strip()}" if math else "")
        rows.append({
            "id": qid, "section": s["section"], "domain": s["domain"], "skill": s["skill"], "difficulty": s["difficulty"],
            "passage": None if math else q["passage"].strip(), "question_text": q["question"].strip(),
            "options_json": {} if s["spr"] else dict(zip("ABCD", q["options"])),
            "correct_option": None if s["spr"] else "ABCD"[q["correct_index"]],
            "explanation": explanation, "is_math": math, "canonical_skill_rank": order[s["difficulty"]] if math else RANK[s["skill"]],
            "question_format": "spr" if s["spr"] else "mcq",
            "accepted_answers": [str(k).strip() for k in q["accepted_answers"]] if s["spr"] else None,
            "mistake_trap_type": q["trap"].strip()[:300], "mock_only": True})
        # Math runs from easier to harder; Reading and Writing keeps the official skill order.
        modules.setdefault(s["module"], []).append((order[s["difficulty"]] if math else RANK[s["skill"]], order[s["difficulty"]], i, qid))
    ids = {k: [x[3] for x in sorted(v)] for k, v in modules.items()}
    if n in BANK_RW:
        from assemble_full_sat_mocks import rw_ids
        ids |= {f"rw_{mod}": v for mod, v in rw_ids(n).items()}
    label = {"standard": "Full-length", "hard": "Hard", "elite": "Elite Hard"}[tier_of(n)]
    exam = {"id": uid("30000000", n, 100 + n), "title": f"Full Mock #{n}",
            "description": f"{label} Digital SAT simulation: 54 Reading and Writing and 44 Math questions, adaptive modules, grid-ins and dense academic passages.",
            "rw_m1_ids": ids["rw_m1"], "rw_m2_easy_ids": ids["rw_m2e"], "rw_m2_hard_ids": ids["rw_m2h"],
            "math_m1_ids": ids["math_m1"], "math_m2_easy_ids": ids["math_m2e"], "math_m2_hard_ids": ids["math_m2h"], "sort_order": n, "is_published": True}
    return [("questions", rows), ("mock_exams", [exam])]


def ielts_rows(m: dict) -> list[tuple[str, list[dict]]]:
    n, rows, ids, i = m["n"], [], {"listening": [], "reading": []}, 0
    db_type = {"headings": "matching", "ynng": "tfng"}
    for part, (skill, number, _) in PARTS.items():
        d = m["parts"][part]
        listening = skill == "listening"
        text = "\n".join(s["text"].strip() for s in d["segments"]) if listening else ielts_blocks(d)
        segments = [{"speaker": s["speaker"], "gender": s.get("gender"), "text": s["text"].strip(), "start_sec": None, "end_sec": None}
                    for s in d["segments"]] if listening else None
        for j, q in enumerate(d["questions"]):
            i += 1
            kind = q["type"]
            options = {"tfng": ["TRUE", "FALSE", "NOT GIVEN"], "ynng": ["YES", "NO", "NOT GIVEN"], "gap_fill": None}.get(kind, q["options"])
            ids[skill].append(uid("f2000000", n, i))
            rows.append({
                "id": uid("f2000000", n, i), "exam_type": "ielts", "skill": skill, "part_number": number,
                "question_type": db_type.get(kind, kind), "passage_or_transcript": text, "question_text": q["question"].strip(),
                "options_json": options, "correct_answer": q["answer"].strip(),
                "accepted_answers": [str(a).strip() for a in q.get("accepted") or [] if str(a).strip()] or None if kind == "gap_fill" else None,
                "explanation": q["explanation"].strip(), "difficulty": "hard", "passage_group_id": f"mock-{n}-{part}",
                "passage_title": d["title"].strip(), "order_index": j + 1, "evidence_quote": q["evidence_quote"].strip(),
                "mistake_trap_type": q["mistake_trap_type"].strip(), "transcript_segments": segments if j == 0 else None, "mock_only": True})
    ws, band = m["ws"], "8.5" if tier_of(n) == "elite" else "8.0"
    t1, t2, p1, p2 = ws["task1"], ws["task2"], ws["part1"], ws["part2"]
    writing = [{"id": uid("f3000000", n, k + 1), "exam_type": "ielts", "task_type": f"ielts_t{k + 1}", "title": t["title"], "prompt_text": t["prompt"],
                "visual_data_json": t.get("visual"), "min_words": (150, 250)[k], "sample_answer": t["sample_answer"],
                "rubric_json": {"band_target": band, "essay_type": t.get("essay_type"), "key_features": t["key_features"]}, "mock_only": True}
               for k, t in enumerate((t1, t2))]
    speaking = [
        {"id": uid("f4000000", n, 1), "exam_type": "ielts", "part_label": "Part 1", "topic": p1["topic"], "cue_card_bullets_json": p1["questions"],
         "prep_sec": 0, "speak_sec": 60, "sample_answer": p1["sample_answer"], "follow_up_questions_json": [], "mock_only": True},
        {"id": uid("f4000000", n, 2), "exam_type": "ielts", "part_label": "Part 2 & 3", "topic": p2["topic"], "cue_card_bullets_json": p2["bullets"],
         "prep_sec": 60, "speak_sec": 120, "sample_answer": p2["sample_answer"], "follow_up_questions_json": p2["part3"], "mock_only": True}]
    titles = {p: m["parts"][p]["title"].strip() for p in PARTS}
    mock = {"id": uid("d1000000", n, n), "exam_type": "ielts", "title": f"IELTS Academic Full Mock #{n}",
            "description": f"{'Elite' if tier_of(n) == 'elite' else 'Hard'} computer-delivered IELTS Academic simulation. Reading: {titles['r1']}; {titles['r2']}; {titles['r3']}. Four Listening parts, Writing Tasks 1 and 2, Speaking Parts 1-3.",
            "listening_question_ids": ids["listening"], "reading_question_ids": ids["reading"],
            "writing_prompt_ids": [w["id"] for w in writing], "speaking_prompt_ids": [s["id"] for s in speaking], "sort_order": n, "is_published": True}
    return [("exam_questions", rows), ("writing_prompts", writing), ("speaking_prompts", speaking), ("multi_exam_mocks", [mock])]


UUID_ARRAYS = re.compile(r"_ids$")


def literal(column: str, v) -> str:
    if v is None:
        return "NULL"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, list) and (UUID_ARRAYS.search(column) or column == "accepted_answers"):
        kind = "uuid" if UUID_ARRAYS.search(column) else "text"
        return "ARRAY[" + ", ".join("'" + x.replace("'", "''") + "'" for x in v) + f"]::{kind}[]"
    if isinstance(v, (list, dict)):
        return "'" + json.dumps(v, ensure_ascii=False).replace("'", "''") + "'::jsonb"
    return "'" + str(v).replace("'", "''") + "'"


def to_sql(name: str, tables: list[tuple[str, list[dict]]]) -> str:
    out = [f"-- {name}. Written by scripts/generate_100_mocks.py; needs migrations 030 and 031. Safe to run twice.", "BEGIN;"]
    for table, rows in tables:
        cols = list(rows[0])
        out.append(f"INSERT INTO public.{table} ({', '.join(cols)}) VALUES")
        out.append(",\n".join("(" + ", ".join(literal(c, r[c]) for c in cols) + ")" for r in rows))
        out.append("ON CONFLICT (id) DO UPDATE SET " + ", ".join(f"{c} = excluded.{c}" for c in cols if c != "id") + ";")
    return "\n".join(out + ["COMMIT;", ""])


def rest(method: str, path: str, body=None, prefer: str = "") -> bytes:
    key = ENV["SUPABASE_SERVICE_ROLE_KEY"]
    req = urllib.request.Request(f"{ENV['NEXT_PUBLIC_SUPABASE_URL']}/rest/v1/{path}", method=method,
                                 data=None if body is None else json.dumps(body).encode(),
                                 headers={"apikey": key, "authorization": f"Bearer {key}", "content-type": "application/json", "prefer": prefer})
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.read()


def publish(tables: list[tuple[str, list[dict]]]) -> None:
    """Questions go first, hidden. The mock row is last: the database publishes it only when all
    98 questions of both routes are there (migration 031), otherwise it refuses the row."""
    for table, rows in tables:
        for i in range(0, len(rows), 50):
            rest("POST", f"{table}?on_conflict=id", rows[i:i + 50], "resolution=merge-duplicates,return=minimal")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--exam", choices=["sat", "ielts", "all"], default="all")
    ap.add_argument("--from", dest="first", type=int)
    ap.add_argument("--to", dest="last", type=int, default=LAST)
    ap.add_argument("--validate-only", action="store_true", help="check cached mocks without calling Gemini or Supabase")
    a = ap.parse_args(argv)
    a.first = a.first or min(FIRST[e] for e in FIRST if a.exam in (e, "all"))
    if not min(FIRST.values()) <= a.first <= a.last <= LAST:
        ap.error(f"mock numbers must be between {min(FIRST.values())} and {LAST}")
    os.makedirs(CACHE, exist_ok=True)
    lib = Library()
    log(f"{len(lib.hashes)} existing texts loaded for the duplicate check")
    g = None if a.validate_only else Gemini()
    live = bool(ENV.get("SUPABASE_SERVICE_ROLE_KEY")) and not a.validate_only
    exams = ["sat", "ielts"] if a.exam == "all" else [a.exam]
    # Generated mocks already in the cache count as existing content for every other mock.
    for e in ("sat", "ielts"):
        for n in range(FIRST[e], LAST + 1):
            if os.path.exists(os.path.join(SEEDS, f"mocks_{e}_{n:02d}.sql")):
                (build_sat if e == "sat" else build_ielts)(None, n, lib)
    ready: list[str] = []
    missing: list[str] = []
    paused = False
    for n in range(a.first, a.last + 1):
        for e in exams:
            if n < FIRST[e]:
                continue
            name, path = f"{e.upper()} #{n}", os.path.join(SEEDS, f"mocks_{e}_{n:02d}.sql")
            build, rows = (build_sat, sat_rows) if e == "sat" else (build_ielts, ielts_rows)
            m = build(None, n, lib)
            if m["problems"] and g is not None and not paused:
                try:
                    m = build(g, n, lib)
                except QuotaPause:
                    paused = True
                    log("Every model has used its daily quota.")
                    m = build(None, n, lib)
                except ValueError as err:
                    log(f"{name}: {err}")
            if m["problems"]:
                missing.append(name)
                if a.validate_only and os.path.exists(path):
                    log(f"{name}: INVALID {m['problems'][:5]}")
                continue
            tables = rows(m)
            if not a.validate_only:
                with open(path, "w", encoding="utf-8", newline="\n") as f:
                    f.write(to_sql(f"{name}", tables))
                if live:
                    publish(tables)
            ready.append(name)
            log(f"{name}: complete" + (", published" if live else ""))
    print(f"\nComplete: {len(ready)} ({', '.join(ready) or 'none'})\nMissing: {len(missing)} ({', '.join(missing) or 'none'})")
    if g:
        print("Requests used:", json.dumps(g.calls))
    if missing and not a.validate_only:
        print(f"Resume: python scripts/generate_100_mocks.py --exam {a.exam} --from {a.first} --to {a.last}")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
