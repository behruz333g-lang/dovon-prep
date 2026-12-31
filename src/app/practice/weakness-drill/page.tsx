import { PlanGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { WeaknessDrillClient } from "@/components/ecosystem/weakness-drill-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  isExamTrack,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
  type ExamTrack,
  type SafeExamQuestion,
  type SafeQuestion,
} from "@/lib/questions";
import { fetchWeaknessProfile } from "@/lib/study-plan/daily-plan";
import { createClient } from "@/lib/supabase/server";

export default async function WeaknessDrillPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const access = await getStudentAccess(user.id);
  if (!access.has_full_access) {
    return (
      <PortalShell profile={profile}>
        <PlanGateCard
          title="Weakness Drill"
          description="A practice set built from your weakest topics. Included with Pro and Max."
          backHref="/dashboard"
          backLabel="Back to Dashboard"
        />
      </PortalShell>
    );
  }
  const { exam } = await searchParams;
  const examType: ExamTrack = isExamTrack(exam)
    ? exam
    : isExamTrack(profile.active_exam)
      ? profile.active_exam
      : "sat";

  const supabase = await createClient();
  const weakness = await fetchWeaknessProfile(examType, user.id);

  let satQuestions: SafeQuestion[] = [];
  let examQuestions: SafeExamQuestion[] = [];

  if (weakness.recommended_question_ids.length > 0) {
    if (examType === "sat") {
      const { data } = await supabase
        .from("questions")
        .select(SAFE_QUESTION_COLUMNS)
        .eq("mock_only", false)
        .in("id", weakness.recommended_question_ids);
      const map = new Map((data ?? []).map((q) => [q.id, q as unknown as SafeQuestion]));
      satQuestions = weakness.recommended_question_ids
        .map((id) => map.get(id))
        .filter((q): q is SafeQuestion => Boolean(q));
    } else {
      const { data } = await supabase
        .from("exam_questions")
        .select(SAFE_EXAM_QUESTION_COLUMNS)
        .eq("mock_only", false)
        .in("id", weakness.recommended_question_ids);
      const map = new Map((data ?? []).map((q) => [q.id, q as unknown as SafeExamQuestion]));
      examQuestions = weakness.recommended_question_ids
        .map((id) => map.get(id))
        .filter((q): q is SafeExamQuestion => Boolean(q));
    }
  }

  return (
    <PortalShell profile={profile}>
      <WeaknessDrillClient
        examType={examType}
        topics={weakness.topics}
        weakestTopics={weakness.weakest_topics}
        satQuestions={satQuestions}
        examQuestions={examQuestions}
      />
    </PortalShell>
  );
}
