import "server-only";
import type { BillingInterval, BillingPlanId } from "@/lib/billing/plans";
import {
  createDodoCheckout,
  createDodoPortalUrl,
  isDodoConfigured,
  parseDodoEvent,
  verifyDodoSignature,
} from "@/lib/billing/dodo";
import {
  createPolarCheckout,
  createPolarPortalUrl,
  isBillingConfigured as isPolarConfigured,
  parsePolarEvent,
  verifyPolarSignature,
} from "@/lib/billing/polar";
import type { ParsedBillingEvent } from "@/lib/billing/types";
import { createAdminClient } from "@/lib/supabase/admin";

export type BillingProvider = "dodo" | "polar";

/** BILLING_PROVIDER picks the provider; it counts only once all of its keys are set. */
export function getBillingProvider(): BillingProvider | null {
  const chosen = process.env.BILLING_PROVIDER?.trim() || "polar";
  if (chosen === "dodo") return isDodoConfigured() ? "dodo" : null;
  if (chosen === "polar") return isPolarConfigured() ? "polar" : null;
  return null;
}

export function isBillingConfigured(): boolean {
  return getBillingProvider() !== null;
}

export async function createCheckout(input: {
  userId: string;
  email: string | null;
  plan: BillingPlanId;
  interval: BillingInterval;
}): Promise<string | null> {
  const provider = getBillingProvider();
  if (provider === "dodo") return createDodoCheckout(input);
  if (provider === "polar") return createPolarCheckout(input);
  return null;
}

/** The provider's own billing page, or null when the user has no subscription there. */
export async function createPortalUrl(userId: string): Promise<string | null> {
  const provider = getBillingProvider();
  if (provider === "polar") return createPolarPortalUrl(userId);
  if (provider !== "dodo") return null;
  const { data, error } = await createAdminClient()
    .from("billing_subscriptions")
    .select("provider_subscription_id")
    .eq("user_id", userId)
    .eq("provider", "dodo")
    .order("last_event_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(`billing_subscriptions lookup failed: ${error.message}`);
  return data ? createDodoPortalUrl(data.provider_subscription_id) : null;
}

export function getWebhookSecret(provider: BillingProvider): string | null {
  const name = provider === "dodo" ? "DODO_WEBHOOK_SECRET" : "POLAR_WEBHOOK_SECRET";
  return process.env[name]?.trim() || null;
}

export function verifyWebhookSignature(
  provider: BillingProvider,
  rawBody: string,
  headers: Headers,
  secret: string,
): boolean {
  return provider === "dodo"
    ? verifyDodoSignature(rawBody, headers, secret)
    : verifyPolarSignature(rawBody, headers, secret);
}

export function parseWebhookEvent(provider: BillingProvider, body: unknown): ParsedBillingEvent {
  return provider === "dodo" ? parseDodoEvent(body) : parsePolarEvent(body);
}
