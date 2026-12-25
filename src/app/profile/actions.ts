"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  country: z.string().trim().max(80).optional(),
  bio: z.string().trim().max(1000),
  targetScore: z
    .number()
    .int()
    .min(800)
    .max(1600)
    .refine((v) => v % 10 === 0, "Must be a multiple of 10")
    .nullable(),
});

export async function updateProfileAction(
  input: z.infer<typeof profileUpdateSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = profileUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous || !profile) {
    return { ok: false, error: "Authentication required" };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
      country: parsed.data.country || null,
      bio: parsed.data.bio,
      target_score: profile.role === "student" ? parsed.data.targetScore : profile.target_score,
    })
    .eq("id", user.id);

  if (error) {
    return { ok: false, error: error.message };
  }

  if (profile.username) {
    revalidatePath(`/profile/${profile.username}`);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function updateAvatarUrlAction(
  avatarUrl: string,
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

  if (profile.username) {
    revalidatePath(`/profile/${profile.username}`);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}
