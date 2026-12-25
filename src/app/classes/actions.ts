"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export async function joinClassByCodeAction(
  code: string,
): Promise<{ ok: true; classId: string } | { ok: false; error: string }> {
  await requireOnboardedUser(["student"]);
  const trimmed = code.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(trimmed)) {
    return { ok: false, error: "Enter a valid 6-character class code." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("join_class_by_code", {
    p_code: trimmed,
  });

  if (error || !data) {
    return {
      ok: false,
      error: error?.message ?? "Could not join class. Check the code or contact your teacher.",
    };
  }

  revalidatePath("/classes");
  revalidatePath("/dashboard");
  return { ok: true, classId: data };
}
