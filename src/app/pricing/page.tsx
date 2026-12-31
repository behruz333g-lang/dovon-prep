import { PricingClient } from "@/components/pricing/pricing-client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getStudentAccess } from "@/lib/access/student-access";
import type { StudentAccessSource } from "@/lib/access/types";
import { getSessionContext } from "@/lib/auth/session";
import { getMockCounts } from "@/lib/mocks/catalog-counts";
import { createClient } from "@/lib/supabase/server";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) {
  const [{ canceled }, mockCounts] = await Promise.all([searchParams, getMockCounts()]);
  let viewerRole: string | null = null;
  let currentPlan: string | null = null;
  let studentAccessSource: StudentAccessSource | null = null;
  let hasPaidSubscription = false;

  try {
    const { user, profile } = await getSessionContext();
    if (user && !user.isAnonymous && profile) {
      viewerRole = profile.role;
      const access = await getStudentAccess(user.id);
      hasPaidSubscription = access.has_paid_subscription;
      if (profile.role === "teacher") {
        const supabase = await createClient();
        const { data: sub } = await supabase
          .from("subscriptions")
          .select("plan_name")
          .eq("teacher_id", user.id)
          .maybeSingle();
        currentPlan = sub?.plan_name ?? null;
      } else if (profile.role === "student") {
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
          hasPaidSubscription={hasPaidSubscription}
          checkoutCanceled={canceled === "1"}
          mockCounts={mockCounts}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
