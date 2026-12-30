-- ============================================================================
-- Migration 020: Prevent Student Tampering on Teacher-Graded Writing/Speaking
-- ============================================================================

CREATE OR REPLACE FUNCTION public.prevent_student_grade_tampering()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_jwt_role text := coalesce(current_setting('request.jwt.claim.role', true), '');
  v_uid uuid := auth.uid();
  v_role text;
BEGIN
  -- Trusted SQL migrations / service_role bypass
  IF v_jwt_role IN ('', 'service_role') OR v_uid IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;

  IF v_role IN ('teacher', 'admin') THEN
    RETURN NEW;
  END IF;

  -- Students cannot modify teacher grades, ownership links, or spoof teacher_graded status
  IF NEW.teacher_score IS DISTINCT FROM OLD.teacher_score
     OR NEW.teacher_feedback IS DISTINCT FROM OLD.teacher_feedback
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.prompt_id IS DISTINCT FROM OLD.prompt_id
     OR NEW.assignment_id IS DISTINCT FROM OLD.assignment_id
     OR NEW.status = 'teacher_graded'
  THEN
    PERFORM public.log_security_event(
      'blocked_grade_tampering',
      NEW.id::text,
      jsonb_build_object('table', TG_TABLE_NAME, 'actor', v_uid)
    );
    RAISE EXCEPTION 'Only teachers or admins may set or modify teacher grades'
      USING ERRCODE = '42501';
  END IF;

  IF TG_TABLE_NAME = 'writing_submissions' THEN
    IF NEW.rubric_scores_json IS DISTINCT FROM OLD.rubric_scores_json THEN
      PERFORM public.log_security_event(
        'blocked_grade_tampering',
        NEW.id::text,
        jsonb_build_object('table', TG_TABLE_NAME, 'column', 'rubric_scores_json', 'actor', v_uid)
      );
      RAISE EXCEPTION 'Only teachers or admins may modify rubric scores'
        USING ERRCODE = '42501';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.prevent_student_grade_tampering() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_writing_prevent_student_grade_tampering ON public.writing_submissions;
CREATE TRIGGER trg_writing_prevent_student_grade_tampering
  BEFORE UPDATE ON public.writing_submissions
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_student_grade_tampering();

DROP TRIGGER IF EXISTS trg_speaking_prevent_student_grade_tampering ON public.speaking_attempts;
CREATE TRIGGER trg_speaking_prevent_student_grade_tampering
  BEFORE UPDATE ON public.speaking_attempts
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_student_grade_tampering();
