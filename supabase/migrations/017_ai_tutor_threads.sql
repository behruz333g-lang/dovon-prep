-- ============================================================================
-- Migration 017: Persistent AI Tutor Chat Threads & Messages
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.ai_tutor_threads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL DEFAULT 'sat' CHECK (exam_type IN ('sat', 'ielts', 'multilevel')),
  title TEXT NOT NULL,
  preview_text TEXT NOT NULL DEFAULT '',
  source_question_id UUID NULL,
  source_label TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ai_tutor_threads_user_updated
  ON public.ai_tutor_threads (user_id, updated_at DESC);

ALTER TABLE public.ai_tutor_threads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS ai_tutor_threads_manage_own ON public.ai_tutor_threads;
CREATE POLICY ai_tutor_threads_manage_own ON public.ai_tutor_threads
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TABLE IF NOT EXISTS public.ai_tutor_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id UUID NOT NULL REFERENCES public.ai_tutor_threads(id) ON DELETE CASCADE,
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'standard' CHECK (mode IN ('standard', 'deep', 'socratic')),
  has_image BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ai_tutor_messages_thread_created
  ON public.ai_tutor_messages (thread_id, created_at ASC);

ALTER TABLE public.ai_tutor_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS ai_tutor_messages_select_own ON public.ai_tutor_messages;
CREATE POLICY ai_tutor_messages_select_own ON public.ai_tutor_messages
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS ai_tutor_messages_insert_own ON public.ai_tutor_messages;
CREATE POLICY ai_tutor_messages_insert_own ON public.ai_tutor_messages
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.ai_tutor_threads t
      WHERE t.id = thread_id AND t.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS ai_tutor_messages_delete_own ON public.ai_tutor_messages;
CREATE POLICY ai_tutor_messages_delete_own ON public.ai_tutor_messages
  FOR DELETE TO authenticated
  USING (user_id = auth.uid());
