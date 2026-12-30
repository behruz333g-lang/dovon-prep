import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Presentation, Radio, Zap } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getI18n } from "@/lib/i18n/server";

export default async function HomePage() {
  const { t, locale } = await getI18n();
  const isUz = locale === "uz";

  const pillars = [
    { icon: GraduationCap, ...t.home.pillars.students },
    { icon: Presentation, ...t.home.pillars.teachers },
    { icon: Zap, ...t.home.pillars.live },
  ];

  const metricsStrip = [
    { value: "91", label: isUz ? "To‘liq sinov testlari" : "Full-Length Mocks" },
    { value: "4,538", label: isUz ? "Tasdiqlangan savollar" : "Verified Questions" },
    { value: "2,793", label: isUz ? "Akademik lug‘at" : "Vocabulary Entries" },
    { value: "3", label: "SAT · IELTS · Multilevel" },
  ];

  const uzsPreview = [
    { name: "Starter", seats: "10", price: "500,000 UZS" },
    { name: "Pro", seats: "15", price: "675,000 UZS" },
    { name: "Center", seats: "25", price: "1,000,000 UZS" },
    { name: "Markaz", seats: "50+", price: "1,750,000+ UZS" },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0A1220]">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F7F8FA] px-3 py-1 font-mono text-xs font-medium text-[#475569]">
                <span className="size-1.5 rounded-full bg-[#0B1B34]" />
                <span>{t.home.eyebrow}</span>
              </div>
              <h1 className="orbis-serif mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-[#0A1220] text-balance sm:text-5xl lg:text-6xl">
                {t.home.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] text-pretty sm:text-lg">
                {t.home.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  asChild
                  className="h-11 gap-2 rounded-lg bg-[#0B1B34] px-6 text-sm font-medium text-white hover:bg-[#13294B]"
                >
                  <Link href="/signup">
                    <span>{isUz ? "Bepul boshlash" : "Start Free Trial"}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="h-11 gap-2 rounded-lg border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#0B1B34] hover:bg-[#F7F8FA]"
                >
                  <Link href="/live">
                    <Radio className="size-4 text-[#0B1B34]" />
                    <span>{isUz ? "PIN bilan jonli o‘yinga kirish" : "Join Live Battle"}</span>
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  asChild
                  className="h-11 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0B1B34]"
                >
                  <Link href="/pricing">{isUz ? "Tariflar (so‘mda)" : "View UZS Pricing"}</Link>
                </Button>
              </div>
            </div>

            {/* Institutional Assessment Preview */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(11,27,52,0.06)]">
                <CardHeader className="border-b border-[#E2E8F0] bg-[#F7F8FA] py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#0B1B34]">
                      Section 1, Module 1 · Reading &amp; Writing
                    </span>
                    <span className="orbis-mono font-semibold text-[#0B1B34]">31:45</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-5">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4 text-xs leading-relaxed text-[#0A1220]">
                    “Botanist Lina Moreno initially described a coastal grass as resistant to salt. After observing that the grass survived only when rainfall periodically flushed the soil, she{" "}
                    <mark className="rounded bg-[#FEF3C7] px-1 text-[#0A1220]">qualified</mark>{" "}
                    that description...”
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between rounded-lg border border-[#0B1B34] bg-[#EEF2F7] px-3 py-2 font-medium text-[#0B1B34]">
                      <span>A. placed limits on</span>
                      <CheckCircle2 className="size-4 text-[#15623B]" />
                    </div>
                    <div className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-[#64748B] line-through">
                      B. earned recognition for
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
                    <span>{isUz ? "Adaptiv ball: 400–1600" : "Adaptive Scale: 400–1600"}</span>
                    <span className="orbis-mono font-semibold text-[#0B1B34]">1480 / 1600</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Institutional Metrics Strip */}
          <div className="border-t border-[#E2E8F0] bg-[#F7F8FA]">
            <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-[#E2E8F0] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {metricsStrip.map((m) => (
                <div key={m.label} className="px-6 py-5">
                  <p className="orbis-mono text-2xl font-semibold text-[#0B1B34]">{m.value}</p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="border-b border-[#E2E8F0] bg-white">
          <ol className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
            {pillars.map(({ icon: Icon, title, body }, index) => (
              <li key={title} className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-[#0B1B34]">
                  <span className="flex size-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F8FA]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="orbis-mono text-xs text-[#64748B]">0{index + 1}</span>
                </div>
                <h2 className="text-lg font-semibold tracking-tight text-[#0A1220]">{title}</h2>
                <p className="text-sm leading-relaxed text-[#475569]">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* UZS Pricing Teaser */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#0A1220] sm:text-3xl">
                  {isUz ? "O‘quv markazlari va repetitorlar uchun tariflar" : "Built for tutors and learning centers"}
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  {isUz
                    ? "Har bir yangi repetitor 10 o‘rinli 7 kunlik bepul sinov bilan boshlaydi."
                    : "Every new tutor starts with a 7-day free trial (10 student seats)."}
                </p>
              </div>
              <Button variant="outline" asChild className="rounded-lg border-[#CBD5E1] bg-white text-[#0B1B34]">
                <Link href="/pricing">{isUz ? "Barcha tariflar →" : "Compare all plans →"}</Link>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {uzsPreview.map((tier) => (
                <Card key={tier.name} className="flex h-full flex-col justify-between rounded-xl border-[#E2E8F0] bg-white">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-[#0B1B34]">{tier.name}</CardTitle>
                    <CardDescription className="text-xs text-[#64748B]">
                      {tier.seats} {isUz ? "o‘quvchi o‘rni" : "student seats"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="orbis-mono text-xl font-semibold text-[#0B1B34]">{tier.price}</p>
                    <p className="text-xs text-[#64748B]">{isUz ? "/ oyiga" : "/ month"}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
