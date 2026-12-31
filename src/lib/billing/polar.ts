import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { BILLING_PLAN_IDS, type BillingInterval, type BillingPlanId } from "@/lib/billing/plans";
import { getSiteUrl } from "@/lib/env";

const PRODUCT_ENV: Record<BillingPlanId, Partial<Record<BillingInterval, string>>> = {
  pro: { month: "POLAR_PRODUCT_PRO_MONTHLY", year: "POLAR_PRODUCT_PRO_YEARLY" },
  max: { month: "POLAR_PRODUCT_MAX_MONTHLY", year: "POLAR_PRODUCT_MAX_YEARLY" },
  teacher_starter: { month: "POLAR_PRODUCT_TEACHER_STARTER" },
  teacher_pro: { month: "POLAR_PRODUCT_TEACHER_PRO" },
  teacher_academy: { month: "POLAR_PRODUCT_TEACHER_ACADEMY" },
};

const DAY_MS = 24 * 60 * 60 * 1000;
/** Renewal webhooks can arrive a little after the period ends. */
const RENEWAL_GRACE_MS = DAY_MS;
/** How long access stays on while Polar retries a failed renewal payment. */
const PAST_DUE_GRACE_MS = 7 * DAY_MS;
const SIGNATURE_TOLERANCE_SEC = 5 * 60;
/** Pinned, because Polar changes its default version every quarter. */
const API_VERSION = "2026-10";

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

/** POLAR_ENV is the name in our docs; POLAR_SERVER is its older name. */
function isSandbox(): boolean {
  return (env("POLAR_ENV") ?? env("POLAR_SERVER")) === "sandbox";
}

/**
 * Checkout stays closed unless a payment could also be turned into access:
 * the webhook needs its secret and the service-role key.
 */
export function isBillingConfigured(): boolean {
  return Boolean(
    (env("BILLING_PROVIDER") ?? "polar") === "polar" &&
      env("POLAR_ACCESS_TOKEN") &&
      env("POLAR_WEBHOOK_SECRET") &&
      env("SUPABASE_SERVICE_ROLE_KEY"),
  );
}

async function polarPost(path: string, body: unknown): Promise<unknown> {
  const base = isSandbox() ? "https://sandbox-api.polar.sh" : "https://api.polar.sh";
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("POLAR_ACCESS_TOKEN")}`,
      "Content-Type": "application/json",
      "Polar-Version": API_VERSION,
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Polar ${path} returned ${res.status}`);
  return res.json();
}

/** Returns the hosted checkout URL, or null when this plan has no product id configured. */
export async function createPolarCheckout(input: {
  userId: string;
  email: string | null;
  plan: BillingPlanId;
  interval: BillingInterval;
}): Promise<string | null> {
  const productId = getProductId(input.plan, input.interval);
  if (!productId) return null;
  const site = getSiteUrl();
  const data = await polarPost("/v1/checkouts/", {
    products: [productId],
    external_customer_id: input.userId,
    ...(input.email ? { customer_email: input.email } : {}),
    metadata: { user_id: input.userId, target_tier: input.plan, billing_cycle: input.interval },
    success_url: `${site}/billing/success?tier=${input.plan}`,
    return_url: `${site}/pricing?canceled=1`,
  });
  return z.object({ url: z.string().url() }).parse(data).url;
}

/** Polar's own page for changing the plan or card, cancelling, and downloading invoices. */
export async function createPolarPortalUrl(userId: string): Promise<string> {
  const data = await polarPost("/v1/customer-sessions/", {
    external_customer_id: userId,
    return_url: `${getSiteUrl()}/settings?tab=plan`,
  });
  return z.object({ customer_portal_url: z.string().url() }).parse(data).customer_portal_url;
}

/**
 * Endpoints created since 8 September 2026 follow Standard Webhooks: the key is the base64 text
 * after "whsec_". Older ones sign with the UTF-8 bytes of the whole secret. Both are accepted.
 */
function signingKeys(secret: string): Buffer[] {
  const keys = [Buffer.from(secret, "utf8")];
  const standard = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  if (secret.startsWith("whsec_") && standard.length > 0) keys.push(standard);
  return keys;
}

