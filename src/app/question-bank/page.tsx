import { QuestionBankBuilder } from "@/components/focus/question-bank-builder";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadQuestionBankData } from "@/lib/practice/question-bank-loader";
import { isExamTrack, type ExamTrack } from "@/lib/questions";

export default async function QuestionBankPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const examType: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";
  const { items, bookmarkedIds } = await loadQuestionBankData(user.id, examType);

  const title =
    examType === "sat"
      ? "Digital SAT® Question Bank"
      : examType === "ielts"
        ? "IELTS Academic Question Bank"
        : "Multilevel CEFR Question Bank";

  return (
    <PortalShell profile={profile}>
      <QuestionBankBuilder examType={examType} title={title} items={items} bookmarkedIds={bookmarkedIds} />
    </PortalShell>
  );
}
