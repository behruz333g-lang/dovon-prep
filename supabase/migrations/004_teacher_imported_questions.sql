-- Add teacher authorship tracking & safe RLS for custom imported questions.
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_questions_created_by
  ON public.questions(created_by)
  WHERE created_by IS NOT NULL;

GRANT SELECT(created_by) ON public.questions TO authenticated;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_teacher_insert'
  ) THEN
    CREATE POLICY questions_teacher_insert ON public.questions
      FOR INSERT TO authenticated
      WITH CHECK (
        created_by = (SELECT auth.uid())
        AND private.has_role('teacher')
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_teacher_update'
  ) THEN
    CREATE POLICY questions_teacher_update ON public.questions
      FOR UPDATE TO authenticated
      USING (
        created_by = (SELECT auth.uid())
        AND private.has_role('teacher')
      )
      WITH CHECK (
        created_by = (SELECT auth.uid())
        AND private.has_role('teacher')
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'questions' AND policyname = 'questions_teacher_delete'
  ) THEN
    CREATE POLICY questions_teacher_delete ON public.questions
      FOR DELETE TO authenticated
      USING (
        created_by = (SELECT auth.uid())
        AND private.has_role('teacher')
      );
  END IF;
END $$;
