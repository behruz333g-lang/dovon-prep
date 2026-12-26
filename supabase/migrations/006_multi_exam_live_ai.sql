-- Phase 1: 3-Exam SaaS (SAT + IELTS + Multilevel/CEFR) + Unified Teacher LMS + Live Battle + AI Writing
-- Clean, idempotent migration preserving all existing 001-005 SAT tables, policies, and RPCs.

-- ============================================================================
-- 1. ALTER EXISTING TABLES
-- ============================================================================

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS active_exam text NOT NULL DEFAULT 'sat',
  ADD COLUMN IF NOT EXISTS target_ielts_band numeric(2,1) NOT NULL DEFAULT 7.5,
  ADD COLUMN IF NOT EXISTS target_multilevel_score integer NOT NULL DEFAULT 65;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'profiles_active_exam_check') THEN
    ALTER TABLE public.profiles ADD CONSTRAINT profiles_active_exam_check CHECK (active_exam IN ('sat','ielts','multilevel'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'profiles_target_ielts_band_check') THEN
    ALTER TABLE public.profiles ADD CONSTRAINT profiles_target_ielts_band_check CHECK (target_ielts_band BETWEEN 1.0 AND 9.0);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'profiles_target_multilevel_score_check') THEN
    ALTER TABLE public.profiles ADD CONSTRAINT profiles_target_multilevel_score_check CHECK (target_multilevel_score BETWEEN 0 AND 75);
  END IF;
END $$;

GRANT UPDATE(
  full_name, username, avatar_url, bio, country, target_score,
  active_exam, target_ielts_band, target_multilevel_score
) ON public.profiles TO authenticated;

ALTER TABLE public.classes
  ADD COLUMN IF NOT EXISTS exam_type text NOT NULL DEFAULT 'sat';

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'classes_exam_type_check') THEN
    ALTER TABLE public.classes ADD CONSTRAINT classes_exam_type_check CHECK (exam_type IN ('sat','ielts','multilevel'));
  END IF;
END $$;

GRANT INSERT(teacher_id, name, description, is_active, exam_type) ON public.classes TO authenticated;
GRANT UPDATE(name, description, is_active, exam_type) ON public.classes TO authenticated;

ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS exam_type text NOT NULL DEFAULT 'sat';

