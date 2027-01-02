import { NextResponse } from "next/server";
import {
  getBillingProvider,
  getWebhookSecret,
  parseWebhookEvent,
  verifyWebhookSignature,
} from "@/lib/billing/provider";
import type { BillingChange, ParsedBillingEvent } from "@/lib/billing/types";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Called by the payment provider (Dodo or Polar), so there is no session or origin check: the signature is the authentication.
 * Any non-2xx answer makes the provider send the event again.
 */
export async function POST(request: Request) {
  const provider = getBillingProvider();
  const secret = provider ? getWebhookSecret(provider) : null;
  if (!provider || !secret) {
    return NextResponse.json({ error: "Billing is not configured" }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!verifyWebhookSignature(provider, rawBody, request.headers, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: ParsedBillingEvent;
  try {
    event = parseWebhookEvent(provider, JSON.parse(rawBody));
  } catch (error) {
    console.error("[billing] unreadable webhook:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Unreadable payload" }, { status: 400 });
  }
  if (event.kind === "ignored") {
    if (event.reason !== "event type not used") console.warn("[billing] webhook ignored:", event.reason);
    return NextResponse.json({ outcome: "ignored" }, { status: 202 });
  }

  const admin = createAdminClient();
  let change: BillingChange;
  if (event.kind === "unresolved") {
    const userId = await findBuyer(admin, provider, event.change.subscriptionId, event.customerEmail);
    if (!userId) {
      // A paid subscription nobody can be matched to: loud, and retried by the provider.
      console.error("[billing] no Orbis account for subscription", event.change.subscriptionId);
      return NextResponse.json({ error: "Unknown buyer" }, { status: 422 });
    }
    change = { ...event.change, userId };
  } else {
    change = event.change;
  }

  const { data: outcome, error } = await admin.rpc("apply_billing_event", {
    p_provider: provider,
    p_event_id: request.headers.get("webhook-id") ?? "",
    p_event_type: change.eventType,
    p_occurred_at: change.occurredAt,
    p_user_id: change.userId,
    p_plan: change.plan,
    p_interval: change.interval,
    p_subscription_id: change.subscriptionId,
    p_provider_status: change.providerStatus,
    p_cancel_at_period_end: change.cancelAtPeriodEnd,
    p_access_until: change.accessUntil,
  });
  if (error) {
    console.error("[billing] could not apply event:", error.message);
    return NextResponse.json({ error: "Could not apply event" }, { status: 500 });
  }
  return NextResponse.json({ outcome }, { status: 202 });
}

/** An earlier event of the same subscription, else the one account with the checkout email. */
async function findBuyer(
  admin: ReturnType<typeof createAdminClient>,
  provider: string,
  subscriptionId: string,
  email: string | null,
): Promise<string | null> {
  const { data: known } = await admin
    .from("billing_subscriptions")
    .select("user_id")
    .eq("provider", provider)
    .eq("provider_subscription_id", subscriptionId)
    .maybeSingle();
  if (known?.user_id) return known.user_id;
  if (!email) return null;
  const { data: byEmail } = await admin.from("profiles").select("id").ilike("email", email.replace(/[\\%_]/g, (c) => `\\${c}`)).limit(2);
  return byEmail?.length === 1 ? byEmail[0].id : null;
}
