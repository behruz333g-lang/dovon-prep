"use server";

import { revalidatePath } from "next/cache";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { Json, TablesInsert } from "@/types/database";

export async function submitExamPracticeAction(input: {
  examQuestionId: string;
  answer: string;
  timeSpentSec: number;
}): Promise<
  | { ok: true; isCorrect: boolean; correctAnswer: string; explanation: string }
  | { ok: false; error: string }
> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("submit_exam_practice_answer", {
    p_exam_question_id: input.examQuestionId,
    p_answer: input.answer,
    p_time_spent_sec: Math.min(86400, Math.max(0, Math.round(input.timeSpentSec))),
  });

  if (error || !data || typeof data !== "object" || Array.isArray(data)) {
    return { ok: false, error: error?.message ?? "Could not grade answer" };
  }

  const payload = data as {
    is_correct?: unknown;
    correct_answer?: unknown;
    explanation?: unknown;
  };

  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  revalidatePath("/ielts/listening");
  revalidatePath("/ielts/reading");
  revalidatePath("/multilevel/listening");
  revalidatePath("/multilevel/reading");

  return {
    ok: true,
    isCorrect: Boolean(payload.is_correct),
    correctAnswer: typeof payload.correct_answer === "string" ? payload.correct_answer : "",
    explanation: typeof payload.explanation === "string" ? payload.explanation : "",
  };
}

export async function submitWritingEssayAction(input: {
  promptId: string;
  examType: "ielts" | "multilevel";
  essayText: string;
  timeSpentSec: number;
  assignmentId?: string | null;
}): Promise<{ ok: true; submissionId: string; wordCount: number } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const trimmed = input.essayText.trim();
  if (trimmed.length < 10) {
    return { ok: false, error: "Please write at least a few sentences before submitting." };
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("writing_submissions")
    .insert({
      user_id: user.id,
      prompt_id: input.promptId,
      assignment_id: input.assignmentId ?? null,
      essay_text: trimmed.slice(0, 25000),
      word_count: wordCount,
      time_spent_sec: Math.max(0, Math.round(input.timeSpentSec)),
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not submit essay" };
  }

  if (input.assignmentId) {
    await supabase.from("assignment_submissions").upsert(
      {
        assignment_id: input.assignmentId,
        student_id: user.id,
        status: "completed",
        completed_at: new Date().toISOString(),
        score_percent: 100,
        total_time_sec: Math.max(0, Math.round(input.timeSpentSec)),
      },
      { onConflict: "assignment_id,student_id" },
    );
  }

  revalidatePath(`/${input.examType}/writing`);
  revalidatePath(`/${input.examType}/dashboard`);
  revalidatePath("/teacher/grading");
  return { ok: true, submissionId: data.id, wordCount };
}

export async function submitSpeakingAttemptAction(input: {
  promptId: string;
  examType: "ielts" | "multilevel";
  audioUrl: string | null;
  notes: string;
  selfScore: number | null;
  assignmentId?: string | null;
}): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("speaking_attempts")
    .insert({
      user_id: user.id,
      prompt_id: input.promptId,
      assignment_id: input.assignmentId ?? null,
      audio_url: input.audioUrl,
      notes: input.notes.slice(0, 10000),
      self_score: input.selfScore,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not save speaking attempt" };
  }

  revalidatePath(`/${input.examType}/speaking`);
  revalidatePath(`/${input.examType}/dashboard`);
  revalidatePath("/teacher/grading");
  return { ok: true, attemptId: data.id };
}

export async function startMultiExamAttemptAction(
  mockId: string,
  examType: "ielts" | "multilevel",
): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: mock } = await supabase
    .from("multi_exam_mocks")
    .select("id, is_free")
    .eq("id", mockId)
    .maybeSingle();

  if (!mock) {
    return { ok: false, error: "Mock exam not found" };
  }

  if (!mock.is_free) {
    const access = await getStudentAccess(user.id);
    if (!access.has_full_access) {
      return { ok: false, error: "PRO_ACCESS_REQUIRED" };
    }
  }

  const { data: existing } = await supabase
    .from("multi_exam_attempts")
    .select("id")
    .eq("user_id", user.id)
    .eq("mock_id", mockId)
    .eq("status", "in_progress")
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existing) {
    return { ok: true, attemptId: existing.id };
  }

  const { data, error } = await supabase
    .from("multi_exam_attempts")
    .insert({
      user_id: user.id,
      mock_id: mockId,
      exam_type: examType,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not start mock exam" };
  }

  revalidatePath(`/${examType}/mock-tests`);
  return { ok: true, attemptId: data.id };
}

