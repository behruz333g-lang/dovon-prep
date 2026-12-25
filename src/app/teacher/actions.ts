"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const classSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional(),
});

export async function createClassAction(
  input: z.infer<typeof classSchema>,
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
  title: z.string().trim().min(2).max(160),
  instructions: z.string().trim().max(2000),
  questionIds: z.array(z.string().uuid()).min(1).max(200),
  deadline: z.string().nullable(),
});

export async function createAssignmentAction(
  input: z.infer<typeof assignmentSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const parsed = assignmentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid assignment" };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("assignments")
    .insert({
      class_id: parsed.data.classId,
      teacher_id: user.id,
      title: parsed.data.title,
      instructions: parsed.data.instructions,
      question_ids: parsed.data.questionIds,
      deadline: parsed.data.deadline || null,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not create assignment" };
  }
  revalidatePath("/teacher");
  revalidatePath("/teacher/assignments");
  revalidatePath(`/teacher/classes/${parsed.data.classId}`);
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
