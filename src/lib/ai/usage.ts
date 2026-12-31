import "server-only";
import type { createAdminClient } from "@/lib/supabase/admin";

/** Returned when no AI model produced a usable result. We never invent a score instead. */
export const AI_UNAVAILABLE_MESSAGE =
  "AI grading is temporarily unavailable. Your work is saved and this attempt was not counted. Please try again later.";

/** Gives back the use that `check_and_log_ai_usage` just charged. Call only after an AI failure. */
export async function refundAiUsage(
  admin: ReturnType<typeof createAdminClient>,
  userId: string,
  feature: "writing" | "speaking" | "feynman",
): Promise<void> {
  const { data: last } = await admin
    .from("ai_usage_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("feature", feature)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!last) return;
  const { error } = await admin.from("ai_usage_logs").delete().eq("id", last.id);
  if (error) console.error("[ai] Could not refund AI usage:", error.message);
}
