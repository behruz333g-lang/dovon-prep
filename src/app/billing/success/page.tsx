import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BillingSuccess } from "@/components/billing/billing-success";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getStudentAccess } from "@/lib/access/student-access";
import { getHomeForRole, getSessionContext } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

/** The payment provider sends the buyer here. Only the signed webhook opens access, so this page waits for it. */
export default async function BillingSuccessPage() {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile) redirect("/login");
  const access = await getStudentAccess(user.id);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-lg flex-1 items-center px-6 py-12">
        <BillingSuccess
          active={access.has_paid_subscription}
          homeHref={getHomeForRole(profile.role)}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
