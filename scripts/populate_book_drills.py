"""populate_book_drills.py : writes supabase/seeds/books_drills.sql, which links 10-15 bank questions to every chapter.

Each chapter takes questions from the public bank (never mock-only and never a teacher's own) that match its
filter in content/books/library.py: four easy, four medium and four hard where it can, then tops up to 12 from
the same filter and finally from a broader fallback. No question is used by two chapters. Chapters that are
broad on purpose (the opening Desmos chapter and the checkpoints) choose last, so specific chapters get first pick.
The SQL ends with a report, and it fails if any chapter has fewer than 10 questions, so a short chapter is never
published silently.

  python scripts/populate_book_drills.py          # write the SQL
"""
import os
import runpy

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOKS = runpy.run_path(os.path.join(ROOT, "content", "books", "library.py"))["BOOKS"]
LAST = {"the-digital-sat-math-system", "volume-one-mastery-checkpoint", "hard-module-two-and-grid-in-playbook", "master-lexicon-gauntlet"}
PER_CHAPTER = 12
MIN_PER_CHAPTER = 10
BASE = "NOT q.mock_only AND q.created_by IS NULL"
SLOT = "CASE q.difficulty WHEN 'easy' THEN 'foundation' WHEN 'medium' THEN 'exam_standard' ELSE 'hard_750_plus' END"


def lit(t: str) -> str:
    return "'" + t.replace("'", "''") + "'"


def chapter_sql(book: str, slug: str, drill: str, fallback: str) -> str:
    seed = lit(slug)
    unused = "NOT EXISTS (SELECT 1 FROM public.sat_book_chapter_questions x WHERE x.question_id = q.id)"
    count = "(SELECT count(*) FROM public.sat_book_chapter_questions WHERE chapter_id = v_ch)"
    parts = [f"  SELECT c.id INTO STRICT v_ch FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug = {lit(book)} AND c.slug = {seed};",
             "  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)",
             f"  SELECT v_ch, s.id, 0, s.slot FROM (SELECT q.id, {SLOT} AS slot,",
             f"      row_number() OVER (PARTITION BY q.difficulty ORDER BY md5(q.id::text || {seed})) AS rn",
             f"    FROM public.questions q WHERE {BASE} AND ({drill}) AND {unused}) s",
             f"  WHERE s.rn <= {PER_CHAPTER // 3};"]
    for cond in (drill, fallback):
        parts += ["  INSERT INTO public.sat_book_chapter_questions (chapter_id, question_id, sort_order, difficulty_slot)",
                  f"  SELECT v_ch, q.id, 0, {SLOT} FROM public.questions q WHERE {BASE} AND ({cond}) AND {unused}",
                  f"  ORDER BY md5(q.id::text || {seed}) LIMIT GREATEST(0, {PER_CHAPTER} - {count});"]
    return "\n".join(parts)


def main() -> None:
    order = [(b["slug"], ch) for b in BOOKS for ch in b["chapters"]]
    order.sort(key=lambda x: x[1][0] in LAST)
    books = ", ".join(lit(b["slug"]) for b in BOOKS)
    body = "\n".join(chapter_sql(book, ch[0], ch[5], ch[6]) for book, ch in order)
    sql = f"""-- Drill questions for the Orbis 1500+ library. Built by scripts/populate_book_drills.py. Run after books_orbis.sql.
DO $drills$
DECLARE v_ch uuid; v_short text;
BEGIN
  DELETE FROM public.sat_book_chapter_questions WHERE chapter_id IN (
    SELECT c.id FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id WHERE b.slug IN ({books}));
{body}
  -- Easy first, then medium, then hard.
  UPDATE public.sat_book_chapter_questions t SET sort_order = r.rn FROM (
    SELECT x.id, row_number() OVER (PARTITION BY x.chapter_id ORDER BY
      CASE x.difficulty_slot WHEN 'foundation' THEN 1 WHEN 'exam_standard' THEN 2 ELSE 3 END, md5(x.question_id::text)) AS rn
    FROM public.sat_book_chapter_questions x) r WHERE r.id = t.id;
  SELECT string_agg(b.slug || '/' || c.slug || ' ' || coalesce(n.k, 0), ', ') INTO v_short
  FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id
  LEFT JOIN (SELECT chapter_id, count(*) AS k FROM public.sat_book_chapter_questions GROUP BY 1) n ON n.chapter_id = c.id
  WHERE b.slug IN ({books}) AND coalesce(n.k, 0) < {MIN_PER_CHAPTER};
  IF v_short IS NOT NULL THEN
    RAISE EXCEPTION 'Chapters with fewer than {MIN_PER_CHAPTER} drill questions: %', v_short;
  END IF;
END $drills$;
"""
    out = os.path.join(ROOT, "supabase", "seeds", "books_drills.sql")
    open(out, "w", encoding="utf-8", newline="\n").write(sql)
    print("wrote", out, "for", len(order), "chapters")


if __name__ == "__main__":
    main()
