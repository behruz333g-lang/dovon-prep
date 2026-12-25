"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { requestActivationAction } from "@/app/pricing/actions";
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
import { Textarea } from "@/components/ui/textarea";
import { BILLING_CONFIG } from "@/lib/config/billing";
import { cn } from "@/lib/utils";

type PaidPlan = "starter" | "pro" | "center" | "markaz";

interface PlanTier {
  id: PaidPlan;
  name: string;
  seats: number;
  priceUzs: string;
  perStudent: string;
  popular?: boolean;
  features: string[];
}

const PLANS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    seats: 10,
    priceUzs: "500,000 UZS",
    perStudent: "50,000 UZS / student",
    features: [
      "Up to 10 active students",
      "Unlimited classes & join codes",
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
      "CSV progress exports & analytics",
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
      "All Pro features included",
      "Adaptive digital tests for every student",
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

export function PricingClient({
  viewerRole,
  currentPlan,
}: {
  viewerRole: string | null;
  currentPlan: string | null;
}) {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = React.useState<PaidPlan | null>(null);
  const [telegram, setTelegram] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;
    setSubmitting(true);
    try {
      const res = await requestActivationAction({
        requestedPlan: selectedPlan,
        telegramUsername: telegram,
        phone,
        notes,
      });
      if (!res.ok) {
        toast.error(res.error || "Could not submit request");
        return;
      }
      toast.success("Activation request sent! An administrator will activate your plan shortly.");
      setSelectedPlan(null);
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
          <span>7-day free trial (10 seats) included for every new tutor</span>
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Simple B2B Pricing in UZS
        </h1>
        <p className="mt-3 text-muted-foreground">
          Scale your SAT® preparation cohorts with adaptive digital tests, analytics, class chat, and live quiz battles.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "flex flex-col justify-between",
              plan.popular && "border-primary ring-2 ring-primary/20",
            )}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                {plan.popular && <Badge>Popular</Badge>}
              </div>
              <CardDescription>{plan.seats} active student seats</CardDescription>
              <div className="pt-3">
                <p className="font-mono text-2xl font-bold">{plan.priceUzs}</p>
                <p className="text-xs text-muted-foreground">
                  / month · {plan.perStudent}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              {viewerRole === "teacher" ? (
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {currentPlan === plan.id ? "Current Plan · Extend" : "Request Activation"}
                </Button>
              ) : (
                <Button
                  className="w-full"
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

      <Dialog open={Boolean(selectedPlan)} onOpenChange={(open) => !open && setSelectedPlan(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="capitalize">
              Request {selectedPlan} Plan Activation
            </DialogTitle>
            <DialogDescription>
              Share your Telegram handle and phone number. Our team activates paid seats manually after payment confirmation.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5 rounded-lg border bg-muted/40 p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-muted-foreground">Payment Card:</span>
              <span className="font-mono font-semibold">
                {BILLING_CONFIG.paymentCardNumber} · {BILLING_CONFIG.paymentCardHolder}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-muted-foreground">Support Telegram:</span>
              <a
                href={BILLING_CONFIG.supportTelegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-2"
              >
                {BILLING_CONFIG.supportTelegram}
              </a>
            </div>
            <p className="pt-1 text-muted-foreground">{BILLING_CONFIG.paymentInstructions}</p>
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
                placeholder="Center name or custom seat count (e.g. 60 seats for Markaz)..."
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
