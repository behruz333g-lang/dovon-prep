import { PricingClient } from "@/components/pricing/pricing-client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSessionContext } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function PricingPage() {
  let viewerRole: string | null = null;
  let currentPlan: string | null = null;

  try {
    const { user, profile } = await getSessionContext();
    if (user && !user.isAnonymous && profile) {
      viewerRole = profile.role;
      if (profile.role === "teacher") {
        const supabase = await createClient();
        const { data: sub } = await supabase
          .from("subscriptions")
          .select("plan_name")
          .eq("teacher_id", user.id)
          .maybeSingle();
        currentPlan = sub?.plan_name ?? null;
      }
    }
  } catch {
    viewerRole = null;
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <PricingClient viewerRole={viewerRole} currentPlan={currentPlan} />
      </main>
      <SiteFooter />
    </div>
  );
}
