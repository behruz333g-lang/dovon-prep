"use server";

import { evidenceFromExplanation, namedParagraph } from "@/lib/exam/evidence";
import { revalidatePath } from "next/cache";
import { getStudentAccess } from "@/lib/access/student-access";
import { accessRequiredCode, canAccessPlan } from "@/lib/access/types";
import { requireOnboardedUser } from "@/lib/auth/session";
import { parseTranscriptSegments, type TranscriptSegment } from "@/lib/audio/transcript";
import type { IeltsSection } from "@/lib/scoring/ielts-scoring";
import { createClient } from "@/lib/supabase/server";
import type { Json, TablesInsert } from "@/types/database";

export interface PracticeReveal {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
  /** Exact words of the passage or script. */
  evidence: string | null;
  /** Reading: the paragraph to look in when there is no exact quote. */
  evidenceParagraph: string | null;
  trap: string | null;
  /** Reading passage or listening script. */
  passage: string;
  transcript: TranscriptSegment[];
}

/** With `allowRetry` a wrong answer is reported without the key, so the student can try once more. */
export async function submitExamPracticeAction(input: {
  examQuestionId: string;
  answer: string;
  timeSpentSec: number;
  allowRetry?: boolean;
}): Promise<
  | { ok: true; retry: true }
  | { ok: true; retry: false; isCorrect: boolean; correctAnswer: string; explanation: string }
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
  revalidatePath("/ielts/listening");
  revalidatePath("/ielts/reading");

  if (input.allowRetry && payload.is_correct !== true) return { ok: true, retry: true };
  return {
    ok: true,
    retry: false,
    isCorrect: Boolean(payload.is_correct),
    correctAnswer: typeof payload.correct_answer === "string" ? payload.correct_answer : "",
    explanation: typeof payload.explanation === "string" ? payload.explanation : "",
  };
}

/** Answer, evidence and transcript of a practice question the student has already answered. */
export async function revealExamQuestionAction(
  examQuestionId: string,
): Promise<{ ok: true; reveal: PracticeReveal } | { ok: false; error: string }> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_tutor_question", {
    p_kind: "exam",
    p_question_id: examQuestionId,
  });
  const q = data as {
    unlocked?: boolean;
    is_correct?: boolean | null;
    answer?: string;
    explanation?: string | null;
    evidence?: string | null;
    trap?: string | null;
    passage?: string | null;
    transcript?: Json;
  } | null;
  if (error || !q?.unlocked || !q.answer) {
    return { ok: false, error: error?.message ?? "Answer this question first." };
  }
  const explanation = q.explanation ?? "";
  const passage = q.passage ?? "";
  const evidence = q.evidence ?? evidenceFromExplanation(explanation, passage);
  return {
    ok: true,
    reveal: {
      isCorrect: q.is_correct === true,
      correctAnswer: q.answer,
      explanation,
      evidence,
      evidenceParagraph: evidence ? null : namedParagraph(explanation, passage),
      trap: q.trap ?? null,
      passage,
      transcript: parseTranscriptSegments(q.transcript),
    },
  };
}

export async function submitWritingEssayAction(input: {
  promptId: string;
  examType: "ielts";
  essayText: string;
  timeSpentSec: number;
  assignmentId?: string | null;
  mockAttemptId?: string | null;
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
      multi_exam_attempt_id: input.mockAttemptId ?? null,
      essay_text: trimmed.slice(0, 25000),
      word_count: wordCount,
      time_spent_sec: Math.max(0, Math.round(input.timeSpentSec)),
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not submit essay" };
  }

  // The database marks linked homework as completed (migration 025).
  if (input.assignmentId) {
    revalidatePath("/classes");
    revalidatePath("/classroom");
  }

  revalidatePath(`/${input.examType}/writing`);
  revalidatePath(`/${input.examType}/dashboard`);
  revalidatePath("/teacher/grading");
  return { ok: true, submissionId: data.id, wordCount };
}

export async function submitSpeakingAttemptAction(input: {
  promptId: string;
  examType: "ielts";
  audioUrl: string | null;
  notes: string;
  selfScore: number | null;
  assignmentId?: string | null;
  mockAttemptId?: string | null;
}): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("speaking_attempts")
    .insert({
      user_id: user.id,
      prompt_id: input.promptId,
      assignment_id: input.assignmentId ?? null,
      multi_exam_attempt_id: input.mockAttemptId ?? null,
      audio_url: input.audioUrl,
      notes: input.notes.slice(0, 10000),
      self_score: input.selfScore,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not save speaking attempt" };
  }

  if (input.assignmentId) {
    revalidatePath("/classes");
    revalidatePath("/classroom");
  }

  revalidatePath(`/${input.examType}/speaking`);
  revalidatePath(`/${input.examType}/dashboard`);
  revalidatePath("/teacher/grading");
  return { ok: true, attemptId: data.id };
}

export async function startMultiExamAttemptAction(
  mockId: string,
  examType: "ielts",
): Promise<{ ok: true; attemptId: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: mock } = await supabase
    .from("multi_exam_mocks")
    .select("id, required_plan")
    .eq("id", mockId)
    .maybeSingle();

  if (!mock) {
    return { ok: false, error: "Mock exam not found" };
  }

  if (mock.required_plan !== "free") {
    const access = await getStudentAccess(user.id);
    if (!canAccessPlan(access.tier, mock.required_plan)) {
      return { ok: false, error: accessRequiredCode(mock.required_plan) };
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

/** Starts a section clock on the server (or resumes it) and returns the seconds left. */
export async function startMultiExamSectionAction(
  attemptId: string,
  section: IeltsSection,
): Promise<{ ok: true; secondsLeft: number } | { ok: false; error: string }> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("start_multi_exam_section", {
    p_attempt_id: attemptId,
    p_section: section,
  });
  if (error || typeof data !== "number") {
    return { ok: false, error: error?.message ?? "Could not start this section" };
  }
  return { ok: true, secondsLeft: data };
}

interface MultiExamProgress {
  answers: Record<string, string>;
  writingTexts?: Record<string, string>;
}

/** Saves answers for sections that are still open; the database ignores late changes. */
export async function saveMultiExamProgressAction(
  attemptId: string,
  progress: MultiExamProgress,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { error } = await supabase.rpc("save_multi_exam_progress", {
    p_attempt_id: attemptId,
    p_answers: progress.answers,
    p_writing: progress.writingTexts ?? {},
  });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function completeMultiExamAttemptAction(input: {
  attemptId: string;
  examType: "ielts";
  progress: MultiExamProgress;
}): Promise<{ ok: boolean; error?: string }> {
  // The database grades the saved progress, so the last answers must be stored first.
  const saved = await saveMultiExamProgressAction(input.attemptId, input.progress);
  if (!saved.ok) return saved;

  const supabase = await createClient();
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
  return { ok: true };
}
