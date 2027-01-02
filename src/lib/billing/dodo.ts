import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { BILLING_PLAN_IDS, type BillingInterval, type BillingPlanId } from "@/lib/billing/plans";
import type { BillingChange, ParsedBillingEvent } from "@/lib/billing/types";
import { getSiteUrl } from "@/lib/env";

const PRODUCT_ENV: Record<BillingPlanId, Partial<Record<BillingInterval, string>>> = {
  pro: { month: "DODO_PRODUCT_PRO_MONTHLY", year: "DODO_PRODUCT_PRO_YEARLY" },
  max: { month: "DODO_PRODUCT_MAX_MONTHLY", year: "DODO_PRODUCT_MAX_YEARLY" },
  teacher_starter: { month: "DODO_PRODUCT_TEACHER_STARTER" },
  teacher_pro: { month: "DODO_PRODUCT_TEACHER_PRO" },
  teacher_academy: { month: "DODO_PRODUCT_TEACHER_ACADEMY" },
};

const DAY_MS = 24 * 60 * 60 * 1000;
/** Renewal webhooks can arrive a little after the period ends. */
const RENEWAL_GRACE_MS = DAY_MS;
/** How long access stays on while Dodo retries a failed renewal (status on_hold). */
const ON_HOLD_GRACE_MS = 7 * DAY_MS;
const SIGNATURE_TOLERANCE_SEC = 5 * 60;

function env(name: string): string | null {
  return process.env[name]?.trim() || null;
}

function getProductId(plan: BillingPlanId, interval: BillingInterval): string | null {
  const name = PRODUCT_ENV[plan][interval];
  return name ? env(name) : null;
}

function getPlanByProductId(productId: string): BillingPlanId | null {
  for (const plan of BILLING_PLAN_IDS) {
    for (const name of Object.values(PRODUCT_ENV[plan])) {
      if (env(name) === productId) return plan;
    }
  }
  return null;
}

/** DODO_ENV=live takes real payments; anything else uses test mode. */
function apiBase(): string {
  return env("DODO_ENV") === "live" ? "https://live.dodopayments.com" : "https://test.dodopayments.com";
}

/** Checkout stays closed unless a payment could also be turned into access. */
export function isDodoConfigured(): boolean {
  return Boolean(
    env("DODO_API_KEY") && env("DODO_WEBHOOK_SECRET") && env("SUPABASE_SERVICE_ROLE_KEY"),
  );
}

async function dodoFetch(method: "GET" | "POST", path: string, body?: unknown): Promise<unknown> {
  const res = await fetch(`${apiBase()}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env("DODO_API_KEY")}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Dodo ${method} ${path.split("?")[0]} returned ${res.status}`);
  return res.json();
}

/** Returns the hosted checkout URL, or null when this plan has no product id configured. */
export async function createDodoCheckout(input: {
  userId: string;
  email: string | null;
  plan: BillingPlanId;
  interval: BillingInterval;
}): Promise<string | null> {
  const productId = getProductId(input.plan, input.interval);
  if (!productId) return null;
  const site = getSiteUrl();
  const data = await dodoFetch("POST", "/checkouts", {
    product_cart: [{ product_id: productId, quantity: 1 }],
    ...(input.email ? { customer: { email: input.email } } : {}),
    billing_currency: "USD",
    metadata: { user_id: input.userId, target_tier: input.plan, billing_cycle: input.interval },
    return_url: `${site}/billing/success?tier=${input.plan}`,
    cancel_url: `${site}/pricing?canceled=1`,
  });
  return z.object({ checkout_url: z.string().url() }).parse(data).checkout_url;
}

/** Dodo's own page for changing the card, cancelling and downloading invoices. */
export async function createDodoPortalUrl(subscriptionId: string): Promise<string> {
  const sub = z
    .object({ customer: z.object({ customer_id: z.string().min(1) }) })
    .parse(await dodoFetch("GET", `/subscriptions/${encodeURIComponent(subscriptionId)}`));
  const returnUrl = encodeURIComponent(`${getSiteUrl()}/settings?tab=plan`);
  const data = await dodoFetch(
    "POST",
    `/customers/${encodeURIComponent(sub.customer.customer_id)}/customer-portal/session?return_url=${returnUrl}`,
  );
  return z.object({ link: z.string().url() }).parse(data).link;
}

