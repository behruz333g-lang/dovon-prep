"""build_book_seed.py : checks every chapter of content/books and writes supabase/seeds/books_orbis.sql.

Needs 040_orbis_textbook_library.sql. The seed is safe to run again: it updates books, chapters, texts and
word cards in place and adds lexicon words to vocabulary_bank only when the word is not there yet.
Run scripts/populate_book_drills.py afterwards for the drill questions.
"""
import json
import os
import re
import runpy
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = runpy.run_path(os.path.join(ROOT, "content", "books", "library.py"))["BOOKS"]
BANNED = re.compile(r"(?i)\b(uzbek|ielts|multilevel|cefr|dovon|in essence|game-changer|unlock\w*|delve|important to note)\b|[\u0400-\u04FF]|8600")
PAGES = {"/practice", "/question-bank", "/mock-tests", "/calculator", "/mistake-bank", "/saved-words", "/vocab", "/books", "/lessons", "/articles"}
POS = {"noun", "verb", "adjective", "adverb"}
MIN_WORDS = 1000


def words(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9$][^\s|]*", text))


def check_chapter(path: str, body: str, track: str) -> tuple[str, list[str]]:
    bad = []
    n = words(body)
    if n < MIN_WORDS:
        bad.append(f"{n} words")
    heads = re.findall(r"(?m)^## (.+)$", body)
    if len(heads) < 4 or heads[-1].strip() != "Quick Reference":
        bad.append("sections (needs 4+ and Quick Reference last)")
    if not re.search(r"(?m)^\|.*\|\s*$\n^\|\s*:?-{3,}", body):
        bad.append("no table")
    if "Why Students Miss This" not in body:
        bad.append("no trap section")
    if track == "math" and "Desmos" not in body:
        bad.append("no Desmos method")
    if track == "english" and "Why Every Wrong Choice Fails" not in body:
        bad.append("no wrong-choice breakdown")
    if m := BANNED.search(body):
        bad.append(f"banned: {m[0]}")
    if wrong := set(re.findall(r"\]\((/[^)]*)\)", body)) - PAGES:
        bad.append(f"links {wrong}")
    if len(re.findall(r"(?<!\\)\$", re.sub(r"`[^`]*`", "", body))) % 2:
        bad.append("odd number of $")
    if "$chapter$" in body:
        bad.append("dollar quote")
    return path, bad


def takeaways(body: str) -> list[str]:
    part = body.rsplit("## Quick Reference", 1)[1]
    items = [re.sub(r"^\s*[-*]\s+", "", l).strip() for l in part.splitlines() if re.match(r"^\s*[-*]\s+", l)]
    assert 5 <= len(items) <= 12, f"Quick Reference needs 5-12 bullets, has {len(items)}"
    return items


def vocab(path: str) -> list[dict]:
    rows = runpy.run_path(path)["WORDS"]
    out = []
    for w, pos, definition, context, syn, ant, nuance in rows:
        assert pos in POS, (w, pos)
        assert re.search(rf"(?i)\b{re.escape(w[:max(4, len(w) - 3)])}", context), f"context must use the word: {w}"
        assert len(definition) >= 12 and len(context) >= 40 and len(nuance) >= 25, w
        assert not BANNED.search(" ".join([definition, context, nuance])), w
        out.append(dict(word=w, part_of_speech=pos, definition=definition, context_sentence=context,
                        synonyms=[s.strip() for s in syn.split(",") if s.strip()],
                        antonyms=[s.strip() for s in ant.split(",") if s.strip()], nuance=nuance))
    return out


def q(t: str) -> str:
    return "'" + t.replace("'", "''") + "'"


def arr(xs: list[str]) -> str:
    return "ARRAY[" + ",".join(q(x) for x in xs) + "]::text[]" if xs else "'{}'::text[]"


