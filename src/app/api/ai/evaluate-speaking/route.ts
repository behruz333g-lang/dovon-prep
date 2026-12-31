import { NextResponse } from "next/server";
import { z } from "zod";
import { audioMimeOf, gradeSpeaking } from "@/lib/ai/speaking-grader";
import {
  aiUnavailable,
  chargeAiUsage,
  openAiRequest,
  refundAiUsage,
  requireQuota,
} from "@/lib/ai/usage";
import { validateMagicBytes } from "@/lib/security/validators";
import { tryCreateAdminClient } from "@/lib/supabase/admin";
import type { Json, Tables } from "@/types/database";

export const runtime = "nodejs";
// Two grading attempts of up to 110 s each, plus loading and saving.
export const maxDuration = 240;

const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/mpeg",
  "audio/wav",
  "audio/x-m4a",
]);

const inputSchema = z.object({
  attemptId: z.string().uuid("Valid attemptId is required"),
  /** Length of the recording, measured by the browser. Used only for words per minute. */
  seconds: z.coerce.number().min(1).max(600).nullable().catch(null),
});

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  try {
    const opened = await openAiRequest(request, "eval-speaking", 15);
    if (!opened.ok) return opened.response;
    const { userId, role, supabase } = opened;

    let raw: unknown;
    let audio: { bytes: Buffer; mimeType: string } | null = null;
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      const form = await request.formData();
      raw = { attemptId: form.get("attemptId"), seconds: form.get("seconds") };
      const file = form.get("audio");
      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_AUDIO_BYTES) return bad("Audio recording exceeds the 4 MB limit.");
        const type = file.type.split(";")[0]?.trim() ?? "";
        audio = {
          bytes: Buffer.from(await file.arrayBuffer()),
          mimeType: ALLOWED_AUDIO_MIMES.has(type) ? type : "audio/webm",
        };
      }
    } else {
      raw = await request.json().catch(() => null);
    }
    const parsed = inputSchema.safeParse(raw);
    if (!parsed.success) return bad(parsed.error.issues[0]?.message ?? "Invalid request");

    const { data: attempt } = await supabase
      .from("speaking_attempts")
      .select("*, speaking_prompts(*)")
      .eq("id", parsed.data.attemptId)
      .maybeSingle();
    if (!attempt) return bad("Speaking attempt not found", 404);
    if (role === "student" && attempt.user_id !== userId) return bad("Forbidden", 403);
    const prompt = attempt.speaking_prompts as unknown as Tables<"speaking_prompts"> | null;
    if (!prompt) return bad("Speaking prompt not found", 404);

    if (!audio && attempt.audio_url) {
      const { data: saved } = await supabase.storage
        .from("speaking-audio")
        .download(attempt.audio_url);
      if (saved && saved.size > 0 && saved.size <= MAX_AUDIO_BYTES) {
        audio = {
          bytes: Buffer.from(await saved.arrayBuffer()),
          mimeType: audioMimeOf(attempt.audio_url),
        };
      }
    }
    if (!audio) {
      return bad("No recording found. Record your answer (up to 4 MB) to get a band score.", 422);
    }
    if (!validateMagicBytes(new Uint8Array(audio.bytes), "audio")) {
      return bad("Invalid audio file format.");
    }

    const { response } = await requireQuota(userId, "speaking");
    if (response) return response;
    // Browser roles cannot write AI scores; access to the attempt was checked above.
    const admin = tryCreateAdminClient();
    if (!admin) return aiUnavailable();

    const bullets = Array.isArray(prompt.cue_card_bullets_json)
      ? prompt.cue_card_bullets_json.map(String).join(" ")
      : "";
    const feedback = await gradeSpeaking(
      [
        {
          label: prompt.part_label,
          question: `${prompt.topic}. ${bullets}`.trim(),
          seconds: parsed.data.seconds,
          base64: audio.bytes.toString("base64"),
          mimeType: audio.mimeType,
        },
      ],
      attempt.notes,
    );
    if (!feedback) return aiUnavailable();
    if (feedback === "no_speech") {
      return bad("We could not hear any English speech in this recording. Please record again.", 422);
    }

    const charge = await chargeAiUsage(supabase, "speaking", "ielts");
    if (!charge.ok) return charge.response;

    const { error } = await admin
      .from("speaking_attempts")
      .update({
        ai_score: feedback.overall_band,
        ai_cefr_level: null,
        ai_feedback_json: feedback as unknown as Json,
        status: attempt.teacher_score === null ? "ai_graded" : attempt.status,
      })
      .eq("id", attempt.id);
    if (error) {
      await refundAiUsage(userId, "speaking");
      return bad("Failed to save speaking evaluation.", 500);
    }
    return NextResponse.json({ ok: true, feedback, remaining: charge.remaining });
  } catch (err) {
    console.error("[evaluate-speaking]", err instanceof Error ? err.message : err);
    return bad("Speaking evaluation failed", 500);
  }
}
