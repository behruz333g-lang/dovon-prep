import { NextResponse } from "next/server";
import { z } from "zod";
import { extractJsonObject, generateGeminiContent, type GeminiPart } from "@/lib/ai/gemini";
import { AI_UNAVAILABLE_MESSAGE, refundAiUsage } from "@/lib/ai/usage";
import { getSessionContext } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { validateMagicBytes, verifySameOrigin } from "@/lib/security/validators";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/mpeg",
  "audio/wav",
  "audio/x-m4a",
]);

const uuidSchema = z.string().uuid("Valid attemptId is required");

export interface IeltsSpeakingAiFeedback {
  exam_type: "ielts";
  overall_band: number;
  cefr_level: string;
  criteria: {
    fluency_coherence: number;
    lexical_resource: number;
    grammatical_range: number;
    pronunciation: number;
  };
  transcript: string;
  strengths: string[];
  weaknesses: string[];
  pronunciation_tips: string[];
  improved_response: string;
  /** "rubric" exists only on results saved before formula-based scoring was removed. */
  evaluator_mode: "gemini" | "rubric";
}

export type AiSpeakingFeedback = IeltsSpeakingAiFeedback;

function roundHalf(val: number): number {
  return Math.min(9.0, Math.max(1.0, Math.round(val * 2) / 2));
}

async function callGeminiSpeakingEvaluator(input: {
  systemPrompt: string;
  textPrompt: string;
  audioBase64: string;
  mimeType: string;
}): Promise<Record<string, unknown> | null> {
  const userParts: GeminiPart[] = [
    { text: input.textPrompt },
    { inline_data: { mime_type: input.mimeType, data: input.audioBase64 } },
  ];

  const rawText = await generateGeminiContent({
    systemPrompt: input.systemPrompt,
    contents: [{ role: "user", parts: userParts }],
    temperature: 0.2,
    jsonMode: true,
  });
  return extractJsonObject(rawText);
}

