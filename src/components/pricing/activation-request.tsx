"use client";

import * as React from "react";
import Link from "next/link";
import { GraduationCap, Send } from "lucide-react";
import { toast } from "sonner";
import { requestActivationAction, requestStudentActivationAction } from "@/app/pricing/actions";
import { Button } from "@/components/ui/button";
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
import { TEACHER_PLANS, type BillingPlanId, type TeacherPlanId } from "@/lib/billing/plans";
import { buildSupportUrl } from "@/lib/config/billing";

function getPlanLabel(plan: BillingPlanId): string {
  if (plan === "pro") return "Pro";
  if (plan === "max") return "Max";
  return TEACHER_PLANS[plan.replace("teacher_", "") as TeacherPlanId].name;
}

/** Shown while online checkout is not configured: the team activates the plan by hand. */
export function ActivationRequestDialog({
  plan,
  onClose,
}: {
  plan: BillingPlanId | null;
  onClose: () => void;
}) {
  const [telegram, setTelegram] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const label = plan ? getPlanLabel(plan) : "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!plan) return;
    setSubmitting(true);
    try {
      const contact = { telegramUsername: telegram, phone, notes };
      const res =
        plan === "pro" || plan === "max"
          ? await requestStudentActivationAction({ requestedPlan: plan, ...contact })
          : await requestActivationAction({
              requestedPlan: plan.replace("teacher_", "") as TeacherPlanId,
              ...contact,
            });
      if (!res.ok) {
        toast.error(res.error ?? "Could not send your request.");
        return;
      }
      toast.success("Request sent. We will contact you to activate your plan.");
      setTelegram("");
      setPhone("");
      setNotes("");
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={plan !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
        <DialogHeader>
          <DialogTitle className="orbis-serif text-xl text-[#0B1B34]">
            Online Checkout Opening Soon
          </DialogTitle>
          <DialogDescription>
            {plan === "pro"
              ? "Have a class code from your teacher? Join free through Classroom, or contact support to activate your plan."
              : `Contact support to activate ${label}, or leave your details and we will write to you.`}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 sm:grid-cols-2">
          {plan === "pro" && (
            <Button asChild className="min-h-11 gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
              <Link href="/classroom">
                <GraduationCap className="size-4" />
                <span>Join with Class Code</span>
              </Link>
            </Button>
          )}
          <Button variant="outline" asChild className="min-h-11 gap-2 rounded-lg border-[#CBD5E1]">
            <a href={buildSupportUrl(label)} target="_blank" rel="noopener noreferrer">
              <Send className="size-4 text-[#8F7448]" />
              <span>Contact support</span>
            </a>
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 border-t border-[#E2E8F0] pt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="activation-contact">Contact handle</Label>
              <Input
                id="activation-contact"
                required
                minLength={2}
                placeholder="@username"
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="activation-phone">Phone number</Label>
              <Input
                id="activation-phone"
                required
                minLength={7}
                placeholder="+1 (555) 234-5678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="activation-notes">Notes (optional)</Label>
            <Textarea
              id="activation-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-[#0B1B34] text-white hover:bg-[#13294B]"
            disabled={submitting}
          >
            {submitting ? "Sending…" : "Request activation"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
