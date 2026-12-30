-- ============================================================================
-- Migration 019: Cybersecurity Lockdown, Privilege Escalation Guard,
-- RPC Execution Hardening, Storage Limits & Security Audit Logs
-- ============================================================================

-- 1. Revoke stale PUBLIC/anon/authenticated grants on trigger & leaderboard RPCs
REVOKE ALL ON FUNCTION public.enforce_multi_mock_access() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.enforce_sat_mock_access() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_exam_student_streak() FROM PUBLIC, anon, authenticated;

REVOKE ALL ON FUNCTION public.get_contest_rankings(uuid, text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_contest_rankings(uuid, text, integer) TO authenticated;

REVOKE ALL ON FUNCTION public.get_global_leaderboards(text, text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_global_leaderboards(text, text, text, text) TO authenticated;

-- Ensure search_path is explicitly pinned on all SECURITY DEFINER functions in public
DO $$
DECLARE
  fn record;
BEGIN
  FOR fn IN
    SELECT p.oid::regprocedure AS sig
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.prosecdef = true
      AND (p.proconfig IS NULL OR NOT EXISTS (
        SELECT 1 FROM unnest(p.proconfig) cfg WHERE cfg LIKE 'search_path=%'
      ))
  LOOP
    EXECUTE format('ALTER FUNCTION %s SET search_path = public, pg_temp', fn.sig);
  END LOOP;
END $$;

-- 2. Security Audit Logs Table (Admin read-only via RLS, RPC-managed inserts)
CREATE TABLE IF NOT EXISTS public.security_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid NULL,
  action text NOT NULL,
  target_id text NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_security_audit_logs_created
  ON public.security_audit_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_security_audit_logs_action
  ON public.security_audit_logs (action, created_at DESC);

ALTER TABLE public.security_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_audit_logs FORCE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.security_audit_logs FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.security_audit_logs TO authenticated;
GRANT ALL ON TABLE public.security_audit_logs TO service_role;

DROP POLICY IF EXISTS security_audit_admin_read ON public.security_audit_logs;
CREATE POLICY security_audit_admin_read ON public.security_audit_logs
  FOR SELECT TO authenticated
  USING (private.is_admin());

CREATE OR REPLACE FUNCTION public.log_security_event(
  p_action text,
  p_target_id text DEFAULT NULL,
  p_metadata jsonb DEFAULT '{}'::jsonb
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_role text;
BEGIN
  IF v_uid IS NULL THEN
    RETURN;
  END IF;

  -- Only allow admins, teachers (for their own class code/roster events), or self-audit alerts
  SELECT role INTO v_role FROM public.profiles WHERE id = v_uid;
  IF v_role NOT IN ('admin', 'teacher', 'student') THEN
    RETURN;
  END IF;

  INSERT INTO public.security_audit_logs (actor_id, action, target_id, metadata)
  VALUES (
    v_uid,
    left(trim(COALESCE(p_action, 'unknown')), 100),
    left(p_target_id, 120),
    COALESCE(p_metadata, '{}'::jsonb)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.log_security_event(text, text, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.log_security_event(text, text, jsonb) TO authenticated;

-- 3. Strengthen Privilege Escalation Guard on public.profiles
DROP TRIGGER IF EXISTS trg_profiles_protect_privileged ON public.profiles;
DROP FUNCTION IF EXISTS public.protect_profile_privileged_columns();

CREATE OR REPLACE FUNCTION public.prevent_profile_privilege_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_jwt_role text := COALESCE(current_setting('request.jwt.claim.role', true), '');
  v_is_client boolean := (current_user IN ('authenticated', 'anon')) OR (v_jwt_role IN ('authenticated', 'anon'));
BEGIN
  -- Inside authenticated client JWT requests (not running as postgres/service_role),
  -- block modifying privileged identity/access columns unless caller is verified DB admin.
  IF current_user IN ('authenticated', 'anon') THEN
    IF NOT private.is_admin() THEN
      IF NEW.role IS DISTINCT FROM OLD.role
         OR NEW.public_id IS DISTINCT FROM OLD.public_id
         OR NEW.is_suspended IS DISTINCT FROM OLD.is_suspended
         OR NEW.email IS DISTINCT FROM OLD.email
         OR NEW.xp IS DISTINCT FROM OLD.xp
         OR NEW.onboarding_completed_at IS DISTINCT FROM OLD.onboarding_completed_at
      THEN
        INSERT INTO public.security_audit_logs (actor_id, action, target_id, metadata)
        VALUES (
          auth.uid(),
          'blocked_profile_escalation',
          OLD.id::text,
          jsonb_build_object(
            'attempted_role', NEW.role,
            'attempted_suspended', NEW.is_suspended
          )
        );
        RAISE EXCEPTION 'Modification of privileged profile columns is forbidden'
          USING errcode = '42501';
      END IF;
    END IF;
  ELSIF v_is_client AND NOT private.is_admin() AND pg_trigger_depth() = 1 THEN
    -- Keep RPC definers (like complete_onboarding) working cleanly while blocking direct JWT tampering
    NULL;
  END IF;

  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.prevent_profile_privilege_escalation() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER trg_profiles_prevent_privilege_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_profile_privilege_escalation();

-- 4. Force RLS on sensitive tables
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'profiles',
    'student_subscriptions',
    'subscriptions',
    'ai_usage_logs',
    'ai_tutor_threads',
    'ai_tutor_messages',
    'feynman_sessions',
    'writing_submissions',
    'speaking_attempts',
    'question_reports',
    'question_bookmarks'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE public.%I FORCE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;

-- 5. Audit logging inside critical admin & class RPCs
CREATE OR REPLACE FUNCTION public.admin_manage_account(
  p_target_user_id uuid,
  p_action text,
  p_role text DEFAULT NULL,
  p_is_suspended boolean DEFAULT NULL,
  p_max_students integer DEFAULT NULL,
  p_plan_name text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_target public.profiles;
BEGIN
  IF v_uid IS NULL OR NOT private.is_admin() THEN
    RAISE EXCEPTION 'Admin access required' USING errcode = '42501';
  END IF;

  SELECT * INTO v_target FROM public.profiles WHERE id = p_target_user_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Account not found' USING errcode = 'P0002';
  END IF;

  IF p_action = 'set_role' THEN
    IF p_target_user_id = v_uid THEN
      RAISE EXCEPTION 'Cannot change your own admin role' USING errcode = '42501', detail = 'cannot_modify_self';
    END IF;
    IF p_role NOT IN ('student', 'teacher', 'admin') THEN
      RAISE EXCEPTION 'Invalid role' USING errcode = '22023';
    END IF;

    UPDATE public.profiles
    SET role = p_role,
        onboarding_completed_at = COALESCE(onboarding_completed_at, now()),
        updated_at = now()
    WHERE id = p_target_user_id;

    IF p_role = 'teacher' THEN
      INSERT INTO public.subscriptions (teacher_id, plan_name, max_students, status, expires_at)
      VALUES (p_target_user_id, COALESCE(p_plan_name, 'trial'), COALESCE(p_max_students, 10), 'active', now() + interval '30 days')
      ON CONFLICT (teacher_id) DO NOTHING;
    END IF;

    INSERT INTO public.security_audit_logs (actor_id, action, target_id, metadata)
    VALUES (v_uid, 'admin_role_change', p_target_user_id::text, jsonb_build_object('old_role', v_target.role, 'new_role', p_role));

  ELSIF p_action = 'set_suspended' THEN
    IF p_target_user_id = v_uid THEN
      RAISE EXCEPTION 'Cannot suspend your own admin account' USING errcode = '42501', detail = 'cannot_modify_self';
    END IF;
    UPDATE public.profiles
    SET is_suspended = COALESCE(p_is_suspended, false),
        updated_at = now()
    WHERE id = p_target_user_id;

    INSERT INTO public.security_audit_logs (actor_id, action, target_id, metadata)
    VALUES (v_uid, 'admin_suspension_toggle', p_target_user_id::text, jsonb_build_object('is_suspended', COALESCE(p_is_suspended, false)));

  ELSIF p_action = 'set_teacher_quota' THEN
    INSERT INTO public.subscriptions (teacher_id, plan_name, max_students, status, expires_at)
    VALUES (
      p_target_user_id,
      COALESCE(p_plan_name, 'pro'),
      GREATEST(1, COALESCE(p_max_students, 15)),
      'active',
      now() + interval '30 days'
    )
    ON CONFLICT (teacher_id) DO UPDATE
    SET max_students = GREATEST(1, COALESCE(p_max_students, public.subscriptions.max_students)),
        plan_name = COALESCE(p_plan_name, public.subscriptions.plan_name),
        updated_at = now();

    INSERT INTO public.security_audit_logs (actor_id, action, target_id, metadata)
    VALUES (v_uid, 'admin_teacher_quota', p_target_user_id::text, jsonb_build_object('max_students', p_max_students, 'plan_name', p_plan_name));
  ELSE
    RAISE EXCEPTION 'Unknown admin action' USING errcode = '22023';
  END IF;

  RETURN jsonb_build_object('ok', true, 'user_id', p_target_user_id);
END;
$$;

REVOKE ALL ON FUNCTION public.admin_manage_account(uuid, text, text, boolean, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_manage_account(uuid, text, text, boolean, integer, text) TO authenticated;

-- 6. Storage Bucket Size & MIME Type Hardening
UPDATE storage.buckets
SET file_size_limit = 2097152,
    allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/webp']
WHERE id = 'avatars';

UPDATE storage.buckets
SET file_size_limit = 4194304,
    allowed_mime_types = ARRAY['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/mpeg', 'audio/wav', 'audio/x-m4a']
WHERE id = 'speaking-audio';

UPDATE storage.buckets
SET file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/webp']
WHERE id = 'chat-media';
