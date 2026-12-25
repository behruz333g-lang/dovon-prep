"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import type { OptionKey } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export async function startMockAttemptAction(
  mockExamId: string,
): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  // Resume existing in-progress attempt if present
  const { data: existing } = await supabase
    .from("mock_attempts")
    .select("id")
    .eq("user_id", user.id)
    .eq("mock_exam_id", mockExamId)
    .eq("status", "in_progress")
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existing) {
    return { ok: true, attemptId: existing.id };
  }

  const { data, error } = await supabase
    .from("mock_attempts")
    .insert({ user_id: user.id, mock_exam_id: mockExamId })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not start mock test" };
  }
  revalidatePath("/mock-tests");
  return { ok: true, attemptId: data.id };
}

export async function saveMockProgressAction(
  attemptId: string,
  progress: Json,
): Promise<void> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  // Ownership enforced both by auth.uid() inside RPC and role check above
  void user;
  await supabase.rpc("save_mock_progress", {
    p_attempt_id: attemptId,
    p_progress: progress,
  });
}

export async function submitModuleAnswersAction(
  attemptId: string,
  answers: {
    questionId: string;
    selectedOption: OptionKey | null;
    timeSpentSec: number;
    notes: string;
  }[],
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const rows = answers.map((a) => ({
    user_id: user.id,
    question_id: a.questionId,
    mock_attempt_id: attemptId,
    selected_option: a.selectedOption,
    time_spent_sec: Math.min(86400, Math.max(0, Math.round(a.timeSpentSec))),
    notes: a.notes.slice(0, 10000),
  }));

  const { error } = await supabase.from("user_answers").upsert(rows, {
    onConflict: "user_id,mock_attempt_id,question_id",
    ignoreDuplicates: true,
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function advanceMockModuleAction(
  attemptId: string,
): Promise<{ ok: true; completed: boolean } | { ok: false; error: string }> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("advance_mock_module", {
    p_attempt_id: attemptId,
  });

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Failed to advance module" };
  }

  revalidatePath(`/mock-tests/${attemptId}`);
  revalidatePath("/mock-tests");
  revalidatePath("/dashboard");
  return { ok: true, completed: data.status === "completed" };
}

export async function submitAssignmentAnswersAction(
  assignmentId: string,
  answers: {
    questionId: string;
    selectedOption: OptionKey | null;
    timeSpentSec: number;
    notes: string;
  }[],
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const rows = answers.map((a) => ({
    user_id: user.id,
    question_id: a.questionId,
    assignment_id: assignmentId,
    selected_option: a.selectedOption,
    time_spent_sec: Math.min(86400, Math.max(0, Math.round(a.timeSpentSec))),
    notes: a.notes.slice(0, 10000),
  }));

  const { error: insertError } = await supabase.from("user_answers").upsert(rows, {
    onConflict: "user_id,assignment_id,question_id",
    ignoreDuplicates: true,
  });

  if (insertError) {
    return { ok: false, error: insertError.message };
  }

  const { error: submitError } = await supabase.rpc("submit_assignment", {
    p_assignment_id: assignmentId,
  });

  if (submitError) {
    return { ok: false, error: submitError.message };
  }

  revalidatePath("/classes");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function saveWordQuickAction(input: {
  word: string;
  contextSentence: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const clean = input.word.trim().slice(0, 200);
  if (!clean) return { ok: false, error: "Empty word" };

  const supabase = await createClient();
  const { error } = await supabase.from("saved_words").upsert(
    {
      user_id: user.id,
      word: clean,
      context_sentence: input.contextSentence.slice(0, 1000) || null,
    },
    { onConflict: "user_id,word" },
  );

  if (error) {
    return { ok: false, error: error.message };
  }
  revalidatePath("/saved-words");
  return { ok: true };
}
