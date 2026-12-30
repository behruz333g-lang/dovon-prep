"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

export async function joinClassByCodeAction(
  code: string,
): Promise<
  | { ok: true; classId: string; className: string; teacherName: string }
  | { ok: false; error: string }
> {
  const { user } = await requireOnboardedUser(["student"]);
  const rate = checkRateLimit(`join-class:${user.id}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return { ok: false, error: `Too many attempts. Try again in ${rate.retryAfterSec}s.` };
  }

  const trimmed = code.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(trimmed)) {
    return { ok: false, error: "Enter a valid 6-character class code." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("join_class_by_code", {
    p_invite_code: trimmed,
  });

  if (error || !data || typeof data !== "object") {
    return {
      ok: false,
      error: error?.message ?? "Could not join class. Check the code or contact your teacher.",
    };
  }

  const payload = data as {
    class_id?: string;
    class_name?: string;
    teacher_name?: string;
  };

  if (!payload.class_id) {
    return { ok: false, error: "Could not join class." };
  }

  revalidatePath("/classes");
  revalidatePath("/classroom");
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  return {
    ok: true,
    classId: payload.class_id,
    className: payload.class_name ?? "Class",
    teacherName: payload.teacher_name ?? "Teacher",
  };
}

export async function leaveClassAction(
  classId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["student"]);
  if (!isValidUuid(classId)) {
    return { ok: false, error: "Invalid class ID." };
  }
  const supabase = await createClient();
  const { error } = await supabase.rpc("leave_class", { p_class_id: classId });
  if (error) {
    return { ok: false, error: error.message };
  }
  revalidatePath("/classes");
  revalidatePath("/classroom");
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  return { ok: true };
}