export async function POST(request: Request) {
  try {
    if (!verifySameOrigin(request)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { user, profile } = await getSessionContext();
    if (!user || user.isAnonymous || !profile?.role) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (profile.is_suspended) {
      return NextResponse.json({ error: "Account suspended" }, { status: 403 });
    }

    const rate = checkRateLimit(`eval-speaking:${user.id}`, 15, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many speaking evaluation requests. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
      );
    }

    let attemptIdRaw = "";
    let uploadedAudioBase64: string | null = null;
    let uploadedMimeType = "audio/webm";

    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      attemptIdRaw = String(form.get("attemptId") ?? form.get("attempt_id") ?? "");
      const audioEntry = form.get("audio");
      if (audioEntry instanceof File && audioEntry.size > 0) {
        if (audioEntry.size > MAX_AUDIO_BYTES) {
          return NextResponse.json(
            {
              error: "Audio recording exceeds the 4 MB limit.",
            },
            { status: 400 },
          );
        }
        const cleanType = audioEntry.type.split(";")[0]?.trim() || "audio/webm";
        uploadedMimeType = ALLOWED_AUDIO_MIMES.has(cleanType) ? cleanType : "audio/webm";
        const buf = Buffer.from(await audioEntry.arrayBuffer());
        if (!validateMagicBytes(new Uint8Array(buf), "audio")) {
          return NextResponse.json(
            { error: "Invalid audio file format." },
            { status: 400 },
          );
        }
        uploadedAudioBase64 = buf.toString("base64");
      }
    } else {
      const body = (await request.json()) as { attemptId?: string; attempt_id?: string };
      attemptIdRaw = String(body.attemptId ?? body.attempt_id ?? "");
    }

    const idCheck = uuidSchema.safeParse(attemptIdRaw);
    if (!idCheck.success) {
      return NextResponse.json(
        { error: idCheck.error.issues[0]?.message ?? "Invalid attemptId" },
        { status: 400 },
      );
    }

    const supabase = await createClient();
    const { data: attempt, error: attErr } = await supabase
      .from("speaking_attempts")
      .select("*, speaking_prompts(*)")
      .eq("id", idCheck.data)
      .maybeSingle();

    if (attErr || !attempt) {
      return NextResponse.json({ error: "Speaking attempt not found" }, { status: 404 });
    }

    if (profile.role === "student" && attempt.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const promptRow = attempt.speaking_prompts as unknown as {
      exam_type: "ielts";
      part_label: string;
      topic: string;
      cue_card_bullets_json: unknown;
      sample_answer: string;
    } | null;

    if (!promptRow) {
      return NextResponse.json({ error: "Speaking prompt not found" }, { status: 404 });
    }

    // If audio wasn't attached directly, try downloading from speaking-audio storage bucket
    if (!uploadedAudioBase64 && attempt.audio_url) {
      try {
        const { data: downloaded } = await supabase.storage
          .from("speaking-audio")
          .download(attempt.audio_url);
        if (downloaded && downloaded.size > 0 && downloaded.size <= MAX_AUDIO_BYTES) {
          const buf = Buffer.from(await downloaded.arrayBuffer());
          uploadedAudioBase64 = buf.toString("base64");
          const lower = attempt.audio_url.toLowerCase();
          uploadedMimeType = lower.endsWith(".mp4")
            ? "audio/mp4"
            : lower.endsWith(".ogg")
              ? "audio/ogg"
              : lower.endsWith(".wav")
                ? "audio/wav"
                : lower.endsWith(".mp3")
                  ? "audio/mpeg"
                  : "audio/webm";
        }
      } catch {
        // Reported as a missing recording below
      }
    }

    if (!uploadedAudioBase64) {
      return NextResponse.json(
        { error: "No recording found. Record your answer (up to 4 MB) to get a band score." },
        { status: 422 },
      );
    }

    // Browser roles cannot write AI scores; access to the attempt was checked above.
    const admin = createAdminClient();

    // Check daily/trial AI limit BEFORE invoking Gemini
    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "speaking",
      p_exam_type: "ielts",
    });

    if (quotaErr) {
      return NextResponse.json({ error: "Unable to verify AI quota." }, { status: 500 });
    }

    const quota = (quotaRaw ?? {}) as {
      allowed?: boolean;
      reason?: string | null;
      remaining?: number;
      has_full_access?: boolean;
    };

    if (!quota.allowed) {
      const upgradeRequired = quota.reason === "upgrade_required";
      return NextResponse.json(
        {
          error: upgradeRequired
            ? "You have used your 2 free AI Speaking trials. Upgrade to Pro or join a class for more."
            : "You have used all AI Speaking evaluations for this month. The limit resets on the 1st (UTC).",
          reason: quota.reason ?? "limit_reached",
          upgradeRequired,
          remaining: 0,
        },
        { status: 429 },
      );
    }

    const systemPrompt = `You are a certified IELTS Speaking Examiner. Listen closely to the student's audio recording (and consider their preparation notes if provided) and return ONLY valid JSON matching:
{
  "overall_band": number (1.0 to 9.0 in 0.5 steps),
  "criteria": {
    "fluency_coherence": number (1.0 to 9.0 in 0.5 steps),
    "lexical_resource": number,
    "grammatical_range": number,
    "pronunciation": number
  },
  "transcript": string (accurate verbatim transcript of what the speaker said),
  "strengths": string[] (2-4 concise bullets),
  "weaknesses": string[] (2-4 actionable bullets),
  "pronunciation_tips": string[] (2-3 concrete delivery/intonation/phoneme tips),
  "improved_response": string (a natural Band 8.5 model response keeping the student's main ideas)
}
Never guess: if the recording has no intelligible English speech, return {"no_speech": true} instead.`;

    const bullets = Array.isArray(promptRow.cue_card_bullets_json)
      ? (promptRow.cue_card_bullets_json as string[]).join("; ")
      : "";
    const textPrompt = `Exam: IELTS Academic | Part: ${promptRow.part_label}
Topic: ${promptRow.topic}
${bullets ? `Cue card points: ${bullets}` : ""}
Student notes: ${attempt.notes || "None"}`;

    let feedback: AiSpeakingFeedback | null = null;

    try {
      const gem = await callGeminiSpeakingEvaluator({
        systemPrompt,
        textPrompt,
        audioBase64: uploadedAudioBase64,
        mimeType: uploadedMimeType,
      });

      if (gem?.no_speech === true) {
        return NextResponse.json(
          { error: "We could not hear any English speech in this recording. Please record again." },
          { status: 422 },
        );
      }

      if (gem && typeof gem.overall_band === "number") {
        const band = roundHalf(gem.overall_band);
        const crit = (gem.criteria ?? {}) as Record<string, number>;
        feedback = {
          exam_type: "ielts",
          overall_band: band,
          cefr_level: band >= 8.5 ? "C2" : band >= 7.0 ? "C1" : band >= 5.5 ? "B2" : "B1",
          criteria: {
            fluency_coherence: roundHalf(Number(crit.fluency_coherence ?? band)),
            lexical_resource: roundHalf(Number(crit.lexical_resource ?? band)),
            grammatical_range: roundHalf(Number(crit.grammatical_range ?? band)),
            pronunciation: roundHalf(Number(crit.pronunciation ?? band)),
          },
          transcript: String(gem.transcript ?? ""),
          strengths: Array.isArray(gem.strengths) ? gem.strengths.map(String) : [],
          weaknesses: Array.isArray(gem.weaknesses) ? gem.weaknesses.map(String) : [],
          pronunciation_tips: Array.isArray(gem.pronunciation_tips)
            ? gem.pronunciation_tips.map(String)
            : [],
          improved_response: String(gem.improved_response ?? ""),
          evaluator_mode: "gemini",
        };
      }
    } catch {
      feedback = null;
    }

    if (!feedback) {
      await refundAiUsage(admin, user.id, "speaking");
      return NextResponse.json({ error: AI_UNAVAILABLE_MESSAGE }, { status: 503 });
    }

    const aiScore = feedback.overall_band;

    const { error: updateErr } = await admin
      .from("speaking_attempts")
      .update({
        ai_score: aiScore,
        ai_cefr_level: feedback.cefr_level,
        ai_feedback_json: feedback as unknown as Json,
        status: "ai_graded",
      })
      .eq("id", attempt.id);

    if (updateErr) {
      return NextResponse.json({ error: "Failed to save speaking evaluation." }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      feedback,
      remaining: quota.remaining ?? 0,
      hasFullAccess: Boolean(quota.has_full_access),
    });
  } catch {
    return NextResponse.json(
      { error: "Speaking evaluation failed" },
      { status: 500 },
    );
  }
}
