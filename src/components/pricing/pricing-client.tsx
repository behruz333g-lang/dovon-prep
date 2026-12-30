"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, Crown, GraduationCap, Send, Sparkles, Users } from "lucide-react";
import { toast } from "sonner";
import {
  requestActivationAction,
  requestStudentActivationAction,
} from "@/app/pricing/actions";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { BILLING_CONFIG, buildTelegramReceiptUrl } from "@/lib/config/billing";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type TeacherPaidPlan = "starter" | "pro" | "center" | "markaz";
type StudentPaidPlan = "student_pro" | "student_all_access";

interface TeacherPlanTier {
  id: TeacherPaidPlan;
  name: string;
  seats: number;
  priceUzs: string;
  perStudent: string;
  popular?: boolean;
  features: string[];
}

interface StudentPlanTier {
  id: "free" | StudentPaidPlan;
  name: string;
  subtitle: string;
  priceUzs: string;
  popular?: boolean;
  features: string[];
}

const TEACHER_PLANS: TeacherPlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    seats: 10,
    priceUzs: "500,000 UZS",
    perStudent: "50,000 UZS / student",
    features: [
      "Up to 10 active students",
      "Free Full Pro access for every enrolled student",
      "Assignment builder & progress matrix",
      "Top 5 Most Missed Board Presenter",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    seats: 15,
    priceUzs: "675,000 UZS",
    perStudent: "45,000 UZS / student",
    popular: true,
    features: [
      "Up to 15 active students",
      "Real-time class group chat & DMs",
      "Kahoot-style Live Battle host console",
      "AI pre-checked Writing & Speaking grading queue",
    ],
  },
  {
    id: "center",
    name: "Center",
    seats: 25,
    priceUzs: "1,000,000 UZS",
    perStudent: "40,000 UZS / student",
    features: [
      "Up to 25 active students",
      "SAT, IELTS & Multilevel classes combined",
      "Adaptive mocks unlocked for every student",
      "Priority onboarding support",
    ],
  },
  {
    id: "markaz",
    name: "Markaz",
    seats: 50,
    priceUzs: "1,750,000+ UZS",
    perStudent: "35,000 UZS / student",
    features: [
      "50+ active students",
      "Full learning center cohort capacity",
      "Live Battles & classroom projection",
      "Dedicated setup assistance",
    ],
  },
];

const STUDENT_PLANS: StudentPlanTier[] = [
  {
    id: "free",
    name: "Free Starter",
    subtitle: "Explore every exam track",
    priceUzs: "0 UZS",
    features: [
      "30 Free Full Mocks (#1–#10 on SAT, IELTS & Multilevel)",
      "4,400+ Practice Questions & 2,700+ Curated Vocabulary Words",
      "Mistake Bank, Score Calculator, Cheat-Sheets & 5/day Ask AI",
      "2 free AI Writing / Speaking trials",
    ],
  },
  {
    id: "student_pro",
    name: "Student Pro",
    subtitle: "Single-exam serious prep",
    priceUzs: "79,000 UZS",
    popular: true,
    features: [
      "All 90 Full Mocks unlocked (30 SAT + 30 IELTS + 30 Multilevel)",
      "5 AI Writing + 5 AI Speaking + 25 Ask AI evaluations per day",
      "4,400+ Questions, 2,700+ Vocab Words (SAT + 20 IELTS + 20 Multilevel Units)",
      "Parent-ready PDF Progress Reports & full analytics",
    ],
  },
  {
    id: "student_all_access",
    name: "All-Access Pass",
    subtitle: "SAT + IELTS + Multilevel",
    priceUzs: "119,000 UZS",
    features: [
      "All 3 exam tracks & all 90 Full Mocks (SAT, IELTS & Multilevel) unlocked",
      "5 AI Writing + 5 AI Speaking + 25 Ask AI per day",
      "Audio pronunciation & grammar corrections",
      "Priority Telegram support",
    ],
  },
];

