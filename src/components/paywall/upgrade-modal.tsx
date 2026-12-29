"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Copy, Crown, GraduationCap, Lock, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { requestStudentActivationAction } from "@/app/pricing/actions";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { StudentAccessStatus } from "@/lib/access/types";
import { BILLING_CONFIG, buildTelegramReceiptUrl } from "@/lib/config/billing";
import { useI18n } from "@/lib/i18n/provider";

export function MockTierBadge({
  isFree,
  hasFullAccess,
}: {
  isFree: boolean;
  hasFullAccess: boolean;
}) {
  const { t } = useI18n();
  if (isFree) {
    return (
      <Badge className="border-emerald-500/30 bg-emerald-600/15 font-semibold text-emerald-700 hover:bg-emerald-600/20 dark:text-emerald-300">
        {t.portal.monetization.freeBadge}
      </Badge>
    );
  }
  if (hasFullAccess) {
    return (
      <Badge className="gap-1 border-amber-500/30 bg-amber-500/15 font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
        <Crown className="size-3" />
        <span>{t.portal.monetization.proUnlockedBadge}</span>
      </Badge>
    );
  }
  return (
    <Badge className="gap-1 border-amber-500/30 bg-amber-500/15 font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
      <Lock className="size-3" />
      <span>{t.portal.monetization.proBadge}</span>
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
            <p className="font-medium text-foreground">
              Full Pro Access Active via Teacher&apos;s Class
            </p>
            <p className="text-xs text-muted-foreground">
              All full-length Pro mocks unlocked + 5 daily AI Writing &amp; 5 AI Speaking evaluations.
            </p>
          </div>
        </div>
        <Badge className="bg-emerald-600 text-white">B2B Class Pro</Badge>
      </div>
    );
  }

  if (access.access_source === "b2c_pro") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5">
          <Crown className="size-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">
              {access.plan_name === "student_all_access"
                ? "All-Access Pass Active"
                : "Student Pro Active"}
            </p>
            <p className="text-xs text-muted-foreground">
              All Pro mocks unlocked + 5 daily AI evaluations per skill.
              {access.expires_at
                ? ` Valid until ${new Date(access.expires_at).toLocaleDateString()}.`
                : ""}
            </p>
          </div>
        </div>
        <Badge>PRO ACTIVE</Badge>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
        <div className="flex items-center gap-2.5">
          <Sparkles className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="font-medium text-foreground">
              Free Starter Plan — 10 Free SAT Mocks (#1–#5 IELTS/Multilevel) +{" "}
              {Math.max(0, 2 - access.ai_total_lifetime_used)}/2 Free AI Trials Left
            </p>
            <p className="text-xs text-muted-foreground">
              Upgrade to Student Pro (79,000 UZS/mo) or enter your teacher&apos;s class code to unlock everything free.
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
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mockTitle?: string;
}) {
  const { t } = useI18n();
  const [showForm, setShowForm] = React.useState(false);
  const [plan, setPlan] = React.useState<"student_pro" | "student_all_access">("student_pro");
  const [telegram, setTelegram] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      setShowForm(false);
    }
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await requestStudentActivationAction({
        requestedPlan: plan,
        telegramUsername: telegram,
        phone,
        notes,
      });
      if (!res.ok) {
        toast.error(res.error || "Could not submit activation request.");
        return;
      }
      toast.success("Student Pro request sent! Activation takes up to 15 minutes after receipt check.");
      setTelegram("");
      setPhone("");
      setNotes("");
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="size-5 text-amber-500" />
            <span>{t.portal.monetization.upgradeModalTitle}</span>
          </DialogTitle>
          <DialogDescription>
            {mockTitle
              ? `"${mockTitle}" requires Student Pro or an active Teacher Class membership.`
              : t.portal.monetization.upgradeModalDesc}
          </DialogDescription>
        </DialogHeader>

        {!showForm ? (
          <div className="space-y-4">
            <ul className="space-y-2 rounded-lg border bg-muted/30 p-3 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>All Pro Mock Exams across SAT, IELTS &amp; Multilevel</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>5 AI Writing + 5 AI Speaking evaluations every day</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>Full adaptive analytics &amp; official model answers</span>
              </li>
            </ul>

            <div className="space-y-2.5">
              <Button className="w-full justify-between" onClick={() => setShowForm(true)}>
                <span>{t.portal.monetization.unlockProCta}</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between" asChild>
                <Link href="/classes" onClick={() => onOpenChange(false)}>
                  <span className="truncate">{t.portal.monetization.enterClassCodeCta}</span>
                  <ArrowRight className="size-4 shrink-0" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2 rounded-lg border bg-muted/40 p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-muted-foreground">Payment Card:</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-semibold">
                    {BILLING_CONFIG.paymentCardNumber} · {BILLING_CONFIG.paymentCardHolder}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-6 gap-1 px-2 text-[11px]"
                    onClick={async () => {
                      await navigator.clipboard.writeText(BILLING_CONFIG.paymentCardNumber);
                      toast.success("Card number copied! / Karta raqami nusxalandi!");
                    }}
                  >
                    <Copy className="size-3" />
                    <span>Copy</span>
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-muted-foreground">Support Telegram:</span>
                <a
                  href={buildTelegramReceiptUrl({
                    planLabel: plan === "student_all_access" ? "All-Access Pass" : "Student Pro",
                    amountUzs: plan === "student_all_access" ? "119,000 UZS" : "79,000 UZS",
                    telegramHandle: telegram,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-2"
                >
                  <Send className="size-3" />
                  <span>Send Receipt on Telegram ({BILLING_CONFIG.supportTelegram})</span>
                </a>
              </div>
              <p className="pt-0.5 text-muted-foreground">{BILLING_CONFIG.paymentInstructions}</p>
            </div>

            <div className="space-y-1.5">
              <Label>Plan</Label>
              <Select
                value={plan}
                onValueChange={(v) => setPlan(v as "student_pro" | "student_all_access")}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student_pro">Student Pro (1 Exam) — 79,000 UZS / mo</SelectItem>
                  <SelectItem value="student_all_access">
                    All-Access Pass (SAT + IELTS + Multilevel) — 119,000 UZS / mo
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="stu-tg">Telegram Username</Label>
                <Input
                  id="stu-tg"
                  required
                  placeholder="@username"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="stu-phone">Phone Number</Label>
                <Input
                  id="stu-phone"
                  required
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="stu-notes">Preferred Exam / Notes (optional)</Label>
              <Textarea
                id="stu-notes"
                rows={2}
                placeholder="e.g. Unlock IELTS + SAT Pro..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
                disabled={submitting}
              >
                Back
              </Button>
              <Button type="submit" className="flex-1" disabled={submitting}>
                {submitting ? "Sending..." : "Submit Activation Request"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ProGateCard({
  mockTitle,
  backHref,
}: {
  mockTitle: string;
  backHref: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Card className="mx-auto max-w-xl border-amber-500/30">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Lock className="size-6" />
        </div>
        <CardTitle className="text-2xl">Pro Mock Test Locked</CardTitle>
        <CardDescription>
          <strong>{mockTitle}</strong> is part of the Pro exam bank. First 10 Full SAT Mocks (#1–#5 on
          IELTS &amp; Multilevel) are free.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button className="w-full gap-2" onClick={() => setOpen(true)}>
          <Crown className="size-4" />
          <span>Unlock with Student Pro (79,000 UZS/mo)</span>
        </Button>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/classes">Have a Teacher&apos;s Class Code? Enter it for Free Full Access</Link>
        </Button>
        <Button variant="ghost" className="w-full" asChild>
          <Link href={backHref}>Back to Mock Catalog</Link>
        </Button>
      </CardContent>
      <UpgradeModal open={open} onOpenChange={setOpen} mockTitle={mockTitle} />
    </Card>
  );
}
