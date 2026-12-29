import { StudyPlanClient, type ExistingRoadmap } from "@/components/ecosystem/study-plan-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function StudyPlanPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const initialExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";

  const [{ data: roadmapRows }, { data: satWeak }, { data: ieltsWeak }, { data: mlWeak }] =
    await Promise.all([
      supabase
        .from("adaptive_study_roadmaps")
        .select("*")
        .eq("user_id", user.id),
      supabase.rpc("get_student_weakness_profile", { p_exam_type: "sat" }),
      supabase.rpc("get_student_weakness_profile", { p_exam_type: "ielts" }),
      supabase.rpc("get_student_weakness_profile", { p_exam_type: "multilevel" }),
    ]);

  const initialRoadmaps: Partial<Record<ExamTrack, ExistingRoadmap>> = {};
  for (const r of roadmapRows ?? []) {
    if (isExamTrack(r.exam_type)) {
      initialRoadmaps[r.exam_type] = r as unknown as ExistingRoadmap;
    }
  }

  const extractDomains = (raw: unknown): string[] => {
    if (!Array.isArray(raw)) return [];
    return raw
      .slice(0, 4)
      .map((d) => (d as { domain?: string })?.domain ?? "")
      .filter(Boolean);
  };

  return (
    <PortalShell profile={profile}>
      <StudyPlanClient
        userId={user.id}
        initialExam={initialExam}
        initialRoadmaps={initialRoadmaps}
        weakDomainsByExam={{
          sat: extractDomains(satWeak),
          ielts: extractDomains(ieltsWeak),
          multilevel: extractDomains(mlWeak),
        }}
      />
    </PortalShell>
  );
}
