"""Neural, multi-speaker MP3 audio for IELTS Listening parts and Speaking examiner prompts.

    python scripts/generate_ielts_audio.py                      # build whatever is new or changed
    python scripts/generate_ielts_audio.py --only-missing       # never rebuild an existing file
    python scripts/generate_ielts_audio.py --batch 12           # at most 12 files in this run
    python scripts/generate_ielts_audio.py --import-dir audio-imports/   # use own recordings, <group or prompt id>.mp3
    python scripts/generate_ielts_audio.py --check              # verify every file, build nothing
    python scripts/generate_ielts_audio.py --upload             # publish (needs SUPABASE_SERVICE_ROLE_KEY)

Needs: pip install edge-tts imageio-ffmpeg. Text comes from supabase/seeds.
Files go to audio-output/ (gitignored); links and timings go to supabase/seeds/ielts_audio.sql.
Speaker labels and stage directions are removed before any text reaches the voice service.
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import re
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import edge_tts
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
SEEDS = ROOT / "supabase" / "seeds"
OUT = ROOT / "audio-output"
CLIPS = OUT / ".clips"
MANIFEST = OUT / "manifest.json"
SQL_FILE = SEEDS / "ielts_audio.sql"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
RATE = 24000
VERSION = 1  # raise it to rebuild every file

# One woman and one man per accent. Libby, Hollie and Maisie are served as Sonia's voice, Thomas and
# Oliver as Ryan's (compared by waveform), so those names would give two speakers the same voice.
WOMEN = ["en-GB-SoniaNeural", "en-AU-NatashaNeural", "en-NZ-MollyNeural", "en-IE-EmilyNeural", "en-CA-ClaraNeural", "en-US-AvaNeural"]
MEN = ["en-GB-RyanNeural", "en-AU-WilliamMultilingualNeural", "en-NZ-MitchellNeural", "en-IE-ConnorNeural", "en-CA-LiamNeural", "en-US-AndrewNeural"]

# Who speaks in the hand-written papers, in order of appearance (from the names in the text).
CAST = {
    "01": ("fm", "f", "ffm", "m"), "02": ("ff", "m", "mmf", "f"), "03": ("fm", "m", "mfm", "f"),
    "04": ("ff", "m", "fmf", "m"), "05": ("mm", "f", "mfm", "f"), "06": ("mf", "f", "fmf", "m"),
    "07": ("fm", "m", "ffm", "f"), "08": ("fm", "f", "mfm", "m"), "09": ("ff", "m", "mfm", "f"),
    "10": ("fm", "f", "mf", "m"), "11": ("mf", "f", "mfm", "f"), "12": ("mf", "m", "fm", "f"),
    "13": ("fm", "f", "fm", "m"), "14": ("mf", "m", "fmf", "f"), "15": ("fm", "m", "mf", "m"),
}

LABEL = re.compile(r"^\s*\[?([A-Z][A-Za-z0-9 .'’-]{0,28}(?:\s*\([^)]*\))?)\]?\s*:\s+")
ROLE = re.compile(
    r"^(speaker|student|man|woman|male|female|narrator|announcer|examiner|candidate|tutor|lecturer|professor|"
    r"receptionist|caller|customer|agent|advisor|assistant|staff|guide|interviewer|presenter)\b(\s+([A-Z]|\d+))?(\s*\(.*\))?$", re.I)
BRACKETS = re.compile(
    r"\[[^\]]*\]|\((?:laugh|sigh|pause|cough|chuckle|phone|door|music|background|inaudible|clears)[^)]*\)", re.I)
ABBREVIATION = re.compile(r"\b(?:Dr|Mr|Mrs|Ms|St|Prof|No|vs|approx)\.$")


# --- Seeds ------------------------------------------------------------------------
def sql_rows(text: str, table: str):
    """Yields each inserted row of `table` as {column: value}."""
    for head in re.finditer(rf"INSERT INTO public\.{table}\s*\(([^)]*)\)\s*VALUES\s*", text):
        columns = [c.strip() for c in head[1].split(",")]
        i, row, token, depth = head.end(), [], "", 0
        while i < len(text):
            c = text[i]
            if c == "'":
                j, out = i + 1, []
                while True:
                    k = text.index("'", j)
                    out.append(text[j:k])
                    if text[k + 1:k + 2] == "'":
                        out.append("'")
                        j = k + 2
                        continue
                    break
                if depth == 1:
                    token = "\0" + "".join(out)
                i = k + 1
                continue
            if c in "([":
                depth += 1
                if depth == 1:
                    row, token = [], ""
            elif c in ")]":
                depth -= 1
                if depth == 0:
                    row.append(token)
                    yield {n: (v[1:] if v.startswith("\0") else None if v.strip() == "NULL" else v.strip()) for n, v in zip(columns, row, strict=True)}
            elif depth == 0 and (c == ";" or text.startswith("ON CONFLICT", i)):
                break
            elif depth == 1:
                if c == ",":
                    row.append(token)
                    token = ""
                elif not token.startswith("\0"):
                    token += c
            i += 1


def split_turns(text: str) -> list[dict]:
    """Separates speakers from words. A label counts when it opens the script, repeats, or names a role."""
    lines = [l.strip() for l in text.split("\n") if l.strip()]
    found = [m[1].strip() if (m := LABEL.match(l)) else None for l in lines]
    real = {f for i, f in enumerate(found) if f and (i == 0 or found.count(f) > 1 or ROLE.match(f))}
    turns: list[dict] = []
    for line, name in zip(lines, found):
        if name in real:
            line = line[LABEL.match(line).end():]
        speaker = name if name in real else turns[-1]["speaker"] if turns else None
        if line.strip():
            turns.append({"speaker": speaker, "text": line.strip()})
    return turns


def load_items() -> list[dict]:
    """Every listening part and speaking prompt, with its speakers cast."""
    items: dict[str, dict] = {}
    files = sorted(SEEDS.glob("ielts_listening_batch_*.sql")) + sorted(SEEDS.glob("mocks_ielts_*.sql"))
    for file in files:
        for r in sql_rows(file.read_text(encoding="utf-8"), "exam_questions"):
            if r["skill"] != "listening":
                continue
            key = r["passage_group_id"]
            if key in items:
                items[key]["quotes"].append(r.get("evidence_quote"))
                continue
            part = int(r["part_number"])
            if r.get("transcript_segments"):
                turns = [{"speaker": s["speaker"], "gender": s["gender"][0].lower(), "text": s["text"]} for s in json.loads(r["transcript_segments"])]
            else:
                turns = split_turns(r["passage_or_transcript"])
                paper = re.fullmatch(r"ielts-l-(\d\d)-p\d", key)[1]
                names = list(dict.fromkeys(t["speaker"] for t in turns))
                for t in turns:
                    t["gender"] = dict(zip(names, CAST[paper][part - 1], strict=True))[t["speaker"]]
            items[key] = {"key": key, "skill": "listening", "part": part, "first_id": r["id"], "turns": turns,
                          "source": r["passage_or_transcript"], "quotes": [r.get("evidence_quote")]}
    speaking = [SEEDS / "ielts_speaking_60.sql"] + sorted(SEEDS.glob("mocks_ielts_*.sql"))
    for file in speaking:
        for r in sql_rows(file.read_text(encoding="utf-8"), "speaking_prompts"):
            bullets, more = json.loads(r["cue_card_bullets_json"] or "[]"), json.loads(r["follow_up_questions_json"] or "[]")
            if r["part_label"] == "Part 1":
                turns = [{"kind": "intro", "text": f"In this first part, I'd like to ask you some questions about yourself. Let's talk about {r['topic'][:1].lower() + r['topic'][1:]}."}]
                turns += [{"kind": "question", "text": q} for q in bullets + more]
            else:
                topic = r["topic"].strip().rstrip(".")
                turns = [{"kind": "intro", "text": "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish. Here is your topic."},
                         {"kind": "topic", "text": f"{topic}."},
                         {"kind": "intro", "text": "We've been talking about this topic, and I'd like to discuss one or two more general questions related to it."}]
                turns += [{"kind": "question", "text": q} for q in more]
            items[r["id"]] = {"key": r["id"], "skill": "speaking", "part": 1 if r["part_label"] == "Part 1" else 2, "first_id": r["id"],
                              "turns": [{**t, "speaker": "Examiner"} for t in turns], "source": "", "quotes": []}
    for item in items.values():
        cast(item)
    return list(items.values())


def cast(item: dict) -> None:
    """Gives every speaker of a recording a voice nobody else in it has. Depends only on the item itself."""
    if item["skill"] == "speaking":
        for t in item["turns"]:
            t["voice"] = (WOMEN if int(item["key"][-1], 16) % 2 else MEN)[0]
        return
    paper = int(re.search(r"-(\d+)-", item["key"])[1])
    item["announcer"] = (WOMEN if paper % 2 else MEN)[0]
    used = {item["announcer"]}
    voices: dict[str | None, str] = {}
    for t in item["turns"]:
        if t["speaker"] not in voices:
            pool = WOMEN if t["gender"] == "f" else MEN
            start = paper + item["part"] + len(voices)
            voices[t["speaker"]] = next(v for k in range(len(pool)) if (v := pool[(start + k) % len(pool)]) not in used)
            used.add(voices[t["speaker"]])
        t["voice"] = voices[t["speaker"]]
    count = len(voices)
    what = {1: "a talk" if item["part"] == 2 else "part of a lecture", 2: "a conversation between two people"}.get(count, "a discussion between three people")
    item["intro"] = f"Part {item['part']}. You will hear {what}. Listen carefully, and answer the questions."
    item["outro"] = f"That is the end of Part {item['part']}."


# --- Text -------------------------------------------------------------------------
def spoken(text: str) -> str:
    """What the voice reads: no labels, brackets or markup, and codes read one character at a time."""
    s = BRACKETS.sub(" ", text).replace("*", "").replace("’", "'")
    s = re.sub(r"\b(?:[A-Z]-){2,}[A-Z]\b", lambda m: m[0].replace("-", ", "), s)  # K-O-W-A-L-S-K-I
    s = re.sub(r"\b([A-Z]{2,4})-(\d{2,5})\b", lambda m: " ".join(m[1]) + ", " + " ".join(m[2]), s)  # WB-409
    s = re.sub(r"(?<![\d,.£$])(0\d{3,}|\d{5,})(?![\d,]*\d)", lambda m: " ".join(m[1]), s)  # phone and ID numbers
    s = re.sub(r"(?<=\d)\s*[–-]\s*(?=\d)", " to ", s)
    s = re.sub(r"\s*—\s*", ", ", s)
    return re.sub(r"\s+", " ", s).strip()


def sentences(text: str) -> list[str]:
    out: list[str] = []
    for part in re.split(r"(?<=[.!?])\s+(?=[\"“‘'(£]?[A-Z0-9])", text.strip()):
        if out and (ABBREVIATION.search(out[-1]) or len(out[-1]) < 12):
            out[-1] += " " + part
        else:
            out.append(part)
    return out


def refuse_labels(text: str) -> None:
    if re.search(r"\b(speaker|student)\s+([A-Z]|\d)\b(?!\w)", text) or re.search(r"^\s*(\w+ ?){1,3}:\s", text) and LABEL.match(text) and ROLE.match(LABEL.match(text)[1]) or "[" in text:
        raise SystemExit(f"A speaker label would be read aloud: {text[:90]!r}")


# --- Sound ------------------------------------------------------------------------
async def clip(text: str, voice: str, rate: str, gate: asyncio.Semaphore) -> tuple[bytes, list]:
    """Speech as raw 24 kHz mono PCM plus [start, end, word] for each word. Cached on disk."""
    refuse_labels(text)
    name = CLIPS / hashlib.sha1(f"{voice}|{rate}|{text}".encode()).hexdigest()
    mp3, meta = name.with_suffix(".mp3"), name.with_suffix(".json")
    if not meta.exists():
        async with gate:
            for attempt in range(6):
                try:
                    sound, words = b"", []
                    async for part in edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary").stream():
                        if part["type"] == "audio":
                            sound += part["data"]
                        elif part["type"] == "WordBoundary":
                            words.append([part["offset"] / 1e7, (part["offset"] + part["duration"]) / 1e7, part["text"]])
                    if not sound or not words:
                        raise RuntimeError("empty reply")
                    break
                except Exception as e:  # network trouble: wait and try again
                    if attempt == 5:
                        raise
                    print(f"  retry {attempt + 1}: {type(e).__name__}", flush=True)
                    await asyncio.sleep(3 * 2 ** attempt)
        mp3.write_bytes(sound)
        meta.write_text(json.dumps(words), encoding="utf-8")
    words = json.loads(meta.read_text(encoding="utf-8"))
    pcm = await asyncio.to_thread(decode, mp3)
    return pcm[:int((words[-1][1] + 0.18) * RATE) * 2], words  # drops the service's long trailing silence


def decode(path: Path) -> bytes:
    return subprocess.run([FFMPEG, "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"],
                          capture_output=True, check=True).stdout


def quiet(seconds: float) -> bytes:
    return bytes(int(seconds * RATE) * 2)


def sentence_times(parts: list[str], words: list, length: float) -> list[list[float]]:
    """Start and end of each sentence, from the position of its words in the spoken text."""
    text, starts = "", []
    for p in parts:
        starts.append(len(text))
        text += p + " "
    at, places = 0, []
    for start, end, word in words:
        k = text.find(word, at)
        if k >= 0:
            places.append((k, start, end))
            at = k + len(word)
    times = []
    for i, s in enumerate(starts):
        stop = starts[i + 1] if i + 1 < len(starts) else len(text)
        inside = [p for p in places if s <= p[0] < stop]
        times.append([inside[0][1], inside[-1][2]] if inside else None)
    for i, t in enumerate(times):  # a sentence with no matched word takes the gap between its neighbours
        if t is None:
            before = times[i - 1][1] if i else 0.0
            after = next((x[0] for x in times[i + 1:] if x), length)
            times[i] = [before, after]
    return times


def pause(key: str, i: int, low: float, high: float) -> float:
    return low + (high - low) * (hashlib.sha1(f"{key}{i}".encode()).digest()[0] / 255)


async def build(item: dict, gate: asyncio.Semaphore) -> dict:
    listening = item["skill"] == "listening"
    rate = "-6%" if listening and item["part"] in (2, 4) else "-3%"
    turns = item["turns"]
    texts = [[t for s in sentences(turn["text"]) if (t := (s, spoken(s)))[1]] for turn in turns]
    jobs = [clip(" ".join(p for _, p in tx), turn["voice"], rate, gate) for turn, tx in zip(turns, texts)]
    if listening:
        jobs += [clip(item["intro"], item["announcer"], "-6%", gate), clip(item["outro"], item["announcer"], "-6%", gate)]
    clips = await asyncio.gather(*jobs)
    sound = bytearray(quiet(0.4))
    if listening:
        sound += clips[-2][0] + quiet(pause(item["key"], 99, 1.5, 2.5))
    segments = []
    for i, (turn, tx, (pcm, words)) in enumerate(zip(turns, texts, clips)):
        base = len(sound) / 2 / RATE
        for (shown, _), (a, b) in zip(tx, sentence_times([p for _, p in tx], words, len(pcm) / 2 / RATE), strict=True):
            segments.append({"speaker": turn["speaker"], "text": shown, "start_sec": round(base + a, 2), "end_sec": round(base + b, 2)}
                            | ({"kind": turn["kind"]} if "kind" in turn else {}))
        sound += pcm
        if i + 1 < len(turns):
            sound += quiet(1.2 if not listening else pause(item["key"], i, 0.45, 0.75))
    sound += quiet(1.5) + clips[-1][0] + quiet(0.5) if listening else quiet(0.4)
    await asyncio.to_thread(encode, bytes(sound), target(item))
    return {"file": target(item).relative_to(OUT).as_posix(), "hash": fingerprint(item), "seconds": round(len(sound) / 2 / RATE, 2), "segments": segments}


def encode(pcm: bytes, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    part = path.with_suffix(".part.mp3")
    subprocess.run([FFMPEG, "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-17:TP=-1.5:LRA=11",
                    "-ar", str(RATE), "-c:a", "libmp3lame", "-b:a", "64k", str(part)], input=pcm, check=True)
    part.replace(path)


def fingerprint(item: dict) -> str:
    """Changes with the words or the voices, so a new recording always gets a new address."""
    data = [VERSION, item.get("intro"), [(t["text"], t["voice"]) for t in item["turns"]]]
    return hashlib.sha256(json.dumps(data).encode()).hexdigest()[:12]


def target(item: dict) -> Path:
    return OUT / "ielts" / item["skill"] / f"{item['key']}-{fingerprint(item)}.mp3"


# --- Checks, links, upload --------------------------------------------------------
def faults(item: dict, done: dict) -> list[str]:
    file, out = OUT / done["file"], []
    if not file.exists():
        return ["file is missing"]
    real = len(decode(file)) / 2 / RATE
    if abs(real - done["seconds"]) > 0.3:
        out.append(f"plays {real:.1f}s, expected {done['seconds']:.1f}s")
    segments, last = done["segments"], 0.0
    for s in segments:
        if s["start_sec"] is None:
            continue
        if s["start_sec"] < last - 0.05 or s["end_sec"] <= s["start_sec"] or s["end_sec"] > real + 0.1:
            out.append(f"bad timing at {s['text'][:40]!r}")
        last = s["end_sec"]
    flat = lambda s: re.sub(r"\W+", " ", s).lower().strip()
    shown = flat(" ".join(s["text"] for s in segments))
    if shown != flat(" ".join(BRACKETS.sub(" ", t["text"]) for t in item["turns"])):
        out.append("transcript differs from the script")
    out += [f"evidence not in transcript: {q[:50]!r}" for q in item["quotes"] if q and flat(q) not in shown]
    speakers = {(t["speaker"], t["voice"]) for t in item["turns"]}
    if len({v for _, v in speakers}) != len(speakers) or len({s for s, _ in speakers}) != len(speakers):
        out.append("two speakers share a voice")
    return out


def env() -> dict[str, str]:
    lines = (ROOT / ".env.local").read_text(encoding="utf-8").splitlines()
    return {k.strip(): v.strip().strip("\"'") for k, _, v in (l.partition("=") for l in lines if "=" in l and not l.lstrip().startswith("#"))}


def write_sql(items: list[dict], manifest: dict, base: str) -> None:
    quote = lambda v: "'" + v.replace("'", "''") + "'"
    out = ["-- Links IELTS recordings and their synced transcripts. Written by scripts/generate_ielts_audio.py.",
           "-- Needs migration 030, and the files in the exam-audio bucket first (--upload). Run after the mocks_ielts_*.sql seeds. Safe to run twice.", "BEGIN;"]
    for item in items:
        done = manifest.get(item["key"])
        if not done:
            continue
        url, segments = quote(f"{base}/storage/v1/object/public/exam-audio/{done['file']}"), quote(json.dumps(done["segments"], ensure_ascii=False, separators=(",", ":")))
        if item["skill"] == "listening":
            out.append(f"UPDATE public.exam_questions SET audio_url = {url} WHERE skill = 'listening' AND passage_group_id = {quote(item['key'])};")
            out.append(f"UPDATE public.exam_questions SET transcript_segments = {segments}::jsonb WHERE id = '{item['first_id']}';")
        else:
            out.append(f"UPDATE public.speaking_prompts SET audio_url = {url}, transcript_segments = {segments}::jsonb WHERE id = '{item['first_id']}';")
    SQL_FILE.write_text("\n".join(out + ["COMMIT;", ""]), encoding="utf-8", newline="\n")


def upload(items: list[dict], manifest: dict, base: str, key: str) -> None:
    def call(method: str, url: str, body: bytes | None = None, kind: str = "application/json", secret: bool = True):
        headers = {"Content-Type": kind, "x-upsert": "true", "Cache-Control": "max-age=31536000", "Prefer": "return=minimal"}
        if secret:
            headers |= {"apikey": key, "Authorization": f"Bearer {key}"}
        return urllib.request.urlopen(urllib.request.Request(url, data=body, method=method, headers=headers), timeout=120)

    count = 0
    for item in items:
        done = manifest.get(item["key"])
        if not done or done.get("live") == done["hash"]:
            continue
        call("POST", f"{base}/storage/v1/object/exam-audio/{done['file']}", (OUT / done["file"]).read_bytes(), "audio/mpeg").close()
        public = f"{base}/storage/v1/object/public/exam-audio/{done['file']}"
        with call("HEAD", public, secret=False) as r:  # a link is saved only once the file really plays from it
            if r.status != 200 or r.headers.get_content_type() != "audio/mpeg":
                raise SystemExit(f"{done['file']} is not served as audio/mpeg")
        if item["skill"] == "listening":
            call("PATCH", f"{base}/rest/v1/exam_questions?skill=eq.listening&passage_group_id=eq.{item['key']}", json.dumps({"audio_url": public}).encode()).close()
            call("PATCH", f"{base}/rest/v1/exam_questions?id=eq.{item['first_id']}", json.dumps({"transcript_segments": done["segments"]}).encode()).close()
        else:
            call("PATCH", f"{base}/rest/v1/speaking_prompts?id=eq.{item['first_id']}", json.dumps({"audio_url": public, "transcript_segments": done["segments"]}).encode()).close()
        done["live"] = done["hash"]
        save(manifest)
        count += 1
    print(f"Uploaded and linked: {count}")


def save(manifest: dict) -> None:
    part = MANIFEST.with_suffix(".tmp")
    part.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
    part.replace(MANIFEST)


async def run(a: argparse.Namespace) -> int:
    CLIPS.mkdir(parents=True, exist_ok=True)
    settings = env()
    base = settings["NEXT_PUBLIC_SUPABASE_URL"].rstrip("/")
    items = [i for i in load_items() if a.skill in ("all", i["skill"]) and (not a.only or i["key"] in a.only.split(","))]
    every = load_items()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}

    def stale(item: dict) -> bool:
        done = manifest.get(item["key"])
        if not done or not (OUT / done["file"]).exists():
            return True
        return not (a.only_missing or done.get("imported")) and done["hash"] != fingerprint(item)

    if a.import_dir:
        for item in items:
            own = Path(a.import_dir) / f"{item['key']}.mp3"
            if own.exists():
                pcm = decode(own)
                name = f"ielts/{item['skill']}/{item['key']}-{hashlib.sha256(own.read_bytes()).hexdigest()[:12]}.mp3"
                encode(pcm, OUT / name)
                manifest[item["key"]] = {"file": name, "hash": fingerprint(item), "seconds": round(len(pcm) / 2 / RATE, 2), "imported": True,
                                         "segments": [{"speaker": t["speaker"], "text": t["text"], "start_sec": None, "end_sec": None} for t in item["turns"]]}
                save(manifest)
                print(f"imported {own.name}")
    elif not a.check:
        todo = [i for i in items if stale(i)][:a.batch or None]
        print(f"{len(items) - len([i for i in items if stale(i)])}/{len(items)} ready, building {len(todo)}", flush=True)
        gate, lanes, t0 = asyncio.Semaphore(6), asyncio.Semaphore(3), time.time()
        failed: list[str] = []

        async def one(item: dict) -> None:
            async with lanes:
                try:
                    old = manifest.get(item["key"])
                    manifest[item["key"]] = await build(item, gate)
                    if old and old["file"] != manifest[item["key"]]["file"]:
                        (OUT / old["file"]).unlink(missing_ok=True)
                    save(manifest)
                    print(f"{time.time() - t0:6.0f}s {item['key']}  {manifest[item['key']]['seconds']:.0f}s of audio", flush=True)
                except Exception as e:
                    failed.append(item["key"])
                    print(f"FAILED {item['key']}: {type(e).__name__} {str(e)[:120]}", flush=True)

        await asyncio.gather(*[one(i) for i in todo])
        if failed:
            print("Not built:", ", ".join(failed))

    ready = [i for i in items if i["key"] in manifest]
    bad = 0
    gate = asyncio.Semaphore(4)

    async def verify(item: dict) -> list[str]:
        async with gate:
            return await asyncio.to_thread(faults, item, manifest[item["key"]])

    for item, why in zip(ready, await asyncio.gather(*[verify(i) for i in ready])):
        if why:
            bad += 1
            print("PROBLEM", item["key"], "; ".join(why))
    papers: dict[str, float] = {}  # the four parts must fit the 30-minute recording of the real test
    for item in every:
        if item["skill"] == "listening" and item["key"] in manifest:
            name = item["key"].rsplit("-", 1)[0]
            papers[name] = papers.get(name, 0) + manifest[item["key"]]["seconds"]
    for name, seconds in papers.items():
        if seconds > 1800:
            bad += 1
            print(f"PROBLEM {name} plays {seconds / 60:.1f} min; the limit is 30")
    write_sql(every, manifest, base)
    for skill in ("listening", "speaking"):
        mine = [i for i in items if i["skill"] == skill]
        done = [i for i in mine if i["key"] in manifest]
        print(f"{skill}: {len(done)}/{len(mine)} files, {sum(manifest[i['key']]['seconds'] for i in done) / 60:.0f} min, "
              f"{sum((OUT / manifest[i['key']]['file']).stat().st_size for i in done) / 1e6:.0f} MB")
    if a.upload:
        if not settings.get("SUPABASE_SERVICE_ROLE_KEY"):
            print("Not uploaded: SUPABASE_SERVICE_ROLE_KEY is not in .env.local.")
            return 1
        if bad:
            print("Not uploaded: fix the problems above first.")
            return 1
        upload(items, manifest, base, settings["SUPABASE_SERVICE_ROLE_KEY"])
    return 1 if bad else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--skill", choices=["all", "listening", "speaking"], default="all")
    p.add_argument("--only", help="comma-separated group or prompt ids")
    p.add_argument("--only-missing", action="store_true")
    p.add_argument("--batch", type=int, default=0)
    p.add_argument("--import-dir")
    p.add_argument("--check", action="store_true")
    p.add_argument("--upload", action="store_true")
    sys.exit(asyncio.run(run(p.parse_args())))
