-- ============================================================================
-- 036: One-click admin grant of the 25-seat teacher plan
-- Same function as in 028. New: plan 'teacher_pro'. A student account becomes a
-- teacher account with it. 'free' on a teacher account ends the plan now.
-- Safe to run more than once.
-- ============================================================================
CREATE OR REPLACE FUNCTION public.admin_grant_student_plan(p_user_id uuid, p_plan text, p_duration text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_role text;
  v_expires timestamptz;
BEGIN
  IF auth.uid() IS NULL OR NOT private.is_admin() THEN
    RAISE EXCEPTION 'Admin access required' USING errcode = '42501';
  END IF;
  IF p_plan NOT IN ('free', 'pro', 'max', 'teacher_pro') OR p_plan IS NULL THEN
    RAISE EXCEPTION 'Invalid plan' USING errcode = '22023';
  END IF;
  IF p_duration NOT IN ('7d', '30d', '1y', 'lifetime') OR p_duration IS NULL THEN
    RAISE EXCEPTION 'Invalid duration' USING errcode = '22023';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = p_user_id FOR UPDATE;
  IF v_role IS NULL OR v_role NOT IN ('student', 'teacher') THEN
    RAISE EXCEPTION 'Plans can only be granted to student and teacher accounts' USING errcode = '22023';
  END IF;
  IF v_role = 'teacher' AND p_plan IN ('pro', 'max') THEN
    RAISE EXCEPTION 'This plan is for student accounts' USING errcode = '22023';
  END IF;

  v_expires := CASE
    WHEN p_plan = 'free' OR p_duration = 'lifetime' THEN null
    WHEN p_duration = '7d' THEN now() + interval '7 days'
    WHEN p_duration = '30d' THEN now() + interval '30 days'
    ELSE now() + interval '1 year'
  END;

  IF p_plan = 'teacher_pro' THEN
    IF v_role = 'student' THEN
      PERFORM public.admin_manage_account(p_user_id, 'set_role', 'teacher');
    END IF;
    -- A teacher plan always has an end date, so "lifetime" is a far one.
    v_expires := COALESCE(v_expires, '2099-12-31 00:00:00+00'::timestamptz);
    INSERT INTO public.subscriptions(teacher_id, plan_name, max_students, status, expires_at)
    VALUES (p_user_id, 'pro', 25, 'active', v_expires)
    ON CONFLICT (teacher_id) DO UPDATE SET
      plan_name = 'pro', max_students = 25, status = 'active', expires_at = EXCLUDED.expires_at,
      billing_subscription_id = null, updated_at = now();
  ELSIF v_role = 'teacher' THEN
    UPDATE public.subscriptions
    SET status = 'expired', expires_at = LEAST(expires_at, now()), billing_subscription_id = null, updated_at = now()
    WHERE teacher_id = p_user_id;
  ELSE
    INSERT INTO public.student_subscriptions(student_id, plan_name, status, expires_at)
    VALUES (p_user_id, p_plan, 'active', v_expires)
    ON CONFLICT (student_id) DO UPDATE SET
      plan_name = EXCLUDED.plan_name, status = 'active', expires_at = EXCLUDED.expires_at, updated_at = now();
  END IF;

  INSERT INTO public.security_audit_logs(actor_id, action, target_id, metadata)
  VALUES (auth.uid(), 'admin_grant_plan', p_user_id::text,
          jsonb_build_object('plan', p_plan, 'duration', p_duration, 'expires_at', v_expires));

  RETURN jsonb_build_object(
    'expires_at', v_expires,
    'has_paid_subscription', EXISTS (
      SELECT 1 FROM public.billing_subscriptions WHERE user_id = p_user_id AND access_until > now()
    )
  );
END;
$$;
REVOKE ALL ON FUNCTION public.admin_grant_student_plan(uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_grant_student_plan(uuid, text, text) TO authenticated;
