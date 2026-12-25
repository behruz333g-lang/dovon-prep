import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BRAND } from "@/lib/brand";
import { BILLING_CONFIG } from "@/lib/config/billing";
import { getI18n } from "@/lib/i18n/server";

export default async function TermsPage() {
  const { locale } = await getI18n();
  const isUz = locale === "uz";

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-12">
        <div className="space-y-2 border-b pb-4">
          <h1 className="text-3xl font-bold tracking-tight">
            {isUz ? "Foydalanish shartlari" : "Terms of Service"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {BRAND.name} · {isUz ? "Oxirgi yangilanish: 2026" : "Last updated: 2026"}
          </p>
        </div>

        {isUz ? (
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. Xizmatdan foydalanish</h2>
              <p>
                {BRAND.name} o‘quvchilar va o‘quv markazlari uchun SAT® imtihoniga tayyorgarlik
                vositalarini taqdim etadi. Akkaunt ma’lumotlarini uchinchi shaxslarga bermaslik va
                tizim xavfsizligini buzishga urinmaslik talab etiladi.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. O‘qituvchi obunalari va o‘rin limitlari</h2>
              <p>
                Yangi o‘qituvchilar uchun 7 kunlik 10 o‘rinli sinov muddati beriladi. Pullik tariflar
                to‘lov tasdiqlangandan so‘ng administrator tomonidan faollashtiriladi.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Aloqa</h2>
              <p>
                Savollar va tariflar bo‘yicha:{" "}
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
        ) : (
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. Platform Usage</h2>
              <p>
                {BRAND.name} provides digital SAT® preparation tools for students, tutors, and learning
                centers. Users must safeguard their credentials and may not attempt to bypass access
                controls, rate limits, or assessment integrity checks.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. B2B Subscriptions & Seat Limits</h2>
              <p>
                Teachers receive an automatic 7-day trial supporting up to 10 active students. Paid UZS
                plans enforce active seat quotas across all classes owned by the teacher and are
                activated upon payment verification.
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
        )}

        <div>
          <Link href="/" className="text-sm font-medium text-primary hover:underline">
            ← {isUz ? "Bosh sahifaga qaytish" : "Back to home"}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
