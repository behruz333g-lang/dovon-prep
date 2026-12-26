import { PortalShell } from "@/components/portal/portal-shell";
import { LessonsClient } from "@/components/student/lessons-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function LessonsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: lessons }, { data: progress }] = await Promise.all([
    supabase
      .from("lessons")
      .select("*")
      .eq("exam_type", "sat")
      .order("order_index", { ascending: true }),
    supabase.from("lesson_progress").select("lesson_id").eq("user_id", user.id),
  ]);

  return (
    <PortalShell profile={profile}>
      <LessonsClient
        lessons={lessons ?? []}
        initialCompletedIds={(progress ?? []).map((p) => p.lesson_id)}
      />
    </PortalShell>
  );
}
