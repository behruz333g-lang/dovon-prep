"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import type { OptionKey } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export async function submitPracticeAnswerAction(input: {
  questionId: string;
  selectedOption: OptionKey;
  timeSpentSec: number;
}): Promise<
  | { ok: true; isCorrect: boolean; correctOption: OptionKey; explanation: string }
  | { ok: false; error: string }
> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("submit_practice_answer", {
    p_question_id: input.questionId,
    p_selected_option: input.selectedOption,
    p_time_spent_sec: Math.min(86400, Math.max(0, Math.round(input.timeSpentSec))),
  });

  if (error || !data || typeof data !== "object" || Array.isArray(data)) {
    return { ok: false, error: error?.message ?? "Could not submit answer" };
  }

  const payload = data as {
    is_correct?: unknown;
    correct_option?: unknown;
    explanation?: unknown;
  };
  const opt = payload.correct_option;
  const correct: OptionKey =
    opt === "A" || opt === "B" || opt === "C" || opt === "D" ? opt : "A";

  revalidatePath("/dashboard");
  revalidatePath("/practice");
  revalidatePath("/mistake-bank");

  return {
    ok: true,
    isCorrect: Boolean(payload.is_correct),
    correctOption: correct,
    explanation: typeof payload.explanation === "string" ? payload.explanation : "",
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
    .update({ is_mastered: isMastered })
    .eq("id", mistakeId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/mistake-bank");
  revalidatePath("/dashboard");
  return { ok: true };
}
