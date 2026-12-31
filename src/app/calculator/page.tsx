import { PortalShell } from "@/components/portal/portal-shell";
import { ScoreCalculatorClient } from "@/components/ecosystem/score-calculator-client";
import { requireOnboardedUser } from "@/lib/auth/session";

export default async function CalculatorPage() {
  const { profile } = await requireOnboardedUser(["student"]);

  return (
    <PortalShell profile={profile}>
      <ScoreCalculatorClient
        satTarget={profile.target_score ?? 1400}
      />
    </PortalShell>
  );
}
