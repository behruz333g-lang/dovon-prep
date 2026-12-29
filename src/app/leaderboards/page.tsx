import {
  LeaderboardsClient,
  type LeaderboardPayload,
} from "@/components/leaderboards/leaderboards-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function LeaderboardsPage() {
  const { profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const initialExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";

  const { data } = await supabase.rpc("get_global_leaderboards", {
    p_exam_type: initialExam,
    p_period: "weekly",
    p_metric: "xp",
    p_scope: "global",
  });

  const payload: LeaderboardPayload =
    data && typeof data === "object"
      ? (data as unknown as LeaderboardPayload)
      : { entries: [], me: null };

  return (
    <PortalShell profile={profile}>
      <LeaderboardsClient initialExam={initialExam} initialData={payload} />
    </PortalShell>
  );
}
