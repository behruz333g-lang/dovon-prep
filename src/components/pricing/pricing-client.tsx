"use client";

import * as React from "react";
import Link from "next/link";
import { Check, CreditCard, GraduationCap, Sparkles, Users } from "lucide-react";
import { ActivationRequestDialog } from "@/components/pricing/activation-request";
import { useCheckout } from "@/components/pricing/use-checkout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { StudentAccessSource } from "@/lib/access/types";
import {
  STUDENT_PRICES_USD,
  TEACHER_PLANS,
  type BillingInterval,
  type BillingPlanId,
  type StudentPlanId,
  type TeacherPlanId,
} from "@/lib/billing/plans";
import type { MockCounts } from "@/lib/mocks/catalog-counts";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface StudentTier {
  id: "free" | StudentPlanId;
  name: string;
  subtitle: string;
  popular?: boolean;
  features: string[];
}

const MOCK_FACTS = "98 questions each, scored 400–1600";

function studentTiers(mocks: MockCounts | null): StudentTier[] {
  const open = mocks ? mocks.free + mocks.pro : 0;
  return [
  {
    id: "free",
    name: "Free",
    subtitle: "Start practicing today",
    features: [
      `3 full mocks (#1–#3): ${MOCK_FACTS}`,
      "The first lesson in each track",
      "Chapter 1 of all five Orbis 1500+ textbooks",
      "Question bank preview",
      "5 Ask AI questions and 2 Feynman turns per day",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    subtitle: "Full SAT preparation",
    popular: true,
    features: [
      open > 0 ? `${open} full mocks (3 Free + ${open - 3} Pro Hard): ${MOCK_FACTS}` : `Every Pro Hard mock: ${MOCK_FACTS}`,
      "All lessons and the full question bank",
      "The Orbis 1500+ Library: 5 textbooks, 39 chapters, 500+ word cards, printable",
      "Weakness drill, mistake bank, analytics and PDF reports",
      "40 Ask AI questions and 10 Feynman turns per day",
    ],
  },
  {
    id: "max",
    name: "Max",
    subtitle: "For 1550+ goals",
    features: [
      "Everything in Pro",
      mocks && mocks.max > 0
        ? `${mocks.max} Elite Hard mocks on top: ${open + mocks.max} full mocks in total`
        : "Elite Hard mocks (#34 and up) as soon as they are released",
      "Unlimited Ask AI and Feynman, screenshots included",
      "The strongest AI model on every question",
    ],
  },
  ];
}

const TEACHER_FEATURES: Record<TeacherPlanId, string[]> = {
  starter: [
    "Pro access for every enrolled student",
    "Assignment builder and progress matrix",
    "Most-missed questions presenter",
  ],
  pro: [
    "Everything in Starter Classroom",
    "Class chat and Live Battle host console",
  ],
  academy: [
    "Everything in Pro Classroom",
    "Seats for several classes at once",
    "Priority onboarding support",
  ],
};
const TEACHER_ORDER: TeacherPlanId[] = ["starter", "pro", "academy"];

function PlanCard({
  name,
  subtitle,
  badge,
  price,
  priceNote,
  features,
  children,
}: {
  name: string;
  subtitle: string;
  badge?: string;
  price: string;
  priceNote: string;
  features: string[];
  children: React.ReactNode;
}) {
  const muted = badge ? "text-[#CBD5E1]" : "text-[#64748B]";
  return (
    <Card
      className={cn(
        "flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-white",
        badge
          ? "border-[#0B1B34] border-t-2 border-t-[#8F7448] pt-0 shadow-[0_1px_3px_rgba(11,27,52,0.08)]"
          : "border-[#E2E8F0]",
      )}
    >
      <CardHeader className={cn(badge && "rounded-none border-b border-[#1E3A5F] bg-[#0B1B34] pt-4 text-white")}>
        <div className="flex items-center justify-between">
          <CardTitle className={cn("text-lg font-semibold", badge ? "text-white" : "text-[#0B1B34]")}>
            {name}
          </CardTitle>
          {badge && (
            <Badge className="rounded-md border border-[#8F7448] bg-[#13294B] font-mono text-[10px] font-semibold text-white hover:bg-[#13294B]">
              {badge}
            </Badge>
          )}
        </div>
        <CardDescription className={muted}>{subtitle}</CardDescription>
        <div className="pt-3">
          <p className="orbis-mono text-3xl font-semibold">{price}</p>
          <p className={cn("text-xs", muted)}>{priceNote}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pt-5">
        <ul className="space-y-2.5 text-sm text-[#0A1220]">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-[#0B1B34]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="border-t border-[#E2E8F0] pt-4">{children}</CardFooter>
    </Card>
  );
}

export function PricingClient({
  viewerRole,
  currentPlan,
  studentAccessSource,
  hasPaidSubscription,
  checkoutCanceled,
  mockCounts,
}: {
  viewerRole: string | null;
  currentPlan: string | null;
  studentAccessSource: StudentAccessSource | null;
  hasPaidSubscription: boolean;
  checkoutCanceled: boolean;
  mockCounts: MockCounts | null;
}) {
  const { t } = useI18n();
  const [interval, setInterval] = React.useState<BillingInterval>("month");
  const [setupPlan, setSetupPlan] = React.useState<BillingPlanId | null>(null);
  const { busy, startCheckout, openPortal } = useCheckout(setSetupPlan);

  function renderPaidButton(
    plan: BillingPlanId,
    planName: string,
    buyerRole: "student" | "teacher",
    highlighted: boolean,
  ) {
    const className = cn(
      "h-10 w-full rounded-lg font-medium",
      highlighted && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
    );
    const variant = highlighted ? "default" : "outline";
    if (viewerRole === null) {
      return (
        <Button className={className} variant={variant} asChild>
          <Link href="/signup">
            {buyerRole === "teacher" ? "Start 7-day free trial" : "Create an account"}
          </Link>
        </Button>
      );
    }
    if (viewerRole !== buyerRole) {
      return (
        <Button className={className} variant="outline" disabled>
          For {buyerRole} accounts
        </Button>
      );
    }
    if (hasPaidSubscription) {
      return (
        <Button className={className} variant={variant} disabled={busy} onClick={() => void openPortal()}>
          {currentPlan === planName ? "Manage subscription" : "Change plan"}
        </Button>
      );
    }
    return (
      <Button
        className={className}
        variant={variant}
        disabled={busy}
        onClick={() => void startCheckout(plan, buyerRole === "teacher" ? "month" : interval)}
      >
        {busy ? "Opening…" : `Get ${buyerRole === "teacher" ? TEACHER_PLANS[planName as TeacherPlanId].name : planName === "max" ? "Max" : "Pro"}`}
      </Button>
    );
  }

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="secondary" className="mb-3 gap-1">
          <Sparkles className="size-3.5 text-summit" />
          <span>Digital SAT®</span>
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Simple, Transparent Plans</h1>
        <p className="mt-3 text-muted-foreground">
          Study on your own, or teach a class and give every enrolled student Pro access.
        </p>
      </div>

      {checkoutCanceled && !hasPaidSubscription && (
        <p role="status" className="mx-auto max-w-3xl rounded-xl border bg-white p-4 text-center text-sm">
          Checkout was closed and you were not charged. You can pick a plan again any time.
        </p>
      )}
      {hasPaidSubscription && (
        <div className="flex justify-center">
          <Button variant="outline" className="gap-2" disabled={busy} onClick={() => void openPortal()}>
            <CreditCard className="size-4" />
            <span>Manage billing, invoices or cancel</span>
          </Button>
        </div>
      )}

      <Tabs defaultValue={viewerRole === "teacher" ? "b2b" : "b2c"} className="space-y-8">
        <div className="flex justify-center">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="b2c" className="gap-1.5">
              <GraduationCap className="hidden size-4 sm:block" />
              <span>{t.portal.monetization.pricingB2cTab}</span>
            </TabsTrigger>
            <TabsTrigger value="b2b" className="gap-1.5">
              <Users className="hidden size-4 sm:block" />
              <span>{t.portal.monetization.pricingB2bTab}</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="b2c" className="space-y-6">
          {studentAccessSource === "b2b_class" && (
            <div className="mx-auto max-w-3xl rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm">
              You already have <strong>Pro access</strong> through your teacher&apos;s class.
            </div>
          )}

          <div className="flex justify-center">
            <div
              role="group"
              aria-label="Billing period"
              className="inline-flex rounded-lg border border-[#CBD5E1] bg-white p-1"
            >
              {(["month", "year"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={interval === value}
                  onClick={() => setInterval(value)}
                  className={cn(
                    "min-h-9 rounded-md px-4 text-sm font-medium",
                    interval === value ? "bg-[#0B1B34] text-white" : "text-[#475569]",
                  )}
                >
                  {value === "month" ? "Monthly" : "Yearly"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {studentTiers(mockCounts).map((tier) => {
              if (tier.id === "free") {
                return (
                  <PlanCard key={tier.id} {...tier} price="$0" priceNote="Free forever">
                    <Button className="h-10 w-full rounded-lg border-[#CBD5E1]" variant="outline" asChild>
                      <Link href={viewerRole ? "/dashboard" : "/signup"}>
                        {viewerRole ? "Open portal" : "Start free"}
                      </Link>
                    </Button>
                  </PlanCard>
                );
              }
              const prices = STUDENT_PRICES_USD[tier.id];
              const savedPct = Math.floor((1 - prices.year / (prices.month * 12)) * 100);
              return (
                <PlanCard
                  key={tier.id}
                  name={tier.name}
                  subtitle={tier.subtitle}
                  features={tier.features}
                  badge={tier.popular ? "RECOMMENDED" : undefined}
                  price={`$${prices[interval]}`}
                  priceNote={
                    interval === "month"
                      ? "per month"
                      : `per year · save ${savedPct}% compared with monthly`
                  }
                >
                  {renderPaidButton(tier.id, tier.id, "student", Boolean(tier.popular))}
                </PlanCard>
              );
            })}
          </div>

          <div className="mx-auto max-w-3xl rounded-xl border bg-muted/30 p-4 text-center text-sm text-muted-foreground">
            Studying with a teacher or learning center?{" "}
            <Link href="/classes" className="font-medium text-primary underline underline-offset-2">
              Enter your class code
            </Link>{" "}
            for Pro access at no cost.
          </div>
        </TabsContent>

        <TabsContent value="b2b" className="space-y-6">
          <p className="mx-auto max-w-2xl text-center text-sm text-muted-foreground">
            New teachers start with a 7-day free trial (10 seats). Students in an active class get Pro
            access automatically.
          </p>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {TEACHER_ORDER.map((id) => {
              const plan = TEACHER_PLANS[id];
              return (
                <PlanCard
                  key={id}
                  name={plan.name}
                  subtitle={`${plan.seats} student seats`}
                  badge={id === "pro" ? "POPULAR" : undefined}
                  price={`$${plan.priceUsd}`}
                  priceNote={`per month · $${(plan.priceUsd / plan.seats).toFixed(2)} per student`}
                  features={TEACHER_FEATURES[id]}
                >
                  {renderPaidButton(`teacher_${id}`, id, "teacher", id === "pro")}
                </PlanCard>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      <ActivationRequestDialog plan={setupPlan} onClose={() => setSetupPlan(null)} />
    </div>
  );
}
