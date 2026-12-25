import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BRAND } from "@/lib/brand";
import { BILLING_CONFIG } from "@/lib/config/billing";
import { getI18n } from "@/lib/i18n/server";

export default async function PrivacyPage() {
  const { locale } = await getI18n();
  const isUz = locale === "uz";

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-12">
        <div className="space-y-2 border-b pb-4">
          <h1 className="text-3xl font-bold tracking-tight">
            {isUz ? "Maxfiylik siyosati" : "Privacy Policy"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {BRAND.name} · {isUz ? "Oxirgi yangilanish: 2026" : "Last updated: 2026"}
          </p>
        </div>

        {isUz ? (
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. To‘planadigan ma’lumotlar</h2>
              <p>
                Ro‘yxatdan o‘tishda kiritilgan ism, elektron pochta, foydalanuvchi nomi, tanlangan rol
                (o‘quvchi yoki o‘qituvchi), maqsadli ball, test natijalari, saqlangan so‘zlar va sinf
                chatidagi xabarlar xizmat ko‘rsatish maqsadida saqlanadi.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. Ma’lumotlardan foydalanish va himoya</h2>
              <p>
                Ma’lumotlar PostgreSQL Row Level Security (RLS) orqali himoyalanadi: o‘quvchi natijalarini
                faqat o‘zi va u qo‘shilgan sinf o‘qituvchisi ko‘ra oladi. Shaxsiy yozishmalar (DM) faqat
                yuboruvchi va qabul qiluvchi uchun ochiq.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Bog‘lanish</h2>
              <p>
                Akkaunt yoki ma’lumotlarni o‘chirish bo‘yicha Telegram orqali murojaat qiling:{" "}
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
              <h2 className="text-base font-semibold text-foreground">1. Information We Collect</h2>
              <p>
                We store account details (name, email, username, role), study activity (practice answers,
                adaptive mock test attempts, saved vocabulary, annotations), and classroom collaboration
                content solely to operate {BRAND.name}.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. Data Isolation & Security</h2>
              <p>
                Every database table enforces PostgreSQL Row Level Security (RLS). Student scores and
                submissions are visible only to the student and authorized teachers of enrolled classes.
                Private direct messages and chat attachments are restricted strictly to participants.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Contact & Deletion Requests</h2>
              <p>
                To request account removal or privacy support, contact us via Telegram:{" "}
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
