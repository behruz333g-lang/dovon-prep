-- 028: Free / Pro / Max tiers in USD, webhook billing, and admin plan grants.
-- Idempotent. Release together with the matching application code.

-- ============================================================================
-- 1. PLAN NAMES
-- ============================================================================
ALTER TABLE public.student_subscriptions DROP CONSTRAINT IF EXISTS student_subscriptions_plan_name_check;
UPDATE public.student_subscriptions SET plan_name = 'pro' WHERE plan_name = 'student_pro';
UPDATE public.student_subscriptions SET plan_name = 'max' WHERE plan_name = 'student_all_access';
ALTER TABLE public.student_subscriptions ADD CONSTRAINT student_subscriptions_plan_name_check
  CHECK (plan_name IN ('free', 'pro', 'max'));

ALTER TABLE public.student_subscription_requests DROP CONSTRAINT IF EXISTS student_subscription_requests_requested_plan_check;
UPDATE public.student_subscription_requests SET requested_plan = 'pro' WHERE requested_plan = 'student_pro';
UPDATE public.student_subscription_requests SET requested_plan = 'max' WHERE requested_plan = 'student_all_access';
ALTER TABLE public.student_subscription_requests ADD CONSTRAINT student_subscription_requests_requested_plan_check
  CHECK (requested_plan IN ('pro', 'max'));

-- Existing teachers keep the seat count they already have (max_students is not changed).
ALTER TABLE public.subscriptions DROP CONSTRAINT IF EXISTS subscriptions_plan_name_check;
UPDATE public.subscriptions SET plan_name = 'pro' WHERE plan_name = 'center';
UPDATE public.subscriptions SET plan_name = 'academy' WHERE plan_name = 'markaz';
ALTER TABLE public.subscriptions ADD CONSTRAINT subscriptions_plan_name_check
  CHECK (plan_name IN ('trial', 'starter', 'pro', 'academy'));

ALTER TABLE public.subscription_requests DROP CONSTRAINT IF EXISTS subscription_requests_requested_plan_check;
UPDATE public.subscription_requests SET requested_plan = 'pro' WHERE requested_plan = 'center';
UPDATE public.subscription_requests SET requested_plan = 'academy' WHERE requested_plan = 'markaz';
ALTER TABLE public.subscription_requests ADD CONSTRAINT subscription_requests_requested_plan_check
  CHECK (requested_plan IN ('starter', 'pro', 'academy'));

-- ============================================================================
-- 2. BILLING TABLES
-- ============================================================================
-- What the payment provider says a user is paying for. Written only by the webhook.
-- Admin grants stay in student_subscriptions, so neither can overwrite the other.
CREATE TABLE IF NOT EXISTS public.billing_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  provider text NOT NULL,
  provider_subscription_id text NOT NULL,
  plan text NOT NULL CHECK (plan IN ('pro', 'max', 'teacher_starter', 'teacher_pro', 'teacher_academy')),
  billing_interval text CHECK (billing_interval IN ('month', 'year')),
  provider_status text NOT NULL,
  cancel_at_period_end boolean NOT NULL DEFAULT false,
  access_until timestamptz NOT NULL,
  last_event_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, provider_subscription_id)
);
CREATE INDEX IF NOT EXISTS idx_billing_subscriptions_user
  ON public.billing_subscriptions (user_id, access_until DESC);

