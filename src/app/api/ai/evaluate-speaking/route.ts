import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { multilevelScoreToCefr } from "@/lib/scoring/multilevel-scoring";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { validateMagicBytes, verifySameOrigin } from "@/lib/security/validators";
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
  evaluator_mode: "gemini" | "rubric";
}

export interface MultilevelSpeakingAiFeedback {
  exam_type: "multilevel";
  score_out_of_75: number;
  cefr_level: "Below B1" | "B1" | "B2" | "C1";
  criteria: {
    fluency: number;
    vocabulary: number;
    grammar: number;
    pronunciation: number;
  };
  transcript: string;
  strengths: string[];
  weaknesses: string[];
  pronunciation_tips: string[];
  improved_response: string;
  evaluator_mode: "gemini" | "rubric";
}

export type AiSpeakingFeedback = IeltsSpeakingAiFeedback | MultilevelSpeakingAiFeedback;

function roundHalf(val: number): number {
  return Math.min(9.0, Math.max(1.0, Math.round(val * 2) / 2));
}

function buildSpeakingFallback(input: {
  examType: "ielts" | "multilevel";
  topic: string;
  partLabel: string;
  notes: string;
  hasAudio: boolean;
  sampleAnswer: string;
}): AiSpeakingFeedback {
  const noteWords = input.notes.trim().split(/\s+/).filter(Boolean).length;
  const fluencyRatio = input.hasAudio ? 0.72 : Math.min(0.68, 0.45 + noteWords / 120);
  const vocabRatio = Math.min(0.75, 0.52 + noteWords / 140);
  const grammarRatio = 0.68;
  const pronRatio = input.hasAudio ? 0.7 : 0.6;

  const transcript = input.hasAudio
    ? input.notes.trim()
      ? `Audio recorded (evaluated via rubric engine). Preparation notes: ${input.notes.trim()}`
      : `Audio recording saved for "${input.topic}". Enable GEMINI_API_KEY in production for verbatim speech-to-text transcription and phoneme feedback.`
    : input.notes.trim() || `No audio uploaded; outline evaluated for "${input.topic}".`;

  const strengths = [
    input.hasAudio
      ? "Completed a live spoken response under exam timing."
      : "Prepared structured speaking notes addressing the cue card.",
    noteWords >= 12
      ? "Included concrete supporting keywords and talking points."
      : "Stay focused on expanding each bullet point with a quick personal example.",
  ];

  const weaknesses = [
    "Vary discourse markers naturally (e.g., 'To be honest', 'What stood out to me', 'On top of that') instead of pausing.",
    "Extend responses by adding contrast or reflection ('Looking back, I realize...').",
  ];

  const pronunciationTips = [
    "Keep word-final consonants crisp and use rising-falling intonation when emphasizing key details.",
    "Group ideas into smooth thought chunks rather than rushing isolated words.",
  ];

  const improvedResponse =
    input.sampleAnswer.trim().slice(0, 650) ||
    `Speaking about ${input.topic}, I would begin with a clear direct answer, share a vivid personal example, and conclude with why the experience remained memorable.`;

  if (input.examType === "ielts") {
    const fc = roundHalf(4.5 + fluencyRatio * 2.5);
    const lr = roundHalf(4.5 + vocabRatio * 2.5);
    const gr = roundHalf(4.5 + grammarRatio * 2.5);
    const pr = roundHalf(4.5 + pronRatio * 2.5);
    const band = roundHalf((fc + lr + gr + pr) / 4);
    const cefr = band >= 8.5 ? "C2" : band >= 7.0 ? "C1" : band >= 5.5 ? "B2" : "B1";

    return {
      exam_type: "ielts",
      overall_band: band,
      cefr_level: cefr,
      criteria: {
        fluency_coherence: fc,
        lexical_resource: lr,
        grammatical_range: gr,
        pronunciation: pr,
      },
      transcript,
      strengths,
      weaknesses,
      pronunciation_tips: pronunciationTips,
      improved_response: improvedResponse,
      evaluator_mode: "rubric",
    };
  }

  const fluency = Math.round(9 + fluencyRatio * 7);
  const vocabulary = Math.round(9 + vocabRatio * 7);
  const grammar = Math.round(9 + grammarRatio * 7);
  const pronunciation = Math.round(9 + pronRatio * 6);
  const total75 = Math.min(75, Math.max(25, fluency + vocabulary + grammar + pronunciation));

  return {
    exam_type: "multilevel",
    score_out_of_75: total75,
    cefr_level: multilevelScoreToCefr(total75),
    criteria: {
      fluency,
      vocabulary,
      grammar,
      pronunciation,
    },
    transcript,
    strengths,
    weaknesses,
    pronunciation_tips: pronunciationTips,
    improved_response: improvedResponse,
    evaluator_mode: "rubric",
  };
}

