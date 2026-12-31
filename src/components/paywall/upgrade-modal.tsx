"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Crown, GraduationCap, Lock, Sparkles } from "lucide-react";
import { ActivationRequestDialog } from "@/components/pricing/activation-request";
import { useCheckout } from "@/components/pricing/use-checkout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { canAccessPlan, type PlanTier, type StudentAccessStatus } from "@/lib/access/types";
import { STUDENT_PRICES_USD, type BillingPlanId, type StudentPlanId } from "@/lib/billing/plans";
import { useI18n } from "@/lib/i18n/provider";

const PLAN_LABEL: Record<StudentPlanId, string> = { pro: "Pro", max: "Max" };

const PLAN_SUMMARY: Record<StudentPlanId, string[]> = {
  pro: [
    "Every Pro mock for SAT and IELTS Academic",
    "35 Ask AI questions per day",
    "15 AI Writing and 10 AI Speaking evaluations per month",
  ],
  max: [
    "Everything in Pro, plus every Elite mock",
    "Unlimited Ask AI and Feynman",
    "Unlimited AI Writing and AI Speaking evaluations",
  ],
};

function toPaidPlan(requiredPlan: string): StudentPlanId {
  return requiredPlan === "pro" ? "pro" : "max";
}

export function MockTierBadge({ requiredPlan, tier }: { requiredPlan: string; tier: PlanTier }) {
  const { t } = useI18n();
  if (requiredPlan === "free") {
    return (
      <Badge className="border-emerald-500/30 bg-emerald-600/15 font-semibold text-emerald-700 hover:bg-emerald-600/20 dark:text-emerald-300">
        {t.portal.monetization.freeBadge}
      </Badge>
    );
  }
  const Icon = canAccessPlan(tier, requiredPlan) ? Crown : Lock;
  return (
    <Badge className="gap-1 border-amber-500/30 bg-amber-500/15 font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
      <Icon className="size-3" />
      <span>{PLAN_LABEL[toPaidPlan(requiredPlan)].toUpperCase()}</span>
    </Badge>
  );
}

export function AccessStatusBanner({ access }: { access: StudentAccessStatus }) {
  const [modalOpen, setModalOpen] = React.useState(false);

  if (access.access_source === "b2b_class") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="font-medium text-foreground">Pro access through your teacher&apos;s class</p>
            <p className="text-xs text-muted-foreground">
              Every Pro mock is unlocked, with monthly AI Writing and Speaking evaluations.
            </p>
          </div>
        </div>
        <Badge className="bg-emerald-600 text-white">CLASS PRO</Badge>
      </div>
    );
  }

  if (access.tier !== "free") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5">
          <Crown className="size-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">{PLAN_LABEL[access.tier]} is active</p>
            <p className="text-xs text-muted-foreground">
              {access.tier === "max" ? "Every mock is unlocked." : "Every Pro mock is unlocked."}
              {access.expires_at ? ` Valid until ${access.expires_at.slice(0, 10)}.` : ""}
            </p>
          </div>
        </div>
        <Badge>{PLAN_LABEL[access.tier].toUpperCase()}</Badge>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5">
          <Sparkles className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-medium text-foreground">Free plan: mocks #1–#3 are open</p>
            <p className="text-xs text-muted-foreground">
              AI trials left: {access.ai_writing_remaining} Writing, {access.ai_speaking_remaining}{" "}
              Speaking. Upgrade to Pro (${STUDENT_PRICES_USD.pro.month}/mo) or enter your
              teacher&apos;s class code to unlock more.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" asChild>
            <Link href="/classes">Enter Class Code</Link>
          </Button>
          <Button size="sm" onClick={() => setModalOpen(true)} className="gap-1">
            <Crown className="size-3.5" />
            <span>Unlock Pro</span>
          </Button>
        </div>
      </div>
      <UpgradeModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}

