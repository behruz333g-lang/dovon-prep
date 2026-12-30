-- ============================================================================
-- Migration 018: Orbis Public Account IDs (ORB-XXXXX), Auth Sync,
-- Class Enrollment/Removal RPCs, Admin Account Controls & RLS Hardening
-- ============================================================================

-- 1. Sequence & Account Identity Columns on profiles
CREATE SEQUENCE IF NOT EXISTS public.orbis_account_seq START WITH 10001 INCREMENT BY 1;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS public_id TEXT,
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS is_suspended BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- 2. Backfill any orphan real auth.users missing a profiles row
INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
SELECT
  u.id,
  lower(trim(u.email)),
  left(
    COALESCE(
      NULLIF(trim(u.raw_user_meta_data->>'full_name'), ''),
      NULLIF(trim(u.raw_user_meta_data->>'name'), ''),
      NULLIF(split_part(COALESCE(u.email, ''), '@', 1), ''),
      'Student'
    ),
    120
  ),
  COALESCE(
    NULLIF(trim(u.raw_user_meta_data->>'avatar_url'), ''),
    NULLIF(trim(u.raw_user_meta_data->>'picture'), '')
  ),
  'student'
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE COALESCE(u.is_anonymous, false) = false
  AND p.id IS NULL
ON CONFLICT (id) DO NOTHING;

-- Sync email & missing full_name/avatar_url for existing profiles
UPDATE public.profiles p
SET
  email = COALESCE(NULLIF(trim(p.email), ''), lower(trim(u.email))),
  full_name = CASE
    WHEN trim(COALESCE(p.full_name, '')) = '' THEN
      left(
        COALESCE(
          NULLIF(trim(u.raw_user_meta_data->>'full_name'), ''),
          NULLIF(trim(u.raw_user_meta_data->>'name'), ''),
          NULLIF(split_part(COALESCE(u.email, ''), '@', 1), ''),
          'Student'
        ),
        120
      )
    ELSE p.full_name
  END,
  avatar_url = COALESCE(
    NULLIF(trim(p.avatar_url), ''),
    NULLIF(trim(u.raw_user_meta_data->>'avatar_url'), ''),
    NULLIF(trim(u.raw_user_meta_data->>'picture'), '')
  ),
  updated_at = now()
FROM auth.users u
WHERE p.id = u.id;

-- Remove any anonymous guest rows if ever accidentally created in profiles
DELETE FROM public.profiles p
USING auth.users u
WHERE p.id = u.id AND COALESCE(u.is_anonymous, false) = true;

-- Backfill permanent sequential public_id ('ORB-10001', ...) ordered by creation
WITH ordered_profiles AS (
  SELECT id
  FROM public.profiles
  WHERE public_id IS NULL OR trim(public_id) = ''
  ORDER BY created_at ASC, id ASC
)
UPDATE public.profiles p
SET public_id = 'ORB-' || nextval('public.orbis_account_seq')::text
FROM ordered_profiles op
WHERE p.id = op.id;

ALTER TABLE public.profiles
  ALTER COLUMN public_id SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_public_id_unique
  ON public.profiles (public_id);

CREATE INDEX IF NOT EXISTS idx_profiles_lower_public_id
  ON public.profiles (LOWER(public_id));

CREATE INDEX IF NOT EXISTS idx_profiles_lower_email
  ON public.profiles (LOWER(email));

-- 3. Profile Insert Defaults & Privilege Escalation Protection Triggers
CREATE OR REPLACE FUNCTION public.assign_profile_defaults()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.public_id IS NULL OR trim(NEW.public_id) = '' THEN
    NEW.public_id := 'ORB-' || nextval('public.orbis_account_seq')::text;
  END IF;
  IF NEW.role IS NULL OR trim(NEW.role) = '' THEN
    NEW.role := 'student';
  END IF;
  NEW.updated_at := COALESCE(NEW.updated_at, now());
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.assign_profile_defaults() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_profiles_assign_defaults ON public.profiles;
CREATE TRIGGER trg_profiles_assign_defaults
  BEFORE INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.assign_profile_defaults();

CREATE OR REPLACE FUNCTION public.protect_profile_privileged_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  -- Direct PostgREST updates run as authenticated/anon; RPCs run as definer owner.
  IF current_user IN ('authenticated', 'anon') THEN
    IF NEW.role IS DISTINCT FROM OLD.role
       OR NEW.public_id IS DISTINCT FROM OLD.public_id
       OR NEW.is_suspended IS DISTINCT FROM OLD.is_suspended
       OR NEW.email IS DISTINCT FROM OLD.email
       OR NEW.xp IS DISTINCT FROM OLD.xp
       OR NEW.onboarding_completed_at IS DISTINCT FROM OLD.onboarding_completed_at
    THEN
      RAISE EXCEPTION 'Modification of privileged profile columns is forbidden'
        USING errcode = '42501';
    END IF;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.protect_profile_privileged_columns() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_profiles_protect_privileged ON public.profiles;
