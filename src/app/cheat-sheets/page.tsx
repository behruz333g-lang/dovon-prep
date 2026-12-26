import { PortalShell } from "@/components/portal/portal-shell";
import { CheatSheetsClient } from "@/components/ecosystem/cheat-sheets-client";
import { requireOnboardedUser } from "@/lib/auth/session";

export default async function CheatSheetsPage() {
  const { profile } = await requireOnboardedUser(["student"]);

  return (
    <PortalShell profile={profile}>
      <CheatSheetsClient activeExam={profile.active_exam} />
    </PortalShell>
  );
}