/**
 * Standard Webhooks signature check: the key is the base64 text after "whsec_".
 * https://docs.dodopayments.com/developer-resources/webhooks
 */
export function verifyDodoSignature(
  rawBody: string,
  headers: Headers,
  secret: string,
  nowMs = Date.now(),
): boolean {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const signatures = headers.get("webhook-signature");
  if (!id || !timestamp || !signatures || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(nowMs / 1000 - Number(timestamp)) > SIGNATURE_TOLERANCE_SEC) return false;

  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  if (key.length === 0) return false;
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${rawBody}`).digest();
  return signatures.split(" ").some((entry) => {
    const [version, value] = entry.split(",", 2);
    if (version !== "v1" || !value) return false;
    const given = Buffer.from(value, "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

const dateString = z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Invalid date");
const subscriptionSchema = z.object({
  subscription_id: z.string().min(1),
  product_id: z.string().min(1),
  status: z.string().min(1),
  next_billing_date: dateString.nullish(),
  cancel_at_next_billing_date: z.boolean().nullish(),
  payment_frequency_interval: z.string().nullish(),
  metadata: z.record(z.string(), z.unknown()).nullish(),
  customer: z.object({ email: z.string().nullish() }).nullish(),
});
const envelopeSchema = z.object({ type: z.string(), timestamp: dateString, data: z.unknown() });

/**
 * Reads the subscription's current state from the payload instead of trusting the event name,
 * because delivery order is not guaranteed. A cancelled plan stays on until the end of the
 * period already paid for. Throws when a payload we rely on has an unexpected shape.
 */
export function parseDodoEvent(body: unknown, nowMs = Date.now()): ParsedBillingEvent {
  const { type, timestamp, data } = envelopeSchema.parse(body);
  if (!type.startsWith("subscription.")) return { kind: "ignored", reason: "event type not used" };
  const sub = subscriptionSchema.parse(data);
  if (sub.status === "pending") return { kind: "ignored", reason: "subscription not paid yet" };

  // The product decides the plan: after a plan change the checkout metadata is out of date.
  const metadataPlan = BILLING_PLAN_IDS.find((p) => p === sub.metadata?.target_tier);
  const plan = getPlanByProductId(sub.product_id) ?? metadataPlan;
  if (!plan) return { kind: "ignored", reason: "unknown product" };

  const cancelAtPeriodEnd = sub.cancel_at_next_billing_date === true;
  const periodEndMs = sub.next_billing_date ? Date.parse(sub.next_billing_date) : null;
  let accessUntilMs: number;
  if (sub.status === "active" && periodEndMs !== null) {
    accessUntilMs = periodEndMs + (cancelAtPeriodEnd ? 0 : RENEWAL_GRACE_MS);
  } else if (sub.status === "on_hold") {
    accessUntilMs = Math.min((periodEndMs ?? nowMs) + ON_HOLD_GRACE_MS, nowMs + ON_HOLD_GRACE_MS);
  } else {
    accessUntilMs = nowMs;
  }

  const interval = sub.payment_frequency_interval?.toLowerCase();
  const change: Omit<BillingChange, "userId"> = {
    eventType: type,
    occurredAt: timestamp,
    plan,
    interval: interval === "month" || interval === "year" ? interval : null,
    subscriptionId: sub.subscription_id,
    providerStatus: sub.status,
    cancelAtPeriodEnd,
    accessUntil: new Date(accessUntilMs).toISOString(),
  };
  const userId = z.guid().safeParse(sub.metadata?.user_id);
  if (userId.success) return { kind: "change", change: { ...change, userId: userId.data } };
  return { kind: "unresolved", change, customerEmail: sub.customer?.email?.trim().toLowerCase() || null };
}
