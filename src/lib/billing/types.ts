import type { BillingInterval, BillingPlanId } from "@/lib/billing/plans";

/** One subscription state change, in the shape the apply_billing_event function takes. */
export interface BillingChange {
  eventType: string;
  occurredAt: string;
  userId: string;
  plan: BillingPlanId;
  interval: BillingInterval | null;
  subscriptionId: string;
  providerStatus: string;
  cancelAtPeriodEnd: boolean;
  accessUntil: string;
}

export type ParsedBillingEvent =
  | { kind: "change"; change: BillingChange }
  | { kind: "ignored"; reason: string }
  /** The payload names no Orbis user: the webhook finds one from the subscription or the email. */
  | { kind: "unresolved"; change: Omit<BillingChange, "userId">; customerEmail: string | null };
