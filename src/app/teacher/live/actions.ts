"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

const createLiveSchema = z.object({
  classId: z.string().uuid().nullable(),
  examType: z.enum(["sat", "ielts", "multilevel"]).default("sat"),
  questionSource: z.enum(["sat_questions", "exam_questions"]).default("sat_questions"),
  questionIds: z.array(z.string().uuid()).min(1).max(100),
  secondsPerQuestion: z.number().int().min(5).max(300),
});

export async function createLiveSessionAction(
  input: z.input<typeof createLiveSchema>,
): Promise<{ ok: true; sessionId: string; pinCode: string } | { ok: false; error: string }> {
  const parsed = createLiveSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid session config" };
  }
  const { user } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("live_sessions")
    .insert({
      host_id: user.id,
      class_id: parsed.data.classId,
      exam_type: parsed.data.examType,
      question_source: parsed.data.questionSource,
      question_ids: parsed.data.questionIds,
      seconds_per_question: parsed.data.secondsPerQuestion,
    })
    .select("id,pin_code")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Failed to create live session" };
  }
  revalidatePath("/teacher/live");
  return { ok: true, sessionId: data.id, pinCode: data.pin_code };
}

export async function updateLiveSessionStateAction(input: {
  sessionId: string;
  status: "lobby" | "question" | "reveal" | "leaderboard" | "finished";
  questionIndex: number;
  questionStartedAt: string | null;
}): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["teacher"]);
  if (!isValidUuid(input.sessionId)) return { ok: false, error: "Invalid session ID." };
  const supabase = await createClient();

  const { error } = await supabase
    .from("live_sessions")
    .update({
      status: input.status,
      current_question_index: input.questionIndex,
      question_started_at: input.questionStartedAt,
    })
    .eq("id", input.sessionId)
    .eq("host_id", user.id);

  if (error) return { ok: false, error: "Could not update live session." };
  return { ok: true };
}

export async function kickLiveParticipantAction(
  sessionId: string,
  participantId: string,
): Promise<{ ok: boolean; error?: string }> {
  await requireOnboardedUser(["teacher"]);
  if (!isValidUuid(sessionId) || !isValidUuid(participantId)) {
    return { ok: false, error: "Invalid session or participant ID." };
  }
  const supabase = await createClient();
  const { error } = await supabase.rpc("kick_live_participant", {
    p_session_id: sessionId,
    p_participant_id: participantId,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
