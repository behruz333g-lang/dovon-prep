"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

const classSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional(),
  examType: z.enum(["sat", "ielts", "multilevel"]).default("sat"),
});

export async function createClassAction(
  input: z.input<typeof classSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = classSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid class details" };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("classes")
    .insert({
      teacher_id: user.id,
      name: parsed.data.name,
      description: parsed.data.description ?? "",
      exam_type: parsed.data.examType,
    })
    .select("id")
    .single();

  if (error || !data) return { ok: false, error: error?.message ?? "Could not create class" };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  return { ok: true, id: data.id };
}

export async function toggleClassActiveAction(
  classId: string,
  isActive: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { error } = await supabase
    .from("classes")
    .update({ is_active: isActive })
    .eq("id", classId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  return { ok: true };
}

export async function removeStudentFromClassAction(
  classId: string,
  studentId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { error } = await supabase
    .from("class_members")
    .delete()
    .eq("class_id", classId)
    .eq("student_id", studentId);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  return { ok: true };
}

const assignmentSchema = z.object({
  classId: z.string().uuid(),
  examType: z.enum(["sat", "ielts", "multilevel"]).default("sat"),
  title: z.string().trim().min(2).max(160),
  instructions: z.string().trim().max(2000),
  questionIds: z.array(z.string().uuid()).max(200).default([]),
  examQuestionIds: z.array(z.string().uuid()).max(200).default([]),
  writingPromptId: z.string().uuid().nullable().optional(),
  speakingPromptId: z.string().uuid().nullable().optional(),
  deadline: z.string().nullable(),
});

export async function createAssignmentAction(
  input: z.input<typeof assignmentSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = assignmentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid assignment" };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const d = parsed.data;
  if (d.examType === "sat" && d.questionIds.length === 0) {
    return { ok: false, error: "Select at least 1 SAT question." };
  }
  if (
    d.examType !== "sat" &&
    d.examQuestionIds.length === 0 &&
    !d.writingPromptId &&
    !d.speakingPromptId
  ) {
    return { ok: false, error: "Select questions or a Writing/Speaking prompt." };
  }

  const { data, error } = await supabase
    .from("assignments")
    .insert({
      class_id: d.classId,
      teacher_id: user.id,
      exam_type: d.examType,
      title: d.title,
      instructions: d.instructions,
      question_ids: d.examType === "sat" ? d.questionIds : [],
      exam_question_ids: d.examType !== "sat" ? d.examQuestionIds : [],
      writing_prompt_id: d.examType !== "sat" ? (d.writingPromptId ?? null) : null,
      speaking_prompt_id: d.examType !== "sat" ? (d.speakingPromptId ?? null) : null,
      deadline: d.deadline || null,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not create assignment" };
  }
  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  revalidatePath(`/teacher/classes/${d.classId}`);
  return { ok: true, id: data.id };
}

export async function deleteAssignmentAction(
  assignmentId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();
  const { error } = await supabase
    .from("assignments")
    .delete()
    .eq("id", assignmentId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  return { ok: true };
}

export async function gradeWritingSubmissionAction(input: {
  submissionId: string;
  teacherScore: number;
  teacherFeedback: string;
  rubricScores: Record<string, number>;
}): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  const supabase = await createClient();

  const { error } = await supabase
    .from("writing_submissions")
    .update({
      teacher_score: input.teacherScore,
      teacher_feedback: input.teacherFeedback.trim(),
      rubric_scores_json: input.rubricScores as Json,
      status: "teacher_graded",
    })
    .eq("id", input.submissionId);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/grading");
  revalidatePath("/ielts/writing");
  revalidatePath("/multilevel/writing");
  return { ok: true };
}

export async function gradeSpeakingAttemptAction(input: {
  attemptId: string;
  teacherScore: number;
  teacherFeedback: string;
}): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  const supabase = await createClient();

  const { error } = await supabase
    .from("speaking_attempts")
    .update({
      teacher_score: input.teacherScore,
      teacher_feedback: input.teacherFeedback.trim(),
      status: "teacher_graded",
    })
    .eq("id", input.attemptId);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/grading");
  revalidatePath("/ielts/speaking");
  revalidatePath("/multilevel/speaking");
  return { ok: true };
}