export function UpgradeModal({
  open,
  onOpenChange,
  mockTitle,
  requiredPlan = "pro",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mockTitle?: string;
  requiredPlan?: string;
}) {
  const { t } = useI18n();
  const [setupPlan, setSetupPlan] = React.useState<BillingPlanId | null>(null);
  const { busy, startCheckout } = useCheckout((plan) => {
    onOpenChange(false);
    setSetupPlan(plan);
  });
  const needed = toPaidPlan(requiredPlan);
  const plans: StudentPlanId[] = needed === "max" ? ["max"] : ["pro", "max"];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Crown className="size-5 text-amber-500" />
              <span>
                {needed === "max" ? "Unlock with Max" : t.portal.monetization.upgradeModalTitle}
              </span>
            </DialogTitle>
            <DialogDescription>
              {mockTitle
                ? `"${mockTitle}" is part of the ${PLAN_LABEL[needed]} plan.`
                : t.portal.monetization.upgradeModalDesc}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {plans.map((plan) => (
              <div key={plan} className="space-y-3 rounded-lg border bg-muted/30 p-3 text-sm">
                <p className="flex items-baseline justify-between font-semibold">
                  <span>{PLAN_LABEL[plan]}</span>
                  <span className="font-mono">${STUDENT_PRICES_USD[plan].month}/mo</span>
                </p>
                <ul className="space-y-1.5">
                  {PLAN_SUMMARY[plan].map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full justify-between"
                  variant={plan === needed ? "default" : "outline"}
                  disabled={busy}
                  onClick={() => void startCheckout(plan, "month")}
                >
                  <span>{busy ? "Opening…" : `Get ${PLAN_LABEL[plan]}`}</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            ))}
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <Button variant="link" className="h-auto p-0" asChild>
                <Link href="/pricing" onClick={() => onOpenChange(false)}>
                  Compare plans and yearly prices
                </Link>
              </Button>
              {needed === "pro" && (
                <Button variant="link" className="h-auto p-0" asChild>
                  <Link href="/classes" onClick={() => onOpenChange(false)}>
                    {t.portal.monetization.enterClassCodeCta}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <ActivationRequestDialog plan={setupPlan} onClose={() => setSetupPlan(null)} />
    </>
  );
}

/** Full-page lock for a mock or feature that the current plan does not include. */
export function PlanGateCard({
  title,
  description,
  requiredPlan = "pro",
  mockTitle,
  backHref,
  backLabel,
}: {
  title: string;
  description: string;
  requiredPlan?: string;
  mockTitle?: string;
  backHref: string;
  backLabel: string;
}) {
  const [open, setOpen] = React.useState(false);
  const needed = toPaidPlan(requiredPlan);

  return (
    <Card className="mx-auto max-w-xl border-amber-500/30">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Lock className="size-6" />
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button className="w-full gap-2" onClick={() => setOpen(true)}>
          <Crown className="size-4" />
          <span>
            Unlock with {PLAN_LABEL[needed]} (${STUDENT_PRICES_USD[needed].month}/mo)
          </span>
        </Button>
        {needed === "pro" && (
          <Button variant="outline" className="w-full" asChild>
            <Link href="/classes">I have a class code</Link>
          </Button>
        )}
        <Button variant="ghost" className="w-full" asChild>
          <Link href={backHref}>{backLabel}</Link>
        </Button>
      </CardContent>
      <UpgradeModal
        open={open}
        onOpenChange={setOpen}
        mockTitle={mockTitle}
        requiredPlan={requiredPlan}
      />
    </Card>
  );
}

export function QuestionBankPreviewNotice({ shown, locked }: { shown: number; locked: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
      <p>
        Free preview: {shown.toLocaleString("en-US")} questions. Upgrade to Pro for{" "}
        {locked.toLocaleString("en-US")} more.
      </p>
      <Button size="sm" className="gap-1" onClick={() => setOpen(true)}>
        <Crown className="size-3.5" />
        <span>Unlock Pro</span>
      </Button>
      <UpgradeModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