CREATE TRIGGER trg_profiles_protect_privileged
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_privileged_columns();

-- 4. Bulletproof Auth -> Profiles Sync Triggers
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_name text;
  v_avatar text;
  v_email text;
BEGIN
  -- Never pollute real profiles with anonymous Live Battle guests
  IF COALESCE(NEW.is_anonymous, false) = true THEN
    RETURN NEW;
  END IF;

  v_email := lower(NULLIF(trim(NEW.email), ''));
  v_name := left(
    COALESCE(
      NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''),
      NULLIF(trim(NEW.raw_user_meta_data->>'name'), ''),
      NULLIF(split_part(COALESCE(v_email, ''), '@', 1), ''),
      'Student'
    ),
    120
  );
  v_avatar := COALESCE(
    NULLIF(trim(NEW.raw_user_meta_data->>'avatar_url'), ''),
    NULLIF(trim(NEW.raw_user_meta_data->>'picture'), '')
  );

  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (NEW.id, v_email, v_name, v_avatar, 'student')
  ON CONFLICT (id) DO UPDATE
  SET
    email = COALESCE(EXCLUDED.email, public.profiles.email),
    avatar_url = COALESCE(NULLIF(trim(public.profiles.avatar_url), ''), EXCLUDED.avatar_url),
    full_name = CASE
      WHEN trim(COALESCE(public.profiles.full_name, '')) = '' THEN EXCLUDED.full_name
      ELSE public.profiles.full_name
    END,
    updated_at = now();

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.sync_auth_email_to_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF COALESCE(NEW.is_anonymous, false) = true THEN
    RETURN NEW;
  END IF;
  IF NEW.email IS DISTINCT FROM OLD.email THEN
    UPDATE public.profiles
    SET email = lower(NULLIF(trim(NEW.email), '')),
        updated_at = now()
    WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.sync_auth_email_to_profile() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_email_updated ON auth.users;
CREATE TRIGGER on_auth_user_email_updated
  AFTER UPDATE OF email ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.sync_auth_email_to_profile();

-- Update complete_onboarding to allow transitioning default 'student' -> chosen 'student'/'teacher' before onboarding_completed_at
CREATE OR REPLACE FUNCTION public.complete_onboarding(
  p_role text,
  p_username text,
  p_full_name text,
  p_country text DEFAULT NULL::text,
  p_bio text DEFAULT ''::text,
  p_target_score integer DEFAULT 1200,
  p_active_exam text DEFAULT 'sat'::text,
  p_target_ielts_band numeric DEFAULT 7.5,
  p_target_multilevel_score integer DEFAULT 65
)
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  p public.profiles;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode='42501';
  END IF;
  IF p_role NOT IN ('student', 'teacher') OR p_role IS NULL THEN
    RAISE EXCEPTION 'Choose student or teacher' USING errcode='22023';
  END IF;
  IF p_active_exam NOT IN ('sat', 'ielts', 'multilevel') THEN
    RAISE EXCEPTION 'Invalid exam track' USING errcode='22023';
  END IF;

  SELECT * INTO p FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
  IF NOT FOUND OR p.onboarding_completed_at IS NOT NULL THEN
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
      onboarding_completed_at = now(),
      updated_at = now()
  WHERE id = auth.uid()
  RETURNING * INTO p;

  IF p_role = 'teacher' THEN
    INSERT INTO public.subscriptions(teacher_id, plan_name, max_students, status, expires_at)
    VALUES (auth.uid(), 'trial', 10, 'active', now() + interval '7 days')
    ON CONFLICT (teacher_id) DO NOTHING;
  END IF;

  RETURN p;
END;
$$;

