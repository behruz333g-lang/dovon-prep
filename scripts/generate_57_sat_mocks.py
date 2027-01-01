#!/usr/bin/env python3
"""Write original full Digital SAT mocks #13-#57 with Gemini. Needs Python 3.11+ and: pip install sympy

  python scripts/generate_57_sat_mocks.py --resume         # continue where the last run stopped
  python scripts/generate_57_sat_mocks.py --only 34        # one mock
  python scripts/generate_57_sat_mocks.py --status         # progress, no network
  python scripts/generate_57_sat_mocks.py --validate-only  # check finished mocks, no network

#1-#12 come from assemble_full_sat_mocks.py. #13-#33 are Pro (Hard) and #34-#57 are Max (Elite Hard).
A mock holds 147 questions, because Module 2 has an easier and a harder set; a student sees 98.

Stage 1 writes questions. Stage 2 gives them, without the key, to a different model that
  - solves them again; a different answer or a real flaw rejects the question,
  - scores difficulty and realism from 1 to 10; a sound question that is too easy or too hard for
    its slot goes to a pool and fills a fitting slot of a later mock,
  - writes a SymPy program for every Math question, which sat_math_proof.py runs against the key.
A question is dropped after two doubts and written again with the reason. Repeats are refused by hash and by shared phrases.

Every reply is cached in scripts/.gen_cache, so nothing is lost when the daily quota runs out. A
mock is written to supabase/seeds/mocks_sat_<NN>.sql only when all 147 questions pass. Nothing goes
to the live site unless --publish is given, and the database then counts and checks the questions
once more before it accepts is_published = true.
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

from sat_math_proof import grid_forms, verify

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "scripts", ".gen_cache")
SEEDS = os.path.join(ROOT, "supabase", "seeds")
FIRST, LAST, ASSEMBLED = 13, 57, 12  # #1-#12 come from assemble_full_sat_mocks.py
POOL = os.path.join(CACHE, "pool.json")  # verified questions that fit another slot better
BLUEPRINTS = os.path.join(CACHE, "sat_blueprints.json")
# Strongest first. Only models that answered on this key are listed.
# The free tier allows 20 requests a day for each of these, so they write only Reading and Writing.
# gemini-3.8-flash is left out: the site's own tutor uses it.
WRITERS = ["gemini-4-hydrogen", "gemini-3-flash-preview", "gemini-4-helium"]
# Open models with their own, larger free limit. They write Math, where SymPy has the last word, and
# check everything. Their Reading texts contained false facts, so they do not write those.
SOLVERS = ["gemma-4-26b-a4b-it", "gemma-4-31b-it"]
# These Flash models help with checking when Gemma is busy, so they never write: nobody checks their own work.
CHECK_HELP = ["gemini-3.5-flash", "gemini-3.6-flash", "gemini-3.7-flash", "gemini-3.8-flash"]
MATH_WRITERS = ["gemma-4-31b-it", "gemma-4-26b-a4b-it"]
WORKERS = 4
WRITE_SIZE, CHECK_SIZE = (21, 8), (9, 7)  # questions per request: Reading and Writing, Math
MAX_ROUNDS = 40

RW, MATH = "reading_writing", "math"
RW_PLAN = [  # one 27-question module in official order
    ("Craft and Structure", "Words in Context", 5),
    ("Craft and Structure", "Text Structure and Purpose", 3),
    ("Craft and Structure", "Cross-Text Connections", 1),
    ("Information and Ideas", "Central Ideas and Details", 2),
    ("Information and Ideas", "Command of Evidence", 4),
    ("Information and Ideas", "Inferences", 2),
    ("Standard English Conventions", "Boundaries", 3),
    ("Standard English Conventions", "Form, Structure, and Sense", 2),
    ("Expression of Ideas", "Transitions", 3),
    ("Expression of Ideas", "Rhetorical Synthesis", 2),
]
RANK = {s: i for i, s in enumerate(
    ["Words in Context", "Text Structure and Purpose", "Cross-Text Connections", "Central Ideas and Details",
     "Command of Evidence", "Inferences", "Boundaries", "Form, Structure, and Sense", "Transitions",
     "Rhetorical Synthesis"], 1)}
ALG, ADV, PSDA, GEO = "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry"
ANGLES = {  # what a question may test; rotates by mock, module and slot
    "Linear equations in one variable": ["no solution with an unknown constant", "infinitely many solutions with two unknown constants", "nested fractions with a parameter", "solve for the value of an expression such as 2x + 5, not for x", "an equation that factors into the same binomial on both sides"],
    "Linear equations in two variables": ["intercepts and slope with unknown constants", "a perpendicular line defined indirectly", "a line moved up and to the left, then its new x-intercept", "a line through two points that contain the constant p", "area cut off by a line and the axes"],
    "Linear functions": ["a function given by two transformed inputs", "meaning of a constant after a change of units", "a table with an unknown entry", "f(x + 3) - f(x) used to find the slope", "a rule that is linear on each part, with a break point"],
    "Systems of two linear equations": ["constant k that gives no solution but not infinitely many", "value of a combination such as 5x - 7y without solving fully", "infinitely many solutions with two unknown constants", "a context with three linked quantities", "intersection point given, two coefficients unknown"],
    "Linear inequalities": ["least or greatest integer that fits a two-part context", "a system of inequalities with a parameter and one point that must satisfy it", "maximum of one variable on the boundary of a region", "an inequality whose direction changes after division"],
    "Equivalent expressions": ["rational exponents and radicals", "matching coefficients of polynomials with unknown constants", "a rational expression with a restriction", "difference of powers factored twice", "a quadratic with factor kx + n where k and n are integers", "a sum of fractions with a hidden common factor"],
    "Nonlinear equations": ["a discriminant condition on an integer constant for exactly one real solution", "no real solution, greatest integer value of c", "a radical equation with an extraneous root", "sum or product of solutions in terms of a constant", "a line tangent to a parabola", "a linear and a quadratic equation that meet at one point", "an absolute value equation with a parameter", "a formula solved for one variable that appears twice"],
    "Nonlinear functions": ["an exponential model with t/4 against 4t in the exponent", "percent growth restated for a different time unit", "a quadratic in vertex form moved, then its new zeros", "a parabola through two points with the vertex given in words", "f(x - h) + k from a table", "polynomial zeros and a remainder", "a constant that shows the minimum in an equivalent form", "sign of a + b + c for a parabola described in words"],
    "Percentages": ["successive percent changes with an unknown percent", "percent of a percent, reversed", "p percent greater than a quantity that is itself reduced"],
    "Ratios, rates, proportional relationships, and units": ["squared or cubed unit conversion", "combined rates with a delayed start", "density with a change of units"],
    "Probability": ["conditional probability from a two-way table with an unknown cell", "conditional probability stated in words"],
    "One-variable data": ["effect of replacing a value on mean and median", "standard deviation of two data sets compared from frequency tables", "combined mean of two groups with an unknown size", "range and median after an outlier is removed"],
    "Two-variable data: models and scatterplots": ["predicted against actual value for a line of best fit given as an equation", "linear or exponential model chosen from a table"],
    "Inference from sample statistics and margin of error": ["what a margin of error does and does not say", "effect of sample size on a margin of error", "estimate for a population from an interval"],
    "Evaluating statistical claims": ["random sampling against random assignment", "to which population a result may be generalized"],
    "Area and volume": ["surface area and volume of similar solids with scale factor k, k^2 and k^3", "volume when the radius and height change by different percents", "surface area linked to a known volume", "a solid cut out of another solid"],
    "Lines, angles, and triangles": ["similar triangles with algebraic sides", "angles in parallel lines with two variables", "ratio of areas of similar triangles", "exterior angle and an isosceles triangle described in words"],
    "Right triangles and trigonometry": ["sin(x) = cos(90 - x) with algebraic angles", "a special right triangle inside another figure", "tangent of an angle in a similar triangle", "trigonometric ratio found from a perimeter or an area"],
    "Circles": ["completing the square for a circle, then its radius or diameter", "a line tangent to a circle at a given point", "arc length and sector area with radians", "a circle moved in the plane and the points that stay on it"],
}
ALGEBRA = ("Linear equations in one variable", "Linear equations in two variables", "Linear functions", "Systems of two linear equations",
           "Systems of two linear equations", "Linear inequalities", "Linear functions", "Linear equations in two variables")
ADVANCED = ("Equivalent expressions", "Nonlinear equations", "Nonlinear equations", "Nonlinear functions", "Nonlinear functions",
            "Equivalent expressions", "Nonlinear functions", "Nonlinear equations")
DATA_SKILLS = (("Percentages", "Ratios, rates, proportional relationships, and units"), ("Probability", "One-variable data"),
               ("Inference from sample statistics and margin of error", "Two-variable data: models and scatterplots", "Evaluating statistical claims", "One-variable data"))
GEOMETRY = ("Area and volume", "Lines, angles, and triangles", "Right triangles and trigonometry", "Circles")
CONTEXTS = "a rooftop greenhouse|a ferry timetable|a print shop|a desalination plant|a ceramics kiln|a bicycle courier|a community orchestra|a glacier survey|a seed bank|a film archive|a solar farm|a bakery's dough|a climbing gym|a canal lock|a museum loan|an aquarium filter|a paper mill|a radio telescope|a beekeeping cooperative|a textile loom|a cold-storage truck|a marathon route|a tile workshop|a water tower|a satellite antenna|a tea importer|a wind tunnel|a library move|a compost facility|a crane rental|a coin collection|a vineyard|a data center|a stage set|a rail bridge|a paint mixture|a drone survey|a school garden|a recycling depot|a clock repair shop".split("|")


def math_plan(n: int, mod: int) -> list[tuple[str, str, str]]:
    """22 questions: 8 Algebra, 8 Advanced Math, 3 data, 3 geometry, each with its own angle."""
    turn = n * 3 + mod
    skills = [(ALG, s) for s in ALGEBRA] + [(ADV, s) for s in ADVANCED]
    skills += [(PSDA, group[turn % len(group)]) for group in DATA_SKILLS]
    skills += [(GEO, GEOMETRY[(turn + i) % len(GEOMETRY)]) for i in range(3)]
    seen: dict[str, int] = {}
    plan = []
    for domain, skill in skills:
        k = seen[skill] = seen.get(skill, -1) + 1
        plan.append((domain, skill, ANGLES[skill][(turn + k) % len(ANGLES[skill])]))
    return plan


CONCEPTUAL = {"One-variable data", "Inference from sample statistics and margin of error", "Evaluating statistical claims"}
SPR_SLOTS = {1, 4, 9, 13, 16, 20}  # 6 grid-ins per module, like the real test
MODULES = {  # share of easy and medium questions of each module; the rest is hard
    "m1": {"hard": (0.0, 0.68), "elite": (0.0, 0.45)},
    "m2e": {"hard": (0.25, 0.65), "elite": (0.10, 0.70)},
    "m2h": {"hard": (0.0, 0.50), "elite": (0.0, 0.0)},
}
# Critic difficulty (1-10) that fits a slot. A sound question outside the range goes to the pool.
# Measured on 28 bank questions rated blind by the same critic: "hard" ones average 3.7 in Math and
# 3.4 in Reading and Writing, and none is above 5. So a Pro hard question must beat that average, and
# an Elite one must be at least as hard as the hardest of the bank (Math: harder).
FITS = {
    ("hard", MATH): {"easy": (2, 4), "medium": (3, 5), "hard": (5, 10)},
    ("hard", RW): {"easy": (2, 4), "medium": (3, 5), "hard": (4, 10)},
    ("elite", MATH): {"easy": (2, 5), "medium": (4, 6), "hard": (6, 10)},
    ("elite", RW): {"easy": (2, 4), "medium": (3, 6), "hard": (5, 10)},
}
ELITE_MODULE2_HARD = 7  # 2027-01-01: the user asked that every hard question in Module 2 of an Elite mock be rated 7 or more


def fits(tier: str, s: dict) -> tuple[float, float]:
    """The critic difficulty range that fits a slot."""
    low, high = FITS[tier, s["section"]][s["difficulty"]]
    if tier == "elite" and s["difficulty"] == "hard" and "_m2" in s["key"]:
        low = max(low, ELITE_MODULE2_HARD)
    return low, high
MIN_REALISM = 7

THEMES = """lichen growth used to date rockfalls|Andean quipu record keeping|cuttlefish camouflage|Harlem Renaissance theater|tidal power in estuaries|Byzantine mosaics|sleep in migrating birds|Yoruba bronze casting|urban noise and birdsong|early cinema sound effects|soil fungi and drought|the economics of queueing|Inuit cartography|volcanic glass trade|bacterial quorum sensing|Bauhaus weaving|glacier acoustics|Swahili coastal architecture|memory and handwriting|meteorite chemistry|Mughal garden design|sign language emergence|honeybee waggle dances|public housing murals|desert ant navigation|the history of zero|coral spawning cues|Polynesian wayfinding|minimum wage studies|Japanese joinery|octopus arm neurons|letterpress typography|mangrove carbon storage|medieval tide mills|bilingual poetry|exoplanet atmospheres|street vendors and city law|tardigrade survival|Ottoman coffeehouses|ice core dust|crowd behavior in stations|African American quilting|seagrass restoration|the invention of the index|squid propulsion|labor songs|paper money in Song China|frog antifungal bacteria|open-air museums|cave pearl formation|radio drama|whale falls|Nahuatl manuscripts|behavioral nudges in savings|kelp forests and urchins|Shakespearean staging|permafrost microbes|the grammar of rumor|pigment chemistry in frescoes|rooftop runoff|chess expertise|Etruscan metalwork|plant electrical signals|libraries during wartime|mirror test in fish|jazz improvisation and the brain|dark sky reserves|sediment records of floods|early women astronomers|salt marsh migration|children's counterfactual reasoning|Sahel tree regeneration|the standardization of time zones|spider silk proteins|immigrant newspapers|stone tool wear|lake stratification|museum labels|termite mound ventilation|epistolary novels|subway tile design|carbonate caves and climate|dialect leveling|cooperative banks|pterosaur flight|woodblock prints|metabolic scaling|disability design history|cloud seeding|botanical illustration|trust games across cultures|ancient grain storage|neutrino detectors|folk tale transmission|oyster reef breakwaters|prosody in infant speech|architecture of silence|lead isotope sourcing|citizen science and moths|the canning industry|echo location in shrews|oral histories of mining|satellite archaeology|pollinator nectar chemistry|board games in antiquity|river dolphins|photographic retouching|geothermal greenhouses|census categories|sea otter tool use|poetry translation|asteroid spin|heirloom seed exchange|opera subtitles|fog harvesting|rail gauge politics|bird eggshell color|textile dyes and trade|autobiographical comics|deep sea mining rules|counting in crows|landscape painting and weather|tool sharing libraries|sourdough microbiology|cartographic silences|plate boundary tremor|garment repair economies|bamboo flowering|courtroom sketching|harbor pilots' slang|the physics of bells|quilt codes debated|sap flow in winter|rice terrace irrigation|the first public restrooms|noise maps of reefs|counterfeit antiquities|shadow puppetry|the domestication of cats|tree-ring evidence of storms|women printers of the seventeenth century|fungal networks reconsidered|early weather balloons|the auction of radio spectrum|gecko adhesion|ballads and news|urban beekeeping data|crater lakes on Mars|legal history of fishing rights|ink made from oak galls|bat migration tracking|the sociology of recipes|basalt columns|stagecoach mail contracts|the design of ballots|elephant infrasound|plague-era account books|night-blooming plants|migration novels|the measurement of longitude|soundscapes in film|parasite manipulation of hosts|the first department stores|lunar regolith|petition campaigns|marble quarry waste|cooperative hunting in fish|pocket parks|the revival of a dying language|early computing with punched cards|diet of cave bears|prices during famines|glass armonica music|seed dispersal by ants|the rhetoric of travel guides|tidal marsh sparrows|fresco restoration ethics|microfinance trials|comet chemistry|vernacular photography|river deltas and dams|the history of the footnote|sleep spindles and learning|indigo cultivation|mapping of lead pipes|gestures during speech|fossil feathers and color|toy theaters|savings clubs|the acoustics of cathedrals|wetland methane|allegory in modernist drama|venom evolution|the standardization of spelling|traffic calming|star formation rates|migration of monarch butterflies|household electrification|the ethics of museum repatriation|lichens on monuments|sonnet sequences|coffee price shocks|deep-water corals|choice overload replications|ship graveyards|the reception of early jazz critics|snow algae|cursive in archives|sand dune movement|kin recognition in plants|postwar kitchen design|cuneiform tablets on trade|the placebo effect in sport|hummingbird torpor|regional theater funding|earthquake lights|fan fiction communities|mussel glue|census takers' diaries|stellar spectra catalogs|satire in pamphlets|crop rotation experiments|parrot vocal learning|the politics of street names|zircon crystals|telegraph operators|the uncanny in short fiction|wildfire-adapted seeds|loss aversion across ages|Viking-age textiles|ocean gyres and plastic|muralists and unions|circadian rhythms in fungi|charity auctions|the invention of the pencil|amber inclusions|opera censorship|salmon and forest nitrogen|peer effects in classrooms|dry-stone huts|gravitational lensing|serial publication of novels|lead in ancient wine|electric eels|municipal bonds and parks|herbal manuscripts|rock varnish|hospital architecture|imagined maps in fantasy|squirrel caching memory|the market for patents|supernova records in chronicles|dance notation|invasive earthworms|the first photographs of snowflakes|refugee cookbooks|magnetotactic bacteria|the psychology of queues|bridge tolls and trade|unreliable narrators|sea ice thickness|community land trusts|carnivorous plant enzymes|pilgrimage economies|animation and labor""".split("|")
FACETS = ["a finding that overturned an earlier assumption", "a method and its limits", "a disagreement between two scholars", "an unexpected side effect", "one neglected figure's contribution", "a comparison of two sites or groups", "a cause that had been misidentified", "how the evidence was collected", "a paradox in the data", "a change over a long period", "why a popular account is incomplete", "an analogy researchers use", "a failed attempt that proved useful", "a trade-off between two goals"]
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


