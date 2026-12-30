import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Presentation, Radio, Sparkles, Zap } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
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

  const uzsPreview = [
    { name: "Starter", seats: "10", price: "500,000 UZS" },
    { name: "Pro", seats: "15", price: "675,000 UZS" },
    { name: "Center", seats: "25", price: "1,000,000 UZS" },
    { name: "Markaz", seats: "50+", price: "1,750,000+ UZS" },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-16">
          <div className="lg:col-span-7">
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              <Sparkles className="size-3.5 text-summit" />
              <span>{t.home.eyebrow}</span>
            </Badge>
            <h1 className="mt-5 text-4xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-6xl">
              {t.home.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              {t.home.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild className="gap-2">
                <Link href="/signup">
                  <span>{isUz ? "Bepul boshlash" : "Start Free Trial"}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2">
                <Link href="/live">
                  <Radio className="size-4 text-primary" />
                  <span>{isUz ? "PIN bilan jonli o‘yinga kirish" : "Join Live Battle"}</span>
                </Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/pricing">{isUz ? "Tariflar (so‘mda)" : "View UZS Pricing"}</Link>
              </Button>
            </div>
          </div>

          {/* Live Platform Preview Card */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-primary/20 shadow-lg">
              <CardHeader className="border-b bg-muted/40 py-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">Section 1, Module 1 · Reading & Writing</span>
                  <span className="font-mono font-semibold text-primary">31:45</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-5">
                <div className="rounded-xl border bg-background p-3.5 text-xs leading-relaxed text-muted-foreground">
                  “Botanist Lina Moreno initially described a coastal grass as resistant to salt. After observing that the grass survived only when rainfall periodically flushed the soil, she{" "}
                  <mark className="rounded bg-highlight-yellow px-1 text-foreground">qualified</mark>{" "}
                  that description...”
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-primary bg-secondary/70 px-3 py-2 font-medium">
                    <span>A. placed limits on</span>
                    <CheckCircle2 className="size-4 text-primary" />
                  </div>
                  <div className="rounded-lg border px-3 py-2 text-muted-foreground line-through opacity-55">
                    B. earned recognition for
                  </div>
                </div>
                <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span>{isUz ? "Adaptiv ball: 400–1600" : "Adaptive Scale: 400–1600"}</span>
                  <span className="font-mono font-semibold text-summit-foreground">1480 / 1600</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Ridge />

        {/* Pillars */}
        <section className="bg-card">
          <ol className="mx-auto grid max-w-[1200px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
            {pillars.map(({ icon: Icon, title, body }, index) => (
              <li key={title} className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* UZS Pricing Teaser */}
        <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                {isUz ? "O‘quv markazlari va repetitorlar uchun tariflar" : "Built for tutors and learning centers"}
              </h2>
              <p className="mt-1 text-muted-foreground">
                {isUz
                  ? "Har bir yangi repetitor 10 o‘rinli 7 kunlik bepul sinov bilan boshlaydi."
                  : "Every new tutor starts with a 7-day free trial (10 student seats)."}
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/pricing">{isUz ? "Barcha tariflar →" : "Compare all plans →"}</Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {uzsPreview.map((tier) => (
              <Card key={tier.name} className="flex h-full flex-col justify-between">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  <CardDescription>
                    {tier.seats} {isUz ? "o‘quvchi o‘rni" : "student seats"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-mono text-xl font-bold text-primary">{tier.price}</p>
                  <p className="text-xs text-muted-foreground">{isUz ? "/ oyiga" : "/ month"}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

/** Signature divider: a ridge line whose lowest saddle — the pass — is marked in summit apricot. */
function Ridge() {
  return (
    <div aria-hidden="true" className="relative h-24 w-full overflow-hidden">
      <svg viewBox="0 0 1200 96" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path
          d="M0 96 L0 70 L140 34 L260 58 L390 12 L520 52 L600 44 L680 52 L810 8 L940 50 L1060 26 L1200 62 L1200 96 Z"
          className="fill-card"
        />
        <path
          d="M0 70 L140 34 L260 58 L390 12 L520 52 L600 44 L680 52 L810 8 L940 50 L1060 26 L1200 62"
          fill="none"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          className="stroke-primary/40"
        />
      </svg>
      <span className="absolute top-[44%] left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-summit ring-4 ring-background" />
    </div>
  );
}
