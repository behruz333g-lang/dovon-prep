import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, GraduationCap, KeyRound, Presentation, Radio, Trophy, Zap } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
                  className="min-h-[44px] gap-2 rounded-lg bg-gradient-to-b from-[#13294B] to-[#0B1B34] px-6 text-sm font-medium text-white shadow-[0_2px_6px_rgba(11,27,52,0.18)] hover:from-[#183460] hover:to-[#0F2444]"
                >
                  <Link href="/signup">
                    <GraduationCap className="size-4 text-[#D4B982]" />
                    <span>{isUz ? "Sinf ochish (O‘qituvchilar)" : "Open a Class (For Teachers)"}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="min-h-[44px] gap-2 rounded-lg border-[#0B1B34] bg-white px-5 text-sm font-medium text-[#0B1B34] hover:border-[#8F7448] hover:bg-[#F7F8FA]"
                >
                  <Link href="/classroom">
                    <KeyRound className="size-4 text-[#8F7448]" />
                    <span>{isUz ? "Sinf kodi bilan kirish" : "Join with Class Code"}</span>
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="min-h-[44px] gap-2 rounded-lg border-[#CBD5E1] bg-white px-4 text-sm font-medium text-[#475569] hover:text-[#0B1B34]"
                >
                  <Link href="/live">
                    <Radio className="size-4 text-[#0B1B34]" />
                    <span>{isUz ? "Jonli o‘yin" : "Live Battle"}</span>
                  </Link>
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

        {/* Built for Real Classrooms Showcase */}
        <section className="border-b border-[#E2E8F0] bg-[#F7F8FA] py-16">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#8F7448] uppercase">
                <span>{isUz ? "Raqamli Sinf Tizimi" : "Built for Real Classrooms"}</span>
              </div>
              <h2 className="orbis-serif text-3xl font-semibold tracking-tight text-[#0A1220]">
                {isUz
                  ? "Ustozlar va o‘quvchilar uchun yagona akademik sinf"
                  : "One institutional workspace for tutors and students"}
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                {isUz
                  ? "6 xonali kod bilan sinf oching, uy vazifalari va Mock testlarni bering, ota-onaga bir bosishda hisobot tayyorlang va o‘quvchilarga Full Pro imkoniyatini oching."
                  : "Open a cohort with a 6-character code, assign full mocks or targeted drills, generate 1-click parent summaries, and automatically unlock Full Pro access for enrolled students."}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                >
                  <Link href="/signup">
                    <GraduationCap className="size-4 text-[#D4B982]" />
                    <span>{isUz ? "Sinf ochish" : "Open a Class"}</span>
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="min-h-[42px] gap-2 rounded-lg border-[#0B1B34] bg-white px-5 text-[#0B1B34]"
                >
                  <Link href="/classroom">
                    <KeyRound className="size-4 text-[#8F7448]" />
                    <span>{isUz ? "Sinfga qo‘shilish" : "Join with Code"}</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_2px_10px_rgba(11,27,52,0.06)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#0B1B34] px-5 py-4 text-white">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#13294B] font-mono text-[10px] text-[#E5CFA3]">SAT 1500+</Badge>
                      <span className="text-sm font-semibold">Morning Elite Cohort</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">18 Active Students · Pro Unlocked</p>
                  </div>
                  <div className="rounded-lg border border-[#8F7448]/50 bg-[#13294B] px-3 py-1.5 text-right">
                    <p className="text-[10px] text-[#CBD5E1] uppercase">Class Code</p>
                    <p className="orbis-mono text-sm font-bold tracking-[0.2em] text-[#E5CFA3]">ORB842</p>
                  </div>
                </div>
                <CardContent className="grid gap-4 p-5 sm:grid-cols-2">
                  <div className="space-y-3 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#0B1B34]">
                      <span className="inline-flex items-center gap-1.5">
                        <ClipboardList className="size-3.5 text-[#8F7448]" />
                        {isUz ? "Haftalik vazifa" : "Weekly Mock Assignment"}
                      </span>
                      <span className="orbis-mono">15 / 18</span>
                    </div>
                    <Progress value={83} className="h-2" />
                    <p className="text-[11px] text-[#475569]">
                      Digital SAT Full Mock #4 · Avg: <strong className="text-[#0B1B34]">1440</strong>
                    </p>
                  </div>

                  <div className="space-y-2 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1B34]">
                      <Trophy className="size-3.5 text-[#8F7448]" />
                      {isUz ? "Sinf reytingi" : "Class Leaderboard"}
                    </p>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E2E8F0]">
                        <span className="font-medium text-[#0A1220]">1. Madina R.</span>
                        <span className="orbis-mono font-semibold text-[#0B1B34]">1530 · 2,420 XP</span>
                      </div>
                      <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E2E8F0]">
                        <span className="font-medium text-[#0A1220]">2. Sardor K.</span>
                        <span className="orbis-mono font-semibold text-[#0B1B34]">1490 · 2,180 XP</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