class Exchange:
    """Hands prompts to other models through files: DIR/<write|check>/NNNN.txt, answered in NNNN.json.
    scripts/sat_exchange.py gives them out. Writers and checkers must be different models."""

    def __init__(self, folder: str) -> None:
        self.folder, self.lock, self.no, self.calls = folder, threading.Lock(), 0, {}
        for kind in ("write", "check"):
            os.makedirs(os.path.join(folder, kind), exist_ok=True)
            self.no = max([self.no, *(int(f[:4]) for f in os.listdir(os.path.join(folder, kind)) if f[:4].isdigit())])

    def ask(self, prompt: str, models: list[str], check, avoid: set[str] = frozenset()):
        kind = "check" if avoid else "write"
        with self.lock:
            self.no += 1
            path = os.path.join(self.folder, kind, f"{self.no:04d}")
            self.calls[kind] = self.calls.get(kind, 0) + 1
        with open(path + ".tmp", "w", encoding="utf-8", newline="\n") as f:
            f.write(prompt)
        os.replace(path + ".tmp", path + ".txt")
        while not os.path.exists(path + ".json"):
            if os.path.exists(os.path.join(self.folder, "stop")):
                raise QuotaPause()
            time.sleep(1)
        return check(parse_json(open(path + ".json", encoding="utf-8").read())), f"claude-{kind}"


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
            if name.startswith(("mocks_", "sat_full_mocks", "vocab", "ielts", "deep_")):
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
            for old in [x for x, k in self.shapes.items() if k == key]:
                del self.shapes[old]  # the text this slot held before no longer counts
            if self.shapes.get(shape, key) != key:
                return "repeats another generated question"
            if is_math:
                for other, k in self.shapes.items():
                    limit = 0.8 if k[:5] == key[:5] else 0.9
                    m = difflib.SequenceMatcher(None, shape, other, autojunk=False)
                    if m.real_quick_ratio() > limit and m.quick_ratio() > limit and m.ratio() > limit:
                        return f"asks the same thing with new numbers as this question, so test another idea of the skill: {other[:260]}"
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
        # In vocabulary questions the punctuation after the blank belongs to the text, not to the four words.
        ends = {o.strip()[-1:] for o in q["options"] if isinstance(o, str)}
        if "precise word" in str(q.get("question")) and len(ends) == 1 and ends <= set(";:,.") and re.search(r"_{3,}(?=\s)", str(q.get("passage"))):
            q["passage"] = re.sub(r"(_{3,})(?=\s)", lambda m: m.group(1) + min(ends), q["passage"], count=1)
            q["options"] = [o.strip()[:-1] for o in q["options"]]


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
    if key == "—" and q["passage"].count("—") == 1:
        return None  # it closes a pair of dashes, which no other mark can do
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
        # The official test also asks which data from a table completes the text.
        blank = blank or slot["skill"] == "Command of Evidence" and "complete the text" in q["question"]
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
    """Same rule as private.set_mock_required_plan in migration 037."""
    return "standard" if n <= 3 else "hard" if n <= 33 else "elite"


