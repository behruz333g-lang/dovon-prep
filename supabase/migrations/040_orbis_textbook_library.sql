-- Orbis 1500+ textbook library: 5 books, chapter 1 of each free, the rest for Pro, Max, a teacher's class or staff.
-- Safe to run again. Chapter texts live in their own table so that a locked chapter's text can never be read
-- through the table of contents.

CREATE TABLE IF NOT EXISTS public.sat_books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  volume_label text NOT NULL,
  track text NOT NULL CHECK (track IN ('math', 'english', 'vocabulary')),
  edition_badge text NOT NULL DEFAULT '1500+ Series',
  target_band text NOT NULL,
  description text NOT NULL DEFAULT '',
  cover_accent text NOT NULL DEFAULT '#0B1B34' CHECK (cover_accent ~ '^#[0-9A-Fa-f]{6}$'),
  required_plan text NOT NULL DEFAULT 'pro' CHECK (required_plan IN ('pro', 'max')),
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sat_book_chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id uuid NOT NULL REFERENCES public.sat_books(id) ON DELETE CASCADE,
  chapter_number integer NOT NULL CHECK (chapter_number > 0),
  slug text NOT NULL CHECK (slug ~ '^[a-z0-9-]+$'),
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  is_free_preview boolean NOT NULL DEFAULT false,
  estimated_minutes integer NOT NULL DEFAULT 30 CHECK (estimated_minutes > 0),
  difficulty_level text NOT NULL DEFAULT 'Core' CHECK (difficulty_level IN ('Core', 'Advanced', '750–800 Mastery')),
  domain_tags text[] NOT NULL DEFAULT '{}',
  skill_tags text[] NOT NULL DEFAULT '{}',
  word_count integer NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  UNIQUE (book_id, chapter_number),
  UNIQUE (book_id, slug)
);

-- Only chapter 1 of a book may be a free preview.
CREATE OR REPLACE FUNCTION private.only_first_chapter_free()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF NEW.is_free_preview AND NEW.chapter_number <> 1 THEN
    RAISE EXCEPTION 'Only chapter 1 can be a free preview';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION private.only_first_chapter_free() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS sat_book_chapters_free_guard ON public.sat_book_chapters;
CREATE TRIGGER sat_book_chapters_free_guard BEFORE INSERT OR UPDATE ON public.sat_book_chapters
  FOR EACH ROW EXECUTE FUNCTION private.only_first_chapter_free();

CREATE TABLE IF NOT EXISTS public.sat_book_chapter_content (
  chapter_id uuid PRIMARY KEY REFERENCES public.sat_book_chapters(id) ON DELETE CASCADE,
  content_markdown text NOT NULL,
  key_takeaways jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(key_takeaways) = 'array'),
  vocab_entries jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(vocab_entries) = 'array')
);

CREATE TABLE IF NOT EXISTS public.sat_book_chapter_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid NOT NULL REFERENCES public.sat_book_chapters(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  sort_order integer NOT NULL DEFAULT 0,
  difficulty_slot text NOT NULL CHECK (difficulty_slot IN ('foundation', 'exam_standard', 'hard_750_plus')),
  UNIQUE (chapter_id, question_id)
);
-- A question is used by at most one chapter across the library.
CREATE UNIQUE INDEX IF NOT EXISTS idx_book_questions_once ON public.sat_book_chapter_questions(question_id);
CREATE INDEX IF NOT EXISTS idx_book_questions_chapter ON public.sat_book_chapter_questions(chapter_id, sort_order);

CREATE TABLE IF NOT EXISTS public.user_book_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  book_id uuid NOT NULL REFERENCES public.sat_books(id) ON DELETE CASCADE,
  chapter_id uuid NOT NULL REFERENCES public.sat_book_chapters(id) ON DELETE CASCADE,
  is_completed boolean NOT NULL DEFAULT false,
  drill_score integer NOT NULL DEFAULT 0 CHECK (drill_score >= 0),
  drill_total integer NOT NULL DEFAULT 0 CHECK (drill_total >= 0 AND drill_score <= drill_total),
  last_read_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, chapter_id)
);
CREATE INDEX IF NOT EXISTS idx_user_book_progress_user ON public.user_book_progress(user_id, book_id);

-- True when the signed-in user may read paid chapters: Pro, Max, a teacher's class, teachers and admins.
CREATE OR REPLACE FUNCTION private.has_book_access()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT auth.uid() IS NOT NULL
    AND COALESCE(public.get_student_access_status(auth.uid()) ->> 'tier', 'free') IN ('pro', 'max')
$$;
REVOKE ALL ON FUNCTION private.has_book_access() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.has_book_access() TO authenticated;

ALTER TABLE public.sat_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sat_book_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sat_book_chapter_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sat_book_chapter_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_book_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS sat_books_read ON public.sat_books;
CREATE POLICY sat_books_read ON public.sat_books FOR SELECT TO authenticated USING (is_published);

