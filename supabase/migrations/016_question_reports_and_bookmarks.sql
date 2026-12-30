-- ============================================================================
-- Migration 016: Question Issue Reports & Persistent Question Bookmarks
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.question_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  question_id UUID NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('wrong_answer', 'typo', 'formatting', 'missing_image', 'other')),
  details TEXT NOT NULL DEFAULT '' CHECK (char_length(details) <= 2000),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_question_reports_status_created
  ON public.question_reports (status, created_at DESC);

ALTER TABLE public.question_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS question_reports_insert_own ON public.question_reports;
CREATE POLICY question_reports_insert_own ON public.question_reports
  FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS question_reports_select_own_or_admin ON public.question_reports;
CREATE POLICY question_reports_select_own_or_admin ON public.question_reports
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

DROP POLICY IF EXISTS question_reports_admin_update ON public.question_reports;
CREATE POLICY question_reports_admin_update ON public.question_reports
  FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE TABLE IF NOT EXISTS public.question_bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  question_id UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, exam_type, question_id)
);

CREATE INDEX IF NOT EXISTS idx_question_bookmarks_user_exam
  ON public.question_bookmarks (user_id, exam_type);

ALTER TABLE public.question_bookmarks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS question_bookmarks_manage_own ON public.question_bookmarks;
CREATE POLICY question_bookmarks_manage_own ON public.question_bookmarks
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());
