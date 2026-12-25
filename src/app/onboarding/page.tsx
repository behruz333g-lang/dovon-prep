import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/auth/onboarding-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getHomeForRole, getSessionContext } from "@/lib/auth/session";

export default async function OnboardingPage() {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous) {
    redirect("/login");
  }
  if (profile?.onboarding_completed_at && profile.role) {
    redirect(getHomeForRole(profile.role));
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-10">
        <OnboardingForm defaultFullName={profile?.full_name ?? ""} />
      </main>
      <SiteFooter />
    </div>
  );
}
