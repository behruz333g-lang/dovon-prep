import { NextResponse } from "next/server";
import { isBillingConfigured, parsePolarEvent, verifyPolarSignature } from "@/lib/billing/polar";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Called by Polar, so there is no session or origin check: the signature is the authentication.
 * Any non-2xx answer makes Polar send the event again.
 */
export async function POST(request: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET?.trim();
  if (!secret || !isBillingConfigured()) {
    return NextResponse.json({ error: "Billing is not configured" }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!verifyPolarSignature(rawBody, request.headers, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
  }

  let event: ReturnType<typeof parsePolarEvent>;
  try {
    event = parsePolarEvent(JSON.parse(rawBody));
  } catch (error) {
    console.error("[billing] unreadable webhook:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Unreadable payload" }, { status: 400 });
  }
  if (event.kind === "ignored") {
    if (event.reason !== "event type not used") console.warn("[billing] webhook ignored:", event.reason);
    return NextResponse.json({ outcome: "ignored" }, { status: 202 });
  }

  const { change } = event;
  const { data: outcome, error } = await createAdminClient().rpc("apply_billing_event", {
    p_provider: "polar",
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