-- One row per webhook delivery id. The unique key makes replays harmless.
CREATE TABLE IF NOT EXISTS public.billing_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  provider_event_id text NOT NULL,
  event_type text NOT NULL,
  provider_subscription_id text,
  user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  plan text,
  outcome text NOT NULL,
  occurred_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, provider_event_id)
);
CREATE INDEX IF NOT EXISTS idx_billing_events_user ON public.billing_events (user_id, received_at DESC);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['billing_subscriptions', 'billing_events'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE public.%I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated', t);
    EXECUTE format('GRANT SELECT ON public.%I TO authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
  END LOOP;
END $$;

DROP POLICY IF EXISTS billing_subscriptions_read ON public.billing_subscriptions;
CREATE POLICY billing_subscriptions_read ON public.billing_subscriptions FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR private.is_admin());
DROP POLICY IF EXISTS billing_events_admin_read ON public.billing_events;
CREATE POLICY billing_events_admin_read ON public.billing_events FOR SELECT TO authenticated
  USING (private.is_admin());

-- Set while a paid subscription drives a teacher's plan; null for trials and admin edits.
ALTER TABLE public.subscriptions
  ADD COLUMN IF NOT EXISTS billing_subscription_id uuid
  REFERENCES public.billing_subscriptions(id) ON DELETE SET NULL;

-- ============================================================================
-- 3. MOCK TIERS: #1-#3 free, #4-#35 Pro, #36 and up Max (#0 is the free mini diagnostic)
-- ============================================================================
ALTER TABLE public.mock_exams ADD COLUMN IF NOT EXISTS required_plan text NOT NULL DEFAULT 'pro';
ALTER TABLE public.multi_exam_mocks ADD COLUMN IF NOT EXISTS required_plan text NOT NULL DEFAULT 'pro';
ALTER TABLE public.mock_exams DROP CONSTRAINT IF EXISTS mock_exams_required_plan_check;
ALTER TABLE public.mock_exams ADD CONSTRAINT mock_exams_required_plan_check
  CHECK (required_plan IN ('free', 'pro', 'max'));
ALTER TABLE public.multi_exam_mocks DROP CONSTRAINT IF EXISTS multi_exam_mocks_required_plan_check;
ALTER TABLE public.multi_exam_mocks ADD CONSTRAINT multi_exam_mocks_required_plan_check
  CHECK (required_plan IN ('free', 'pro', 'max'));

-- The mock number decides the tier, so re-running a seed can never reopen a paid mock.
CREATE OR REPLACE FUNCTION private.set_mock_required_plan()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.required_plan := CASE
    WHEN NEW.sort_order <= 3 THEN 'free'
    WHEN NEW.sort_order <= 35 THEN 'pro'
    ELSE 'max'
  END;
  NEW.is_free := NEW.required_plan = 'free';
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.set_mock_required_plan() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_set_mock_required_plan ON public.mock_exams;
CREATE TRIGGER trg_set_mock_required_plan
  BEFORE INSERT OR UPDATE OF sort_order, is_free, required_plan ON public.mock_exams
  FOR EACH ROW EXECUTE FUNCTION private.set_mock_required_plan();
DROP TRIGGER IF EXISTS trg_set_mock_required_plan ON public.multi_exam_mocks;
CREATE TRIGGER trg_set_mock_required_plan
  BEFORE INSERT OR UPDATE OF sort_order, is_free, required_plan ON public.multi_exam_mocks
  FOR EACH ROW EXECUTE FUNCTION private.set_mock_required_plan();

UPDATE public.mock_exams SET sort_order = sort_order;
UPDATE public.multi_exam_mocks SET sort_order = sort_order;

CREATE OR REPLACE FUNCTION private.plan_rank(p_plan text)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = ''
AS $$ SELECT CASE p_plan WHEN 'max' THEN 2 WHEN 'pro' THEN 1 ELSE 0 END $$;
REVOKE ALL ON FUNCTION private.plan_rank(text) FROM PUBLIC, anon, authenticated;

-- ============================================================================
-- 4. ACCESS STATUS AND AI QUOTAS
-- ============================================================================
CREATE OR REPLACE FUNCTION public.get_student_access_status(p_user_id uuid DEFAULT auth.uid())
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  -- Shown as "Unlimited" by the app; keep equal to UNLIMITED_QUOTA in src/lib/access/types.ts.
  c_unlimited constant integer := 999999;
  v_uid uuid := COALESCE(p_user_id, auth.uid());
  v_caller uuid := auth.uid();
  v_role text;
  v_suspended boolean := false;
  v_tier text := 'free';
  v_source text := 'free';
  v_plan_name text := 'free';
  v_expires_at timestamptz := null;
  v_class_name text := null;
  v_paid boolean := false;
  v_best record;
  v_today date := (now() AT TIME ZONE 'UTC')::date;
  v_month date := date_trunc('month', now() AT TIME ZONE 'UTC')::date;
  v_writing_today integer; v_writing_month integer; v_writing_total integer;
  v_speaking_today integer; v_speaking_month integer; v_speaking_total integer;
  v_ask_today integer; v_feynman_today integer;
  v_writing_limit integer; v_speaking_limit integer; v_ask_limit integer; v_feynman_limit integer;
  v_writing_used integer; v_speaking_used integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF v_caller IS NOT NULL AND v_uid <> v_caller AND NOT private.is_admin() THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;

  SELECT role, is_suspended INTO v_role, v_suspended FROM public.profiles WHERE id = v_uid;

  SELECT EXISTS (
    SELECT 1 FROM public.billing_subscriptions b
    WHERE b.user_id = v_uid AND b.access_until > now()
  ) INTO v_paid;

  IF COALESCE(v_suspended, false) THEN
    v_plan_name := 'suspended';
  ELSIF v_role IN ('teacher', 'admin') THEN
    v_tier := 'max';
    v_source := 'b2c_pro';
    v_plan_name := v_role;
  ELSE
    -- The best plan wins: a paid subscription, an admin grant, or an active teacher's class.
    SELECT x.* INTO v_best FROM (
      SELECT b.plan, 'b2c_pro'::text AS source, b.access_until AS expires_at, null::text AS class_name, 1 AS pref
      FROM public.billing_subscriptions b
      WHERE b.user_id = v_uid AND b.plan IN ('pro', 'max') AND b.access_until > now()
      UNION ALL
      SELECT s.plan_name, 'b2c_pro', s.expires_at, null, 2
      FROM public.student_subscriptions s
      WHERE s.student_id = v_uid AND s.plan_name IN ('pro', 'max') AND s.status = 'active'
        AND (s.expires_at IS NULL OR s.expires_at > now())
      UNION ALL
      SELECT 'pro', 'b2b_class', null, c.name, 3
      FROM public.class_members cm
      JOIN public.classes c ON c.id = cm.class_id
      JOIN public.subscriptions s ON s.teacher_id = c.teacher_id
      WHERE cm.student_id = v_uid AND c.is_active = true
        AND s.status = 'active' AND s.expires_at > now()
    ) x
    ORDER BY private.plan_rank(x.plan) DESC, x.pref, x.expires_at DESC NULLS FIRST
    LIMIT 1;

    IF FOUND THEN
      v_tier := v_best.plan;
      v_source := v_best.source;
      v_plan_name := CASE WHEN v_best.source = 'b2b_class' THEN 'b2b_class' ELSE v_best.plan END;
      v_expires_at := v_best.expires_at;
      v_class_name := v_best.class_name;
    END IF;
  END IF;

  SELECT
    COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date >= v_month),
    COUNT(*) FILTER (WHERE feature = 'writing'),
    COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date >= v_month),
    COUNT(*) FILTER (WHERE feature = 'speaking'),
    COUNT(*) FILTER (WHERE feature = 'ask_ai' AND usage_date = v_today),
    COUNT(*) FILTER (WHERE feature = 'feynman' AND usage_date = v_today)
  INTO v_writing_today, v_writing_month, v_writing_total,
       v_speaking_today, v_speaking_month, v_speaking_total,
       v_ask_today, v_feynman_today
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  -- Free: 2 writing + 2 speaking trials in total. Pro: per calendar month. Ask AI and Feynman: per UTC day.
  IF v_tier = 'max' THEN
    v_writing_limit := c_unlimited; v_speaking_limit := c_unlimited;
    v_ask_limit := c_unlimited; v_feynman_limit := c_unlimited;
    v_writing_used := 0; v_speaking_used := 0;
  ELSIF v_tier = 'pro' THEN
    v_writing_limit := 15; v_speaking_limit := 10; v_ask_limit := 35; v_feynman_limit := 10;
    v_writing_used := v_writing_month; v_speaking_used := v_speaking_month;
  ELSE
    v_writing_limit := 2; v_speaking_limit := 2; v_ask_limit := 5; v_feynman_limit := 2;
    v_writing_used := v_writing_total; v_speaking_used := v_speaking_total;
  END IF;

  RETURN jsonb_build_object(
    'tier', v_tier,
    'has_full_access', v_tier <> 'free',
    'access_source', v_source,
    'plan_name', v_plan_name,
    'b2b_class_name', v_class_name,
    'expires_at', v_expires_at,
    'has_paid_subscription', v_paid,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_ask_used_today', v_ask_today,
    'ai_feynman_used_today', v_feynman_today,
    'ai_total_lifetime_used', v_writing_total + v_speaking_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_ask_limit', v_ask_limit,
    'ai_feynman_limit', v_feynman_limit,
    'ai_writing_remaining', GREATEST(0, v_writing_limit - v_writing_used),
    'ai_speaking_remaining', GREATEST(0, v_speaking_limit - v_speaking_used),
    'ai_ask_remaining', CASE WHEN v_tier = 'max' THEN c_unlimited ELSE GREATEST(0, v_ask_limit - v_ask_today) END,
    'ai_feynman_remaining', CASE WHEN v_tier = 'max' THEN c_unlimited ELSE GREATEST(0, v_feynman_limit - v_feynman_today) END
  );
