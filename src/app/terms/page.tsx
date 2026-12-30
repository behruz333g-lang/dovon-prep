import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BRAND } from "@/lib/brand";
import { BILLING_CONFIG } from "@/lib/config/billing";

export default function TermsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-12">
        <div className="space-y-2 border-b pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
          <p className="text-sm text-muted-foreground">
            {BRAND.name} · Last updated: 2026
          </p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">1. Platform Usage</h2>
            <p>
              {BRAND.name} provides Digital SAT® and IELTS® Academic preparation tools for students,
              instructors, and academies. Users must safeguard their credentials and may not attempt to
              bypass access controls, rate limits, or assessment integrity checks.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">2. Educator Subscriptions &amp; Seat Limits</h2>
            <p>
              Instructors receive an automatic 7-day trial supporting up to 10 active students. Paid
              organization plans enforce active seat quotas across all classes owned by the instructor and
              are activated upon billing verification.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">3. Support</h2>
            <p>
              Billing or technical inquiries:{" "}
              <a
                href={BILLING_CONFIG.supportTelegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline"
              >
                {BILLING_CONFIG.supportTelegram}
              </a>
              .
            </p>
          </section>
        </div>

        <div>
          <Link href="/" className="text-sm font-medium text-primary hover:underline">
            ← Back to home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