def main() -> None:
    sql = ["-- Orbis 1500+ textbook library. Built by scripts/build_book_seed.py from content/books. Needs 040.", "BEGIN;"]
    problems = []
    all_words: dict[str, dict] = {}
    totals = {"chapters": 0, "words": 0, "vocab": 0, "verbs": 0}
    for bi, book in enumerate(LIB, 1):
        sql.append(
            "INSERT INTO public.sat_books (slug, title, subtitle, volume_label, track, edition_badge, target_band, description, cover_accent, required_plan, sort_order, is_published)\n"
            f"VALUES ({q(book['slug'])}, {q(book['title'])}, {q(book['subtitle'])}, {q(book['volume_label'])}, {q(book['track'])}, '1500+ Series', {q(book['target_band'])}, {q(book['description'])}, {q(book['cover_accent'])}, 'pro', {bi}, true)\n"
            "ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, volume_label = EXCLUDED.volume_label, track = EXCLUDED.track,\n"
            "  target_band = EXCLUDED.target_band, description = EXCLUDED.description, cover_accent = EXCLUDED.cover_accent, sort_order = EXCLUDED.sort_order, is_published = true;")
        for ci, (slug, title, subtitle, level, domains, _drill, _fallback) in enumerate(book["chapters"], 1):
            base = os.path.join(ROOT, "content", "books", book["slug"], f"{ci:02d}-{slug}")
            if not os.path.exists(base + ".md"):
                problems.append(f"{book['slug']}/{ci:02d}-{slug}.md missing")
                continue
            body = open(base + ".md", encoding="utf-8-sig").read().replace("\r\n", "\n").strip()
            track = "english" if book["track"] == "english" else book["track"]
            _, bad = check_chapter(base, body, track)
            cards = vocab(base + ".vocab.py") if book["track"] == "vocabulary" else []
            if book["track"] == "vocabulary" and len(cards) < 50:
                bad.append(f"{len(cards)} word cards (needs 50+)")
            for c in cards:
                if c["word"].lower() in all_words:
                    bad.append(f"word twice: {c['word']}")
                all_words[c["word"].lower()] = c
            if bad:
                problems.append(f"{book['slug']}/{ci:02d}-{slug}: {bad}")
                continue
            n = words(body)
            totals["chapters"] += 1
            totals["words"] += n
            sql.append(
                "INSERT INTO public.sat_book_chapters (book_id, chapter_number, slug, title, subtitle, is_free_preview, estimated_minutes, difficulty_level, domain_tags, skill_tags, word_count, sort_order)\n"
                f"SELECT id, {ci}, {q(slug)}, {q(title)}, {q(subtitle)}, {'true' if ci == 1 else 'false'}, {max(15, round(n / 180) + 15)}, {q(level)}, {arr(domains)}, '{{}}'::text[], {n}, {ci} FROM public.sat_books WHERE slug = {q(book['slug'])}\n"
                "ON CONFLICT (book_id, chapter_number) DO UPDATE SET slug = EXCLUDED.slug, title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, is_free_preview = EXCLUDED.is_free_preview,\n"
                "  estimated_minutes = EXCLUDED.estimated_minutes, difficulty_level = EXCLUDED.difficulty_level, domain_tags = EXCLUDED.domain_tags, word_count = EXCLUDED.word_count, sort_order = EXCLUDED.sort_order;")
            sql.append(
                "INSERT INTO public.sat_book_chapter_content (chapter_id, content_markdown, key_takeaways, vocab_entries)\n"
                f"SELECT c.id, $chapter${body}$chapter$, {q(json.dumps(takeaways(body), ensure_ascii=False))}::jsonb, {q(json.dumps(cards, ensure_ascii=False))}::jsonb\n"
                f"FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = {q(book['slug'])} AND c.chapter_number = {ci}\n"
                "ON CONFLICT (chapter_id) DO UPDATE SET content_markdown = EXCLUDED.content_markdown, key_takeaways = EXCLUDED.key_takeaways, vocab_entries = EXCLUDED.vocab_entries;")
    totals["vocab"] = len(all_words)
    totals["verbs"] = sum(1 for c in all_words.values() if c["part_of_speech"] == "verb")
    if all_words:
        rows = ",\n".join(
            f"({q(c['word'])}, {q(c['part_of_speech'])}, {q(c['definition'])}, {q(c['context_sentence'])}, {arr(c['synonyms'])}, {arr(c['antonyms'])})"
            for c in all_words.values())
        sql.append(
            "INSERT INTO public.vocabulary_bank (exam_type, word, part_of_speech, frequency_tier, definition, uzbek_translation, context_sentence, synonyms, antonyms, source_tag)\n"
            "SELECT 'sat', v.word, v.pos, 'high_frequency', v.def, '', v.ctx, v.syn, v.ant, 'orbis_lexicon'\n"
            f"FROM (VALUES\n{rows}\n) AS v(word, pos, def, ctx, syn, ant)\n"
            "WHERE NOT EXISTS (SELECT 1 FROM public.vocabulary_bank x WHERE x.exam_type = 'sat' AND lower(x.word) = lower(v.word));")
    sql.append("COMMIT;")
    print(json.dumps(totals))
    for p in problems:
        print("PROBLEM", p)
    if problems and "--partial" not in sys.argv:
        sys.exit(1)
    out = os.path.join(ROOT, "supabase", "seeds", "books_orbis.sql")
    open(out, "w", encoding="utf-8", newline="\n").write("\n".join(sql) + "\n")
    print("wrote", out)


if __name__ == "__main__":
    main()