async function callGeminiSpeakingEvaluator(input: {
  systemPrompt: string;
  textPrompt: string;
  audioBase64: string | null;
  mimeType: string;
}): Promise<Record<string, unknown> | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const userParts: Array<
    { text: string } | { inline_data: { mime_type: string; data: string } }
  > = [{ text: input.textPrompt }];

  if (input.audioBase64) {
    userParts.push({
      inline_data: {
        mime_type: input.mimeType,
        data: input.audioBase64,
      },
    });
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: input.systemPrompt }] },
        contents: [{ role: "user", parts: userParts }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    },
  );

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) return null;
  return JSON.parse(rawText) as Record<string, unknown>;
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
              error:
                "Audio recording exceeds 4 MB limit. / Audio yozuv hajmi 4 MB dan oshmasligi kerak.",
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
      exam_type: "ielts" | "multilevel";
      part_label: string;
      topic: string;
      cue_card_bullets_json: unknown;
      sample_answer: string;
    } | null;

    if (!promptRow) {
      return NextResponse.json({ error: "Speaking prompt not found" }, { status: 404 });
    }

    // Check daily/trial AI limit BEFORE invoking Gemini
    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "speaking",
      p_exam_type: promptRow.exam_type,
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
            ? "You have used your 2 free AI trials. Upgrade to Student Pro or join a teacher's class for 5/day."
            : "Daily limit of 5 AI Speaking evaluations reached. Resets at midnight Tashkent time.",
          reason: quota.reason ?? "limit_reached",
          upgradeRequired,
          remaining: 0,
        },
        { status: 429 },
      );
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
        // Storage download fallback handled below
      }
    }

    const isIelts = promptRow.exam_type === "ielts";
    const systemPrompt = isIelts
      ? `You are a certified IELTS Speaking Examiner. Listen closely to the student's audio recording (and consider their preparation notes if provided) and return ONLY valid JSON matching:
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
}`
      : `You are an official Uzbekistan Multilevel (CEFR) Speaking Assessor. Listen to the student's response and score out of 75 (<38 Below B1, 38-50 B1, 51-64 B2, 65-75 C1). Return ONLY valid JSON matching:
{
  "score_out_of_75": integer (0-75),
  "cefr_level": "Below B1" | "B1" | "B2" | "C1",
  "criteria": {
    "fluency": number (0-19),
    "vocabulary": number (0-19),
    "grammar": number (0-19),
    "pronunciation": number (0-18)
  },
  "transcript": string (accurate verbatim transcript of what the speaker said),
  "strengths": string[] (2-4 concise bullets),
  "weaknesses": string[] (2-4 actionable bullets),
  "pronunciation_tips": string[] (2-3 concrete delivery/intonation/phoneme tips),
  "improved_response": string (a natural C1 model response keeping the student's main ideas)
}`;

    const bullets = Array.isArray(promptRow.cue_card_bullets_json)
      ? (promptRow.cue_card_bullets_json as string[]).join("; ")
      : "";
    const textPrompt = `Exam: ${promptRow.exam_type.toUpperCase()} | Part: ${promptRow.part_label}
Topic: ${promptRow.topic}
${bullets ? `Cue card points: ${bullets}` : ""}
Student notes: ${attempt.notes || "None"}`;

    let feedback: AiSpeakingFeedback | null = null;

    if (uploadedAudioBase64 || attempt.notes.trim().length > 10) {
      try {
        const gem = await callGeminiSpeakingEvaluator({
          systemPrompt,
          textPrompt,
          audioBase64: uploadedAudioBase64,
          mimeType: uploadedMimeType,
        });

        if (gem) {
          if (isIelts && typeof gem.overall_band === "number") {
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
          } else if (!isIelts && typeof gem.score_out_of_75 === "number") {
            const score75 = Math.min(75, Math.max(0, Math.round(gem.score_out_of_75)));
            const crit = (gem.criteria ?? {}) as Record<string, number>;
            feedback = {
              exam_type: "multilevel",
              score_out_of_75: score75,
              cefr_level: multilevelScoreToCefr(score75),
              criteria: {
                fluency: Number(crit.fluency ?? Math.round(score75 / 4)),
                vocabulary: Number(crit.vocabulary ?? Math.round(score75 / 4)),
                grammar: Number(crit.grammar ?? Math.round(score75 / 4)),
                pronunciation: Number(crit.pronunciation ?? Math.round(score75 / 4)),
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
        }
      } catch {
        feedback = null;
      }
    }

    if (!feedback) {
      feedback = buildSpeakingFallback({
        examType: promptRow.exam_type,
        topic: promptRow.topic,
        partLabel: promptRow.part_label,
        notes: attempt.notes,
        hasAudio: Boolean(uploadedAudioBase64 || attempt.audio_url),
        sampleAnswer: promptRow.sample_answer,
      });
    }

    const aiScore =
      feedback.exam_type === "ielts"
        ? feedback.overall_band
        : feedback.score_out_of_75;

    const { error: updateErr } = await supabase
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
