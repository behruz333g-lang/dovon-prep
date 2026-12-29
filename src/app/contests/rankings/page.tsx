import {
  ContestRankingsClient,
  type ContestRankingRow,
} from "@/components/contests/contest-rankings-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function ContestRankingsPage() {
  const { profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const initialExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";

  const [{ data: contests }, { data: rows }] = await Promise.all([
    supabase
      .from("contests")
      .select("id,title,exam_type")
      .order("starts_at", { ascending: false }),
    supabase.rpc("get_contest_rankings", {
      p_exam_type: initialExam,
      p_limit: 50,
    }),
  ]);

  return (
    <PortalShell profile={profile}>
      <ContestRankingsClient
        initialExam={initialExam}
        contests={contests ?? []}
        initialRows={(Array.isArray(rows) ? rows : []) as unknown as ContestRankingRow[]}
      />
    </PortalShell>
  );
}