DROP POLICY IF EXISTS sat_book_chapters_read ON public.sat_book_chapters;
CREATE POLICY sat_book_chapters_read ON public.sat_book_chapters FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sat_books b WHERE b.id = book_id AND b.is_published));

DROP POLICY IF EXISTS sat_book_content_read ON public.sat_book_chapter_content;
CREATE POLICY sat_book_content_read ON public.sat_book_chapter_content FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id
    WHERE c.id = chapter_id AND b.is_published AND (c.is_free_preview OR (SELECT private.has_book_access()))
  ));

DROP POLICY IF EXISTS sat_book_questions_read ON public.sat_book_chapter_questions;
CREATE POLICY sat_book_questions_read ON public.sat_book_chapter_questions FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.sat_book_chapters c JOIN public.sat_books b ON b.id = c.book_id
    WHERE c.id = chapter_id AND b.is_published AND (c.is_free_preview OR (SELECT private.has_book_access()))
  ));

DROP POLICY IF EXISTS user_book_progress_own ON public.user_book_progress;
CREATE POLICY user_book_progress_own ON public.user_book_progress FOR SELECT TO authenticated
  USING (user_id = auth.uid());

REVOKE ALL ON public.sat_books, public.sat_book_chapters, public.sat_book_chapter_content,
  public.sat_book_chapter_questions, public.user_book_progress FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.sat_books, public.sat_book_chapters, public.sat_book_chapter_content,
  public.sat_book_chapter_questions, public.user_book_progress FROM authenticated;
GRANT SELECT ON public.sat_books, public.sat_book_chapters, public.sat_book_chapter_content,
  public.sat_book_chapter_questions, public.user_book_progress TO authenticated;

-- Saves reading progress. A drill score only counts for a chapter the user may open.
CREATE OR REPLACE FUNCTION public.save_book_progress(
  p_chapter_id uuid, p_completed boolean, p_drill_score integer DEFAULT NULL, p_drill_total integer DEFAULT NULL
)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
  c public.sat_book_chapters;
  v_total integer;
  v_was_done boolean;
BEGIN
  IF v_uid IS NULL OR NOT private.has_role('student') THEN
    RAISE EXCEPTION 'Student authentication required' USING errcode = '42501';
  END IF;
  SELECT * INTO c FROM public.sat_book_chapters WHERE id = p_chapter_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Chapter not found' USING errcode = 'P0002'; END IF;
  IF NOT c.is_free_preview AND NOT private.has_book_access() THEN
    RAISE EXCEPTION 'PRO_ACCESS_REQUIRED' USING errcode = '42501';
  END IF;
  SELECT count(*)::int INTO v_total FROM public.sat_book_chapter_questions WHERE chapter_id = c.id;
  SELECT is_completed INTO v_was_done FROM public.user_book_progress WHERE user_id = v_uid AND chapter_id = c.id;

  INSERT INTO public.user_book_progress (user_id, book_id, chapter_id, is_completed, drill_score, drill_total, last_read_at)
  VALUES (
    v_uid, c.book_id, c.id, COALESCE(p_completed, false),
    LEAST(GREATEST(COALESCE(p_drill_score, 0), 0), LEAST(GREATEST(COALESCE(p_drill_total, 0), 0), v_total)),
    LEAST(GREATEST(COALESCE(p_drill_total, 0), 0), v_total), now()
  )
  ON CONFLICT (user_id, chapter_id) DO UPDATE SET
    is_completed = public.user_book_progress.is_completed OR EXCLUDED.is_completed,
    drill_score = CASE WHEN p_drill_total IS NULL THEN public.user_book_progress.drill_score ELSE EXCLUDED.drill_score END,
    drill_total = CASE WHEN p_drill_total IS NULL THEN public.user_book_progress.drill_total ELSE EXCLUDED.drill_total END,
    last_read_at = now();

  IF COALESCE(p_completed, false) AND NOT COALESCE(v_was_done, false) THEN
    UPDATE public.profiles SET xp = xp + 40 WHERE id = v_uid;
    RETURN jsonb_build_object('first_completion', true, 'xp_awarded', 40);
  END IF;
  RETURN jsonb_build_object('first_completion', false, 'xp_awarded', 0);
END $$;
REVOKE ALL ON FUNCTION public.save_book_progress(uuid, boolean, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_book_progress(uuid, boolean, integer, integer) TO authenticated;

-- Lexicon words also join the shared SAT vocabulary list used by /vocab and /saved-words.
ALTER TABLE public.vocabulary_bank DROP CONSTRAINT IF EXISTS vocabulary_bank_source_tag_check;
ALTER TABLE public.vocabulary_bank ADD CONSTRAINT vocabulary_bank_source_tag_check
  CHECK (source_tag IN ('user_650', 'sat_core_high', 'sat_rare_elite', 'ielts_collins_20', 'orbis_lexicon'));
