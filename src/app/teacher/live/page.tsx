import { LiveHostConsole } from "@/components/live-battle/host-console";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherLivePage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [{ data: classes }, { data: questions }, { data: activeSessions }] = await Promise.all([
    supabase
      .from("classes")
      .select("id,name")
      .eq("teacher_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),
    supabase.from("questions").select(SAFE_QUESTION_COLUMNS),
    supabase
      .from("live_sessions")
      .select("*")
      .eq("host_id", user.id)
      .neq("status", "finished")
      .order("created_at", { ascending: false })
      .limit(1),
  ]);

  return (
    <PortalShell profile={profile}>
      <LiveHostConsole
        classes={classes ?? []}
        questions={(questions ?? []).map(normalizeSafeQuestion)}
        activeSessionInitial={activeSessions?.[0] ?? null}
      />
    </PortalShell>
  );
}
