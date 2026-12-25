"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import type { OptionKey } from "@/lib/questions";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function submitPracticeAnswerAction(input: {
  questionId: string;
  selectedOption: OptionKey;
  timeSpentSec: number;
}): Promise<
  | { ok: true; isCorrect: boolean; correctOption: OptionKey; explanation: string }
  | { ok: false; error: string }
> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: inserted, error } = await supabase
    .from("user_answers")
    .insert({
      user_id: user.id,
      question_id: input.questionId,
      selected_option: input.selectedOption,
      time_spent_sec: Math.min(86400, Math.max(0, Math.round(input.timeSpentSec))),
    })
    .select("is_correct")
    .single();

  if (error || !inserted) {
    return { ok: false, error: error?.message ?? "Could not submit answer" };
  }

  // User already answered this question; use service role to read explanation & answer key
  const admin = createAdminClient();
  const { data: q } = await admin
    .from("questions")
    .select("correct_option,explanation")
    .eq("id", input.questionId)
    .single();

  const correct =
    q?.correct_option === "A" ||
    q?.correct_option === "B" ||
    q?.correct_option === "C" ||
    q?.correct_option === "D"
      ? q.correct_option
      : "A";

  revalidatePath("/dashboard");
  revalidatePath("/practice");
  revalidatePath("/mistake-bank");

  return {
    ok: true,
    isCorrect: inserted.is_correct,
    correctOption: correct,
    explanation: q?.explanation ?? "",
  };
}

export async function toggleMistakeMasteredAction(
  mistakeId: string,
  isMastered: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { error } = await supabase
    .from("mistake_bank")
    .update({ is_mastered: isMastered, updated_at: new Date().toISOString() })
    .eq("id", mistakeId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/mistake-bank");
  revalidatePath("/dashboard");
  return { ok: true };
}