export async function saveMultiExamProgressAction(
  attemptId: string,
  progress: Json,
): Promise<void> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  await supabase
    .from("multi_exam_attempts")
    .update({ progress_json: progress ?? {} })
    .eq("id", attemptId)
    .eq("user_id", user.id)
    .eq("status", "in_progress");
}

export async function completeMultiExamAttemptAction(input: {
  attemptId: string;
  examType: "ielts" | "multilevel";
  answers: { examQuestionId: string; submittedAnswer: string; timeSpentSec: number }[];
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: existingRows, error: existingErr } = await supabase
    .from("exam_user_answers")
    .select("exam_question_id")
    .eq("user_id", user.id)
    .eq("multi_exam_attempt_id", input.attemptId);

  if (existingErr) {
    return { ok: false, error: existingErr.message };
  }

  const existingIds = new Set((existingRows ?? []).map((r) => r.exam_question_id));
  const missingRows: TablesInsert<"exam_user_answers">[] = input.answers
    .filter((a) => !existingIds.has(a.examQuestionId))
    .map((a) => ({
      user_id: user.id,
      exam_question_id: a.examQuestionId,
      multi_exam_attempt_id: input.attemptId,
      submitted_answer: a.submittedAnswer.trim(),
      time_spent_sec: Math.min(86400, Math.max(0, Math.round(a.timeSpentSec))),
    }));

  if (missingRows.length > 0) {
    const { error: insertErr } = await supabase.from("exam_user_answers").insert(missingRows);
    if (insertErr && insertErr.code !== "23505") {
      return { ok: false, error: insertErr.message };
    }
  }

  const { error: completeErr } = await supabase.rpc("complete_multi_exam_attempt", {
    p_attempt_id: input.attemptId,
  });

  if (completeErr) {
    return { ok: false, error: completeErr.message };
  }

  revalidatePath(`/${input.examType}/mock-tests/${input.attemptId}`);
  revalidatePath(`/${input.examType}/mock-tests`);
  revalidatePath(`/${input.examType}/dashboard`);
  return { ok: true };
}

export async function submitExamAssignmentAnswersAction(input: {
  assignmentId: string;
  answers: { examQuestionId: string; submittedAnswer: string; timeSpentSec: number }[];
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: existingRows, error: existingErr } = await supabase
    .from("exam_user_answers")
    .select("exam_question_id")
    .eq("user_id", user.id)
    .eq("assignment_id", input.assignmentId);

  if (existingErr) {
    return { ok: false, error: existingErr.message };
  }

  const existingIds = new Set((existingRows ?? []).map((r) => r.exam_question_id));
  const missingRows: TablesInsert<"exam_user_answers">[] = input.answers
    .filter((a) => !existingIds.has(a.examQuestionId))
    .map((a) => ({
      user_id: user.id,
      exam_question_id: a.examQuestionId,
      assignment_id: input.assignmentId,
      submitted_answer: a.submittedAnswer.trim(),
      time_spent_sec: Math.min(86400, Math.max(0, Math.round(a.timeSpentSec))),
    }));

  if (missingRows.length > 0) {
    const { error: insertErr } = await supabase.from("exam_user_answers").insert(missingRows);
    if (insertErr && insertErr.code !== "23505") {
      return { ok: false, error: insertErr.message };
    }
  }

  const { error: submitErr } = await supabase.rpc("submit_exam_assignment", {
    p_assignment_id: input.assignmentId,
  });

  if (submitErr) {
    return { ok: false, error: submitErr.message };
  }

  revalidatePath("/classes");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  return { ok: true };
}
