-- ============================================================================
-- Migration 014: Production RLS & SECURITY DEFINER Execution Hardening
-- ============================================================================
-- Revokes unnecessary `anon` execution privileges on authenticated-only
-- SECURITY DEFINER RPCs and trigger functions so unauthenticated callers
-- cannot invoke them via PostgREST `/rest/v1/rpc/*`.

REVOKE EXECUTE ON FUNCTION public.check_and_log_ai_usage(text, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_student_access_status(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_student_deep_analytics(text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_study_calendar(integer, integer, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.get_question_of_the_day(text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.log_study_heartbeat(integer, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.submit_contest_entry(uuid, jsonb, integer) FROM anon;
REVOKE EXECUTE ON FUNCTION public.submit_qotd_answer(text, text, uuid, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.update_exam_student_streak() FROM anon;
REVOKE EXECUTE ON FUNCTION public.enforce_multi_mock_access() FROM anon;
REVOKE EXECUTE ON FUNCTION public.enforce_sat_mock_access() FROM anon;
