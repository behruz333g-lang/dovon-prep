import { PortalShell } from "@/components/portal/portal-shell";
import { ScoreCalculatorClient } from "@/components/ecosystem/score-calculator-client";
import { requireOnboardedUser } from "@/lib/auth/session";

export default async function CalculatorPage() {
  const { profile } = await requireOnboardedUser(["student"]);

  return (
    <PortalShell profile={profile}>
      <ScoreCalculatorClient
        defaultExam={profile.active_exam}
        satTarget={profile.target_score ?? 1400}
        ieltsTarget={Number(profile.target_ielts_band ?? 7.5)}
        multilevelTarget={profile.target_multilevel_score ?? 65}
      />
    </PortalShell>
  );
}
