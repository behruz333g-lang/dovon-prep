"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const saveDateSchema = z.object({
  examType: z.enum(["sat", "ielts", "multilevel"]),
  examDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format")
    .nullable(),
});

export async function saveExamDateAction(
  examType: "sat" | "ielts" | "multilevel",
  examDate: string | null,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = saveDateSchema.safeParse({ examType, examDate });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid exam date",
    };
  }

  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const updatePayload =
    parsed.data.examType === "sat"
      ? { sat_exam_date: parsed.data.examDate }
      : parsed.data.examType === "ielts"
        ? { ielts_exam_date: parsed.data.examDate }
        : { multilevel_exam_date: parsed.data.examDate };

  const { error } = await supabase
    .from("profiles")
    .update(updatePayload)
    .eq("id", user.id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  return { ok: true };
}

const completeTaskSchema = z.object({
  examType: z.enum(["sat", "ielts", "multilevel"]),
  taskId: z.string().trim().min(1).max(64),
});

export async function completeDailyStudyTaskAction(
  examType: "sat" | "ielts" | "multilevel",
  taskId: string,
): Promise<
  | {
      ok: true;
      completedCount: number;
      totalCount: number;
      bonusXpClaimed: boolean;
      xpAwarded: number;
    }
  | { ok: false; error: string }
> {
  const parsed = completeTaskSchema.safeParse({ examType, taskId });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid task request",
    };
  }

  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("complete_daily_study_task", {
    p_exam_type: parsed.data.examType,
    p_task_id: parsed.data.taskId,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  const payload = (data ?? {}) as {
    completed_count?: number;
    total_count?: number;
    bonus_xp_claimed?: boolean;
    xp_awarded?: number;
  };

  revalidatePath("/dashboard");
  revalidatePath("/ielts/dashboard");
  revalidatePath("/multilevel/dashboard");
  revalidatePath("/reports/progress");

  return {
    ok: true,
    completedCount: Number(payload.completed_count ?? 0),
    totalCount: Number(payload.total_count ?? 4),
    bonusXpClaimed: Boolean(payload.bonus_xp_claimed),
    xpAwarded: Number(payload.xp_awarded ?? 0),
  };
}
