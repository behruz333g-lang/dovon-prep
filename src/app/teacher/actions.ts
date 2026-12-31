"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isValidUuid } from "@/lib/security/validators";
import { pickHomeworkQuestions } from "@/lib/practice/pick-homework-questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

const classSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional(),
  examType: z.enum(["sat", "ielts", "all"]).default("sat"),
});

export async function createClassAction(
  input: z.input<typeof classSchema>,
): Promise<{ ok: true; id: string; joinCode: string } | { ok: false; error: string }> {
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
    .select("id, join_code")
    .single();

  if (error || !data) return { ok: false, error: "Could not create class" };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  return { ok: true, id: data.id, joinCode: data.join_code };
}

export async function toggleClassActiveAction(
  classId: string,
  isActive: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  if (!isValidUuid(classId)) return { ok: false, error: "Invalid class ID." };
  const supabase = await createClient();

  const { error } = await supabase
    .from("classes")
    .update({ is_active: isActive })
    .eq("id", classId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: "Could not update class status." };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  return { ok: true };
}

export async function removeStudentFromClassAction(
  classId: string,
  studentId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  if (!isValidUuid(classId) || !isValidUuid(studentId)) {
    return { ok: false, error: "Invalid class or student ID." };
  }
  const supabase = await createClient();

  const { error } = await supabase.rpc("remove_student_from_class", {
    p_class_id: classId,
    p_student_id: studentId,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath("/settings");
  revalidatePath("/classes");
  return { ok: true };
}

export async function lookupStudentForClassAction(
  classId: string,
  identifier: string,
): Promise<{
  ok: boolean;
  found: boolean;
  student?: {
    id: string;
    public_id: string;
    full_name: string;
    username: string | null;
    avatar_url: string | null;
    role: string;
    is_suspended: boolean;
    already_in_class: boolean;
  };
  error?: string;
}> {
  await requireOnboardedUser(["teacher", "admin"]);
  if (!isValidUuid(classId)) {
    return { ok: false, found: false, error: "Invalid class ID." };
  }
  const cleanId = identifier.trim().slice(0, 120);
  if (!cleanId) return { ok: true, found: false };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("lookup_student_for_class", {
    p_identifier: cleanId,
    p_class_id: classId,
  });

  if (error || !data || typeof data !== "object") {
    return { ok: false, found: false, error: error?.message ?? "Lookup failed" };
  }

  const d = data as Record<string, unknown>;
  if (!d.found) {
    return { ok: true, found: false };
  }

  return {
    ok: true,
    found: true,
    student: {
      id: String(d.id),
      public_id: String(d.public_id ?? ""),
      full_name: String(d.full_name ?? "Student"),
      username: typeof d.username === "string" ? d.username : null,
      avatar_url: typeof d.avatar_url === "string" ? d.avatar_url : null,
      role: String(d.role ?? "student"),
      is_suspended: Boolean(d.is_suspended),
      already_in_class: Boolean(d.already_in_class),
    },
  };
}

export async function addStudentToClassAction(
  classId: string,
  identifier: string,
): Promise<{ ok: true; fullName: string; publicId: string } | { ok: false; error: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  if (!isValidUuid(classId)) {
    return { ok: false, error: "Invalid class ID." };
  }
  const cleanId = identifier.trim().slice(0, 120);
  if (!cleanId) {
    return { ok: false, error: "Enter a student ID or email." };
  }
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("add_student_to_class", {
    p_class_id: classId,
    p_identifier: cleanId,
  });

  if (error || !data || typeof data !== "object") {
    return { ok: false, error: error?.message ?? "Could not add student to class." };
  }

  const d = data as Record<string, unknown>;
  revalidatePath("/teacher");
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath("/settings");
  revalidatePath("/classes");
  return {
    ok: true,
    fullName: String(d.full_name ?? "Student"),
    publicId: String(d.public_id ?? ""),
  };
}

export async function regenerateClassInviteCodeAction(
  classId: string,
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  if (!isValidUuid(classId)) {
    return { ok: false, error: "Invalid class ID." };
  }
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("regenerate_class_invite_code", {
    p_class_id: classId,
  });
  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not regenerate code" };
  }
  revalidatePath("/teacher/classes");
  revalidatePath(`/teacher/classes/${classId}`);
  return { ok: true, code: data };
}

const assignmentSchema = z.object({
  classId: z.string().uuid(),
  examType: z.enum(["sat", "ielts"]).default("sat"),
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
  if (!isValidUuid(assignmentId)) return { ok: false, error: "Invalid assignment ID." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("assignments")
    .delete()
    .eq("id", assignmentId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: "Could not delete assignment." };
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
  if (!isValidUuid(input.submissionId)) {
    return { ok: false, error: "Invalid submission ID." };
  }
  if (!Number.isFinite(input.teacherScore) || input.teacherScore < 0 || input.teacherScore > 75) {
    return { ok: false, error: "Score must be between 0 and 75." };
  }
  const supabase = await createClient();

  const { error } = await supabase
    .from("writing_submissions")
    .update({
      teacher_score: Math.round(input.teacherScore * 10) / 10,
      teacher_feedback: input.teacherFeedback.trim().slice(0, 5000),
      rubric_scores_json: input.rubricScores as Json,
      status: "teacher_graded",
    })
    .eq("id", input.submissionId);

  if (error) return { ok: false, error: "Could not save writing grade." };
  revalidatePath("/teacher");
  revalidatePath("/teacher/grading");
  revalidatePath("/ielts/writing");
  return { ok: true };
}

export async function gradeSpeakingAttemptAction(input: {
  attemptId: string;
  teacherScore: number;
  teacherFeedback: string;
}): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher", "admin"]);
  if (!isValidUuid(input.attemptId)) {
    return { ok: false, error: "Invalid speaking attempt ID." };
  }
  if (!Number.isFinite(input.teacherScore) || input.teacherScore < 0 || input.teacherScore > 75) {
    return { ok: false, error: "Score must be between 0 and 75." };
  }
  const supabase = await createClient();

  const { error } = await supabase
    .from("speaking_attempts")
    .update({
      teacher_score: Math.round(input.teacherScore * 10) / 10,
      teacher_feedback: input.teacherFeedback.trim().slice(0, 5000),
      status: "teacher_graded",
    })
    .eq("id", input.attemptId);

  if (error) return { ok: false, error: "Could not save speaking grade." };
  revalidatePath("/teacher");
  revalidatePath("/teacher/grading");
  revalidatePath("/ielts/speaking");
  return { ok: true };
}

const announcementSchema = z.object({
  classId: z.string().uuid(),
  title: z.string().trim().min(2).max(180),
  content: z.string().trim().min(2).max(4000),
  isPinned: z.boolean().default(false),
});

export async function createAnnouncementAction(
  input: z.input<typeof announcementSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = announcementSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid announcement." };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data: cls } = await supabase
    .from("classes")
    .select("id")
    .eq("id", parsed.data.classId)
    .eq("teacher_id", user.id)
    .maybeSingle();
  if (!cls) return { ok: false, error: "Class not found." };

  const { data, error } = await supabase
    .from("class_announcements")
    .insert({
      class_id: parsed.data.classId,
      teacher_id: user.id,
      title: parsed.data.title,
      content: parsed.data.content,
      is_pinned: parsed.data.isPinned,
    })
    .select("id")
    .single();

  if (error || !data) return { ok: false, error: "Could not publish announcement." };
  revalidatePath(`/teacher/classes/${parsed.data.classId}`);
  revalidatePath(`/classroom/${parsed.data.classId}`);
  revalidatePath("/classroom");
  return { ok: true, id: data.id };
}

export async function togglePinAnnouncementAction(
  classId: string,
  announcementId: string,
  isPinned: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  if (!isValidUuid(classId) || !isValidUuid(announcementId)) {
    return { ok: false, error: "Invalid ID." };
  }
  const supabase = await createClient();
  const { error } = await supabase
    .from("class_announcements")
    .update({ is_pinned: isPinned, updated_at: new Date().toISOString() })
    .eq("id", announcementId)
    .eq("class_id", classId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: "Could not update announcement." };
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/classroom/${classId}`);
  return { ok: true };
}

export async function deleteAnnouncementAction(
  classId: string,
  announcementId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  if (!isValidUuid(classId) || !isValidUuid(announcementId)) {
    return { ok: false, error: "Invalid ID." };
  }
  const supabase = await createClient();
  const { error } = await supabase
    .from("class_announcements")
    .delete()
    .eq("id", announcementId)
    .eq("class_id", classId)
    .eq("teacher_id", user.id);

  if (error) return { ok: false, error: "Could not delete announcement." };
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/classroom/${classId}`);
  return { ok: true };
}

const classroomAssignmentSchema = z.object({
  classId: z.string().uuid(),
  assignmentKind: z.enum(["mock", "practice", "writing", "speaking"]),
  examType: z.enum(["sat", "ielts"]),
  title: z.string().trim().min(2).max(160),
  instructions: z.string().trim().max(2000).default(""),
  deadline: z.string().nullable(),
  mockExamId: z.string().uuid().nullable().optional(),
  multiMockId: z.string().uuid().nullable().optional(),
  writingPromptId: z.string().uuid().nullable().optional(),
  speakingPromptId: z.string().uuid().nullable().optional(),
  questionCount: z.number().int().min(1).max(30).default(10),
  /** SAT domain, or IELTS "listening" / "reading". Empty means a mix. */
  practiceTopic: z.string().trim().max(60).default(""),
});

export async function createClassroomAssignmentAction(
  input: z.input<typeof classroomAssignmentSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = classroomAssignmentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid assignment details." };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();
  const d = parsed.data;

  const { data: cls } = await supabase
    .from("classes")
    .select("id")
    .eq("id", d.classId)
    .eq("teacher_id", user.id)
    .maybeSingle();
  if (!cls) return { ok: false, error: "Class not found." };

  if (d.assignmentKind === "mock" && !(d.examType === "sat" ? d.mockExamId : d.multiMockId)) {
    return { ok: false, error: "Select a mock exam." };
  }
  if (d.assignmentKind === "mock") {
    const { data: mock } =
      d.examType === "sat"
        ? await supabase.from("mock_exams").select("required_plan").eq("id", d.mockExamId!).maybeSingle()
        : await supabase.from("multi_exam_mocks").select("required_plan").eq("id", d.multiMockId!).maybeSingle();
    // The database refuses this too: a class gives its students Pro, not Max.
    if (mock?.required_plan === "max") {
      return { ok: false, error: "Elite mocks need the Max plan, so they cannot be assigned to a class." };
    }
  }

  let questionIds: string[] = [];
  let examQuestionIds: string[] = [];

  if (d.assignmentKind === "practice") {
    const { data: earlier } = await supabase
      .from("assignments")
      .select("question_ids,exam_question_ids")
      .eq("class_id", d.classId);
    const alreadyAssigned = new Set(
      (earlier ?? []).flatMap((a) => [...a.question_ids, ...a.exam_question_ids]),
    );

    if (d.examType === "sat") {
      const { data: pool } = await fetchAllRows((from, to) => {
        const query = supabase.from("questions").select("id").is("created_by", null);
        return (d.practiceTopic ? query.eq("domain", d.practiceTopic) : query)
          .order("id")
          .range(from, to);
      });
      questionIds = pickHomeworkQuestions(
        pool.map((q) => ({ id: q.id, group: null })),
        d.questionCount,
        alreadyAssigned,
      );
    } else {
      const { data: pool } = await fetchAllRows((from, to) => {
        const query = supabase
          .from("exam_questions")
          .select("id,passage_group_id")
          .eq("exam_type", d.examType)
          .is("created_by", null);
        return (d.practiceTopic ? query.eq("skill", d.practiceTopic) : query)
          .order("id")
          .range(from, to);
      });
      examQuestionIds = pickHomeworkQuestions(
        pool.map((q) => ({ id: q.id, group: q.passage_group_id })),
        d.questionCount,
        alreadyAssigned,
      );
    }
    if (questionIds.length + examQuestionIds.length === 0) {
      return { ok: false, error: "No questions found for this topic." };
    }
  }

  const { data, error } = await supabase
    .from("assignments")
    .insert({
      class_id: d.classId,
      teacher_id: user.id,
      exam_type: d.examType,
      assignment_kind: d.assignmentKind,
      title: d.title,
      instructions: d.instructions,
      deadline: d.deadline || null,
      mock_exam_id: d.examType === "sat" && d.assignmentKind === "mock" ? (d.mockExamId ?? null) : null,
      multi_mock_id: d.examType !== "sat" && d.assignmentKind === "mock" ? (d.multiMockId ?? null) : null,
      question_ids: questionIds,
      exam_question_ids: examQuestionIds,
      writing_prompt_id: d.assignmentKind === "writing" ? (d.writingPromptId ?? null) : null,
      speaking_prompt_id: d.assignmentKind === "speaking" ? (d.speakingPromptId ?? null) : null,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: "Could not create assignment." };
  }

  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  revalidatePath(`/teacher/classes/${d.classId}`);
  revalidatePath(`/classroom/${d.classId}`);
  revalidatePath("/classroom");
  return { ok: true, id: data.id };
}
