"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import type { ExamTrack, OptionKey } from "@/lib/questions";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

export async function toggleQuestionBookmarkAction(input: {
  examType: ExamTrack;
  questionId: string;
  bookmarked: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  if (!isValidUuid(input.questionId)) {
    return { ok: false, error: "Invalid question ID" };
  }
  const supabase = await createClient();

  if (input.bookmarked) {
    const { error } = await supabase.from("question_bookmarks").upsert(
      {
        user_id: user.id,
        exam_type: input.examType,
        question_id: input.questionId,
      },
      { onConflict: "user_id,exam_type,question_id" },
    );
    if (error) return { ok: false, error: "Failed to save bookmark" };
  } else {
    const { error } = await supabase
      .from("question_bookmarks")
      .delete()
      .eq("user_id", user.id)
      .eq("exam_type", input.examType)
      .eq("question_id", input.questionId);
    if (error) return { ok: false, error: "Failed to remove bookmark" };
  }

  revalidatePath("/practice");
  revalidatePath("/question-bank");
  return { ok: true };
}

export async function submitQuestionReportAction(input: {
  examType: ExamTrack;
  questionId: string;
  reason: "wrong_answer" | "typo" | "formatting" | "missing_image" | "other";
  details: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  if (!isValidUuid(input.questionId)) {
    return { ok: false, error: "Invalid question ID" };
  }

  const rate = checkRateLimit(`report-q:${user.id}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return { ok: false, error: `Too many reports submitted. Try again in ${rate.retryAfterSec}s.` };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("question_reports").insert({
    user_id: user.id,
    exam_type: input.examType,
    question_id: input.questionId,
    reason: input.reason,
    details: input.details.trim().slice(0, 2000),
  });

  if (error) return { ok: false, error: "Could not submit report" };
  return { ok: true };
}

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
