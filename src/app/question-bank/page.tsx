import { QuestionBankBuilder } from "@/components/focus/question-bank-builder";
import { QuestionBankPreviewNotice } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadQuestionBankData } from "@/lib/practice/question-bank-loader";
import { isExamTrack, type ExamTrack } from "@/lib/questions";

export default async function QuestionBankPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const examType: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";
  const { items, bookmarkedIds, lockedCount } = await loadQuestionBankData(user.id, examType);

  const title =
    examType === "sat"
      ? "Digital SAT® Question Bank"
      : "IELTS Academic Question Bank";

  return (
    <PortalShell profile={profile}>
      {lockedCount > 0 && <QuestionBankPreviewNotice shown={items.length} locked={lockedCount} />}
      <QuestionBankBuilder examType={examType} title={title} items={items} bookmarkedIds={bookmarkedIds} />
    </PortalShell>
  );
}
