import {
  AnalyticsHubClient,
  type DeepAnalyticsPayload,
} from "@/components/ecosystem/analytics-hub-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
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
  const { profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const initialExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";

  const [{ data: sat }, { data: ielts }, { data: ml }] = await Promise.all([
    supabase.rpc("get_student_deep_analytics", { p_exam_type: "sat" }),
    supabase.rpc("get_student_deep_analytics", { p_exam_type: "ielts" }),
    supabase.rpc("get_student_deep_analytics", { p_exam_type: "multilevel" }),
  ]);

  return (
    <PortalShell profile={profile}>
      <AnalyticsHubClient
        initialExam={initialExam}
        dataByExam={{
          sat: (sat as unknown as DeepAnalyticsPayload) ?? EMPTY_ANALYTICS,
          ielts: (ielts as unknown as DeepAnalyticsPayload) ?? EMPTY_ANALYTICS,
          multilevel: (ml as unknown as DeepAnalyticsPayload) ?? EMPTY_ANALYTICS,
        }}
        targetsByExam={{
          sat: profile.target_score ?? 1450,
          ielts: Number(profile.target_ielts_band ?? 7.5),
          multilevel: profile.target_multilevel_score ?? 65,
        }}
      />
    </PortalShell>
  );
}
