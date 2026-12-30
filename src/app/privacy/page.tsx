import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BRAND } from "@/lib/brand";
import { BILLING_CONFIG } from "@/lib/config/billing";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-12">
        <div className="space-y-2 border-b pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            {BRAND.name} · Last updated: 2026
          </p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">1. Information We Collect</h2>
            <p>
              We store account details (name, email, username, role), study activity (practice answers,
              adaptive mock test attempts, saved vocabulary, annotations), and classroom collaboration
              content solely to operate {BRAND.name}.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">2. Data Isolation &amp; Security</h2>
            <p>
              Every database table enforces PostgreSQL Row Level Security (RLS). Student scores and
              submissions are visible only to the student and authorized teachers of enrolled classes.
              Private direct messages and chat attachments are restricted strictly to participants.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">3. Contact &amp; Deletion Requests</h2>
            <p>
              To request account removal or privacy support, contact our support team:{" "}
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