/**
 * Standard Webhooks signature check.
 * https://polar.sh/docs/integrate/webhooks/delivery
 */
export function verifyPolarSignature(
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

  const expected = signingKeys(secret).map((key) =>
    createHmac("sha256", key).update(`${id}.${timestamp}.${rawBody}`).digest(),
  );
  return signatures.split(" ").some((entry) => {
    const [version, value] = entry.split(",", 2);
    if (version !== "v1" || !value) return false;
    const given = Buffer.from(value, "base64");
    return expected.some((e) => given.length === e.length && timingSafeEqual(given, e));
  });
}

const dateString = z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Invalid date");
const customerSchema = z.object({ external_id: z.string().nullish() });
const subscriptionSchema = z.object({
  id: z.string().min(1),
  status: z.string().min(1),
  product_id: z.string(),
  recurring_interval: z.string().nullish(),
  current_period_start: dateString,
  current_period_end: dateString,
  cancel_at_period_end: z.boolean(),
  ended_at: dateString.nullish(),
  created_at: dateString,
  modified_at: dateString.nullish(),
  metadata: z.record(z.string(), z.unknown()).nullish(),
});
const envelopeSchema = z.object({ type: z.string(), data: z.unknown() });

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

export type ParsedPolarEvent =
  | { kind: "change"; change: BillingChange }
  | { kind: "ignored"; reason: string };

/**
 * Reads the subscription's current state from the payload instead of trusting the event name,
 * because Polar does not guarantee delivery order. A cancelled plan stays on until the end of
 * the period already paid for. Throws when a payload we rely on has an unexpected shape.
 */
export function parsePolarEvent(body: unknown, nowMs = Date.now()): ParsedPolarEvent {
  const { type, data } = envelopeSchema.parse(body);

  let sub: z.infer<typeof subscriptionSchema>;
  let customer: z.infer<typeof customerSchema>;
  if (type.startsWith("subscription.")) {
    const parsed = subscriptionSchema.extend({ customer: customerSchema }).parse(data);
    sub = parsed;
    customer = parsed.customer;
  } else if (type === "order.paid") {
    const order = z
      .object({ customer: customerSchema, subscription: subscriptionSchema.nullish() })
      .parse(data);
    if (!order.subscription) return { kind: "ignored", reason: "order without a subscription" };
    sub = order.subscription;
    customer = order.customer;
  } else {
    return { kind: "ignored", reason: "event type not used" };
  }

  // The product decides the plan: after an upgrade in the portal the checkout metadata is out of date.
  const metadataPlan = BILLING_PLAN_IDS.find((p) => p === sub.metadata?.target_tier);
  const plan = getPlanByProductId(sub.product_id) ?? metadataPlan;
  if (!plan) return { kind: "ignored", reason: "unknown product" };

  const userId = z.guid().safeParse(customer.external_id ?? sub.metadata?.user_id);
  if (!userId.success) return { kind: "ignored", reason: "no Orbis user id" };

  let accessUntilMs: number;
  if (sub.status === "active" || sub.status === "trialing") {
    accessUntilMs =
      Date.parse(sub.current_period_end) + (sub.cancel_at_period_end ? 0 : RENEWAL_GRACE_MS);
  } else if (sub.status === "past_due") {
    accessUntilMs = Date.parse(sub.current_period_start) + PAST_DUE_GRACE_MS;
  } else {
    accessUntilMs = Math.min(sub.ended_at ? Date.parse(sub.ended_at) : nowMs, nowMs);
  }

  return {
    kind: "change",
    change: {
      eventType: type,
      occurredAt: sub.modified_at ?? sub.created_at,
      userId: userId.data,
      plan,
      interval:
        sub.recurring_interval === "month" || sub.recurring_interval === "year"
          ? sub.recurring_interval
          : null,
      subscriptionId: sub.id,
      providerStatus: sub.status,
      cancelAtPeriodEnd: sub.cancel_at_period_end,
      accessUntil: new Date(accessUntilMs).toISOString(),
    },
  };
}
