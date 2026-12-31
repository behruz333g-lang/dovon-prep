-- The guard never fired: inside a SECURITY DEFINER function current_user is the owner, not the caller.
-- It now runs as the caller. Column grants already refuse these writes; this is the second barrier,
-- in case a later migration widens the grants. Server functions run as the owner and still pass.
CREATE OR REPLACE FUNCTION public.prevent_profile_privilege_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon')
     AND (NEW.id, NEW.role, NEW.public_id, NEW.is_suspended, NEW.email, NEW.xp, NEW.onboarding_completed_at)
         IS DISTINCT FROM
         (OLD.id, OLD.role, OLD.public_id, OLD.is_suspended, OLD.email, OLD.xp, OLD.onboarding_completed_at) THEN
    RAISE EXCEPTION 'Modification of privileged profile columns is forbidden' USING errcode = '42501';
  END IF;

  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.prevent_profile_privilege_escalation() FROM PUBLIC, anon, authenticated;