def sat_slots(n: int) -> list[dict]:
    """147 slots: three R&W modules of 27 and three Math modules of 22."""
    slots, rng = [], random.Random(f"sat{n}")
    passage_no = (n - FIRST) * 81
    for m, mod in enumerate(("m1", "m2e", "m2h")):
        easy, medium = MODULES[mod][tier_of(n)]
        rows = [(d, s, "") for d, s, k in RW_PLAN for _ in range(k)]
        for sec, plan in ((RW, rows), (MATH, math_plan(n, m))):
            size = len(plan)
            diffs = ["easy"] * round(easy * size) + ["medium"] * round(medium * size)
            diffs += ["hard"] * (size - len(diffs))
            rng.shuffle(diffs)
            for i, (domain, skill, angle) in enumerate(plan):
                name = "rw" if sec == RW else "math"
                slot = {"key": f"{name}_{mod}_{i:02d}", "module": f"{name}_{mod}", "section": sec, "domain": domain, "skill": skill,
                        "difficulty": diffs[i], "spr": sec == MATH and i in SPR_SLOTS}
                if sec == RW:
                    # A (theme, facet) pair is used once in the whole series: 265 themes x 14 facets.
                    t = passage_no % len(THEMES)
                    slot["theme"] = f"{THEMES[t]}: {FACETS[(passage_no // len(THEMES) + t) % len(FACETS)]}"
                    if skill == "Command of Evidence" and i % 2 == 0:
                        slot["theme"] += " (quantitative: put a small table in the passage)"
                    passage_no += 1
                else:
                    turn = (n - FIRST) * 66 + m * 22 + i
                    slot["theme"] = f"{angle}; if it needs a context, use {CONTEXTS[(turn + turn // len(CONTEXTS)) % len(CONTEXTS)]}"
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
- Difficulty: easy = one clear idea; medium = the middle of a real module, two or three steps; hard = the last third of the harder Module 2 (700-800), several linked ideas and an attractive trap; elite hard = the most demanding question of a real test. Never trivial arithmetic. Hard means deeper reasoning, not longer or messier numbers.
- Every wrong option comes from one specific mistake: in Math a sign slip, solving for x instead of the expression asked for, k instead of k^2, diameter for radius; in Reading reversed cause and effect, a claim beyond the text, true but not relevant to the claim, half right.
- All math in LaTeX inside single $...$, e.g. $\\\\frac{3}{4}x$. In JSON every LaTeX backslash is written twice. Never use a $ sign for money: write "12 dollars".
- A Math table goes in the question as $$\\\\begin{array}{|c|c|}...\\\\end{array}$$, never tabular. Every slot must test a different idea from the other slots, not the same question with new numbers.
- No figures or images: describe any geometry fully in words. No markdown bold, no HTML.
- Invent researchers and studies where needed. Never credit an invented finding or quotation to a real person, and keep real-world facts accurate.
- Never copy or lightly change a published question, and do not reuse the content of the style examples.
"""
RW_RULES = """Reading and Writing formats:
- Words in Context: passage of 40-90 words with one blank "______"; question "Which choice completes the text with the most logical and precise word or phrase?"; four plausible academic words that differ in precise meaning; two of them would pass in casual speech, one fits exactly.
- Text Structure and Purpose: passage 60-120 words; ask for the main purpose, the overall structure, or the function of one quoted sentence.
- Cross-Text Connections: passage starts "Text 1\\n" then "\\n\\nText 2\\n", 55-85 words each; ask how the author of Text 2 would respond to a claim in Text 1.
- Central Ideas and Details: passage 70-130 words; main idea or a precise detail.
- Command of Evidence: a hypothesis or claim, ask which finding or quotation most directly supports or weakens it. When the slot says quantitative, put a table in the passage as lines "| a | b | c |" (header row first, no separator row, 3-5 data rows) followed by a short text, and ask which choice most effectively uses data from the table.
- Inferences: passage 60-120 words ending in "______"; question "Which choice most logically completes the text?".
- Boundaries: 30-70 words with "______"; question "Which choice completes the text so that it conforms to the conventions of Standard English?"; options are the same words with different punctuation. Never offer two marks that both work: if ";" is correct, no option may use ":", a dash or a period there, and the reverse. The passage must not repeat a word that the options start with. Each option is the exact text that fills the blank.
- Form, Structure, and Sense: same question sentence; tests agreement, tense, modifiers, pronouns, possessives or verb form. Each wrong option must be a real grammar error in this sentence, never just a less natural style: two verbs that both agree (such as "points" and "has pointed") may not appear together unless a time marker rules one out.
- Transitions: 40-90 words with "______" where the transition goes; question "Which choice completes the text with the most logical transition?". The options are close rivals, such as However / Instead / Conversely, or Therefore / Indeed / Specifically.
- Rhetorical Synthesis: passage starts "While researching a topic, a student has taken the following notes:" then 4-5 lines each starting "- "; question "The student wants to [specific goal]. Which choice most effectively uses relevant information from the notes to accomplish this goal?". All four choices are true to the notes; three miss the goal.
Passages are dense, factual and self-contained, with university-level vocabulary.
Facts are checked. Prefer invented researchers with modest, plausible findings. Never credit an invented person with a real discovery, never give a real person, place or work a doubtful detail, and use real names and dates only for facts you are certain of.
"""


def style_examples(slots: list[dict], n: int) -> str:
    """One bank question for each of up to four skills, to show length, register and trap style."""
    bank = read_json(BLUEPRINTS, {})
    parts = []
    for skill in list(dict.fromkeys(s["skill"] for s in slots if s["skill"] in bank))[:4]:
        q = bank[skill][n % len(bank[skill])]
        options = "" if not q["options"] else "\n" + "\n".join(f"- {o}" for o in q["options"])
        parts.append(f"[{skill}]\n{(q['passage'] + chr(10)) if q['passage'] else ''}{q['question']}{options}")
    return "\nStyle examples. Match their length, register and trap style, never their content:\n" + "\n\n".join(parts) + "\n" if parts else ""


def used_ideas(slots: list[dict]) -> str:
    """Math questions of the same skills that other mocks already have, so that writers look for new ideas."""
    if slots[0]["section"] == RW:
        return ""
    by: dict[str, list[str]] = {}
    for path in glob.glob(os.path.join(CACHE, "sat_[0-9][0-9].json")):
        for q in (read_json(path) or {}).get("done", {}).values():
            if not q.get("passage"):
                by.setdefault(q.get("skill", ""), []).append(re.sub(r"\s+", " ", q["question"]))
    lines = [f"- {skill}: " + " | ".join(t[:130] for t in random.sample(by[skill], min(12, len(by[skill]))))
             for skill in sorted({s["skill"] for s in slots}) if by.get(skill)]
    return "\nIdeas already used. Do not repeat one with other numbers, names or a small change of wording; find another idea of the skill:\n" + "\n".join(lines) + "\n" if lines else ""


def write_sat(g: Gemini, n: int, slots: list[dict], notes: dict[str, str]) -> tuple[dict, str]:
    elite = "elite " if tier_of(n) == "elite" else ""
    listing = "\n".join(
        f"- {s['key']}: {s['domain']} / {s['skill']} / {elite if s['difficulty'] == 'hard' else ''}{s['difficulty']}{' / GRID-IN' if s['spr'] else ''} / {s['theme']}"
        + (f" / previous version rejected: {notes[s['key']]}" if s["key"] in notes else "") for s in slots)
    prompt = SAT_RULES + (RW_RULES if slots[0]["section"] == RW else "") + style_examples(slots, n) + used_ideas(slots) + f"\nSlots ({len(slots)}):\n{listing}\n"

    def check(data):
        by = {q["slot"]: q for q in data}
        if len(set(by) & {s["key"] for s in slots}) < len(slots) * 0.6:
            raise ValueError("too many slots missing")
        return by
    return g.ask(prompt, WRITERS if slots[0]["section"] == RW else MATH_WRITERS, check)


SOLVE_RULES = """You are a careful exam checker. Solve every question from scratch. Do not guess what the author intended.
Return ONLY a JSON array of objects: {"id": string, "answer": ..., "flaw": null or string, "difficulty": 1-10, "realism": 1-10}, and for Math also "proof": string.
- Multiple choice: "answer" is the letter of the single best option.
- Grid-in: "answer" is the numeric value as a string (integer, decimal or fraction).
- "flaw": use it only for a real defect: no correct option, two defensible options (for grammar questions, try every option in the sentence and report it when a second one is also grammatical), contradictory or missing data, a statement about the real world that is false or physically impossible, a grammar error outside the tested point. Name the defect in one sentence. Do not report style preferences.
- "difficulty": be strict and use the whole scale. 2 = the first questions of Module 1; 4 = a routine two-step question or a standard two-equation mixture problem; 5 = the middle of a module; 7 = the last third of the harder Module 2; 8 = missed by most students who score 700; 10 = the hardest question of a test. Long wording or awkward numbers do not make a question hard.
- "realism": how close wording, length, tone and wrong options are to the official Digital SAT. Below 7 means a teacher would notice.
"""
RIVAL_RULES = """- "rival", before "answer" in each object: the strongest other option and, in 8-25 words, the exact words or rule that rule it out. Argue honestly for it first. If nothing in the text truly rules it out, the question has two right answers: say so in "flaw".
"""
PROOF_RULES = """- "proof": a short SymPy program that solves the question again and compares. Every SymPy name is already available: no import, no print, no functions, no lambda, no text except symbol names such as symbols('x k').
  It must set answer to the exact value asked for, computed from the numbers in the question; never the option letter. solve with several unknowns returns a list of tuples such as [(x1, y1)], so read a value with [0][1], or use dict=True and [0][y]. For a grid-in with several correct values, set answer to the list of all of them.
  For multiple choice it must also set choices to a list of the four options A to D written as SymPy values, exactly as given: numbers, expressions, Eq(y, ...) for lines, lists for point pairs. When the options are statements, make each choice a computed True or False and set answer = True. Use Rational(3, 4), not 0.75. When the question asks for a rounded value, round the answer the same way.
  Example: x, k = symbols('x k'); answer = [v for v in solve(discriminant(x**2 - k*x + 9, x), k) if v > 0][0]; choices = [3, 6, 9, 18]
  In JSON write each line break of the program as \\n.
