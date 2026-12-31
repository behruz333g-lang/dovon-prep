import { ContestsHubClient, type ContestItem } from "@/components/contests/contests-hub-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function ContestsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  // Opens the next sprint, challenge or olympiad when none is running. The page works without it.
  const { error: scheduleError } = await supabase.rpc("ensure_contest_schedule");
  if (scheduleError) console.error("Contest schedule failed:", scheduleError.message);

  const [{ data: contests }, { data: entries }] = await Promise.all([
    supabase
      .from("contests")
      .select("*")
      .order("starts_at", { ascending: false }),
    supabase
      .from("contest_entries")
      .select("contest_id,status,score_points")
      .eq("user_id", user.id),
  ]);

  const entryMap = new Map((entries ?? []).map((e) => [e.contest_id, e]));

  const items: ContestItem[] = (contests ?? []).map((c) => {
    const ent = entryMap.get(c.id);
    return {
      id: c.id,
      exam_type: isExamTrack(c.exam_type) ? c.exam_type : "sat",
      title: c.title,
      description: c.description,
      contest_type: c.contest_type,
      question_count: c.question_ids.length,
      duration_minutes: c.duration_minutes,
      starts_at: c.starts_at,
      ends_at: c.ends_at,
      xp_reward_first: c.xp_reward_first,
      xp_reward_participation: c.xp_reward_participation,
      is_featured: c.is_featured,
      entry_status:
        ent?.status === "submitted"
          ? "submitted"
          : ent?.status === "in_progress"
            ? "in_progress"
            : "none",
      entry_score: ent?.score_points ?? null,
    };
  });

  return (
    <PortalShell profile={profile}>
      <ContestsHubClient contests={items} initialExamFilter="all" />
    </PortalShell>
  );
}
