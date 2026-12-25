"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export async function toggleLessonProgressAction(
  lessonId: string,
  completed: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  if (completed) {
    const { error } = await supabase
      .from("lesson_progress")
      .upsert({ user_id: user.id, lesson_id: lessonId }, { onConflict: "user_id,lesson_id" });
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase
      .from("lesson_progress")
      .delete()
      .eq("user_id", user.id)
      .eq("lesson_id", lessonId);
    if (error) return { ok: false, error: error.message };
  }

  revalidatePath("/lessons");
  return { ok: true };
}