DO $$
DECLARE c record;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'lessons_exam_type_check') THEN
    ALTER TABLE public.lessons ADD CONSTRAINT lessons_exam_type_check CHECK (exam_type IN ('sat','ielts','multilevel'));
  END IF;
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.lessons'::regclass
      AND contype = 'c'
      AND (pg_get_constraintdef(oid) LIKE '%section%' OR pg_get_constraintdef(oid) LIKE '%domain%')
  LOOP
    EXECUTE format('ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'lessons_section_multi_check') THEN
    ALTER TABLE public.lessons ADD CONSTRAINT lessons_section_multi_check
      CHECK (section IN ('reading_writing','math','listening','reading','writing','speaking'));
  END IF;
END $$;

-- ============================================================================
-- 2. NEW MULTI-EXAM TABLES & RLS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.exam_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL CHECK (exam_type IN ('ielts','multilevel')),
  skill text NOT NULL CHECK (skill IN ('listening','reading')),
  part_number integer NOT NULL CHECK (part_number BETWEEN 1 AND 6),
  question_type text NOT NULL CHECK (question_type IN ('mcq','tfng','gap_fill','matching')),
  passage_or_transcript text NOT NULL,
  audio_url text,
  question_text text NOT NULL,
  options_json jsonb,
  correct_answer text NOT NULL,
  explanation text NOT NULL,
  difficulty text NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy','medium','hard')),
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exam_questions_filter
  ON public.exam_questions(exam_type, skill, part_number, difficulty);
CREATE INDEX IF NOT EXISTS idx_exam_questions_created_by
  ON public.exam_questions(created_by) WHERE created_by IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.writing_prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL CHECK (exam_type IN ('ielts','multilevel')),
  task_type text NOT NULL CHECK (task_type IN ('ielts_t1','ielts_t2','ml_t1_1','ml_t1_2','ml_t2')),
  title text NOT NULL,
  prompt_text text NOT NULL,
  visual_data_json jsonb,
  min_words integer NOT NULL CHECK (min_words > 0),
  sample_answer text NOT NULL,
  rubric_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.speaking_prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL CHECK (exam_type IN ('ielts','multilevel')),
  part_label text NOT NULL,
  topic text NOT NULL,
  cue_card_bullets_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  prep_sec integer NOT NULL DEFAULT 60 CHECK (prep_sec >= 0),
  speak_sec integer NOT NULL DEFAULT 120 CHECK (speak_sec > 0),
  sample_answer text NOT NULL,
  follow_up_questions_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.multi_exam_mocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_type text NOT NULL CHECK (exam_type IN ('ielts','multilevel')),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  listening_question_ids uuid[] NOT NULL DEFAULT '{}',
  reading_question_ids uuid[] NOT NULL DEFAULT '{}',
  writing_prompt_ids uuid[] NOT NULL DEFAULT '{}',
  speaking_prompt_ids uuid[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.multi_exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  mock_id uuid NOT NULL REFERENCES public.multi_exam_mocks(id) ON DELETE CASCADE,
  exam_type text NOT NULL CHECK (exam_type IN ('ielts','multilevel')),
  listening_score numeric(4,1),
  reading_score numeric(4,1),
  writing_score numeric(4,1),
  speaking_score numeric(4,1),
  overall_score numeric(4,1),
  cefr_level text,
  progress_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','completed')),
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_multi_exam_attempts_user
  ON public.multi_exam_attempts(user_id, exam_type, started_at DESC);

-- Extend assignments with multi-exam columns now that writing_prompts / speaking_prompts exist
ALTER TABLE public.assignments
  ADD COLUMN IF NOT EXISTS exam_type text NOT NULL DEFAULT 'sat',
  ADD COLUMN IF NOT EXISTS exam_question_ids uuid[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS writing_prompt_id uuid REFERENCES public.writing_prompts(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS speaking_prompt_id uuid REFERENCES public.speaking_prompts(id) ON DELETE SET NULL;

ALTER TABLE public.assignments ALTER COLUMN question_ids SET DEFAULT '{}'::uuid[];

DO $$
DECLARE c record;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'assignments_exam_type_check') THEN
    ALTER TABLE public.assignments ADD CONSTRAINT assignments_exam_type_check CHECK (exam_type IN ('sat','ielts','multilevel'));
  END IF;
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.assignments'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%cardinality(question_ids)%'
  LOOP
    EXECUTE format('ALTER TABLE public.assignments DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'assignments_has_content_check') THEN
    ALTER TABLE public.assignments ADD CONSTRAINT assignments_has_content_check
      CHECK (
        cardinality(question_ids) > 0
        OR cardinality(exam_question_ids) > 0
        OR writing_prompt_id IS NOT NULL
        OR speaking_prompt_id IS NOT NULL
      );
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.exam_user_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_question_id uuid NOT NULL REFERENCES public.exam_questions(id) ON DELETE CASCADE,
  assignment_id uuid REFERENCES public.assignments(id) ON DELETE CASCADE,
  multi_exam_attempt_id uuid REFERENCES public.multi_exam_attempts(id) ON DELETE CASCADE,
  submitted_answer text NOT NULL DEFAULT '',
  is_correct boolean NOT NULL DEFAULT false,
  time_spent_sec integer NOT NULL DEFAULT 0 CHECK (time_spent_sec BETWEEN 0 AND 86400),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (assignment_id IS NULL OR multi_exam_attempt_id IS NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS unique_exam_assignment_answer
  ON public.exam_user_answers(user_id, assignment_id, exam_question_id)
  WHERE assignment_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS unique_exam_mock_answer
  ON public.exam_user_answers(user_id, multi_exam_attempt_id, exam_question_id)
  WHERE multi_exam_attempt_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_exam_user_answers_user_q
  ON public.exam_user_answers(user_id, exam_question_id);

CREATE TABLE IF NOT EXISTS public.writing_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  prompt_id uuid NOT NULL REFERENCES public.writing_prompts(id) ON DELETE CASCADE,
  assignment_id uuid REFERENCES public.assignments(id) ON DELETE CASCADE,
  essay_text text NOT NULL CHECK (char_length(essay_text) BETWEEN 1 AND 25000),
  word_count integer NOT NULL DEFAULT 0 CHECK (word_count >= 0),
  time_spent_sec integer NOT NULL DEFAULT 0 CHECK (time_spent_sec >= 0),
  ai_score numeric(4,1),
  ai_cefr_level text,
  ai_feedback_json jsonb,
  teacher_score numeric(4,1),
  teacher_feedback text,
  rubric_scores_json jsonb,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','ai_graded','teacher_graded')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_writing_submissions_user
  ON public.writing_submissions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_writing_submissions_status
  ON public.writing_submissions(status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.speaking_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  prompt_id uuid NOT NULL REFERENCES public.speaking_prompts(id) ON DELETE CASCADE,
  assignment_id uuid REFERENCES public.assignments(id) ON DELETE CASCADE,
  audio_url text,
  notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 10000),
  self_score numeric(4,1),
  teacher_score numeric(4,1),
  teacher_feedback text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_speaking_attempts_user
  ON public.speaking_attempts(user_id, created_at DESC);

-- Extend live_sessions & class_messages
ALTER TABLE public.live_sessions
  ADD COLUMN IF NOT EXISTS exam_type text NOT NULL DEFAULT 'sat',
  ADD COLUMN IF NOT EXISTS question_source text NOT NULL DEFAULT 'sat_questions';

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'live_sessions_exam_type_check') THEN
    ALTER TABLE public.live_sessions ADD CONSTRAINT live_sessions_exam_type_check CHECK (exam_type IN ('sat','ielts','multilevel'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'live_sessions_question_source_check') THEN
    ALTER TABLE public.live_sessions ADD CONSTRAINT live_sessions_question_source_check CHECK (question_source IN ('sat_questions','exam_questions'));
  END IF;
END $$;

GRANT INSERT(host_id, class_id, question_ids, seconds_per_question, exam_type, question_source) ON public.live_sessions TO authenticated;

ALTER TABLE public.class_messages
  ADD COLUMN IF NOT EXISTS shared_exam_question_id uuid REFERENCES public.exam_questions(id) ON DELETE CASCADE;

DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'public.class_messages'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%shared_question_id%'
  LOOP
    EXECUTE format('ALTER TABLE public.class_messages DROP CONSTRAINT IF EXISTS %I', c.conname);
  END LOOP;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'class_messages_content_or_media_check') THEN
    ALTER TABLE public.class_messages ADD CONSTRAINT class_messages_content_or_media_check
      CHECK (
        char_length(trim(content)) > 0
        OR image_url IS NOT NULL
        OR shared_question_id IS NOT NULL
        OR shared_exam_question_id IS NOT NULL
      );
  END IF;
END $$;

GRANT INSERT(class_id, sender_id, recipient_id, content, image_url, shared_question_id, shared_exam_question_id)
  ON public.class_messages TO authenticated;

-- ============================================================================
-- 3. RLS & GRANTS FOR ALL NEW TABLES
-- ============================================================================

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'exam_questions','exam_user_answers','writing_prompts','writing_submissions',
    'speaking_prompts','speaking_attempts','multi_exam_mocks','multi_exam_attempts'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
  END LOOP;
END $$;

-- exam_questions: NEVER expose correct_answer / explanation in direct SELECT
GRANT SELECT(id, exam_type, skill, part_number, question_type, passage_or_transcript, audio_url, question_text, options_json, difficulty, created_by, created_at)
  ON public.exam_questions TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.exam_questions TO authenticated;

DROP POLICY IF EXISTS exam_questions_read ON public.exam_questions;
CREATE POLICY exam_questions_read ON public.exam_questions FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS exam_questions_admin ON public.exam_questions;
CREATE POLICY exam_questions_admin ON public.exam_questions FOR ALL TO authenticated
  USING (private.is_admin()) WITH CHECK (private.is_admin());
DROP POLICY IF EXISTS exam_questions_teacher_insert ON public.exam_questions;
CREATE POLICY exam_questions_teacher_insert ON public.exam_questions FOR INSERT TO authenticated
  WITH CHECK (created_by = (SELECT auth.uid()) AND private.has_role('teacher'));
DROP POLICY IF EXISTS exam_questions_teacher_update ON public.exam_questions;
CREATE POLICY exam_questions_teacher_update ON public.exam_questions FOR UPDATE TO authenticated
  USING (created_by = (SELECT auth.uid()) AND private.has_role('teacher'))
  WITH CHECK (created_by = (SELECT auth.uid()) AND private.has_role('teacher'));
DROP POLICY IF EXISTS exam_questions_teacher_delete ON public.exam_questions;
CREATE POLICY exam_questions_teacher_delete ON public.exam_questions FOR DELETE TO authenticated
  USING (created_by = (SELECT auth.uid()) AND private.has_role('teacher'));

-- writing_prompts, speaking_prompts, multi_exam_mocks: public content read, admin write
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['writing_prompts','speaking_prompts','multi_exam_mocks'] LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated', t);
    EXECUTE format('DROP POLICY IF EXISTS content_read ON public.%I', t);
    EXECUTE format('CREATE POLICY content_read ON public.%I FOR SELECT TO authenticated USING (true)', t);
    EXECUTE format('DROP POLICY IF EXISTS content_admin ON public.%I', t);
    EXECUTE format('CREATE POLICY content_admin ON public.%I FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin())', t);
  END LOOP;
END $$;

-- exam_user_answers
GRANT SELECT ON public.exam_user_answers TO authenticated;
GRANT INSERT(user_id, exam_question_id, assignment_id, multi_exam_attempt_id, submitted_answer, time_spent_sec)
  ON public.exam_user_answers TO authenticated;

DROP POLICY IF EXISTS exam_answer_read ON public.exam_user_answers;
CREATE POLICY exam_answer_read ON public.exam_user_answers FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.teaches(user_id) OR private.is_admin());
DROP POLICY IF EXISTS exam_answer_insert ON public.exam_user_answers;
CREATE POLICY exam_answer_insert ON public.exam_user_answers FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.has_role('student'));

-- writing_submissions
GRANT SELECT ON public.writing_submissions TO authenticated;
GRANT INSERT(user_id, prompt_id, assignment_id, essay_text, word_count, time_spent_sec)
  ON public.writing_submissions TO authenticated;
GRANT UPDATE(teacher_score, teacher_feedback, rubric_scores_json, status, ai_score, ai_cefr_level, ai_feedback_json)
  ON public.writing_submissions TO authenticated;

DROP POLICY IF EXISTS writing_sub_read ON public.writing_submissions;
CREATE POLICY writing_sub_read ON public.writing_submissions FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  );
DROP POLICY IF EXISTS writing_sub_insert ON public.writing_submissions;
CREATE POLICY writing_sub_insert ON public.writing_submissions FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.has_role('student'));
DROP POLICY IF EXISTS writing_sub_update ON public.writing_submissions;
CREATE POLICY writing_sub_update ON public.writing_submissions FOR UPDATE TO authenticated
  USING (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  )
  WITH CHECK (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  );

