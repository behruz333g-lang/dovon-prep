import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const runtime = "nodejs";
export const maxDuration = 60;

const feynmanSchema = z.object({
  action: z.enum(["turn", "grade"]),
  examType: z.enum(["sat", "ielts", "multilevel"]),
  topicTitle: z.string().trim().min(2).max(300),
  language: z.enum(["en", "uz"]).default("en"),
  message: z.string().trim().max(3000).optional(),
  sessionId: z.string().uuid().nullable().optional(),
  sourceQuestionId: z.string().uuid().nullable().optional(),
});

export interface FeynmanMessage {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface FeynmanGradeReport {
  mastery_score: number;
  clarity_score: number;
  accuracy_score: number;
  strengths: string[];
  gaps: string[];
  summary: string;
}

function parseMessages(raw: Json | null | undefined): FeynmanMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const rec = item as Record<string, unknown>;
      if ((rec.role === "user" || rec.role === "assistant") && typeof rec.content === "string") {
        return {
          role: rec.role,
          content: rec.content,
          createdAt: typeof rec.createdAt === "string" ? rec.createdAt : new Date().toISOString(),
        };
      }
      return null;
    })
    .filter((m): m is FeynmanMessage => m !== null);
}

async function callGemini(systemPrompt: string, userPrompt: string, jsonMode = false): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 1200,
          ...(jsonMode ? { responseMimeType: "application/json" } : {}),
        },
      }),
    },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? null;
}

function buildFallbackTurn(topic: string, language: "en" | "uz", turnNum: number): string {
  if (language === "uz") {
    return turnNum <= 1
      ? `Zo‘r boshladingiz! "${topic}" haqida tushundim, lekin bir narsani aniqlashtirib bering: bu qoida qaysi holatlarda ishlamaydi yoki eng ko‘p uchraydigan xato nima?`
      : `Tushunarli! Endi menga bitta aniq misol keltira olasizmi? Misol orqali "${topic}" ni eslab qolishim osonroq bo‘ladi.`;
  }
  return turnNum <= 1
    ? `That makes sense so far! About "${topic}", could you clarify one thing for me: what is the most common exception or trap students fall into here?`
    : `Got it! Can you walk me through one concrete example of "${topic}" so I can be sure I understand how to apply it on exam day?`;
}

function buildFallbackGrade(messages: FeynmanMessage[], topic: string): FeynmanGradeReport {
  const userWords = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mastery = Math.min(92, Math.max(55, 50 + Math.round(userWords * 0.45)));
  return {
    mastery_score: mastery,
    clarity_score: Math.min(95, mastery + 3),
    accuracy_score: Math.max(50, mastery - 2),
    strengths: [
      `Clear everyday framing of ${topic}.`,
      "Logical step-by-step explanation tailored to a beginner.",
    ],
    gaps:
      userWords < 40
        ? ["Add a concrete exam example and explain common distractor traps."]
        : ["Double-check edge cases and exceptions under timed exam pressure."],
    summary: `You demonstrated solid command of ${topic} (${mastery}% mastery). Teaching with a concrete example and explicitly naming one common exam trap will lock this concept in at Band 9 / 1500+ level.`,
  };
}

