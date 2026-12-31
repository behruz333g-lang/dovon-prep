"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { QUIZ_LENGTH, quizResultSchema, type QuizResult } from "@/lib/lessons/types";
import { createClient } from "@/lib/supabase/server";

const inputSchema = z.object({
  lessonId: z.guid(),
  answers: z.array(z.number().int().min(0).max(3)).length(QUIZ_LENGTH),
});

export async function submitLessonQuizAction(
  lessonId: string,
  answers: number[],
): Promise<{ ok: true; result: QuizResult } | { ok: false; error: string }> {
  await requireOnboardedUser(["student"]);
  const input = inputSchema.safeParse({ lessonId, answers });
  if (!input.success) return { ok: false, error: "Answer all five questions first." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("submit_lesson_quiz", {
    p_lesson_id: input.data.lessonId,
    p_answers: input.data.answers,
  });
  const result = quizResultSchema.safeParse(data);
  if (error || !result.success) {
    return { ok: false, error: "Your answers could not be checked. Please try again." };
  }

  revalidatePath("/lessons");
  revalidatePath("/ielts/lessons");
  return { ok: true, result: result.data };
}