"""


def solve_sat(g: Gemini, qs: list[tuple[dict, dict]], avoid: set[str] = frozenset()) -> tuple[dict, str]:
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
    return g.ask(SOLVE_RULES + (PROOF_RULES if qs[0][0]["section"] == MATH else RIVAL_RULES) + "\n\n" + "\n\n".join(parts), SOLVERS + CHECK_HELP, check, avoid)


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


pool_lock = threading.Lock()


def to_pool(q: dict, s: dict) -> None:
    with pool_lock:
        pool = read_json(POOL, [])
        write_json(POOL, pool + [q | {"skill": s["skill"], "spr": s["spr"]}])


def from_pool(slots: list[dict], state: dict, tier: str, usable) -> int:
    """Fills open slots with verified questions of the same skill, format and level."""
    with pool_lock:
        pool, used = read_json(POOL, []), 0
        for s in slots:
            if s["key"] in state["done"] or s["key"] in state["draft"]:
                continue
            low, high = fits(tier, s)
            for q in pool:
                if q["skill"] == s["skill"] and q["spr"] == s["spr"] and low <= q["critic"]["difficulty"] <= high and not usable(q, s):
                    state["done"][s["key"]] = q | {"slot": s["key"]}
                    pool.remove(q)
                    used += 1
                    break
        write_json(POOL, pool)
    return used


def run_rounds(label: str, items: list[dict], path: str, write, faults, solve, judge) -> dict:
    """Checks every waiting draft, then writes what is still missing, until all items are verified.
    One doubt is not enough to drop a question, because a checker can be wrong: it is checked again,
    and a second doubt rejects it. A Reading question with a doubt needs two clean checks to pass."""
    state = {"done": {}, "draft": {}, "notes": {}, "votes": {}, "rounds": 0} | read_json(path, {})
    lock = threading.Lock()

    def save() -> None:
        write_json(path, state)

    def write_batch(batch: list[dict]) -> None:
        replies, writer = write(batch, dict(state["notes"]))
        with lock:
            for s in batch:
                q = replies.get(s["key"])
                why = "missing from the reply" if q is None else faults(q, s)
                if why:
                    state["notes"][s["key"]] = why
                else:
                    q["writer"] = writer
                    state["draft"][s["key"]] = q
                    state["votes"].pop(s["key"], None)
            save()

    def check_batch(batch: list[dict]) -> None:
        pairs = [(s, state["draft"][s["key"]]) for s in batch]
        answers, solver = solve(pairs, pairs[0][1]["writer"])
        verdicts = {s["key"]: judge(q, s, answers[s["key"]]) for s, q in pairs}
        with lock:
            for s, q in pairs:
                key, (kind, why) = s["key"], verdicts[s["key"]]
                votes = state["votes"].setdefault(key, {"yes": 0, "doubt": 0, "retry": 0})
                sound = kind in ("yes", "move")
                if kind != "no":
                    votes["yes" if sound else kind] += 1
                if sound and (votes["yes"] > votes["doubt"] or s["section"] == MATH):
                    q["solver"] = solver
                    if kind == "yes":
                        state["done"][key] = q
                        state["notes"].pop(key, None)
                    else:
                        to_pool(q, s)
                        state["notes"][key] = why
                elif kind == "no" or votes["doubt"] >= 2 or votes["retry"] >= 4:
                    state["notes"][key] = why
                else:
                    continue  # stays a draft and is checked again
                del state["draft"][key], state["votes"][key]
            save()

    def split(rows: list[dict], rw: int, math: int) -> list[list[dict]]:
        """Batches of one section and, for a check, of one writer: nobody checks their own questions."""
        groups: dict[tuple, list[dict]] = {}
        for s in rows:
            groups.setdefault((s["section"], state["draft"].get(s["key"], {}).get("writer")), []).append(s)
        return [g[i:i + size] for (sec, _), g in groups.items() for size in [rw if sec == RW else math] for i in range(0, len(g), size)]

    while True:
        left = [s for s in items if s["key"] not in state["done"]]
        if not left:
            return state["done"]
        if state["rounds"] >= MAX_ROUNDS:
            raise ValueError(f"{len(left)} questions still failing: {[(s['key'], state['notes'].get(s['key'])) for s in left][:3]}")
        drafts = [s for s in left if s["key"] in state["draft"]]
        job, batches = (check_batch, split(drafts, *CHECK_SIZE)) if drafts else (write_batch, split(left, *WRITE_SIZE))
        log(f"{label}: {len(items) - len(left)}/{len(items)} verified, {len(batches)} requests to {'check' if drafts else 'write'}")
        with cf.ThreadPoolExecutor(WORKERS) as pool:
            errors = [f.exception() for f in cf.as_completed([pool.submit(job, b) for b in batches])]
        for e in errors:
            if e is not None and not isinstance(e, QuotaPause):
                log(f"{label}: {type(e).__name__}: {str(e)[:160]}")
        state["rounds"] += 1
        save()
        paused = next((e for e in errors if isinstance(e, QuotaPause)), None)
        if paused and (drafts or not state["draft"]):  # drafts written before the stop are still checked
            raise paused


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

    def same_answer(q: dict, s: dict, answer) -> bool:
        if s["spr"]:
            v = spr_value(str(answer)) if len(str(answer)) <= 6 else None
            try:
                v = v if v is not None else Fraction(str(answer).strip())
            except (ValueError, ZeroDivisionError):
                return False
            return any(abs(float(spr_value(str(k)) - v)) < 5e-4 for k in q["accepted_answers"])
        return str(answer).strip().upper()[:1] == "ABCD"[q["correct_index"]]

    def judge(q: dict, s: dict, a: dict) -> tuple[str, str]:
        """("yes" | "move" | "doubt" | "retry" | "no", reason). Notes the evidence on the question."""
        flaw = str(a.get("flaw") or "").strip()
        if flaw.lower().strip(".") not in ("", "none", "null", "no", "n/a", "false"):
            return "doubt", f"checker found a flaw: {flaw[:300]}"
        if not same_answer(q, s, a.get("answer")):
            return "doubt", f"an independent solver answered {str(a.get('answer'))[:80]!r}, so the key is wrong or the question is ambiguous"
        try:
            level, real = float(a.get("difficulty")), float(a.get("realism"))
        except (TypeError, ValueError):
            return "retry", "the critic gave no scores"
        if real < MIN_REALISM:
            return "no", f"the critic gave realism {real:g} out of 10; follow the official wording and length more closely"
        if s["section"] == MATH:
            why, out = verify(a.get("proof"), None if s["spr"] else q["options"], q.get("correct_index"), q.get("accepted_answers"),
                              conceptual=s["skill"] in CONCEPTUAL)
            if why:
                return "doubt" if why.startswith("SymPy gets") else "retry", why
            q["proof"], q["sympy"] = a["proof"], out["answer"]
            if s["spr"]:
                forms = [f for v in out.get("exact", []) for f in grid_forms(v)]
                q["accepted_answers"] = list(dict.fromkeys([*map(str, q["accepted_answers"]), *forms]))
        else:
            q["rival"] = str(a.get("rival") or "").strip()
            if not q["rival"]:
                return "retry", "the checker did not name the strongest other option"
        q["critic"] = {"difficulty": level, "realism": real}
        low, high = fits(tier_of(n), s)
        if low <= level <= high:
            return "yes", ""
        return "move", (f"too easy: the critic gave difficulty {level:g} and this slot needs {low}; add a real extra step or a deeper idea"
                        if level < low else f"too hard for this slot: difficulty {level:g}, at most {high} fits")

    if g is not None:
        # Checks improve over time, so verified questions go through them again.
        state = {"done": {}, "draft": {}, "notes": {}, "votes": {}, "rounds": 0} | read_json(path, {})
        for s in slots:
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
        reused = from_pool(slots, state, tier_of(n), lambda q, s: sat_faults(q, s) or lib.problem(
            f"sat{n}{s['key']}", q["question"] if s["section"] == MATH else q["passage"], s["section"] == MATH))
        if reused:
            log(f"SAT #{n}: {reused} questions taken from the pool")
        # A checker that does not argue for the second-best option misses questions with two right answers.
        again = [s["key"] for s in slots if s["section"] == RW and s["key"] in state["done"] and not state["done"][s["key"]].get("rival")]
        for k in again:
            state["draft"][k] = state["done"].pop(k)
            state["votes"].pop(k, None)
        if again:
            log(f"SAT #{n}: {len(again)} Reading and Writing questions are checked again")
        state["rounds"] = 0
        write_json(path, state)
        run_rounds(f"SAT #{n}", slots, path, lambda b, notes: write_sat(g, n, b, notes), faults,
                   lambda pairs, writer: solve_sat(g, pairs, {writer}), judge)
    done = (read_json(path) or {}).get("done", {})
    problems = [f"{s['key']}: SymPy proof, rival check or critic scores missing" for s in slots if s["key"] in done
                and not ("critic" in done[s["key"]] and ("rival" if s["section"] == RW else "proof") in done[s["key"]])]
    problems += [f"{s['key']}: {'missing' if s['key'] not in done else sat_faults(done[s['key']], s)}" for s in slots
                if s["key"] not in done or sat_faults(done[s["key"]], s)]
    problems += [f"{s['key']}: {w}" for s in slots if s["key"] in done
                 and (w := lib.problem(f"sat{n}{s['key']}", done[s["key"]]["question" if s["section"] == MATH else "passage"], s["section"] == MATH))]
    return {"n": n, "slots": slots, "done": done, "problems": problems}


# ---------------------------------------------------------------------------- output rows
def uid(prefix: str, n: int, i: int) -> str:
    return f"{prefix}-0000-4000-8{n:03d}-{i:012d}"


def describe(n: int) -> str:
    label = {"standard": "Exam-realistic", "hard": "Hard", "elite": "Elite Hard"}[tier_of(n)]
    return f"{label} full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing."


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
    exam = {"id": uid("30000000", n, 100 + n), "title": f"Full Mock #{n}",
            "description": describe(n),
            "rw_m1_ids": ids["rw_m1"], "rw_m2_easy_ids": ids["rw_m2e"], "rw_m2_hard_ids": ids["rw_m2h"],
            "math_m1_ids": ids["math_m1"], "math_m2_easy_ids": ids["math_m2e"], "math_m2_hard_ids": ids["math_m2h"], "sort_order": n, "is_published": True}
    return [("questions", rows), ("mock_exams", [exam])]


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
    out = [f"-- {name}. Written by scripts/generate_57_sat_mocks.py; needs migration 037. Safe to run twice.", "BEGIN;"]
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


def seed_path(n: int) -> str:
    return os.path.join(SEEDS, f"mocks_sat_{n:02d}.sql")


def run_order() -> list[int]:
    """The Elite pilot #34 first, then one Pro and one Elite mock in turn, so both plans grow."""
    pro, elite = list(range(FIRST, 34)), list(range(35, LAST + 1))
    order = [34]
    while pro or elite:
        order += [pro.pop(0)] if pro else []
        order += [elite.pop(0)] if elite else []
    # Written questions that only need a check go first.
    return sorted(order, key=lambda n: -len((read_json(os.path.join(CACHE, f"sat_{n:02d}.json")) or {}).get("draft", {})))