-- speaking_attempts
GRANT SELECT ON public.speaking_attempts TO authenticated;
GRANT INSERT(user_id, prompt_id, assignment_id, audio_url, notes, self_score)
  ON public.speaking_attempts TO authenticated;
GRANT UPDATE(teacher_score, teacher_feedback, notes, self_score)
  ON public.speaking_attempts TO authenticated;

DROP POLICY IF EXISTS speaking_read ON public.speaking_attempts;
CREATE POLICY speaking_read ON public.speaking_attempts FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  );
DROP POLICY IF EXISTS speaking_insert ON public.speaking_attempts;
CREATE POLICY speaking_insert ON public.speaking_attempts FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.has_role('student'));
DROP POLICY IF EXISTS speaking_update ON public.speaking_attempts;
CREATE POLICY speaking_update ON public.speaking_attempts FOR UPDATE TO authenticated
  USING (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  )
  WITH CHECK (
    user_id = auth.uid()
    OR private.teaches(user_id)
    OR (assignment_id IS NOT NULL AND private.owns_assignment(assignment_id))
    OR private.is_admin()
  );

-- multi_exam_attempts
GRANT SELECT ON public.multi_exam_attempts TO authenticated;
GRANT INSERT(user_id, mock_id, exam_type) ON public.multi_exam_attempts TO authenticated;
GRANT UPDATE(progress_json) ON public.multi_exam_attempts TO authenticated;

