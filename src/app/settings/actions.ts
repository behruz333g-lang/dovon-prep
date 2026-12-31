"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const settingsProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  country: z.string().trim().max(80).optional(),
  bio: z.string().trim().max(1000).optional(),
  targetScore: z
    .number()
    .int()
    .min(400)
    .max(1600)
    .refine((v) => v % 10 === 0, "Target score must be a multiple of 10"),
  satExamDate: z.string().nullable().optional(),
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
      target_score: d.targetScore,
      sat_exam_date: d.satExamDate ? d.satExamDate : null,
    })
    .eq("id", user.id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/settings");
  revalidatePath("/dashboard");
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
