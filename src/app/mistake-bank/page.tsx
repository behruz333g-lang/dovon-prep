import { PlanGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { MistakeBankClient, type MistakeItem } from "@/components/student/mistake-bank-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function MistakeBankPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const access = await getStudentAccess(user.id);
  if (!access.has_full_access) {
    return (
      <PortalShell profile={profile}>
        <PlanGateCard
          title="Mistake Bank"
          description="Every question you miss is collected here for review. Included with Pro and Max."
          backHref="/dashboard"
          backLabel="Back to Dashboard"
        />
      </PortalShell>
    );
  }
  const supabase = await createClient();

  const { data: mistakes } = await supabase
    .from("mistake_bank")
    .select(`id,times_missed,is_mastered,updated_at,questions(${SAFE_QUESTION_COLUMNS})`)
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  const items: MistakeItem[] = (mistakes ?? [])
    .map((m) => {
      const rawQ = m.questions as Parameters<typeof normalizeSafeQuestion>[0] | null;
      if (!rawQ) return null;
      return {
        id: m.id,
        times_missed: m.times_missed,
        is_mastered: m.is_mastered,
        updated_at: m.updated_at,
        question: normalizeSafeQuestion(rawQ),
      };
    })
    .filter((x): x is MistakeItem => x !== null);

  return (
    <PortalShell profile={profile}>
      <MistakeBankClient initialItems={items} />
    </PortalShell>
  );
}
