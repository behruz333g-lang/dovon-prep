"use server";

import { revalidatePath } from "next/cache";
import { getStudentAccess } from "@/lib/access/student-access";
import { accessRequiredCode, canAccessPlan } from "@/lib/access/types";
import { requireOnboardedUser } from "@/lib/auth/session";
import type { QuestionFormat } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Json, TablesInsert } from "@/types/database";

export async function startMockAttemptAction(
  mockExamId: string,
  options?: { forceNew?: boolean },
): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: exam } = await supabase
    .from("mock_exams")
    .select("id, required_plan")
    .eq("id", mockExamId)
    .maybeSingle();

  if (!exam) {
    return { ok: false, error: "Mock test not found" };
  }

  if (exam.required_plan !== "free") {
    const access = await getStudentAccess(user.id);
    if (!canAccessPlan(access.tier, exam.required_plan)) {
      return { ok: false, error: accessRequiredCode(exam.required_plan) };
    }
  }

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

  if (existing && !options?.forceNew) {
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

type ScopedAnswerInput = {
  questionId: string;
  /** Option letter, or the typed number when `format` is "spr". */
  answer: string | null;
  format: QuestionFormat;
  timeSpentSec: number;
  notes: string;
};

async function insertMissingScopedAnswers(
  userId: string,
  scopeColumn: "mock_attempt_id" | "assignment_id",
  scopeId: string,
  answers: ScopedAnswerInput[],
): Promise<{ ok: boolean; error?: string }> {
  if (answers.length === 0) return { ok: true };
  const supabase = await createClient();

  const { data: existingRows, error: existingErr } = await supabase
    .from("user_answers")
    .select("question_id")
    .eq("user_id", userId)
    .eq(scopeColumn, scopeId);

  if (existingErr) {
    return { ok: false, error: existingErr.message };
  }

  const existingIds = new Set((existingRows ?? []).map((r) => r.question_id));
  const missingRows: TablesInsert<"user_answers">[] = answers
    .filter((a) => !existingIds.has(a.questionId))
    .map((a) => ({
      user_id: userId,
      question_id: a.questionId,
      ...(scopeColumn === "mock_attempt_id"
        ? { mock_attempt_id: scopeId }
        : { assignment_id: scopeId }),
      selected_option: a.format === "mcq" ? a.answer : null,
      submitted_answer: a.format === "spr" ? (a.answer?.slice(0, 20) ?? null) : null,
      time_spent_sec: Math.min(86400, Math.max(0, Math.round(a.timeSpentSec))),
      notes: a.notes.slice(0, 10000),
    }));

  if (missingRows.length === 0) {
    return { ok: true };
  }

  const { error: insertErr } = await supabase.from("user_answers").insert(missingRows);
  if (!insertErr) {
    return { ok: true };
  }

  // Handle rare concurrent double-submit race by inserting rows individually and ignoring 23505 unique conflicts.
  if (insertErr.code === "23505") {
    for (const row of missingRows) {
      const { error: singleErr } = await supabase.from("user_answers").insert(row);
      if (singleErr && singleErr.code !== "23505") {
        return { ok: false, error: singleErr.message };
      }
    }
    return { ok: true };
  }

  return { ok: false, error: insertErr.message };
}

export async function submitModuleAnswersAction(
  attemptId: string,
  answers: ScopedAnswerInput[],
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  return insertMissingScopedAnswers(user.id, "mock_attempt_id", attemptId, answers);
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

export async function resumeSatBreakAction(
  attemptId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { error } = await supabase.rpc("resume_sat_break", {
    p_attempt_id: attemptId,
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  revalidatePath(`/mock-tests/${attemptId}`);
  return { ok: true };
}

export async function submitAssignmentAnswersAction(
  assignmentId: string,
  answers: ScopedAnswerInput[],
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const inserted = await insertMissingScopedAnswers(user.id, "assignment_id", assignmentId, answers);
  if (!inserted.ok) {
    return inserted;
  }

  const supabase = await createClient();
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
