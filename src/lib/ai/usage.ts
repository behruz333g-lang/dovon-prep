import "server-only";
import { NextResponse } from "next/server";
import { getStudentAccess } from "@/lib/access/student-access";
import type { StudentAccessStatus } from "@/lib/access/types";
import { getSessionContext } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";
import { tryCreateAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type AiFeature = "ask_ai" | "writing" | "speaking" | "feynman";

type Supabase = Awaited<ReturnType<typeof createClient>>;

const LIMIT_MESSAGES: Record<AiFeature, { upgrade: string; paid: string }> = {
  ask_ai: {
    upgrade: "You have used today's free Ask AI questions. Upgrade to Pro for 35 per day.",
    paid: "You have used today's Ask AI questions. The limit resets at midnight UTC.",
  },
  feynman: {
    upgrade: "You have used today's free teaching turns. Upgrade to Pro for 10 per day.",
    paid: "You have used today's teaching turns. The limit resets at midnight UTC.",
  },
  writing: {
    upgrade: "You have used your 2 free AI Writing trials. Upgrade to Pro or join a class for more.",
    paid: "You have used all AI Writing evaluations for this month. The limit resets on the 1st (UTC).",
  },
  speaking: {
    upgrade: "You have used your 2 free AI Speaking trials. Upgrade to Pro or join a class for more.",
    paid: "You have used all AI Speaking evaluations for this month. The limit resets on the 1st (UTC).",
  },
};

/** No model answered. Nothing was charged and nothing was made up; the UI offers Retry. */
export function aiUnavailable(): NextResponse {
  return NextResponse.json(
    {
      error: "Orbis AI is busy right now. Nothing was deducted from your limit. Please try again.",
      code: "ai_unavailable",
      retryable: true,
    },
    { status: 503, headers: { "Retry-After": "20" } },
  );
}

export function limitReached(feature: AiFeature, hasFullAccess: boolean): NextResponse {
  return NextResponse.json(
    {
      error: LIMIT_MESSAGES[feature][hasFullAccess ? "paid" : "upgrade"],
      reason: hasFullAccess ? "limit_reached" : "upgrade_required",
      upgradeRequired: !hasFullAccess,
      remaining: 0,
    },
    { status: 429 },
  );
}

/** Origin, sign-in, suspension and rate checks shared by every AI route. */
export async function openAiRequest(
  request: Request,
  name: string,
  perMinute: number,
): Promise<
  | { ok: true; userId: string; role: string; supabase: Supabase }
  | { ok: false; response: NextResponse }
> {
  const deny = (error: string, status: number, headers?: Record<string, string>) => ({
    ok: false as const,
    response: NextResponse.json({ error }, { status, headers }),
  });
  if (!verifySameOrigin(request)) return deny("Forbidden", 403);
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile?.role) return deny("Unauthorized", 401);
  if (profile.is_suspended) return deny("Account suspended", 403);
  const rate = checkRateLimit(`${name}:${user.id}`, perMinute, 60_000);
  if (!rate.allowed) {
    return deny("Too many requests. Please wait a moment.", 429, {
      "Retry-After": String(rate.retryAfterSec),
    });
  }
  return { ok: true, userId: user.id, role: profile.role, supabase: await createClient() };
}

/** Refuses before any model is called when nothing is left. */
export async function requireQuota(
  userId: string,
  feature: AiFeature,
): Promise<{ access: StudentAccessStatus; response: NextResponse | null }> {
  const access = await getStudentAccess(userId);
  const left = {
    ask_ai: access.ai_ask_remaining,
    feynman: access.ai_feynman_remaining,
    writing: access.ai_writing_remaining,
    speaking: access.ai_speaking_remaining,
  }[feature];
  return { access, response: left > 0 ? null : limitReached(feature, access.has_full_access) };
}

/**
 * Takes one use. Call it only when the model has already produced an answer and
 * before showing that answer: a failed call then costs nothing, and because the
 * database counts under a lock, parallel requests still cannot exceed the limit.
 */
export async function chargeAiUsage(
  supabase: Supabase,
  feature: AiFeature,
  examType: "sat" | "ielts",
): Promise<{ ok: true; remaining: number } | { ok: false; response: NextResponse }> {
  const { data, error } = await supabase.rpc("check_and_log_ai_usage", {
    p_feature: feature,
    p_exam_type: examType,
  });
  if (error) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unable to verify your AI limit." }, { status: 500 }),
    };
  }
  const quota = (data ?? {}) as { allowed?: boolean; remaining?: number; has_full_access?: boolean };
  if (!quota.allowed) {
    return { ok: false, response: limitReached(feature, Boolean(quota.has_full_access)) };
  }
  return { ok: true, remaining: quota.remaining ?? 0 };
}

/** Gives back the last use when an answer broke off midway. */
export async function refundAiUsage(userId: string, feature: AiFeature): Promise<boolean> {
  const admin = tryCreateAdminClient();
  if (!admin) return false;
  const { data: last } = await admin
    .from("ai_usage_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("feature", feature)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!last) return false;
  const { error } = await admin.from("ai_usage_logs").delete().eq("id", last.id);
  if (error) console.error("[ai] Could not refund AI usage:", error.message);
  return !error;
}