DROP POLICY IF EXISTS multi_attempt_read ON public.multi_exam_attempts;
CREATE POLICY multi_attempt_read ON public.multi_exam_attempts FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.teaches(user_id) OR private.is_admin());
DROP POLICY IF EXISTS multi_attempt_insert ON public.multi_exam_attempts;
CREATE POLICY multi_attempt_insert ON public.multi_exam_attempts FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND private.has_role('student'));
DROP POLICY IF EXISTS multi_attempt_update_progress ON public.multi_exam_attempts;
CREATE POLICY multi_attempt_update_progress ON public.multi_exam_attempts FOR UPDATE TO authenticated
  USING (user_id = auth.uid() AND status = 'in_progress')
  WITH CHECK (user_id = auth.uid() AND status = 'in_progress');

-- Speaking audio bucket
INSERT INTO storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'speaking-audio',
  'speaking-audio',
  false,
  15728640,
  array['audio/webm','audio/mp4','audio/ogg','audio/mpeg','audio/wav']
)
ON CONFLICT (id) DO UPDATE
  SET public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

DROP POLICY IF EXISTS speaking_audio_read ON storage.objects;
CREATE POLICY speaking_audio_read ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'speaking-audio'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR private.teaches(((storage.foldername(name))[1])::uuid)
      OR private.is_admin()
    )
  );
DROP POLICY IF EXISTS speaking_audio_insert ON storage.objects;
CREATE POLICY speaking_audio_insert ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'speaking-audio'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
DROP POLICY IF EXISTS speaking_audio_delete ON storage.objects;
CREATE POLICY speaking_audio_delete ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'speaking-audio'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- ============================================================================
-- 4. TRIGGERS & SECURITY DEFINER RPCs
-- ============================================================================

-- Upgrade question array validator to support multi-exam assignments & live sessions
CREATE OR REPLACE FUNCTION private.validate_question_arrays()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  ids uuid[];
  rw uuid[];
  math uuid[];
BEGIN
  IF tg_table_name = 'mock_exams' THEN
    rw := new.rw_m1_ids || new.rw_m2_easy_ids || new.rw_m2_hard_ids;
    math := new.math_m1_ids || new.math_m2_easy_ids || new.math_m2_hard_ids;
    ids := rw || math;
    IF least(
      cardinality(new.rw_m1_ids), cardinality(new.rw_m2_easy_ids), cardinality(new.rw_m2_hard_ids),
      cardinality(new.math_m1_ids), cardinality(new.math_m2_easy_ids), cardinality(new.math_m2_hard_ids)
    ) < 1 THEN
      RAISE EXCEPTION 'Every mock module needs questions';
    END IF;
    IF EXISTS (SELECT 1 FROM public.questions WHERE id = ANY(rw) AND section <> 'reading_writing')
       OR EXISTS (SELECT 1 FROM public.questions WHERE id = ANY(math) AND section <> 'math') THEN
      RAISE EXCEPTION 'Question section does not match module';
    END IF;
    IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
      RAISE EXCEPTION 'Duplicate or null question ID';
    END IF;
    IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
      RAISE EXCEPTION 'Unknown question ID';
    END IF;
  ELSIF tg_table_name = 'assignments' THEN
    IF COALESCE(new.exam_type, 'sat') = 'sat' THEN
      ids := new.question_ids;
      IF cardinality(ids) < 1 THEN
        RAISE EXCEPTION 'SAT assignments require at least 1 question';
      END IF;
      IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
        RAISE EXCEPTION 'Duplicate or null question ID';
      END IF;
      IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown SAT question ID';
      END IF;
    ELSE
      ids := COALESCE(new.exam_question_ids, '{}'::uuid[]);
      IF cardinality(ids) > 0 THEN
        IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
          RAISE EXCEPTION 'Duplicate or null exam question ID';
        END IF;
        IF cardinality(ids) <> (SELECT count(*) FROM public.exam_questions WHERE id = ANY(ids)) THEN
          RAISE EXCEPTION 'Unknown exam question ID';
        END IF;
      END IF;
      IF cardinality(ids) = 0 AND new.writing_prompt_id IS NULL AND new.speaking_prompt_id IS NULL THEN
        RAISE EXCEPTION 'Assignment must include questions or a writing/speaking prompt';
      END IF;
    END IF;
  ELSIF tg_table_name = 'live_sessions' THEN
    ids := new.question_ids;
    IF cardinality(ids) <> (SELECT count(DISTINCT x) FROM unnest(ids) x) THEN
      RAISE EXCEPTION 'Duplicate or null question ID';
    END IF;
    IF COALESCE(new.question_source, 'sat_questions') = 'exam_questions' THEN
      IF cardinality(ids) <> (SELECT count(*) FROM public.exam_questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown exam question ID for live session';
      END IF;
    ELSE
      IF cardinality(ids) <> (SELECT count(*) FROM public.questions WHERE id = ANY(ids)) THEN
        RAISE EXCEPTION 'Unknown SAT question ID for live session';
      END IF;
    END IF;
  END IF;
  RETURN new;
END $$;

-- Server-side grading trigger for IELTS & Multilevel answers
CREATE OR REPLACE FUNCTION private.grade_exam_user_answer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  q public.exam_questions;
  a public.assignments;
  att public.multi_exam_attempts;
  sub public.assignment_submissions;
  norm_sub text;
  norm_key text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = new.user_id AND role = 'student') THEN
    RAISE EXCEPTION 'Student required' USING errcode = '42501';
  END IF;

  SELECT * INTO STRICT q FROM public.exam_questions WHERE id = new.exam_question_id;
  norm_sub := lower(regexp_replace(trim(COALESCE(new.submitted_answer, '')), '\s+', ' ', 'g'));
  norm_key := lower(regexp_replace(trim(q.correct_answer), '\s+', ' ', 'g'));

  new.is_correct := (norm_sub <> '' AND norm_sub = norm_key);
  new.created_at := now();

  IF new.assignment_id IS NOT NULL THEN
    SELECT * INTO STRICT a FROM public.assignments WHERE id = new.assignment_id;
    IF NOT EXISTS (SELECT 1 FROM public.class_members WHERE class_id = a.class_id AND student_id = new.user_id) THEN
      RAISE EXCEPTION 'Not enrolled in this assignment' USING errcode = '42501';
    END IF;
    IF NOT new.exam_question_id = ANY(a.exam_question_ids) THEN
      RAISE EXCEPTION 'Question is not in assignment' USING errcode = '42501';
    END IF;
    IF a.deadline IS NOT NULL AND a.deadline < now() THEN
      RAISE EXCEPTION 'Assignment deadline passed';
    END IF;
    INSERT INTO public.assignment_submissions(assignment_id, student_id)
      VALUES (a.id, new.user_id) ON CONFLICT DO NOTHING;
    SELECT * INTO sub FROM public.assignment_submissions
      WHERE assignment_id = a.id AND student_id = new.user_id FOR UPDATE;
    IF sub.status = 'completed' THEN
      RAISE EXCEPTION 'Assignment already submitted';
    END IF;
  ELSIF new.multi_exam_attempt_id IS NOT NULL THEN
    SELECT * INTO STRICT att FROM public.multi_exam_attempts WHERE id = new.multi_exam_attempt_id FOR UPDATE;
    IF att.user_id <> new.user_id OR att.status <> 'in_progress' THEN
      RAISE EXCEPTION 'Invalid multi-exam attempt' USING errcode = '42501';
    END IF;
  END IF;

  RETURN new;
