import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProfileView } from "@/components/profile/profile-view";
import { requireOnboardedUser } from "@/lib/auth/session";
import { tryCreateAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const { profile: viewer } = await requireOnboardedUser();
  const supabase = await createClient();

  const { data: targetProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username.toLowerCase())
    .maybeSingle();

  if (!targetProfile) {
    notFound();
  }

  // Public summary stats (aggregate counts only — never expose private rows).
  const db = tryCreateAdminClient() ?? supabase;
  const [{ data: attempts }, { data: answers }] = await Promise.all([
    db
      .from("mock_attempts")
      .select("total_score")
      .eq("user_id", targetProfile.id)
      .eq("status", "completed"),
    db
      .from("user_answers")
      .select("is_correct")
      .eq("user_id", targetProfile.id),
  ]);

  const completedMocks = attempts?.length ?? 0;
  const bestScore =
    attempts && attempts.length > 0
      ? Math.max(...attempts.map((a) => a.total_score ?? 0))
      : null;
  const totalAnswers = answers?.length ?? 0;
  const correctAnswers = answers?.filter((a) => a.is_correct).length ?? 0;
  const accuracyPercent =
    totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : null;

  return (
    <PortalShell profile={viewer}>
      <ProfileView
        profile={targetProfile}
        stats={{ completedMocks, bestScore, accuracyPercent }}
        isOwner={viewer.id === targetProfile.id}
      />
    </PortalShell>
  );
}
