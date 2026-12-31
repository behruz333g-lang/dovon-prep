import { QuestionBankBuilder } from "@/components/focus/question-bank-builder";
import { QuestionBankPreviewNotice } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadQuestionBankData } from "@/lib/practice/question-bank-loader";

export default async function QuestionBankPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const { items, bookmarkedIds, lockedCount } = await loadQuestionBankData(user.id);

  const title =
    "Digital SAT® Question Bank";

  return (
    <PortalShell profile={profile}>
      {lockedCount > 0 && <QuestionBankPreviewNotice shown={items.length} locked={lockedCount} />}
      <QuestionBankBuilder title={title} items={items} bookmarkedIds={bookmarkedIds} />
    </PortalShell>
  );
}