END $$;

DROP TRIGGER IF EXISTS grade_exam_user_answer ON public.exam_user_answers;
CREATE TRIGGER grade_exam_user_answer
  BEFORE INSERT ON public.exam_user_answers
  FOR EACH ROW EXECUTE FUNCTION private.grade_exam_user_answer();

-- Update streak & XP when student answers exam_questions too
CREATE OR REPLACE FUNCTION public.update_exam_student_streak()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  p public.profiles;
  award integer := 0;
BEGIN
  SELECT * INTO STRICT p FROM public.profiles WHERE id = new.user_id FOR UPDATE;
  IF new.is_correct AND NOT EXISTS (
    SELECT 1 FROM public.exam_user_answers
    WHERE user_id = new.user_id
      AND exam_question_id = new.exam_question_id
      AND is_correct
      AND id <> new.id
  ) THEN
    award := 10;
  END IF;

  UPDATE public.profiles
  SET xp = xp + award,
      streak_days = CASE
        WHEN last_active_date = today THEN streak_days
        WHEN last_active_date = today - 1 THEN streak_days + 1
        ELSE 1
      END,
      last_active_date = today
  WHERE id = new.user_id;

  RETURN new;
END $$;

DROP TRIGGER IF EXISTS update_exam_student_streak ON public.exam_user_answers;
CREATE TRIGGER update_exam_student_streak
  AFTER INSERT ON public.exam_user_answers
  FOR EACH ROW EXECUTE FUNCTION public.update_exam_student_streak();

-- Update onboarding RPC (backward-compatible defaults)
CREATE OR REPLACE FUNCTION public.complete_onboarding(
  p_role text,
  p_username text,
  p_full_name text,
  p_country text DEFAULT NULL,
  p_bio text DEFAULT '',
  p_target_score integer DEFAULT 1200,
  p_active_exam text DEFAULT 'sat',
  p_target_ielts_band numeric DEFAULT 7.5,
  p_target_multilevel_score integer DEFAULT 65
)
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE p public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Authentication required' USING errcode='42501'; END IF;
  IF p_role NOT IN ('student','teacher') OR p_role IS NULL THEN RAISE EXCEPTION 'Choose student or teacher' USING errcode='22023'; END IF;
  IF p_active_exam NOT IN ('sat','ielts','multilevel') THEN RAISE EXCEPTION 'Invalid exam track' USING errcode='22023'; END IF;

  SELECT * INTO p FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
  IF NOT FOUND OR p.role IS NOT NULL OR p.onboarding_completed_at IS NOT NULL THEN
    RAISE EXCEPTION 'Onboarding already completed' USING errcode='42501';
  END IF;

  UPDATE public.profiles
  SET role = p_role,
      username = lower(trim(p_username)),
      full_name = trim(p_full_name),
      country = p_country,
      bio = COALESCE(p_bio, ''),
      target_score = LEAST(1600, GREATEST(800, (ROUND(COALESCE(p_target_score, 1200) / 10.0) * 10)::integer)),
      active_exam = p_active_exam,
      target_ielts_band = LEAST(9.0, GREATEST(1.0, ROUND(COALESCE(p_target_ielts_band, 7.5) * 2) / 2.0)),
      target_multilevel_score = LEAST(75, GREATEST(0, COALESCE(p_target_multilevel_score, 65))),
      onboarding_completed_at = now()
  WHERE id = auth.uid()
  RETURNING * INTO p;

  IF p_role = 'teacher' THEN
    INSERT INTO public.subscriptions(teacher_id, plan_name, max_students, status, expires_at)
    VALUES (auth.uid(), 'trial', 10, 'active', now() + interval '7 days')
    ON CONFLICT (teacher_id) DO NOTHING;
  END IF;

  RETURN p;
