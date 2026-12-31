import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProfileView } from "@/components/profile/profile-view";
import { requireOnboardedUser } from "@/lib/auth/session";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const { profile: viewer } = await requireOnboardedUser();
  const supabase = await createClient();

  let targetProfile: Tables<"profiles"> | null = null;
  if (viewer.username?.toLowerCase() === username.toLowerCase()) {
    targetProfile = viewer;
  } else {
    const { data: summary } = await supabase.rpc("get_public_profile_summary", {
      p_username: username,
    });
    if (summary && typeof summary === "object" && "id" in summary) {
      const s = summary as Record<string, unknown>;
      targetProfile = {
        id: String(s.id),
        public_id: String(s.public_id ?? ""),
        full_name: String(s.full_name ?? ""),
        username: typeof s.username === "string" ? s.username : null,
        email: null,
        role: typeof s.role === "string" ? s.role : null,
        avatar_url: typeof s.avatar_url === "string" ? s.avatar_url : null,
        bio: String(s.bio ?? ""),
        country: typeof s.country === "string" ? s.country : null,
        target_score: typeof s.target_score === "number" ? s.target_score : null,
        xp: Number(s.xp ?? 0),
        streak_days: Number(s.streak_days ?? 0),
        active_exam: String(s.active_exam ?? "sat"),
        target_ielts_band: Number(s.target_ielts_band ?? 7.5),
        target_multilevel_score: 0,
        created_at: String(s.created_at ?? new Date().toISOString()),
        updated_at: String(s.created_at ?? new Date().toISOString()),
        last_active_date: null,
        onboarding_completed_at: null,
        sat_exam_date: null,
        ielts_exam_date: null,
        multilevel_exam_date: null,
        is_suspended: Boolean(s.is_suspended ?? false),
      };
    }
  }

  if (!targetProfile) {
    notFound();
  }

  const [{ data: attempts }, { data: answers }] = await Promise.all([
    supabase
      .from("mock_attempts")
      .select("total_score")
      .eq("user_id", targetProfile.id)
      .eq("status", "completed"),
    fetchAllRows((from, to) =>
      supabase
        .from("user_answers")
        .select("is_correct")
        .eq("user_id", targetProfile.id)
        .order("id")
        .range(from, to),
    ),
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