export function PricingClient({
  viewerRole,
  currentPlan,
  studentAccessSource,
}: {
  viewerRole: string | null;
  currentPlan: string | null;
  studentAccessSource?: "b2c_pro" | "b2b_class" | "free" | null;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const defaultTab = viewerRole === "teacher" ? "b2b" : "b2c";

  const [selectedTeacherPlan, setSelectedTeacherPlan] = React.useState<TeacherPaidPlan | null>(null);
  const [selectedStudentPlan, setSelectedStudentPlan] = React.useState<StudentPaidPlan | null>(null);

  const [telegram, setTelegram] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const activeModalPlan = selectedTeacherPlan ?? selectedStudentPlan;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeModalPlan) return;
    setSubmitting(true);
    try {
      const res = selectedTeacherPlan
        ? await requestActivationAction({
            requestedPlan: selectedTeacherPlan,
            telegramUsername: telegram,
            phone,
            notes,
          })
        : selectedStudentPlan
          ? await requestStudentActivationAction({
              requestedPlan: selectedStudentPlan,
              telegramUsername: telegram,
              phone,
              notes,
            })
          : { ok: false, error: "No plan selected" };

      if (!res.ok) {
        toast.error(res.error || "Could not submit request");
        return;
      }
      toast.success("Activation request sent! An administrator will activate your plan shortly.");
      setSelectedTeacherPlan(null);
      setSelectedStudentPlan(null);
      setTelegram("");
      setPhone("");
      setNotes("");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="secondary" className="mb-3 gap-1">
          <Sparkles className="size-3.5 text-summit" />
          <span>SAT® · IELTS Academic · Multilevel (CEFR)</span>
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Simple Pricing in UZS
        </h1>
        <p className="mt-3 text-muted-foreground">
          Choose independent B2C Student Pro prep or scale your academy with unified B2B teacher seats (your enrolled students get Full Pro Access automatically).
        </p>
      </div>

      <Tabs defaultValue={defaultTab} className="space-y-8">
        <div className="flex justify-center">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="b2c" className="gap-1.5">
              <GraduationCap className="size-4" />
              <span>{t.portal.monetization.pricingB2cTab}</span>
            </TabsTrigger>
            <TabsTrigger value="b2b" className="gap-1.5">
              <Users className="size-4" />
              <span>{t.portal.monetization.pricingB2bTab}</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="b2c" className="space-y-6">
          {studentAccessSource === "b2b_class" && (
            <div className="mx-auto max-w-3xl rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm">
              You already have <strong>Full Pro Access</strong> via your teacher&apos;s active B2B class!
            </div>
          )}

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {STUDENT_PLANS.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-white",
                  plan.popular
                    ? "border-[#0B1B34] border-t-2 border-t-[#8F7448] shadow-[0_1px_3px_rgba(11,27,52,0.08)]"
                    : "border-[#E2E8F0]",
                )}
              >
                <CardHeader className={cn(plan.popular && "border-b border-[#1E3A5F] bg-[#0B1B34] text-white")}>
                  <div className="flex items-center justify-between">
                    <CardTitle className={cn("text-lg font-semibold", plan.popular ? "text-white" : "text-[#0B1B34]")}>
                      {plan.name}
                    </CardTitle>
                    {plan.popular && (
                      <Badge className="rounded-md border border-[#8F7448] bg-[#13294B] font-mono text-[10px] font-semibold text-white hover:bg-[#13294B]">
                        RECOMMENDED
                      </Badge>
                    )}
                  </div>
                  <CardDescription className={plan.popular ? "text-[#CBD5E1]" : "text-[#64748B]"}>
                    {plan.subtitle}
                  </CardDescription>
                  <div className="pt-3">
                    <p className="orbis-mono text-2xl font-semibold">{plan.priceUzs}</p>
                    <p className={cn("text-xs", plan.popular ? "text-[#CBD5E1]" : "text-[#64748B]")}>
                      {plan.id === "free" ? "Forever free" : "/ month"}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-2.5 text-sm text-[#0A1220]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#0B1B34]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="border-t border-[#E2E8F0] pt-4">
                  {plan.id === "free" ? (
                    <Button className="h-9 w-full rounded-lg border-[#CBD5E1]" variant="outline" asChild>
                      <Link href={viewerRole ? "/dashboard" : "/signup"}>
                        {viewerRole ? "Open Portal" : "Start Free"}
                      </Link>
                    </Button>
                  ) : viewerRole === "student" ? (
                    <Button
                      className={cn(
                        "h-9 w-full gap-1.5 rounded-lg font-medium",
                        plan.popular && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
                      )}
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => setSelectedStudentPlan(plan.id as StudentPaidPlan)}
                    >
                      <Crown className="size-4" />
                      <span>
                        {currentPlan === plan.id ? "Current Plan · Extend" : "Request Activation"}
                      </span>
                    </Button>
                  ) : (
                    <Button
                      className={cn(
                        "h-9 w-full rounded-lg font-medium",
                        plan.popular && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
                      )}
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/signup">Sign up as Student</Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mx-auto max-w-3xl rounded-xl border bg-muted/30 p-4 text-center text-sm text-muted-foreground">
            Studying with a tutor or learning center?{" "}
            <Link href="/classes" className="font-medium text-primary underline underline-offset-2">
              Enter your Teacher&apos;s Class Code
            </Link>{" "}
            for Free Full Pro Access!
          </div>
        </TabsContent>

        <TabsContent value="b2b" className="space-y-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline">
              7-day free trial (10 seats) included for every new tutor · Students in active classes get Full Pro automatically
            </Badge>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TEACHER_PLANS.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-white",
                  plan.popular
                    ? "border-[#0B1B34] border-t-2 border-t-[#8F7448] shadow-[0_1px_3px_rgba(11,27,52,0.08)]"
                    : "border-[#E2E8F0]",
                )}
              >
                <CardHeader className={cn(plan.popular && "border-b border-[#1E3A5F] bg-[#0B1B34] text-white")}>
                  <div className="flex items-center justify-between">
                    <CardTitle className={cn("text-lg font-semibold", plan.popular ? "text-white" : "text-[#0B1B34]")}>
                      {plan.name}
                    </CardTitle>
                    {plan.popular && (
                      <Badge className="rounded-md border border-[#8F7448] bg-[#13294B] font-mono text-[10px] font-semibold text-white hover:bg-[#13294B]">
                        POPULAR
                      </Badge>
                    )}
                  </div>
                  <CardDescription className={plan.popular ? "text-[#CBD5E1]" : "text-[#64748B]"}>
                    {plan.seats} active student seats
                  </CardDescription>
                  <div className="pt-3">
                    <p className="orbis-mono text-2xl font-semibold">{plan.priceUzs}</p>
                    <p className={cn("text-xs", plan.popular ? "text-[#CBD5E1]" : "text-[#64748B]")}>
                      / month · {plan.perStudent}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="pt-5">
                  <ul className="space-y-2.5 text-sm text-[#0A1220]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#0B1B34]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="border-t border-[#E2E8F0] pt-4">
                  {viewerRole === "teacher" ? (
                    <Button
                      className={cn(
                        "h-9 w-full rounded-lg font-medium",
                        plan.popular && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
                      )}
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => setSelectedTeacherPlan(plan.id)}
                    >
                      {currentPlan === plan.id ? "Current Plan · Extend" : "Request Activation"}
                    </Button>
                  ) : (
                    <Button
                      className={cn(
                        "h-9 w-full rounded-lg font-medium",
                        plan.popular && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
                      )}
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/signup">Start 7-Day Free Trial</Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(activeModalPlan)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTeacherPlan(null);
            setSelectedStudentPlan(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="capitalize">
              Request {activeModalPlan?.replaceAll("_", " ")} Activation
            </DialogTitle>
            <DialogDescription>
              Share your Telegram handle and phone number. Our team activates paid access manually after payment confirmation.
            </DialogDescription>
          </DialogHeader>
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
                  planLabel: activeModalPlan?.replaceAll("_", " ") ?? "Pro",
                  amountUzs:
                    selectedStudentPlan === "student_all_access"
                      ? "119,000 UZS"
                      : selectedStudentPlan === "student_pro"
                        ? "79,000 UZS"
                        : TEACHER_PLANS.find((p) => p.id === selectedTeacherPlan)?.priceUzs ?? "Paid Plan",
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
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="req-tg">Telegram Username</Label>
              <Input
                id="req-tg"
                required
                placeholder="@username"
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="req-phone">Phone Number</Label>
              <Input
                id="req-phone"
                required
                placeholder="+998 90 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="req-notes">Notes (optional)</Label>
              <Textarea
                id="req-notes"
                rows={3}
                placeholder={
                  selectedTeacherPlan
                    ? "Center name or custom seat count..."
                    : "Preferred exam track (SAT / IELTS / Multilevel)..."
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Sending…" : "Submit Request"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
