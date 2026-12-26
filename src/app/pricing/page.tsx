import { PricingClient } from "@/components/pricing/pricing-client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getStudentAccess } from "@/lib/access/student-access";
import { getSessionContext } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function PricingPage() {
  let viewerRole: string | null = null;
  let currentPlan: string | null = null;
  let studentAccessSource: "b2c_pro" | "b2b_class" | "free" | null = null;

  try {
    const { user, profile } = await getSessionContext();
    if (user && !user.isAnonymous && profile) {
      viewerRole = profile.role;
      const supabase = await createClient();
      if (profile.role === "teacher") {
        const { data: sub } = await supabase
          .from("subscriptions")
          .select("plan_name")
          .eq("teacher_id", user.id)
          .maybeSingle();
        currentPlan = sub?.plan_name ?? null;
      } else if (profile.role === "student") {
        const access = await getStudentAccess(user.id);
        studentAccessSource = access.access_source;
        currentPlan = access.plan_name;
      }
    }
  } catch {
    viewerRole = null;
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <PricingClient
          viewerRole={viewerRole}
          currentPlan={currentPlan}
          studentAccessSource={studentAccessSource}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
