import { NextResponse } from "next/server";
import { z } from "zod";
import { getStudentAccess } from "@/lib/access/student-access";
import { getSessionContext } from "@/lib/auth/session";
import { BILLING_PLAN_IDS, isTeacherPlan } from "@/lib/billing/plans";
import { createPolarCheckout, isBillingConfigured } from "@/lib/billing/polar";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";

export const runtime = "nodejs";

const bodySchema = z.object({
  plan: z.enum(BILLING_PLAN_IDS),
  interval: z.enum(["month", "year"]).default("month"),
});

function fail(status: number, code: string, error: string) {
  return NextResponse.json({ code, error }, { status });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) return fail(403, "forbidden", "Forbidden");

  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile || profile.is_suspended) {
    return fail(401, "unauthorized", "Please sign in first.");
  }
  if (!checkRateLimit(`billing-checkout:${user.id}`, 10, 60_000).allowed) {
    return fail(429, "rate_limited", "Too many attempts. Please wait a minute.");
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "invalid_request", "Unknown plan.");
  const { plan, interval } = parsed.data;
  if (profile.role !== (isTeacherPlan(plan) ? "teacher" : "student")) {
    return fail(403, "wrong_role", "This plan is not available for your account type.");
  }

  if (!isBillingConfigured()) {
    return fail(503, "billing_not_configured", "Online checkout is not open yet.");
  }

  // A second checkout would start a second subscription; plan changes belong in the portal.
  const access = await getStudentAccess(user.id);
  if (access.has_paid_subscription) {
    return fail(409, "already_subscribed", "You already have an active subscription.");
  }

  try {
    const url = await createPolarCheckout({ userId: user.id, email: user.email, plan, interval });
    if (!url) return fail(503, "billing_not_configured", "Online checkout is not open yet.");
    return NextResponse.json({ url });
  } catch (error) {
    console.error("[billing] checkout failed:", error instanceof Error ? error.message : "unknown");
    return fail(502, "provider_error", "Could not open checkout. Please try again.");
  }
}
