"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { ACTIVE_EXAM_COOKIE } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

const settingsProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  country: z.string().trim().max(80).optional(),
  bio: z.string().trim().max(1000).optional(),
  activeExam: z.enum(["sat", "ielts", "multilevel"]),
  targetScore: z
    .number()
    .int()
    .min(400)
    .max(1600)
    .refine((v) => v % 10 === 0, "SAT target must be a multiple of 10"),
  targetIeltsBand: z
    .number()
    .min(4.0)
    .max(9.0)
    .refine((v) => Math.round(v * 2) === v * 2, "IELTS band must be in 0.5 steps"),
  targetMultilevelScore: z.number().int().min(38).max(75),
  satExamDate: z.string().nullable().optional(),
  ieltsExamDate: z.string().nullable().optional(),
  multilevelExamDate: z.string().nullable().optional(),
});

export async function saveSettingsProfileAction(
  input: z.input<typeof settingsProfileSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = settingsProfileSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid settings values" };
  }

  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile) {
    return { ok: false, error: "Authentication required" };
  }

  const d = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: d.fullName,
      country: d.country || null,
      bio: d.bio ?? "",
      active_exam: d.activeExam,
      target_score: d.targetScore,
      target_ielts_band: d.targetIeltsBand,
      target_multilevel_score: d.targetMultilevelScore,
      sat_exam_date: d.satExamDate ? d.satExamDate : null,
      ielts_exam_date: d.ieltsExamDate ? d.ieltsExamDate : null,
      multilevel_exam_date: d.multilevelExamDate ? d.multilevelExamDate : null,
    })
    .eq("id", user.id);

  if (error) {
    return { ok: false, error: error.message };
  }

  const cookieStore = await cookies();
  cookieStore.set(ACTIVE_EXAM_COOKIE, d.activeExam, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function updateSettingsAvatarAction(
  avatarUrl: string | null,
): Promise<{ ok: boolean; error?: string }> {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile) {
    return { ok: false, error: "Authentication required" };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/settings");
  if (profile.username) {
    revalidatePath(`/profile/${profile.username}`);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}
