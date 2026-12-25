# Local security and integrity suite

Requires Docker, Node 22+, Python 3, Supabase CLI **2.75.0** and the app's
`@supabase/supabase-js` dependency. Run from the app root:

```sh
npx supabase@2.75.0 start -x studio,imgproxy,edge-runtime,logflare,vector,supavisor
npx supabase@2.75.0 db reset
npx supabase@2.75.0 db lint --local --level warning
python3 supabase/tests/access_test.py
npx supabase@2.75.0 gen types typescript --local > src/types/database.ts
```

The suite obtains disposable local keys from CLI status, refuses remote hosts,
creates real Auth sessions for anon, students, teachers, admin and a guest,
and exercises PostgREST, Auth, Storage and private Realtime WebSockets. No hosted
account, production key or external service is needed. Two concurrent HTTP joins
race for one remaining seat. Fixture users/content are removed on completion.

## Application seams

- Question queries must explicitly select
  `id,section,domain,skill,difficulty,passage,question_text,options_json,is_math`.
  Neither `select('*')` nor answer-key columns are available to browser roles,
  including authenticated admins. Checked server actions use the service role
  for explanations/answer keys.
- Profile privilege fields are never editable from browser roles. Call
  `complete_onboarding` once; it creates a teacher's trial transactionally.
  Bootstrap the initial admin out of band using trusted SQL, not signup metadata.
- `join_class_by_code` is the only user-facing enrollment write. It serializes
  on the teacher subscription row and counts distinct students across all classes.
- Answer correctness, mistake retries, XP and Tashkent streak days are derived
  by triggers. A correct question awards XP once; replaying an answer does not.
- Direct assignment submission and mock/live scoring writes are revoked.
  Use `submit_assignment`, `save_mock_progress`, `advance_mock_module`,
  `join_live_by_pin`, `submit_live_answer` and `live_results`.
- Guests use `signInAnonymously()` and `join_live_by_pin`; a guest does not need
  to register an account. Anonymous Auth is enabled locally; enable it in the
  hosted project's Auth settings before deployment.
- Class channels are private: `class:<class_uuid>` and
  `class:<class_uuid>:dm:<teacher_uuid>:<student_uuid>`.
  Live channels are private `live-battle:<six-digit-pin>`. Only the host may
  broadcast live state; participants may subscribe and send Presence.
- Chat images are private and immutable, at
  `<class_uuid>/<sender_uuid>/<recipient_uuid-or-group>/<unique_filename>`.
  A DM image is inaccessible to other classmates, not just its message row.
  `image_url` should contain the object path, not a permanent public URL.
- Avatar uploads use `<auth_user_uuid>/<unique_filename>` and are publicly readable.
- Only `class_messages` and safe `live_sessions` rows are published to
  Postgres Changes. Never publish `questions` or `live_participants`: Realtime
  can otherwise disclose protected columns. Live scores and answers are
  revealed only by `live_results` after host reveal.
- Server actions must still check role/ownership before service-role calls.
  The service role is deliberately trusted and bypasses RLS.