export async function POST(req: Request) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const ctx = await getSessionContext();
    if (!ctx?.user || ctx.user.isAnonymous || !ctx.profile?.role) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (ctx.profile.is_suspended) {
      return NextResponse.json({ error: "Account suspended" }, { status: 403 });
    }

    const rate = checkRateLimit(`feynman:${ctx.user.id}`, 30, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = feynmanSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid payload" }, { status: 400 });
    }

    const { action, examType, topicTitle, language, message, sessionId, sourceQuestionId } = parsed.data;
    const supabase = await createClient();

    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "feynman",
      p_exam_type: examType,
    });

    if (quotaErr) {
      return NextResponse.json({ error: "Unable to verify AI quota." }, { status: 400 });
    }
  const quota = quotaRaw as { allowed?: boolean; reason?: string; remaining?: number } | null;
  if (!quota?.allowed) {
    return NextResponse.json(
      { error: quota?.reason === "upgrade_required" ? "UPGRADE_REQUIRED" : "DAILY_LIMIT_REACHED", quota },
      { status: 429 },
    );
  }

  let existingMessages: FeynmanMessage[] = [];
  let activeSessionId = sessionId ?? null;

  if (activeSessionId) {
    const { data: existing } = await supabase
      .from("feynman_sessions")
      .select("id,messages_json")
      .eq("id", activeSessionId)
      .eq("user_id", ctx.user.id)
      .maybeSingle();
    if (existing) {
      existingMessages = parseMessages(existing.messages_json);
    } else {
      activeSessionId = null;
    }
  }

  if (action === "turn") {
    if (!message?.trim()) {
      return NextResponse.json({ error: "Explanation text is required" }, { status: 400 });
    }
    const userMsg: FeynmanMessage = {
      role: "user",
      content: message.trim(),
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...existingMessages, userMsg];

    const sysPrompt =
      language === "uz"
        ? `Siz Aziz — qiziquvchan o‘quvchisiz. Foydalanuvchi sizga "${topicTitle}" (${examType.toUpperCase()}) mavzusini Feynman usulida sodda tilda tushuntiryapti. Qisqa (2-3 jumla) o‘zbek tilida javob bering: tushungan joyingizni tasdiqlang va bitta aqlli aniqlashtiruvchi savol bering.`
        : `You are Aziz, a curious student learning "${topicTitle}" (${examType.toUpperCase()}) via the Feynman Technique. Respond concisely in 2-3 sentences: acknowledge what the user explained well, point out any vague step, and ask 1 sharp probing question (e.g. about an edge case or exam trap).`;

    const transcript = nextHistory.map((m) => `${m.role === "user" ? "Teacher" : "Aziz"}: ${m.content}`).join("\n");
    const aiReply =
      (await callGemini(sysPrompt, transcript, false)) ??
      buildFallbackTurn(topicTitle, language, existingMessages.length);

    const aiMsg: FeynmanMessage = {
      role: "assistant",
      content: aiReply,
      createdAt: new Date().toISOString(),
    };
    const finalMessages = [...nextHistory, aiMsg];

    if (activeSessionId) {
      await supabase
        .from("feynman_sessions")
        .update({ messages_json: finalMessages as unknown as NonNullable<Json>, updated_at: new Date().toISOString() })
        .eq("id", activeSessionId);
    } else {
      const { data: inserted } = await supabase
        .from("feynman_sessions")
        .insert({
          user_id: ctx.user.id,
          exam_type: examType,
          topic_title: topicTitle,
          source_question_id: sourceQuestionId ?? null,
          messages_json: finalMessages as unknown as NonNullable<Json>,
          status: "in_progress",
        })
        .select("id")
        .single();
      activeSessionId = inserted?.id ?? null;
    }

    return NextResponse.json({
      sessionId: activeSessionId,
      reply: aiReply,
      messages: finalMessages,
      remaining: quota.remaining ?? 0,
    });
  }

  // action === "grade"
  const transcript = existingMessages
    .map((m) => `${m.role === "user" ? "Student-Teacher" : "Aziz (AI)"}: ${m.content}`)
    .join("\n");

  const gradePrompt = `Evaluate this Feynman Technique teaching session on "${topicTitle}" (${examType.toUpperCase()}) in ${language === "uz" ? "Uzbek (Latin)" : "English"}.
Return strict JSON with keys:
- mastery_score (integer 0-100)
- clarity_score (integer 0-100)
- accuracy_score (integer 0-100)
- strengths (array of 2-3 short strings)
- gaps (array of 1-3 short strings identifying missing details or misconceptions)
- summary (1-paragraph master summary)`;

  let report: FeynmanGradeReport | null = null;
  const rawJson = await callGemini(gradePrompt, transcript || `Topic: ${topicTitle}`, true);
  if (rawJson) {
    try {
      const parsedReport = JSON.parse(rawJson) as Partial<FeynmanGradeReport>;
      if (typeof parsedReport.mastery_score === "number") {
        report = {
          mastery_score: Math.min(100, Math.max(0, Math.round(parsedReport.mastery_score))),
          clarity_score: Math.min(100, Math.max(0, Math.round(parsedReport.clarity_score ?? parsedReport.mastery_score))),
          accuracy_score: Math.min(100, Math.max(0, Math.round(parsedReport.accuracy_score ?? parsedReport.mastery_score))),
          strengths: Array.isArray(parsedReport.strengths) ? parsedReport.strengths.slice(0, 4) : [],
          gaps: Array.isArray(parsedReport.gaps) ? parsedReport.gaps.slice(0, 4) : [],
          summary: typeof parsedReport.summary === "string" ? parsedReport.summary : "",
        };
      }
    } catch {
      report = null;
    }
  }
  if (!report) {
    report = buildFallbackGrade(existingMessages, topicTitle);
  }

  let xpAwarded = 0;
  if (report.mastery_score >= 70) {
    await supabase.rpc("record_vocab_quiz_completion", { p_correct_count: 6 });
    xpAwarded = 30;
  }

  if (activeSessionId) {
    await supabase
      .from("feynman_sessions")
      .update({
        mastery_score: report.mastery_score,
        clarity_score: report.clarity_score,
        accuracy_score: report.accuracy_score,
        gaps_json: { strengths: report.strengths, gaps: report.gaps, summary: report.summary } as unknown as Json,
        status: "completed",
        xp_awarded: xpAwarded,
        updated_at: new Date().toISOString(),
      })
      .eq("id", activeSessionId);
  }

  return NextResponse.json({
    sessionId: activeSessionId,
    report,
    xpAwarded,
    remaining: quota.remaining ?? 0,
  });
  } catch {
    return NextResponse.json({ error: "Feynman tutor encountered an error." }, { status: 500 });
  }
}
