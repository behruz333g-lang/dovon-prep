import { PortalShell } from "@/components/portal/portal-shell";
import {
  PracticeClient,
  type PracticeQuestionItem,
  type QuestionStatus,
} from "@/components/student/practice-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function PracticePage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: questions }, { data: answers }] = await Promise.all([
    supabase.from("questions").select(SAFE_QUESTION_COLUMNS),
    supabase
      .from("user_answers")
      .select("question_id,is_correct,created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const latestStatus = new Map<string, QuestionStatus>();
  for (const ans of answers ?? []) {
    if (!latestStatus.has(ans.question_id)) {
      latestStatus.set(ans.question_id, ans.is_correct ? "correct" : "missed");
    }
  }

  const items: PracticeQuestionItem[] = (questions ?? []).map((q) => ({
    ...normalizeSafeQuestion(q),
    status: latestStatus.get(q.id) ?? "unanswered",
  }));

  return (
    <PortalShell profile={profile}>
      <PracticeClient initialQuestions={items} />
    </PortalShell>
  );
}
