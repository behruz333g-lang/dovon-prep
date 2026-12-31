"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

const updateSubscriptionSchema = z.object({
  teacherId: z.string().uuid(),
  planName: z.enum(["trial", "starter", "pro", "academy"]),
  maxStudents: z.number().int().min(1).max(100000),
  status: z.enum(["active", "expired", "cancelled"]),
  expiresAt: z.string().min(1),
  requestId: z.string().uuid().optional(),
});

const updateStudentSubSchema = z.object({
  studentId: z.string().uuid(),
  planName: z.enum(["free", "pro", "max"]),
  status: z.enum(["active", "expired", "cancelled"]),
  /** null = no end date */
  expiresAt: z.string().min(1).nullable(),
  requestId: z.string().uuid().optional(),
});

const grantPlanSchema = z.object({
  studentId: z.string().uuid(),
  plan: z.enum(["free", "pro", "max"]),
  duration: z.enum(["7d", "30d", "1y", "lifetime"]),
});

/** Admin-only here and again inside the database function, which also writes the audit log. */
export async function grantStudentPlanAction(
  input: z.infer<typeof grantPlanSchema>,
): Promise<{ ok: boolean; error?: string; hasPaidSubscription?: boolean }> {
  const parsed = grantPlanSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid plan or duration." };
  await requireOnboardedUser(["admin"]);
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("admin_grant_student_plan", {
    p_user_id: parsed.data.studentId,
    p_plan: parsed.data.plan,
    p_duration: parsed.data.duration,
  });
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin");
  const result = data as { has_paid_subscription?: boolean } | null;
  return { ok: true, hasPaidSubscription: result?.has_paid_subscription === true };
}

export async function updateTeacherSubscriptionAction(
  input: z.infer<typeof updateSubscriptionSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = updateSubscriptionSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid subscription update" };
  }
  await requireOnboardedUser(["admin"]);
  const supabase = await createClient();

  const { error: subErr } = await supabase
    .from("subscriptions")
    .upsert(
      {
        teacher_id: parsed.data.teacherId,
        plan_name: parsed.data.planName,
        max_students: parsed.data.maxStudents,
        // A manual edit replaces the paid plan until the next billing event.
        billing_subscription_id: null,
        status: parsed.data.status,
        expires_at: new Date(parsed.data.expiresAt).toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "teacher_id" },
    );

  if (subErr) return { ok: false, error: "Could not update teacher subscription." };

  if (parsed.data.requestId) {
    await supabase
      .from("subscription_requests")
      .update({ status: "approved" })
      .eq("id", parsed.data.requestId);
  }

  revalidatePath("/admin");
  return { ok: true };
}

export async function rejectSubscriptionRequestAction(
  requestId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["admin"]);
  if (!isValidUuid(requestId)) return { ok: false, error: "Invalid request ID." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("subscription_requests")
    .update({ status: "rejected" })
    .eq("id", requestId);

  if (error) return { ok: false, error: "Could not reject request." };
  revalidatePath("/admin");
  return { ok: true };
}

export async function updateStudentSubscriptionAction(
  input: z.infer<typeof updateStudentSubSchema>,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = updateStudentSubSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid student subscription" };
  }
  await requireOnboardedUser(["admin"]);
  const supabase = await createClient();

  const { error: subErr } = await supabase
    .from("student_subscriptions")
    .upsert(
      {
        student_id: parsed.data.studentId,
        plan_name: parsed.data.planName,
        status: parsed.data.status,
        expires_at: parsed.data.expiresAt ? new Date(parsed.data.expiresAt).toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "student_id" },
    );

  if (subErr) return { ok: false, error: "Could not update student subscription." };

  if (parsed.data.requestId) {
    await supabase
      .from("student_subscription_requests")
      .update({ status: "approved" })
      .eq("id", parsed.data.requestId);
  }

  revalidatePath("/admin");
  revalidatePath("/mock-tests");
  revalidatePath("/ielts/mock-tests");
  return { ok: true };
}

export async function rejectStudentSubscriptionRequestAction(
  requestId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["admin"]);
  if (!isValidUuid(requestId)) return { ok: false, error: "Invalid request ID." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("student_subscription_requests")
    .update({ status: "rejected" })
    .eq("id", requestId);

  if (error) return { ok: false, error: "Could not reject student request." };
  revalidatePath("/admin");
  return { ok: true };
}

export async function adminManageAccountAction(input: {
  targetUserId: string;
  action: "set_role" | "set_suspended" | "set_teacher_quota";
  role?: "student" | "teacher" | "admin";
  isSuspended?: boolean;
  maxStudents?: number;
  planName?: string;
}): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["admin"]);
  if (!isValidUuid(input.targetUserId)) return { ok: false, error: "Invalid user ID." };
  const supabase = await createClient();
  const { error } = await supabase.rpc("admin_manage_account", {
    p_target_user_id: input.targetUserId,
    p_action: input.action,
    p_role: input.role,
    p_is_suspended: input.isSuspended,
    p_max_students: input.maxStudents,
    p_plan_name: input.planName,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin");
  revalidatePath("/settings");
  return { ok: true };
}

export async function adminManageClassMembershipAction(input: {
  action: "add" | "remove";
  classId: string;
  studentId: string;
}): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["admin"]);
  if (!isValidUuid(input.classId) || !isValidUuid(input.studentId)) {
    return { ok: false, error: "Invalid class or student ID." };
  }
  const supabase = await createClient();
  const { error } = await supabase.rpc("admin_manage_class_membership", {
    p_action: input.action,
    p_class_id: input.classId,
    p_student_id: input.studentId,
  });

  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin");
  revalidatePath(`/teacher/classes/${input.classId}`);
  revalidatePath("/classes");
  revalidatePath("/settings");
  return { ok: true };
}
