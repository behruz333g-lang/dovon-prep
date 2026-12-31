import { ScorePredictorCard } from "@/components/analytics/score-predictor-card";
import {
  AnalyticsHubClient,
  type DeepAnalyticsPayload,
} from "@/components/ecosystem/analytics-hub-client";
import { PlanGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

const EMPTY_ANALYTICS: DeepAnalyticsPayload = {
  total_answered: 0,
  total_correct: 0,
  overall_accuracy: 0,
  avg_time_sec: 0,
  total_study_sec: 0,
  streak_days: 0,
  domains: [],
  difficulties: [],
  mocks: [],
  study_30d: [],
};

export default async function AnalyticsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const access = await getStudentAccess(user.id);
  if (!access.has_full_access) {
    return (
      <PortalShell profile={profile}>
        <PlanGateCard
          title="Deep Analytics"
          description="Accuracy by topic, difficulty and time. Included with Pro and Max."
          backHref="/dashboard"
          backLabel="Back to Dashboard"
        />
      </PortalShell>
    );
  }
  const supabase = await createClient();

  const initialExam: ExamTrack = "sat";

  const [{ data: sat },] = await Promise.all([
    supabase.rpc("get_student_deep_analytics", { p_exam_type: "sat" }),
  ]);

  return (
    <PortalShell profile={profile}>
      <AnalyticsHubClient
        initialExam={initialExam}
        dataByExam={{
          sat: (sat as unknown as DeepAnalyticsPayload) ?? EMPTY_ANALYTICS,
        }}
        predictorByExam={{
          sat: <ScorePredictorCard exam="sat" userId={user.id} />,
        }}
        targetsByExam={{
          sat: profile.target_score ?? 1450,
        }}
      />
    </PortalShell>
  );
}