def report(ready: list[int]) -> None:
    total = ASSEMBLED + len(ready)
    print(f"\nComplete: {total} / {LAST} mocks ({ASSEMBLED} from the bank, {len(ready)} generated{': ' + ', '.join(f'#{n}' for n in sorted(ready)) if ready else ''})")
    checked = 0
    for n in range(FIRST, LAST + 1):
        state = read_json(os.path.join(CACHE, f"sat_{n:02d}.json"))
        if state:
            checked += len(state["done"])
            if n not in ready:
                print(f"  in progress: #{n}, {len(state['done'])} of 147 questions verified, {len(state['draft'])} waiting for the check")
    print(f"Verified generated questions: {checked} of {(LAST - FIRST + 1) * 147}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--resume", action="store_true", help="the default: finished work is never repeated")
    ap.add_argument("--only", type=int, help="one mock number")
    ap.add_argument("--mocks", help="a list such as 34,13,35, in this order")
    ap.add_argument("--exchange", help="folder through which other models answer, see scripts/sat_exchange.py")
    ap.add_argument("--parallel", type=int, default=1, help="mocks at the same time")
    ap.add_argument("--status", action="store_true", help="show progress and stop")
    ap.add_argument("--publish", action="store_true", help="also write finished mocks to the live database; only after the owner agreed")
    ap.add_argument("--validate-only", action="store_true", help="check cached mocks without calling Gemini or Supabase")
    a = ap.parse_args()
    if a.only is not None and not FIRST <= a.only <= LAST:
        ap.error(f"mock numbers must be between {FIRST} and {LAST}")
    os.makedirs(CACHE, exist_ok=True)
    if a.status:
        report([n for n in range(FIRST, LAST + 1) if os.path.exists(seed_path(n))])
        return 0
    lib = Library()
    log(f"{len(lib.hashes)} existing texts loaded for the duplicate check")
    if not a.validate_only and not os.path.exists(BLUEPRINTS):
        sys.exit("Run python scripts/extract_sat_exemplars.py first")
    g = None if a.validate_only else Exchange(a.exchange) if a.exchange else Gemini()
    if a.exchange:
        global WORKERS, WRITE_SIZE, CHECK_SIZE
        WORKERS, WRITE_SIZE, CHECK_SIZE = 12, (14, 11), (20, 11)
    live = a.publish and not a.validate_only
    if live and not ENV.get("SUPABASE_SERVICE_ROLE_KEY"):
        ap.error("--publish needs SUPABASE_SERVICE_ROLE_KEY in .env.local")
    ready: list[int] = []
    invalid = 0
    # Finished mocks are registered first, so every new question is compared with them.
    for n in range(FIRST, LAST + 1):
        if os.path.exists(seed_path(n)):
            m = build_sat(None, n, lib)
            if m["problems"]:
                invalid += 1
                log(f"SAT #{n}: INVALID {m['problems'][:5]}")
            else:
                ready.append(n)

    def make(n: int) -> None:
        if n in ready and not live:
            return
        try:
            m = build_sat(g, n, lib)
        except QuotaPause:
            log(f"SAT #{n}: waits for the next daily quota. Nothing is lost.")
            return  # Math of the next mocks can still go on
        except ValueError as err:
            log(f"SAT #{n}: {err}")
            return
        if m["problems"]:
            log(f"SAT #{n}: not complete: {m['problems'][:3]}")
            return
        tables = sat_rows(m)
        with open(seed_path(n), "w", encoding="utf-8", newline="\n") as f:
            f.write(to_sql(f"SAT #{n}", tables))
        if live:
            publish(tables)
        if n not in ready:
            ready.append(n)
        log(f"SAT #{n}: complete" + (", published" if live else ""))

    todo = [] if a.validate_only else [a.only] if a.only else [int(x) for x in a.mocks.split(",")] if a.mocks else run_order()
    with cf.ThreadPoolExecutor(max(1, a.parallel)) as pool:
        for f in cf.as_completed([pool.submit(make, n) for n in todo]):
            f.result()
    report(ready)
    if g:
        print("Requests used:", json.dumps(g.calls))
    if len(ready) < LAST - FIRST + 1 and not a.validate_only:
        print("Resume: python scripts/generate_57_sat_mocks.py --resume")
    return 1 if invalid else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
