"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { INVITE_COOKIE, parseInviteCode } from "@/lib/auth/invite";
import { getHomeForRole, getSessionContext } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const onboardingSchema = z.object({
  role: z.enum(["student", "teacher"]),
  fullName: z.string().trim().min(2).max(120),
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_]{3,30}$/, "Use 3–30 letters, numbers, or underscores."),
  targetScore: z
    .number()
    .int()
    .min(1200)
    .max(1600)
    .refine((v) => v % 10 === 0, "Must be a multiple of 10")
    .default(1400),
  testDate: z.iso.date().nullable().default(null),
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
    p_target_score: parsed.data.targetScore,
    p_active_exam: "sat",
  });

  if (error) {
    if (error.code === "23505" || error.message.toLowerCase().includes("username")) {
      return { ok: false, code: "username_taken" };
    }
    return { ok: false, code: "generic", message: error.message };
  }

  // The account is ready either way; a missing date can be added on the dashboard.
  if (parsed.data.role === "student" && parsed.data.testDate) {
    await supabase
      .from("profiles")
      .update({ sat_exam_date: parsed.data.testDate })
      .eq("id", user.id);
  }

  revalidatePath("/", "layout");
  // A student who came from a class invite link continues to that class.
  const jar = await cookies();
  const invite = parseInviteCode(jar.get(INVITE_COOKIE)?.value);
  jar.delete(INVITE_COOKIE);
  if (invite && data.role === "student") {
    return { ok: true, redirectTo: `/classroom?code=${invite}` };
  }
  return { ok: true, redirectTo: getHomeForRole(data.role) };
}