REVOKE ALL ON FUNCTION public.complete_onboarding(text, text, text, text, text, integer, text, numeric, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.complete_onboarding(text, text, text, text, text, integer, text, numeric, integer) TO authenticated;

-- Self-healing helper for authenticated users hitting portal if profile somehow missed
CREATE OR REPLACE FUNCTION public.ensure_my_profile()
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_u record;
  v_prof public.profiles;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT * INTO v_prof FROM public.profiles WHERE id = v_uid;
  IF FOUND THEN
    RETURN v_prof;
  END IF;

  SELECT id, email, raw_user_meta_data, COALESCE(is_anonymous, false) AS is_anon
  INTO v_u
  FROM auth.users
  WHERE id = v_uid;

  IF NOT FOUND OR v_u.is_anon THEN
    RAISE EXCEPTION 'Real account required' USING errcode = '42501';
  END IF;

  INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
  VALUES (
    v_u.id,
    lower(NULLIF(trim(v_u.email), '')),
    left(
      COALESCE(
        NULLIF(trim(v_u.raw_user_meta_data->>'full_name'), ''),
        NULLIF(trim(v_u.raw_user_meta_data->>'name'), ''),
        NULLIF(split_part(COALESCE(v_u.email, ''), '@', 1), ''),
        'Student'
      ),
      120
    ),
    COALESCE(
      NULLIF(trim(v_u.raw_user_meta_data->>'avatar_url'), ''),
      NULLIF(trim(v_u.raw_user_meta_data->>'picture'), '')
    ),
    'student'
  )
  ON CONFLICT (id) DO UPDATE SET updated_at = now()
  RETURNING * INTO v_prof;

  RETURN v_prof;
END;
$$;

REVOKE ALL ON FUNCTION public.ensure_my_profile() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.ensure_my_profile() TO authenticated;

-- 5. Strict RLS Hardening on profiles & class_members
REVOKE ALL ON public.profiles FROM anon;
GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE(
  full_name, username, avatar_url, bio, country, target_score,
  active_exam, target_ielts_band, target_multilevel_score,
  sat_exam_date, ielts_exam_date, multilevel_exam_date, updated_at
) ON public.profiles TO authenticated;

DROP POLICY IF EXISTS profile_read ON public.profiles;
CREATE POLICY profile_read ON public.profiles
  FOR SELECT TO authenticated
  USING (
    id = auth.uid()
    OR private.is_admin()
    OR private.teaches(id)
    OR EXISTS (
      SELECT 1
      FROM public.class_members cm1
      JOIN public.class_members cm2 ON cm1.class_id = cm2.class_id
      WHERE cm1.student_id = auth.uid() AND cm2.student_id = public.profiles.id
    )
    OR EXISTS (
      SELECT 1
      FROM public.classes c
      JOIN public.class_members cm ON cm.class_id = c.id
      WHERE cm.student_id = auth.uid() AND c.teacher_id = public.profiles.id
    )
  );

DROP POLICY IF EXISTS members_delete ON public.class_members;
CREATE POLICY members_delete ON public.class_members
  FOR DELETE TO authenticated
  USING (student_id = auth.uid() OR private.owns_class(class_id) OR private.is_admin());

-- Safe public profile summary RPC (no email exposed)
CREATE OR REPLACE FUNCTION public.get_public_profile_summary(p_username text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_row jsonb;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT jsonb_build_object(
    'id', p.id,
    'public_id', p.public_id,
    'full_name', p.full_name,
    'username', p.username,
    'role', p.role,
    'avatar_url', p.avatar_url,
    'bio', p.bio,
    'country', p.country,
    'target_score', p.target_score,
    'xp', p.xp,
    'streak_days', p.streak_days,
    'active_exam', p.active_exam,
    'target_ielts_band', p.target_ielts_band,
    'target_multilevel_score', p.target_multilevel_score,
    'created_at', p.created_at,
    'is_suspended', p.is_suspended
  )
  INTO v_row
  FROM public.profiles p
  WHERE lower(p.username) = lower(trim(p_username))
    AND p.is_suspended = false
  LIMIT 1;

  RETURN v_row;
END;
$$;

REVOKE ALL ON FUNCTION public.get_public_profile_summary(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_public_profile_summary(text) TO authenticated;

-- 6. Class Enrollment, Removal, Lookup & Invite Code RPCs
CREATE OR REPLACE FUNCTION public.lookup_student_for_class(
  p_identifier text,
  p_class_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_caller_role text;
  v_term text := lower(trim(COALESCE(p_identifier, '')));
  v_student record;
  v_in_class boolean := false;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT role INTO v_caller_role FROM public.profiles WHERE id = v_uid;
  IF v_caller_role NOT IN ('teacher', 'admin') THEN
    RAISE EXCEPTION 'Teacher or Admin role required' USING errcode = '42501';
  END IF;

  IF v_term = '' THEN
    RETURN jsonb_build_object('found', false, 'reason', 'empty');
  END IF;

  SELECT p.id, p.public_id, p.full_name, p.username, p.avatar_url, p.role, p.is_suspended
  INTO v_student
  FROM public.profiles p
  WHERE lower(p.public_id) = v_term
     OR lower(COALESCE(p.email, '')) = v_term
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('found', false, 'reason', 'not_found');
  END IF;

  IF p_class_id IS NOT NULL THEN
    SELECT EXISTS(
      SELECT 1 FROM public.class_members cm
      WHERE cm.class_id = p_class_id AND cm.student_id = v_student.id
    ) INTO v_in_class;
  END IF;

  RETURN jsonb_build_object(
    'found', true,
    'id', v_student.id,
    'public_id', v_student.public_id,
    'full_name', v_student.full_name,
    'username', v_student.username,
    'avatar_url', v_student.avatar_url,
    'role', v_student.role,
    'is_suspended', v_student.is_suspended,
    'already_in_class', v_in_class
  );
END;
$$;

REVOKE ALL ON FUNCTION public.lookup_student_for_class(text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.lookup_student_for_class(text, uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.add_student_to_class(
  p_class_id uuid,
  p_identifier text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_is_admin boolean := private.is_admin();
  v_cls public.classes;
  v_sub public.subscriptions;
  v_term text := trim(COALESCE(p_identifier, ''));
  v_student public.profiles;
  v_existing_for_teacher boolean := false;
  v_occupied integer := 0;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT * INTO v_cls FROM public.classes WHERE id = p_class_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Class not found' USING errcode = 'P0002', detail = 'class_not_found';
  END IF;

  IF NOT v_is_admin AND v_cls.teacher_id <> v_uid THEN
    RAISE EXCEPTION 'Forbidden' USING errcode = '42501';
  END IF;

  IF v_term = '' THEN
    RAISE EXCEPTION 'Enter an Orbis ID or email' USING errcode = '22023', detail = 'invalid_input';
  END IF;

  SELECT * INTO v_student
  FROM public.profiles p
  WHERE lower(p.public_id) = lower(v_term)
     OR lower(COALESCE(p.email, '')) = lower(v_term)
     OR (v_term ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' AND p.id = v_term::uuid)
  LIMIT 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Student account not found' USING errcode = 'P0002', detail = 'not_found';
  END IF;

  IF v_student.id = v_cls.teacher_id THEN
    RAISE EXCEPTION 'Cannot add the class teacher as a student' USING errcode = '22023', detail = 'self_add';
  END IF;

  IF v_student.role <> 'student' THEN
    RAISE EXCEPTION 'Only student accounts can be enrolled' USING errcode = '22023', detail = 'not_student';
  END IF;

  IF v_student.is_suspended THEN
    RAISE EXCEPTION 'This account is suspended' USING errcode = '42501', detail = 'suspended';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.class_members cm
    WHERE cm.class_id = v_cls.id AND cm.student_id = v_student.id
  ) THEN
    RAISE EXCEPTION 'Student is already enrolled in this class' USING errcode = '23505', detail = 'already_in_class';
  END IF;

  -- Lock teacher subscription row for atomic seat counting
  SELECT * INTO v_sub FROM public.subscriptions WHERE teacher_id = v_cls.teacher_id FOR UPDATE;
  IF NOT v_is_admin THEN
    IF NOT FOUND OR v_sub.status <> 'active' OR v_sub.expires_at <= now() THEN
      RAISE EXCEPTION 'Teacher subscription is inactive' USING errcode = 'P0001', detail = 'sub_inactive';
    END IF;
  END IF;

  SELECT EXISTS(
    SELECT 1
    FROM public.class_members cm
    JOIN public.classes cl ON cl.id = cm.class_id
    WHERE cl.teacher_id = v_cls.teacher_id AND cm.student_id = v_student.id
  ) INTO v_existing_for_teacher;

  IF NOT v_existing_for_teacher AND FOUND AND v_sub.max_students IS NOT NULL THEN
    SELECT COUNT(DISTINCT cm.student_id)::integer INTO v_occupied
    FROM public.class_members cm
    JOIN public.classes cl ON cl.id = cm.class_id
    WHERE cl.teacher_id = v_cls.teacher_id;

    IF v_occupied >= v_sub.max_students THEN
      RAISE EXCEPTION 'Seat limit reached' USING errcode = 'P0001', detail = 'seat_limit';
    END IF;
  END IF;

  INSERT INTO public.class_members (class_id, student_id)
  VALUES (v_cls.id, v_student.id)
  ON CONFLICT (class_id, student_id) DO NOTHING;

  RETURN jsonb_build_object(
    'ok', true,
    'class_id', v_cls.id,
    'class_name', v_cls.name,
    'student_id', v_student.id,
    'public_id', v_student.public_id,
    'full_name', v_student.full_name
  );
END;
$$;

REVOKE ALL ON FUNCTION public.add_student_to_class(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.add_student_to_class(uuid, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.remove_student_from_class(
  p_class_id uuid,
  p_student_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_is_admin boolean := private.is_admin();
  v_cls public.classes;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT * INTO v_cls FROM public.classes WHERE id = p_class_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Class not found' USING errcode = 'P0002';
  END IF;

  IF NOT v_is_admin AND v_cls.teacher_id <> v_uid THEN
    RAISE EXCEPTION 'Forbidden' USING errcode = '42501';
  END IF;

  -- Removes only class membership; preserves historical mock attempts, XP, and graded work
  DELETE FROM public.class_members
  WHERE class_id = p_class_id AND student_id = p_student_id;

  RETURN jsonb_build_object('ok', true, 'removed', FOUND);
END;
$$;

REVOKE ALL ON FUNCTION public.remove_student_from_class(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.remove_student_from_class(uuid, uuid) TO authenticated;

-- Replace join_class_by_code cleanly with p_invite_code + returning rich jsonb
DROP FUNCTION IF EXISTS public.join_class_by_code(text);
CREATE OR REPLACE FUNCTION public.join_class_by_code(p_invite_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_prof public.profiles;
  c public.classes;
  s public.subscriptions;
  v_teacher_name text;
  occupied integer;
  existing boolean;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING errcode = '42501';
  END IF;

  SELECT * INTO v_prof FROM public.profiles WHERE id = v_uid;
  IF NOT FOUND OR v_prof.role <> 'student' THEN
    RAISE EXCEPTION 'Student authentication required' USING errcode = '42501';
  END IF;
  IF v_prof.is_suspended THEN
    RAISE EXCEPTION 'Account is suspended' USING errcode = '42501';
  END IF;

  SELECT * INTO c FROM public.classes
  WHERE join_code = upper(trim(p_invite_code)) AND is_active = true;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Class not found' USING errcode = 'P0002', detail = 'not_found';
  END IF;

  SELECT * INTO s FROM public.subscriptions WHERE teacher_id = c.teacher_id FOR UPDATE;
  IF NOT FOUND OR s.status <> 'active' OR s.expires_at <= now() THEN
    RAISE EXCEPTION 'Teacher subscription is inactive' USING errcode = 'P0001', detail = 'sub_inactive';
  END IF;

  PERFORM 1 FROM public.classes WHERE id = c.id AND is_active = true FOR SHARE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Class not found' USING errcode = 'P0002';
  END IF;

  SELECT EXISTS(
    SELECT 1 FROM public.class_members m
    JOIN public.classes cl ON cl.id = m.class_id
    WHERE cl.teacher_id = c.teacher_id AND m.student_id = v_uid
  ) INTO existing;

  IF NOT existing THEN
    SELECT COUNT(DISTINCT m.student_id)::integer INTO occupied
    FROM public.class_members m
    JOIN public.classes cl ON cl.id = m.class_id
    WHERE cl.teacher_id = c.teacher_id;

    IF occupied >= s.max_students THEN
      RAISE EXCEPTION 'This class has reached its seat limit. Please contact your teacher.'
        USING errcode = 'P0001', detail = 'seat_limit';
    END IF;
  END IF;

  INSERT INTO public.class_members(class_id, student_id)
  VALUES (c.id, v_uid)
  ON CONFLICT (class_id, student_id) DO NOTHING;

  SELECT COALESCE(NULLIF(full_name, ''), username, 'Teacher')
  INTO v_teacher_name
  FROM public.profiles
  WHERE id = c.teacher_id;

  RETURN jsonb_build_object(
    'class_id', c.id,
    'class_name', c.name,
    'teacher_name', v_teacher_name,
    'exam_type', c.exam_type
  );
END;
$$;

REVOKE ALL ON FUNCTION public.join_class_by_code(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.join_class_by_code(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.leave_class(p_class_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  DELETE FROM public.class_members
  WHERE class_id = p_class_id AND student_id = v_uid;

  RETURN jsonb_build_object('ok', true, 'left', FOUND);
END;
$$;

REVOKE ALL ON FUNCTION public.leave_class(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.leave_class(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.regenerate_class_invite_code(p_class_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_is_admin boolean := private.is_admin();
  v_cls public.classes;
  v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_try integer := 0;
  i integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized' USING errcode = '42501';
  END IF;

  SELECT * INTO v_cls FROM public.classes WHERE id = p_class_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Class not found' USING errcode = 'P0002';
  END IF;

  IF NOT v_is_admin AND v_cls.teacher_id <> v_uid THEN
    RAISE EXCEPTION 'Forbidden' USING errcode = '42501';
  END IF;

  LOOP
    v_try := v_try + 1;
    v_code := '';
    FOR i IN 1..6 LOOP
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::integer, 1);
    END LOOP;
    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.classes WHERE join_code = v_code);
    IF v_try > 20 THEN
      RAISE EXCEPTION 'Could not generate unique code';
    END IF;
  END LOOP;

  UPDATE public.classes
  SET join_code = v_code
  WHERE id = p_class_id;

  RETURN v_code;
END;
$$;

REVOKE ALL ON FUNCTION public.regenerate_class_invite_code(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.regenerate_class_invite_code(uuid) TO authenticated;

-- 7. Admin Account & Class Membership Controls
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
  ELSIF p_action = 'set_suspended' THEN
    IF p_target_user_id = v_uid THEN
      RAISE EXCEPTION 'Cannot suspend your own admin account' USING errcode = '42501', detail = 'cannot_modify_self';
    END IF;
    UPDATE public.profiles
    SET is_suspended = COALESCE(p_is_suspended, false),
        updated_at = now()
    WHERE id = p_target_user_id;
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
  ELSE
    RAISE EXCEPTION 'Unknown admin action' USING errcode = '22023';
  END IF;

  RETURN jsonb_build_object('ok', true, 'user_id', p_target_user_id);
END;
$$;

REVOKE ALL ON FUNCTION public.admin_manage_account(uuid, text, text, boolean, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_manage_account(uuid, text, text, boolean, integer, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_manage_class_membership(
  p_action text,
  p_class_id uuid,
  p_student_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT private.is_admin() THEN
    RAISE EXCEPTION 'Admin access required' USING errcode = '42501';
  END IF;

  IF p_action = 'add' THEN
    RETURN public.add_student_to_class(p_class_id, p_student_id::text);
  ELSIF p_action = 'remove' THEN
    RETURN public.remove_student_from_class(p_class_id, p_student_id);
  ELSE
    RAISE EXCEPTION 'Invalid action' USING errcode = '22023';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_manage_class_membership(text, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_manage_class_membership(text, uuid, uuid) TO authenticated;

-- 8. Sync get_student_access_status with dynamic B2B class info & suspension check
CREATE OR REPLACE FUNCTION public.get_student_access_status(p_user_id uuid DEFAULT auth.uid())
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := COALESCE(p_user_id, auth.uid());
  v_caller uuid := auth.uid();
  v_role text;
  v_suspended boolean := false;
  v_sub record;
  v_b2b_class_name text := null;
  v_has_full_access boolean := false;
  v_access_source text := 'free';
  v_plan_name text := 'free';
  v_expires_at timestamptz := null;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_writing_today integer := 0;
  v_speaking_today integer := 0;
  v_ask_today integer := 0;
  v_feynman_today integer := 0;
  v_lifetime_total integer := 0;
  v_writing_limit integer := 2;
  v_speaking_limit integer := 2;
  v_ask_limit integer := 5;
  v_feynman_limit integer := 3;
  v_writing_rem integer := 2;
  v_speaking_rem integer := 2;
  v_ask_rem integer := 5;
  v_feynman_rem integer := 3;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  IF v_caller IS NOT NULL AND v_uid <> v_caller AND NOT private.is_admin() THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;

  SELECT role, is_suspended INTO v_role, v_suspended
  FROM public.profiles
  WHERE id = v_uid;

  SELECT plan_name, status, expires_at
  INTO v_sub
  FROM public.student_subscriptions
  WHERE student_id = v_uid
  LIMIT 1;

  IF COALESCE(v_suspended, false) = true THEN
    v_has_full_access := false;
    v_access_source := 'free';
    v_plan_name := 'suspended';
  ELSIF v_role IN ('teacher', 'admin') THEN
    v_has_full_access := true;
    v_access_source := 'b2c_pro';
    v_plan_name := v_role;
  ELSIF v_sub.plan_name IN ('student_pro', 'student_all_access')
    AND v_sub.status = 'active'
    AND (v_sub.expires_at IS NULL OR v_sub.expires_at > now())
  THEN
    v_has_full_access := true;
    v_access_source := 'b2c_pro';
    v_plan_name := v_sub.plan_name;
    v_expires_at := v_sub.expires_at;
  ELSE
    SELECT c.name
    INTO v_b2b_class_name
    FROM public.class_members cm
    JOIN public.classes c ON c.id = cm.class_id
    JOIN public.subscriptions s ON s.teacher_id = c.teacher_id
    WHERE cm.student_id = v_uid
      AND c.is_active = true
      AND s.status = 'active'
      AND s.expires_at > now()
    ORDER BY cm.joined_at DESC
    LIMIT 1;

    IF v_b2b_class_name IS NOT NULL THEN
      v_has_full_access := true;
      v_access_source := 'b2b_class';
      v_plan_name := 'b2b_class';
    END IF;
  END IF;

  SELECT
    COALESCE(COUNT(*) FILTER (WHERE feature = 'writing' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature = 'speaking' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature = 'ask_ai' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature = 'feynman' AND usage_date = v_today), 0)::integer,
    COALESCE(COUNT(*) FILTER (WHERE feature IN ('writing', 'speaking')), 0)::integer
  INTO v_writing_today, v_speaking_today, v_ask_today, v_feynman_today, v_lifetime_total
  FROM public.ai_usage_logs
  WHERE user_id = v_uid;

  IF v_has_full_access THEN
    v_writing_limit := 5;
    v_speaking_limit := 5;
    v_ask_limit := 25;
    v_feynman_limit := 20;
    v_writing_rem := GREATEST(0, 5 - v_writing_today);
    v_speaking_rem := GREATEST(0, 5 - v_speaking_today);
    v_ask_rem := GREATEST(0, 25 - v_ask_today);
    v_feynman_rem := GREATEST(0, 20 - v_feynman_today);
  ELSE
    v_writing_limit := 2;
    v_speaking_limit := 2;
    v_ask_limit := 5;
    v_feynman_limit := 3;
    v_writing_rem := GREATEST(0, 2 - v_lifetime_total);
    v_speaking_rem := GREATEST(0, 2 - v_lifetime_total);
    v_ask_rem := GREATEST(0, 5 - v_ask_today);
    v_feynman_rem := GREATEST(0, 3 - v_feynman_today);
  END IF;

  RETURN jsonb_build_object(
    'has_full_access', v_has_full_access,
    'access_source', v_access_source,
    'plan_name', v_plan_name,
    'b2b_class_name', v_b2b_class_name,
    'expires_at', v_expires_at,
    'ai_writing_used_today', v_writing_today,
    'ai_speaking_used_today', v_speaking_today,
    'ai_ask_used_today', v_ask_today,
    'ai_feynman_used_today', v_feynman_today,
    'ai_total_lifetime_used', v_lifetime_total,
    'ai_writing_limit', v_writing_limit,
    'ai_speaking_limit', v_speaking_limit,
    'ai_ask_limit', v_ask_limit,
    'ai_feynman_limit', v_feynman_limit,
    'ai_writing_remaining', v_writing_rem,
    'ai_speaking_remaining', v_speaking_rem,
    'ai_ask_remaining', v_ask_rem,
    'ai_feynman_remaining', v_feynman_rem
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_student_access_status(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_student_access_status(uuid) TO authenticated;

-- 9. Exclude suspended & anonymous users from public Leaderboards & Contest Rankings
CREATE OR REPLACE FUNCTION public.get_global_leaderboards(
  p_exam_type text,
  p_period text,
  p_metric text,
  p_scope text DEFAULT 'global'::text
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_since date;
  v_my_country text;
  v_rows jsonb;
  v_me jsonb;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_exam_type NOT IN ('sat', 'ielts', 'multilevel') THEN RAISE EXCEPTION 'Invalid exam_type'; END IF;

  SELECT country INTO v_my_country FROM public.profiles WHERE id = v_uid;
  v_since := CASE
    WHEN p_period = 'weekly' THEN v_today - 7
    WHEN p_period = 'monthly' THEN v_today - 30
    ELSE date '2020-01-01'
  END;

  WITH eligible_users AS (
    SELECT p.id, p.username, p.full_name, p.country, p.avatar_url, p.xp, p.streak_days
    FROM public.profiles p
    JOIN auth.users au ON au.id = p.id
    WHERE p.role = 'student'
      AND p.is_suspended = false
      AND COALESCE(au.is_anonymous, false) = false
      AND (
        p_scope = 'global'
        OR (p_scope = 'country' AND lower(COALESCE(p.country, '')) = lower(COALESCE(NULLIF(v_my_country, ''), 'Uzbekistan')))
        OR (p_scope = 'my_class' AND (
          p.id = v_uid OR EXISTS (
            SELECT 1 FROM public.class_members cm1
            JOIN public.class_members cm2 ON cm1.class_id = cm2.class_id
            WHERE cm1.student_id = v_uid AND cm2.student_id = p.id
          )
        ))
      )
  ),
  study_agg AS (
    SELECT user_id, COALESCE(SUM(seconds_spent), 0)::integer AS study_secs
    FROM public.daily_study_activity
    WHERE exam_type = p_exam_type AND activity_date >= v_since
    GROUP BY user_id
  ),
  best_mock AS (
    SELECT user_id, MAX(score_val)::numeric(6,1) AS best_score
    FROM (
      SELECT user_id, total_score::numeric AS score_val
      FROM public.mock_attempts
      WHERE p_exam_type = 'sat' AND status = 'completed' AND completed_at >= v_since::timestamptz
      UNION ALL
      SELECT user_id, overall_score::numeric AS score_val
      FROM public.multi_exam_attempts
      WHERE exam_type = p_exam_type AND status = 'completed' AND completed_at >= v_since::timestamptz
    ) s
    GROUP BY user_id
  ),
  scored AS (
    SELECT
      eu.id AS user_id,
      COALESCE(NULLIF(eu.username, ''), split_part(eu.full_name, ' ', 1)) AS display_name,
      eu.country, eu.avatar_url, eu.xp, eu.streak_days,
      COALESCE(sa.study_secs, 0) AS study_seconds,
      COALESCE(bm.best_score, 0) AS best_score,
      CASE
        WHEN p_metric = 'study_time' THEN COALESCE(sa.study_secs, 0)::numeric
        WHEN p_metric = 'best_score' THEN COALESCE(bm.best_score, 0)::numeric
        WHEN p_metric = 'streak' THEN eu.streak_days::numeric
        ELSE eu.xp::numeric
      END AS metric_value
    FROM eligible_users eu
    LEFT JOIN study_agg sa ON sa.user_id = eu.id
    LEFT JOIN best_mock bm ON bm.user_id = eu.id
  ),
  ranked AS (
    SELECT row_number() OVER (ORDER BY metric_value DESC, xp DESC, user_id ASC)::integer AS rank, *
    FROM scored
  )
  SELECT
    COALESCE((SELECT jsonb_agg(row_to_json(r)) FROM (SELECT * FROM ranked ORDER BY rank LIMIT 50) r), '[]'::jsonb),
    (SELECT row_to_json(r)::jsonb FROM ranked r WHERE r.user_id = v_uid LIMIT 1)
  INTO v_rows, v_me;

  RETURN jsonb_build_object('entries', v_rows, 'me', v_me);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_contest_rankings(
  p_contest_id uuid DEFAULT NULL::uuid,
  p_exam_type text DEFAULT 'sat'::text,
  p_limit integer DEFAULT 50
)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_rows jsonb;
  v_lim integer := LEAST(GREATEST(COALESCE(p_limit, 50), 1), 100);
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;

  IF p_contest_id IS NOT NULL THEN
    SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb) INTO v_rows
    FROM (
      SELECT
        row_number() OVER (ORDER BY ce.score_points DESC, ce.time_spent_sec ASC, ce.submitted_at ASC)::integer AS rank,
        p.id AS user_id,
        COALESCE(NULLIF(p.username, ''), split_part(p.full_name, ' ', 1)) AS display_name,
        p.country, p.avatar_url, ce.score_points, ce.correct_count, ce.total_questions,
        ce.accuracy_pct, ce.time_spent_sec, 1::integer AS contests_played
      FROM public.contest_entries ce
      JOIN public.profiles p ON p.id = ce.user_id
      JOIN auth.users au ON au.id = p.id
      WHERE ce.contest_id = p_contest_id
        AND ce.status = 'submitted'
        AND p.is_suspended = false
        AND COALESCE(au.is_anonymous, false) = false
      ORDER BY ce.score_points DESC, ce.time_spent_sec ASC, ce.submitted_at ASC
      LIMIT v_lim
    ) t;
  ELSE
    SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::jsonb) INTO v_rows
    FROM (
      SELECT
        row_number() OVER (ORDER BY SUM(ce.score_points) DESC, AVG(ce.accuracy_pct) DESC)::integer AS rank,
        p.id AS user_id,
        COALESCE(NULLIF(p.username, ''), split_part(p.full_name, ' ', 1)) AS display_name,
        p.country, p.avatar_url, SUM(ce.score_points)::integer AS score_points,
        SUM(ce.correct_count)::integer AS correct_count, SUM(ce.total_questions)::integer AS total_questions,
        round(AVG(ce.accuracy_pct), 1) AS accuracy_pct, SUM(ce.time_spent_sec)::integer AS time_spent_sec,
        COUNT(*)::integer AS contests_played
      FROM public.contest_entries ce
      JOIN public.contests c ON c.id = ce.contest_id
      JOIN public.profiles p ON p.id = ce.user_id
      JOIN auth.users au ON au.id = p.id
      WHERE ce.status = 'submitted'
        AND c.exam_type = p_exam_type
        AND p.is_suspended = false
        AND COALESCE(au.is_anonymous, false) = false
      GROUP BY p.id, p.username, p.full_name, p.country, p.avatar_url
      ORDER BY SUM(ce.score_points) DESC, AVG(ce.accuracy_pct) DESC
      LIMIT v_lim
    ) t;
  END IF;

  RETURN v_rows;
END;
$$;