END $$;

REVOKE ALL ON FUNCTION public.complete_onboarding(text,text,text,text,text,integer,text,numeric,integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_onboarding(text,text,text,text,text,integer,text,numeric,integer) TO authenticated;

-- Global active exam persistence RPC
CREATE OR REPLACE FUNCTION public.set_active_exam(p_exam text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;
  IF p_exam NOT IN ('sat','ielts','multilevel') THEN
    RAISE EXCEPTION 'Invalid exam track' USING errcode = '22023';
  END IF;
  UPDATE public.profiles SET active_exam = p_exam WHERE id = auth.uid();
END $$;

REVOKE ALL ON FUNCTION public.set_active_exam(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_active_exam(text) TO authenticated;

-- Submit single IELTS/Multilevel practice answer & reveal explanation
CREATE OR REPLACE FUNCTION public.submit_exam_practice_answer(
  p_exam_question_id uuid,
  p_answer text,
  p_time_spent_sec integer DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_is_correct boolean;
  v_correct text;
  v_explanation text;
BEGIN
  IF v_uid IS NULL OR NOT private.has_role('student') THEN
    RAISE EXCEPTION 'Student authentication required' USING errcode = '42501';
  END IF;

  INSERT INTO public.exam_user_answers (user_id, exam_question_id, submitted_answer, time_spent_sec)
  VALUES (
    v_uid,
    p_exam_question_id,
    COALESCE(trim(p_answer), ''),
    LEAST(86400, GREATEST(0, COALESCE(p_time_spent_sec, 0)))
  )
  RETURNING is_correct INTO v_is_correct;

  SELECT correct_answer, explanation
    INTO STRICT v_correct, v_explanation
    FROM public.exam_questions
    WHERE id = p_exam_question_id;

  RETURN jsonb_build_object(
    'is_correct', v_is_correct,
    'correct_answer', v_correct,
    'explanation', v_explanation
  );
END $$;

REVOKE ALL ON FUNCTION public.submit_exam_practice_answer(uuid, text, integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_exam_practice_answer(uuid, text, integer) TO authenticated;

-- Submit IELTS/Multilevel Reading/Listening assignment
CREATE OR REPLACE FUNCTION public.submit_exam_assignment(p_assignment_id uuid)
RETURNS public.assignment_submissions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  a public.assignments;
  s public.assignment_submissions;
  n integer;
  correct integer;
  duration integer;
BEGIN
  IF NOT private.has_role('student') THEN
    RAISE EXCEPTION 'Student required' USING errcode = '42501';
  END IF;
  SELECT * INTO STRICT a FROM public.assignments WHERE id = p_assignment_id;
  IF NOT EXISTS (SELECT 1 FROM public.class_members WHERE class_id = a.class_id AND student_id = auth.uid()) THEN
    RAISE EXCEPTION 'Not enrolled' USING errcode = '42501';
  END IF;
  INSERT INTO public.assignment_submissions(assignment_id, student_id)
    VALUES (a.id, auth.uid()) ON CONFLICT DO NOTHING;
  SELECT * INTO STRICT s FROM public.assignment_submissions
    WHERE assignment_id = a.id AND student_id = auth.uid() FOR UPDATE;
  IF s.status = 'completed' THEN RETURN s; END IF;

  SELECT count(*), count(*) FILTER (WHERE is_correct), COALESCE(sum(time_spent_sec), 0)
    INTO n, correct, duration
    FROM public.exam_user_answers
    WHERE assignment_id = a.id AND user_id = auth.uid();

  IF n <> cardinality(a.exam_question_ids) THEN
    RAISE EXCEPTION 'Answer every question before submitting';
  END IF;

  UPDATE public.assignment_submissions
  SET status = 'completed',
      score_percent = round(100.0 * correct / GREATEST(1, n), 2),
      correct_count = correct,
      total_count = n,
      total_time_sec = duration,
      completed_at = now()
  WHERE id = s.id
  RETURNING * INTO s;

  RETURN s;
END $$;

REVOKE ALL ON FUNCTION public.submit_exam_assignment(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_exam_assignment(uuid) TO authenticated;

-- Complete & score IELTS / Multilevel full mock attempt
CREATE OR REPLACE FUNCTION public.complete_multi_exam_attempt(p_attempt_id uuid)
RETURNS public.multi_exam_attempts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  l_total integer;
  l_correct integer;
  r_total integer;
  r_correct integer;
  l_score numeric(4,1);
  r_score numeric(4,1);
  ov numeric(4,1);
  cefr text;
BEGIN
  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Attempt not found' USING errcode = '42501';
  END IF;
  IF att.status = 'completed' THEN
    RETURN att;
  END IF;

  SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;

  l_total := cardinality(mk.listening_question_ids);
  r_total := cardinality(mk.reading_question_ids);

  SELECT count(*) FILTER (WHERE is_correct) INTO l_correct
    FROM public.exam_user_answers
    WHERE multi_exam_attempt_id = att.id AND exam_question_id = ANY(mk.listening_question_ids);

  SELECT count(*) FILTER (WHERE is_correct) INTO r_correct
    FROM public.exam_user_answers
    WHERE multi_exam_attempt_id = att.id AND exam_question_id = ANY(mk.reading_question_ids);

  IF att.exam_type = 'ielts' THEN
    -- Scale raw proportion to official 0-40 Band curve (1.0 - 9.0 in 0.5 steps)
    l_score := GREATEST(1.0, LEAST(9.0, ROUND((1.0 + 8.0 * (COALESCE(l_correct, 0)::numeric / GREATEST(1, l_total))) * 2) / 2.0));
    r_score := GREATEST(1.0, LEAST(9.0, ROUND((1.0 + 8.0 * (COALESCE(r_correct, 0)::numeric / GREATEST(1, r_total))) * 2) / 2.0));
    ov := ROUND(((l_score + r_score) / 2.0) * 2) / 2.0;
    cefr := CASE
      WHEN ov >= 8.5 THEN 'C2'
      WHEN ov >= 7.0 THEN 'C1'
      WHEN ov >= 5.5 THEN 'B2'
      WHEN ov >= 4.0 THEN 'B1'
      ELSE 'A2'
    END;
  ELSE
    -- Multilevel 0-75 scale
    l_score := ROUND(75.0 * (COALESCE(l_correct, 0)::numeric / GREATEST(1, l_total)));
    r_score := ROUND(75.0 * (COALESCE(r_correct, 0)::numeric / GREATEST(1, r_total)));
    ov := ROUND((l_score + r_score) / 2.0);
    cefr := CASE
      WHEN ov >= 65 THEN 'C1'
      WHEN ov >= 51 THEN 'B2'
      WHEN ov >= 38 THEN 'B1'
      ELSE 'Below B1'
    END;
  END IF;

  UPDATE public.multi_exam_attempts
  SET listening_score = l_score,
      reading_score = r_score,
      overall_score = ov,
      cefr_level = cefr,
      status = 'completed',
      completed_at = now()
  WHERE id = att.id
  RETURNING * INTO att;

  RETURN att;
END $$;

REVOKE ALL ON FUNCTION public.complete_multi_exam_attempt(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_multi_exam_attempt(uuid) TO authenticated;

-- Completed multi-exam review (keys + explanations after completion only)
CREATE OR REPLACE FUNCTION public.get_completed_multi_exam_review(p_attempt_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  att public.multi_exam_attempts;
  mk public.multi_exam_mocks;
  q_ids uuid[];
  v_answers jsonb;
  v_questions jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;

  SELECT * INTO att FROM public.multi_exam_attempts
    WHERE id = p_attempt_id AND user_id = v_uid AND status = 'completed';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Completed attempt not found' USING errcode = '42501';
  END IF;

  SELECT * INTO STRICT mk FROM public.multi_exam_mocks WHERE id = att.mock_id;
  q_ids := mk.listening_question_ids || mk.reading_question_ids;

  SELECT COALESCE(jsonb_agg(to_jsonb(ua)), '[]'::jsonb)
    INTO v_answers
    FROM public.exam_user_answers ua
    WHERE ua.multi_exam_attempt_id = att.id AND ua.user_id = v_uid;

  SELECT COALESCE(jsonb_agg(to_jsonb(q)), '[]'::jsonb)
    INTO v_questions
    FROM public.exam_questions q
    WHERE q.id = ANY(q_ids);

  RETURN jsonb_build_object('answers', v_answers, 'questions', v_questions);
END $$;

REVOKE ALL ON FUNCTION public.get_completed_multi_exam_review(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_completed_multi_exam_review(uuid) TO authenticated;

-- Board Presenter key lookup for IELTS / Multilevel class assignments
CREATE OR REPLACE FUNCTION public.get_class_exam_question_keys(
  p_class_id uuid,
  p_question_ids uuid[]
)
RETURNS SETOF public.exam_questions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT private.owns_class(p_class_id) THEN
    RAISE EXCEPTION 'Class teacher access required' USING errcode = '42501';
  END IF;

  RETURN QUERY
    SELECT q.*
    FROM public.exam_questions q
    WHERE q.id = ANY(COALESCE(p_question_ids, '{}'::uuid[]))
      AND EXISTS (
        SELECT 1
        FROM public.assignments a
        JOIN public.exam_user_answers ua ON ua.assignment_id = a.id
        WHERE a.class_id = p_class_id
          AND ua.exam_question_id = q.id
      );
END $$;

REVOKE ALL ON FUNCTION public.get_class_exam_question_keys(uuid, uuid[]) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_class_exam_question_keys(uuid, uuid[]) TO authenticated;

-- Upgrade Live Battle server-side grading for SAT + IELTS + Multilevel
CREATE OR REPLACE FUNCTION public.submit_live_answer(
  p_session_id uuid,
  p_selected_option text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  s public.live_sessions;
  p public.live_participants;
  eq public.exam_questions;
  correct text;
  elapsed numeric;
  points integer := 0;
  next_streak integer := 0;
  is_hit boolean := false;
  q_id uuid;
  opt_text text;
BEGIN
  IF auth.uid() IS NULL OR p_selected_option IS NULL OR p_selected_option NOT IN ('A','B','C','D') THEN
    RAISE EXCEPTION 'Invalid answer' USING errcode = '22023';
  END IF;

  SELECT * INTO STRICT s FROM public.live_sessions WHERE id = p_session_id FOR SHARE;
  SELECT * INTO p FROM public.live_participants WHERE session_id = s.id AND user_id = auth.uid() FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Not a participant' USING errcode = '42501';
  END IF;
  IF s.status <> 'question' OR s.question_started_at IS NULL
     OR clock_timestamp() > s.question_started_at + make_interval(secs => s.seconds_per_question) THEN
    RAISE EXCEPTION 'Question is closed';
  END IF;
  IF p.last_answered_index >= s.current_question_index THEN
    RAISE EXCEPTION 'Answer already locked';
  END IF;

  q_id := s.question_ids[s.current_question_index + 1];

  IF COALESCE(s.question_source, 'sat_questions') = 'exam_questions' THEN
    SELECT * INTO STRICT eq FROM public.exam_questions WHERE id = q_id;
    correct := upper(trim(eq.correct_answer));
    IF correct IN ('A','B','C','D') THEN
      is_hit := (p_selected_option = correct);
    ELSIF eq.options_json IS NOT NULL AND jsonb_typeof(eq.options_json) = 'object' THEN
      opt_text := lower(trim(COALESCE(eq.options_json ->> p_selected_option, '')));
      is_hit := (opt_text <> '' AND opt_text = lower(trim(eq.correct_answer)));
    END IF;
  ELSE
    SELECT correct_option INTO STRICT correct FROM public.questions WHERE id = q_id;
    is_hit := (p_selected_option = correct);
  END IF;

  IF is_hit THEN
    elapsed := LEAST(s.seconds_per_question, GREATEST(0, EXTRACT(epoch FROM (clock_timestamp() - s.question_started_at))));
    points := 1000
      + round(500 * (s.seconds_per_question - elapsed) / GREATEST(1, s.seconds_per_question))::integer
      + LEAST(p.streak * 100, 500);
    next_streak := p.streak + 1;

    -- Award XP to logged-in student accounts
    UPDATE public.profiles
    SET xp = xp + 25
    WHERE id = auth.uid() AND role = 'student';
  END IF;

  UPDATE public.live_participants
  SET score = score + points,
      streak = next_streak,
      last_answer_option = p_selected_option,
      last_answer_correct = is_hit,
      last_answered_index = s.current_question_index
  WHERE id = p.id;

  RETURN jsonb_build_object(
    'locked', true,
    'question_index', s.current_question_index,
    'is_correct', is_hit,
    'points_earned', points,
    'new_score', p.score + points,
    'new_streak', next_streak
  );
END $$;

REVOKE ALL ON FUNCTION public.submit_live_answer(uuid, text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_live_answer(uuid, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.live_results(p_session_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  s public.live_sessions;
  q_id uuid;
  eq public.exam_questions;
  correct_opt text := 'A';
  expl text := '';
  dist jsonb;
  top5 jsonb;
  k text;
BEGIN
  SELECT * INTO STRICT s FROM public.live_sessions WHERE id = p_session_id;
  IF NOT private.in_live(s.id) THEN
    RAISE EXCEPTION 'Not a participant' USING errcode = '42501';
  END IF;
  IF s.status NOT IN ('reveal','leaderboard','finished') THEN
    RAISE EXCEPTION 'Results are not revealed' USING errcode = '42501';
  END IF;

  q_id := s.question_ids[s.current_question_index + 1];

  SELECT jsonb_build_object(
    'A', count(*) FILTER (WHERE last_answer_option = 'A'),
    'B', count(*) FILTER (WHERE last_answer_option = 'B'),
    'C', count(*) FILTER (WHERE last_answer_option = 'C'),
    'D', count(*) FILTER (WHERE last_answer_option = 'D')
  )
  INTO dist
  FROM public.live_participants
  WHERE session_id = s.id AND last_answered_index = s.current_question_index;

  SELECT COALESCE(jsonb_agg(to_jsonb(r)), '[]'::jsonb)
  INTO top5
  FROM (
    SELECT id, nickname, score, streak
    FROM public.live_participants
    WHERE session_id = s.id
    ORDER BY score DESC, joined_at ASC
    LIMIT 5
  ) r;

  IF COALESCE(s.question_source, 'sat_questions') = 'exam_questions' THEN
    SELECT * INTO STRICT eq FROM public.exam_questions WHERE id = q_id;
    expl := eq.explanation;
    IF upper(trim(eq.correct_answer)) IN ('A','B','C','D') THEN
      correct_opt := upper(trim(eq.correct_answer));
    ELSIF eq.options_json IS NOT NULL AND jsonb_typeof(eq.options_json) = 'object' THEN
      FOREACH k IN ARRAY ARRAY['A','B','C','D'] LOOP
        IF lower(trim(COALESCE(eq.options_json ->> k, ''))) = lower(trim(eq.correct_answer)) THEN
          correct_opt := k;
        END IF;
      END LOOP;
    END IF;
  ELSE
    SELECT q.correct_option, q.explanation
      INTO STRICT correct_opt, expl
      FROM public.questions q
      WHERE q.id = q_id;
  END IF;

  RETURN jsonb_build_object(
    'correct_option', correct_opt,
    'explanation', expl,
    'distribution', dist,
    'top5', top5
  );
END $$;

REVOKE ALL ON FUNCTION public.live_results(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.live_results(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.kick_live_participant(
  p_session_id uuid,
  p_participant_id uuid
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.live_sessions
    WHERE id = p_session_id AND host_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'Host access required' USING errcode = '42501';
  END IF;

  DELETE FROM public.live_participants
  WHERE id = p_participant_id AND session_id = p_session_id;
END $$;

REVOKE ALL ON FUNCTION public.kick_live_participant(uuid, uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.kick_live_participant(uuid, uuid) TO authenticated;

-- Ensure service_role has execute on all functions
GRANT USAGE ON SCHEMA private TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA private TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO service_role;
