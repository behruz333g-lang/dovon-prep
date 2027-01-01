"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createClient } from "@/lib/supabase/server";

const progressSchema = z.object({
  chapterId: z.string().uuid(),
  completed: z.boolean(),
  drillScore: z.number().int().min(0).max(100).optional(),
  drillTotal: z.number().int().min(0).max(100).optional(),
});

export type SaveBookProgressResult =
  | { ok: true; firstCompletion: boolean; xpAwarded: number }
  | { ok: false; error: string };

/** Records reading progress; the database checks access and awards XP once per chapter. */
export async function saveBookProgressAction(input: {
  chapterId: string;
  completed: boolean;
  drillScore?: number;
  drillTotal?: number;
}): Promise<SaveBookProgressResult> {
  const { user } = await requireOnboardedUser(["student"]);
  const parsed = progressSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid progress data" };
  const limit = checkRateLimit(`books:progress:${user.id}`, 60, 60_000);
  if (!limit.allowed) return { ok: false, error: "Too many updates. Try again in a minute." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("save_book_progress", {
    p_chapter_id: parsed.data.chapterId,
    p_completed: parsed.data.completed,
    p_drill_score: parsed.data.drillScore,
    p_drill_total: parsed.data.drillTotal,
  });
  if (error || !data || typeof data !== "object" || Array.isArray(data)) {
    const message = error?.message ?? "Could not save progress";
    return { ok: false, error: message.includes("PRO_ACCESS_REQUIRED") ? "PRO_ACCESS_REQUIRED" : message };
  }

  revalidatePath("/books", "layout");
  revalidatePath("/dashboard");
  return {
    ok: true,
    firstCompletion: data.first_completion === true,
    xpAwarded: typeof data.xp_awarded === "number" ? data.xp_awarded : 0,
  };
}
