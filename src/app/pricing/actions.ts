"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const teacherRequestSchema = z.object({
  requestedPlan: z.enum(["starter", "pro", "center", "markaz"]),
  telegramUsername: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(40),
  notes: z.string().trim().max(2000).optional(),
});

const studentRequestSchema = z.object({
  requestedPlan: z.enum(["student_pro", "student_all_access"]),
  telegramUsername: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(40),
  notes: z.string().trim().max(2000).optional(),
});

export async function requestActivationAction(
  input: z.infer<typeof teacherRequestSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = teacherRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid request details" };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { error } = await supabase.from("subscription_requests").insert({
    teacher_id: user.id,
    requested_plan: parsed.data.requestedPlan,
    telegram_username: parsed.data.telegramUsername,
    phone: parsed.data.phone,
    notes: parsed.data.notes ?? null,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/pricing");
  revalidatePath("/admin");
  return { ok: true };
}

export async function requestStudentActivationAction(
  input: z.infer<typeof studentRequestSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = studentRequestSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid request details" };
  }
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { error } = await supabase.from("student_subscription_requests").insert({
    student_id: user.id,
    requested_plan: parsed.data.requestedPlan,
    telegram_username: parsed.data.telegramUsername,
    phone: parsed.data.phone,
    notes: parsed.data.notes ?? null,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/pricing");
  revalidatePath("/admin");
  return { ok: true };
}
