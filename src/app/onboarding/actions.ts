"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getHomeForRole, getSessionContext } from "@/lib/auth/session";
import { ACTIVE_EXAM_COOKIE } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

const onboardingSchema = z.object({
  role: z.enum(["student", "teacher"]),
  activeExam: z.enum(["sat", "ielts", "multilevel"]).default("sat"),
  fullName: z.string().trim().min(2).max(120),
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_]{3,30}$/, "Use 3–30 letters, numbers, or underscores."),
  country: z.string().trim().max(80).optional(),
  bio: z.string().trim().max(1000).optional(),
  targetScore: z
    .number()
    .int()
    .min(800)
    .max(1600)
    .refine((v) => v % 10 === 0, "Must be a multiple of 10")
    .default(1400),
  targetIeltsBand: z
    .number()
    .min(1)
    .max(9)
    .default(7.5),
  targetMultilevelScore: z
    .number()
    .int()
    .min(0)
    .max(75)
    .default(65),
});

export type OnboardingResult =
  | { ok: true; redirectTo: string }
  | { ok: false; code: "username_taken" | "generic"; message?: string };

export async function completeOnboardingAction(
  input: z.input<typeof onboardingSchema>,
): Promise<OnboardingResult> {
  const parsed = onboardingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      code: "generic",
      message: parsed.error.issues[0]?.message,
    };
  }

  const { user } = await getSessionContext();
  if (!user || user.isAnonymous) {
    return { ok: false, code: "generic", message: "Authentication required." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("complete_onboarding", {
    p_role: parsed.data.role,
    p_username: parsed.data.username.toLowerCase(),
    p_full_name: parsed.data.fullName,
    p_country: parsed.data.country || undefined,
    p_bio: parsed.data.bio ?? "",
    p_target_score: parsed.data.targetScore,
    p_active_exam: parsed.data.activeExam,
    p_target_ielts_band: parsed.data.targetIeltsBand,
    p_target_multilevel_score: parsed.data.targetMultilevelScore,
  });

  if (error) {
    if (error.code === "23505" || error.message.toLowerCase().includes("username")) {
      return { ok: false, code: "username_taken" };
    }
    return { ok: false, code: "generic", message: error.message };
  }

  const cookieStore = await cookies();
  cookieStore.set(ACTIVE_EXAM_COOKIE, data.active_exam, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  revalidatePath("/", "layout");
  return { ok: true, redirectTo: getHomeForRole(data.role, data.active_exam) };
}
