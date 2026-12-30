-- ============================================================================
-- Migration 023: Flagship Classroom (Announcements, Mock Assignments & RPCs)
-- ============================================================================

-- 1. Allow 'all' multi-track classrooms in addition to sat / ielts / multilevel
ALTER TABLE public.classes
  DROP CONSTRAINT IF EXISTS classes_exam_type_check;

ALTER TABLE public.classes
  ADD CONSTRAINT classes_exam_type_check
  CHECK (exam_type IN ('sat', 'ielts', 'multilevel', 'all'));

-- 2. Extend assignments to link directly to Full Mocks as well as Practice / W / S
ALTER TABLE public.assignments
  ADD COLUMN IF NOT EXISTS assignment_kind text NOT NULL DEFAULT 'practice'
    CHECK (assignment_kind IN ('mock', 'practice', 'writing', 'speaking')),
  ADD COLUMN IF NOT EXISTS mock_exam_id uuid NULL REFERENCES public.mock_exams(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS multi_mock_id uuid NULL REFERENCES public.multi_exam_mocks(id) ON DELETE SET NULL;

-- 3. Class Announcements table with strict RLS
CREATE TABLE IF NOT EXISTS public.class_announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 180),
  content text NOT NULL CHECK (char_length(trim(content)) BETWEEN 1 AND 4000),
  is_pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_class_announcements_feed
  ON public.class_announcements (class_id, is_pinned DESC, created_at DESC);

ALTER TABLE public.class_announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_announcements FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS class_announcements_read ON public.class_announcements;
CREATE POLICY class_announcements_read ON public.class_announcements
  FOR SELECT TO authenticated
  USING (
    private.owns_class(class_id)
    OR private.in_class(class_id)
    OR private.is_admin()
  );

DROP POLICY IF EXISTS class_announcements_manage ON public.class_announcements;
CREATE POLICY class_announcements_manage ON public.class_announcements
  FOR ALL TO authenticated
  USING (
    (teacher_id = auth.uid() AND private.owns_class(class_id))
    OR private.is_admin()
  )
  WITH CHECK (
    (teacher_id = auth.uid() AND private.has_role('teacher') AND private.owns_class(class_id))
    OR private.is_admin()
  );

-- 4. Classroom Leaderboard & Student Progress Summary RPC (privacy-safe)
CREATE OR REPLACE FUNCTION public.get_classroom_leaderboard(p_class_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_allowed boolean;
  v_total_assigns integer;
  v_rows jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  SELECT (
    private.owns_class(p_class_id)
    OR private.in_class(p_class_id)
    OR private.is_admin()
  ) INTO v_allowed;

  IF NOT COALESCE(v_allowed, false) THEN
    RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
  END IF;

  SELECT count(*)::integer INTO v_total_assigns
  FROM public.assignments
  WHERE class_id = p_class_id;

  WITH members AS (
    SELECT
      p.id,
      p.public_id,
      p.full_name,
      p.avatar_url,
      p.xp,
      p.streak_days,
      cm.joined_at
    FROM public.class_members cm
    JOIN public.profiles p ON p.id = cm.student_id
    WHERE cm.class_id = p_class_id
      AND COALESCE(p.is_suspended, false) = false
  ),
  sat_stats AS (
    SELECT
      ma.user_id,
      count(*) FILTER (WHERE ma.status = 'completed')::integer AS cnt,
      avg(round(((ma.total_score - 400)::numeric / 1200.0) * 100.0, 1))
        FILTER (WHERE ma.status = 'completed' AND ma.total_score IS NOT NULL) AS avg_pct,
      max(ma.completed_at) AS last_at
    FROM public.mock_attempts ma
    JOIN members m ON m.id = ma.user_id
    GROUP BY ma.user_id
  ),
  multi_stats AS (
    SELECT
      mea.user_id,
      count(*) FILTER (WHERE mea.status = 'completed')::integer AS cnt,
      avg(
        CASE
          WHEN mea.exam_type = 'ielts' AND mea.overall_score IS NOT NULL THEN round((mea.overall_score / 9.0) * 100.0, 1)
          WHEN mea.exam_type = 'multilevel' AND mea.overall_score IS NOT NULL THEN round((mea.overall_score / 75.0) * 100.0, 1)
          ELSE NULL
        END
      ) FILTER (WHERE mea.status = 'completed') AS avg_pct,
      max(mea.completed_at) AS last_at
    FROM public.multi_exam_attempts mea
    JOIN members m ON m.id = mea.user_id
    GROUP BY mea.user_id
  ),
  assign_stats AS (
    SELECT
      asub.student_id AS user_id,
      count(*) FILTER (WHERE asub.status = 'completed')::integer AS done_cnt,
      max(asub.completed_at) AS last_at
    FROM public.assignment_submissions asub
    JOIN public.assignments a ON a.id = asub.assignment_id
    WHERE a.class_id = p_class_id
    GROUP BY asub.student_id
  )
  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'student_id', m.id,
      'public_id', m.public_id,
      'full_name', m.full_name,
      'avatar_url', m.avatar_url,
      'xp', m.xp,
      'streak_days', m.streak_days,
      'joined_at', m.joined_at,
      'mocks_done', COALESCE(s.cnt, 0) + COALESCE(ms.cnt, 0),
      'avg_mock_pct', COALESCE(
        round(
          (
            COALESCE(s.avg_pct * NULLIF(s.cnt, 0), 0) +
            COALESCE(ms.avg_pct * NULLIF(ms.cnt, 0), 0)
          ) / NULLIF(
            (CASE WHEN s.avg_pct IS NOT NULL THEN s.cnt ELSE 0 END) +
            (CASE WHEN ms.avg_pct IS NOT NULL THEN ms.cnt ELSE 0 END),
            0
          ),
          1
        ),
        0
      ),
      'assignments_done', COALESCE(ast.done_cnt, 0),
      'total_assignments', v_total_assigns,
      'last_active_at', GREATEST(s.last_at, ms.last_at, ast.last_at, m.joined_at)
    )
    ORDER BY m.xp DESC, COALESCE(s.cnt, 0) + COALESCE(ms.cnt, 0) DESC
  ), '[]'::jsonb) INTO v_rows
  FROM members m
  LEFT JOIN sat_stats s ON s.user_id = m.id
  LEFT JOIN multi_stats ms ON ms.user_id = m.id
  LEFT JOIN assign_stats ast ON ast.user_id = m.id;

  RETURN v_rows;
END;
$$;

REVOKE ALL ON FUNCTION public.get_classroom_leaderboard(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_classroom_leaderboard(uuid) TO authenticated;
