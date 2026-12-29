import {
  LearnByTeachingClient,
  type FeynmanSessionSummary,
} from "@/components/ai/learn-by-teaching-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function LearnByTeachingPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const initialExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";

  const [access, { data: sessions }, { data: mistakes }] = await Promise.all([
    getStudentAccess(user.id),
    supabase
      .from("feynman_sessions")
      .select("id,exam_type,topic_title,mastery_score,status,xp_awarded,created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("mistake_bank")
      .select("question_id, questions(domain, skill)")
      .eq("user_id", user.id)
      .eq("is_mastered", false)
      .limit(5),
  ]);

  const mistakeTopics = (mistakes ?? [])
    .map((m) => {
      const q = m.questions as { domain?: string; skill?: string | null } | null;
      return {
        id: m.question_id,
        title: q?.skill ? `${q.domain ?? "SAT"}: ${q.skill}` : q?.domain ?? "Missed Question Review",
      };
    })
    .filter((x, idx, arr) => arr.findIndex((y) => y.title === x.title) === idx);

  return (
    <PortalShell profile={profile}>
      <LearnByTeachingClient
        initialExam={initialExam}
        initialAccess={access}
        pastSessions={(sessions ?? []) as FeynmanSessionSummary[]}
        mistakeTopics={mistakeTopics}
      />
    </PortalShell>
  );
}