END;
$$;
REVOKE ALL ON FUNCTION public.get_student_access_status(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_student_access_status(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.check_and_log_ai_usage(p_feature text, p_exam_type text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_status jsonb;
  v_has_full boolean;
  v_remaining integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;
  IF p_feature NOT IN ('writing', 'speaking', 'ask_ai', 'feynman') THEN
    RAISE EXCEPTION 'Invalid AI feature: %', p_feature;
  END IF;
  IF p_exam_type <> 'ielts' AND NOT (p_exam_type = 'sat' AND p_feature IN ('ask_ai', 'feynman')) THEN
    RAISE EXCEPTION 'Invalid exam_type: %', p_exam_type;
  END IF;

  -- One quota check at a time per user, so parallel requests cannot exceed the limit.
  PERFORM pg_advisory_xact_lock(hashtext(v_uid::text || ':ai_usage'));

  v_status := public.get_student_access_status(v_uid);
  v_has_full := (v_status->>'has_full_access')::boolean;
  v_remaining := (v_status->>(CASE p_feature
    WHEN 'writing' THEN 'ai_writing_remaining'
    WHEN 'speaking' THEN 'ai_speaking_remaining'
    WHEN 'ask_ai' THEN 'ai_ask_remaining'
    ELSE 'ai_feynman_remaining' END))::integer;

  IF v_remaining <= 0 THEN
    RETURN jsonb_build_object(
      'allowed', false,
      'reason', CASE WHEN v_has_full THEN 'limit_reached' ELSE 'upgrade_required' END,
      'remaining', 0,
      'has_full_access', v_has_full,
      'access_source', v_status->>'access_source'
    );
  END IF;

  INSERT INTO public.ai_usage_logs(user_id, feature, exam_type, usage_date)
  VALUES (v_uid, p_feature, p_exam_type, (now() AT TIME ZONE 'UTC')::date);

  RETURN jsonb_build_object(
    'allowed', true,
    'reason', null,
    'remaining', CASE WHEN v_status->>'tier' = 'max' THEN v_remaining ELSE v_remaining - 1 END,
    'has_full_access', v_has_full,
    'access_source', v_status->>'access_source'
  );
END;
$$;
REVOKE ALL ON FUNCTION public.check_and_log_ai_usage(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_and_log_ai_usage(text, text) TO authenticated;

-- ============================================================================
-- 5. SERVER-ENFORCED MOCK PAYWALL
-- ============================================================================
CREATE OR REPLACE FUNCTION public.enforce_sat_mock_access()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE v_required text;
BEGIN
  SELECT required_plan INTO v_required FROM public.mock_exams WHERE id = NEW.mock_exam_id;
  IF v_required IS DISTINCT FROM 'free' AND private.plan_rank(COALESCE(v_required, 'max'))
     > private.plan_rank(public.get_student_access_status(NEW.user_id)->>'tier') THEN
    RAISE EXCEPTION '%', CASE WHEN v_required = 'max' THEN 'MAX_ACCESS_REQUIRED' ELSE 'PRO_ACCESS_REQUIRED' END;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.enforce_multi_mock_access()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE v_required text;
BEGIN
  SELECT required_plan INTO v_required FROM public.multi_exam_mocks WHERE id = NEW.mock_id;
  IF v_required IS DISTINCT FROM 'free' AND private.plan_rank(COALESCE(v_required, 'max'))
     > private.plan_rank(public.get_student_access_status(NEW.user_id)->>'tier') THEN
    RAISE EXCEPTION '%', CASE WHEN v_required = 'max' THEN 'MAX_ACCESS_REQUIRED' ELSE 'PRO_ACCESS_REQUIRED' END;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.enforce_sat_mock_access() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.enforce_multi_mock_access() FROM PUBLIC, anon, authenticated;

-- ============================================================================
-- 6. WEBHOOK: record one signed event and apply it, in one transaction
-- ============================================================================
CREATE OR REPLACE FUNCTION public.apply_billing_event(
  p_provider text,
  p_event_id text,
  p_event_type text,
  p_occurred_at timestamptz,
  p_user_id uuid,
  p_plan text,
  p_interval text,
  p_subscription_id text,
  p_provider_status text,
  p_cancel_at_period_end boolean,
  p_access_until timestamptz
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_event uuid;
  v_sub public.billing_subscriptions;
  v_best public.billing_subscriptions;
  v_outcome text := 'applied';
  v_user uuid;
BEGIN
  SELECT id INTO v_user FROM public.profiles WHERE id = p_user_id;

  INSERT INTO public.billing_events(provider, provider_event_id, event_type, provider_subscription_id, user_id, plan, outcome, occurred_at)
  VALUES (p_provider, p_event_id, p_event_type, p_subscription_id, v_user, p_plan, 'applied', p_occurred_at)
  ON CONFLICT (provider, provider_event_id) DO NOTHING
  RETURNING id INTO v_event;
  IF v_event IS NULL THEN
    RETURN 'duplicate';
  END IF;

  IF v_user IS NULL THEN
    UPDATE public.billing_events SET outcome = 'unknown_user' WHERE id = v_event;
    RETURN 'unknown_user';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext(v_user::text || ':billing'));

  INSERT INTO public.billing_subscriptions AS b (
    user_id, provider, provider_subscription_id, plan, billing_interval,
    provider_status, cancel_at_period_end, access_until, last_event_at
  ) VALUES (
    v_user, p_provider, p_subscription_id, p_plan, p_interval,
    p_provider_status, COALESCE(p_cancel_at_period_end, false), p_access_until, p_occurred_at
  )
  ON CONFLICT (provider, provider_subscription_id) DO UPDATE SET
    plan = EXCLUDED.plan,
    billing_interval = EXCLUDED.billing_interval,
    provider_status = EXCLUDED.provider_status,
    cancel_at_period_end = EXCLUDED.cancel_at_period_end,
    access_until = EXCLUDED.access_until,
    last_event_at = EXCLUDED.last_event_at,
    updated_at = now()
  -- Events can arrive out of order: an older one must not undo a newer one.
  WHERE b.last_event_at <= EXCLUDED.last_event_at AND b.user_id = EXCLUDED.user_id
  RETURNING * INTO v_sub;

  IF v_sub.id IS NULL THEN
    v_outcome := 'stale';
  ELSIF p_plan LIKE 'teacher\_%' OR EXISTS (
    SELECT 1 FROM public.subscriptions WHERE billing_subscription_id = v_sub.id
  ) THEN
    SELECT * INTO v_best FROM public.billing_subscriptions
    WHERE user_id = v_user AND plan LIKE 'teacher\_%' AND access_until > now()
    ORDER BY CASE plan WHEN 'teacher_academy' THEN 3 WHEN 'teacher_pro' THEN 2 ELSE 1 END DESC, access_until DESC
    LIMIT 1;

    IF v_best.id IS NOT NULL THEN
      INSERT INTO public.subscriptions(teacher_id, plan_name, max_students, status, expires_at, billing_subscription_id)
      VALUES (
        v_user,
        replace(v_best.plan, 'teacher_', ''),
        CASE v_best.plan WHEN 'teacher_academy' THEN 60 WHEN 'teacher_pro' THEN 25 ELSE 10 END,
        'active', v_best.access_until, v_best.id
      )
      ON CONFLICT (teacher_id) DO UPDATE SET
        plan_name = EXCLUDED.plan_name,
        max_students = EXCLUDED.max_students,
        status = 'active',
        expires_at = EXCLUDED.expires_at,
        billing_subscription_id = EXCLUDED.billing_subscription_id,
        updated_at = now();
    ELSE
      UPDATE public.subscriptions
      SET status = 'expired', expires_at = LEAST(expires_at, now()), updated_at = now()
      WHERE teacher_id = v_user AND billing_subscription_id = v_sub.id;
    END IF;
  END IF;

  IF v_outcome <> 'applied' THEN
    UPDATE public.billing_events SET outcome = v_outcome WHERE id = v_event;
  END IF;
  RETURN v_outcome;
END;
$$;
REVOKE ALL ON FUNCTION public.apply_billing_event(text, text, text, timestamptz, uuid, text, text, text, text, boolean, timestamptz)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.apply_billing_event(text, text, text, timestamptz, uuid, text, text, text, text, boolean, timestamptz)
  TO service_role;

-- ============================================================================
-- 7. ADMIN: grant a student plan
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
  IF p_plan NOT IN ('free', 'pro', 'max') OR p_plan IS NULL THEN
    RAISE EXCEPTION 'Invalid plan' USING errcode = '22023';
  END IF;
  IF p_duration NOT IN ('7d', '30d', '1y', 'lifetime') OR p_duration IS NULL THEN
    RAISE EXCEPTION 'Invalid duration' USING errcode = '22023';
  END IF;

  SELECT role INTO v_role FROM public.profiles WHERE id = p_user_id;
  IF v_role IS DISTINCT FROM 'student' THEN
    RAISE EXCEPTION 'Plans can only be granted to student accounts' USING errcode = '22023';
  END IF;

  v_expires := CASE
    WHEN p_plan = 'free' OR p_duration = 'lifetime' THEN null
    WHEN p_duration = '7d' THEN now() + interval '7 days'
    WHEN p_duration = '30d' THEN now() + interval '30 days'
    ELSE now() + interval '1 year'
  END;

  INSERT INTO public.student_subscriptions(student_id, plan_name, status, expires_at)
  VALUES (p_user_id, p_plan, 'active', v_expires)
  ON CONFLICT (student_id) DO UPDATE SET
    plan_name = EXCLUDED.plan_name, status = 'active', expires_at = EXCLUDED.expires_at, updated_at = now();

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
