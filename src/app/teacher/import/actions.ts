"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { importedQuestionSchema, type ImportedQuestionInput } from "@/lib/import/question-parser";
import { createClient } from "@/lib/supabase/server";

const examTrackSchema = z.enum(["sat", "ielts", "multilevel"]).default("sat");

const saveBankSchema = z.object({
  examTrack: examTrackSchema,
  questions: z.array(importedQuestionSchema).min(1).max(100),
});

const saveAssignSchema = z.object({
  examTrack: examTrackSchema,
  questions: z.array(importedQuestionSchema).min(1).max(100),
  classId: z.string().uuid("Select a valid class"),
  title: z.string().trim().min(2, "Assignment title is required").max(160),
  instructions: z.string().trim().max(2000),
  deadline: z.string().nullable(),
});

const saveLiveSchema = z.object({
  examTrack: examTrackSchema,
  questions: z.array(importedQuestionSchema).min(1).max(100),
  classId: z.string().uuid().nullable(),
  secondsPerQuestion: z.number().int().min(5).max(300),
});

async function insertImportedQuestions(
  userId: string,
  examTrack: "sat" | "ielts" | "multilevel",
  questions: ImportedQuestionInput[],
): Promise<{ ok: true; ids: string[] } | { ok: false; error: string }> {
  const supabase = await createClient();

  if (examTrack === "sat") {
    const rows = questions.map((q) => ({
      section: q.section,
      domain: q.domain,
      skill: q.skill?.trim() || null,
      difficulty: q.difficulty,
      passage: q.passage?.trim() || null,
      question_text: q.question_text.trim(),
      options_json: {
        A: q.options_json.A.trim(),
        B: q.options_json.B.trim(),
        C: q.options_json.C.trim(),
        D: q.options_json.D.trim(),
      },
      correct_option: q.correct_option,
      explanation: q.explanation.trim(),
      is_math: q.section === "math",
      created_by: userId,
    }));

    const { data, error } = await supabase.from("questions").insert(rows).select("id");
    if (error || !data) {
      return { ok: false, error: error?.message ?? "Failed to save imported SAT questions." };
    }
    return { ok: true, ids: data.map((row) => row.id) };
  }

  // IELTS or Multilevel -> public.exam_questions
  const rows = questions.map((q) => {
    const skill: "listening" | "reading" =
      q.skill?.toLowerCase().includes("listen") ? "listening" : "reading";
    return {
      exam_type: examTrack,
      skill,
      part_number: 1,
      question_type: "mcq" as const,
      passage_or_transcript:
        q.passage?.trim() ||
        `(${examTrack.toUpperCase()} ${skill} prompt imported by instructor)`,
      question_text: q.question_text.trim(),
      options_json: {
        A: q.options_json.A.trim(),
        B: q.options_json.B.trim(),
        C: q.options_json.C.trim(),
        D: q.options_json.D.trim(),
      },
      correct_answer: q.correct_option,
      explanation: q.explanation.trim(),
      difficulty: q.difficulty,
      created_by: userId,
    };
  });

  const { data, error } = await supabase.from("exam_questions").insert(rows).select("id");
  if (error || !data) {
    return {
      ok: false,
      error: error?.message ?? `Failed to save imported ${examTrack.toUpperCase()} questions.`,
    };
  }
  return { ok: true, ids: data.map((row) => row.id) };
}

export async function saveImportedQuestionsAction(
  input: z.input<typeof saveBankSchema>,
): Promise<{ ok: true; count: number; ids: string[] } | { ok: false; error: string }> {
  const parsed = saveBankSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid question payload" };
  }

  const { user } = await requireOnboardedUser(["teacher", "admin"]);
  const inserted = await insertImportedQuestions(
    user.id,
    parsed.data.examTrack,
    parsed.data.questions,
  );
  if (!inserted.ok) return inserted;

  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  revalidatePath("/teacher/live");
  revalidatePath("/practice");
  revalidatePath("/ielts/reading");
  revalidatePath("/ielts/listening");
  revalidatePath("/multilevel/reading");
  revalidatePath("/multilevel/listening");
  return { ok: true, count: inserted.ids.length, ids: inserted.ids };
}

export async function saveAndCreateAssignmentAction(
  input: z.input<typeof saveAssignSchema>,
): Promise<{ ok: true; count: number; assignmentId: string } | { ok: false; error: string }> {
  const parsed = saveAssignSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid assignment payload" };
  }

  const { user } = await requireOnboardedUser(["teacher"]);
  const { examTrack } = parsed.data;
  const inserted = await insertImportedQuestions(user.id, examTrack, parsed.data.questions);
  if (!inserted.ok) return inserted;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("assignments")
    .insert({
      class_id: parsed.data.classId,
      teacher_id: user.id,
      exam_type: examTrack,
      title: parsed.data.title,
      instructions: parsed.data.instructions,
      question_ids: examTrack === "sat" ? inserted.ids : [],
      exam_question_ids: examTrack !== "sat" ? inserted.ids : [],
      deadline: parsed.data.deadline || null,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Questions saved, but assignment creation failed." };
  }

  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  revalidatePath(`/teacher/classes/${parsed.data.classId}`);
  return { ok: true, count: inserted.ids.length, assignmentId: data.id };
}

export async function saveAndLaunchLiveAction(
  input: z.input<typeof saveLiveSchema>,
): Promise<{ ok: true; count: number; sessionId: string; pinCode: string } | { ok: false; error: string }> {
  const parsed = saveLiveSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid live battle config" };
  }

  const { user } = await requireOnboardedUser(["teacher"]);
  const { examTrack } = parsed.data;
  const inserted = await insertImportedQuestions(user.id, examTrack, parsed.data.questions);
  if (!inserted.ok) return inserted;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("live_sessions")
    .insert({
      host_id: user.id,
      class_id: parsed.data.classId,
      exam_type: examTrack,
      question_source: examTrack === "sat" ? "sat_questions" : "exam_questions",
      question_ids: inserted.ids,
      seconds_per_question: parsed.data.secondsPerQuestion,
    })
    .select("id,pin_code")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Questions saved, but live session failed to start." };
  }

  revalidatePath("/teacher/live");
  return { ok: true, count: inserted.ids.length, sessionId: data.id, pinCode: data.pin_code };
}
