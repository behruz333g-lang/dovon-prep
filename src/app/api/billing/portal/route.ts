import { NextResponse } from "next/server";
import { getSessionContext } from "@/lib/auth/session";
import { createPolarPortalUrl, isBillingConfigured } from "@/lib/billing/polar";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { user } = await getSessionContext();
  if (!user || user.isAnonymous) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }
  if (!checkRateLimit(`billing-portal:${user.id}`, 10, 60_000).allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  }
  if (!isBillingConfigured()) {
    return NextResponse.json({ error: "Billing is not available right now." }, { status: 503 });
  }
  try {
    return NextResponse.json({ url: await createPolarPortalUrl(user.id) });
  } catch (error) {
    console.error("[billing] portal failed:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { error: "Could not open billing. Please try again." },
      { status: 502 },
    );
  }
}
