import { NextResponse } from "next/server";
import { z } from "zod";
import { extractJsonObject, generateGeminiContent } from "@/lib/ai/gemini";
import { AI_UNAVAILABLE_MESSAGE, refundAiUsage } from "@/lib/ai/usage";
import { getSessionContext } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const runtime = "nodejs";
export const maxDuration = 60;

const bodySchema = z.object({
  submissionId: z.string().uuid("Valid submissionId is required"),
});

export interface AiGrammarCorrection {
  original: string;
  corrected: string;
  explanation: string;
}

export interface IeltsAiFeedback {
  exam_type: "ielts";
  overall_band: number;
  cefr_level: string;
  criteria: {
    task_achievement: number;
    coherence_cohesion: number;
    lexical_resource: number;
    grammatical_range: number;
  };
  strengths: string[];
  weaknesses: string[];
  grammar_corrections: AiGrammarCorrection[];
  improved_paragraph: string;
  /** "rubric" exists only on results saved before formula-based scoring was removed. */
  evaluator_mode: "gemini" | "anthropic" | "rubric";
}

export type AiWritingFeedback = IeltsAiFeedback;

function roundHalf(val: number): number {
  return Math.min(9.0, Math.max(1.0, Math.round(val * 2) / 2));
}

async function callGeminiEvaluator(systemPrompt: string, userPrompt: string): Promise<Record<string, unknown> | null> {
  const rawText = await generateGeminiContent({
    systemPrompt,
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    temperature: 0.2,
    jsonMode: true,
  });
  return extractJsonObject(rawText);
}

async function callAnthropicEvaluator(systemPrompt: string, userPrompt: string): Promise<Record<string, unknown> | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) return null;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    content?: { type?: string; text?: string }[];
  };
  const rawText = data.content?.find((c) => c.type === "text")?.text;
  if (!rawText) return null;
  const jsonMatch = /\{[\s\S]*\}/.exec(rawText);
  return jsonMatch ? (JSON.parse(jsonMatch[0]) as Record<string, unknown>) : null;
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

    const rate = checkRateLimit(`eval-writing:${user.id}`, 15, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many writing evaluation requests. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
      );
    }

    const body = await request.json();
    const parsed = bodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }

    const supabase = await createClient();
    const { data: submission, error: subErr } = await supabase
      .from("writing_submissions")
      .select("*, writing_prompts(*)")
      .eq("id", parsed.data.submissionId)
      .maybeSingle();

    if (subErr || !submission) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }

    if (
      profile.role === "student" &&
      submission.user_id !== user.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const promptRow = submission.writing_prompts as unknown as {
      exam_type: "ielts";
      task_type: string;
      title: string;
      prompt_text: string;
      min_words: number;
      sample_answer: string;
    } | null;

    if (!promptRow) {
      return NextResponse.json({ error: "Writing prompt not found" }, { status: 404 });
    }

    // Browser roles cannot write AI scores; access to the submission was checked above.
    const admin = createAdminClient();

    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "writing",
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
            ? "You have used your 2 free AI Writing trials. Upgrade to Pro or join a class for more."
            : "You have used all AI Writing evaluations for this month. The limit resets on the 1st (UTC).",
          reason: quota.reason ?? "limit_reached",
          upgradeRequired,
          remaining: 0,
        },
        { status: 429 },
      );
    }

    const systemPrompt = `You are a certified IELTS Academic Writing Examiner. Evaluate the student's essay strictly and return ONLY valid JSON matching:
{
  "overall_band": number (1.0 to 9.0 in 0.5 steps),
  "criteria": {
    "task_achievement": number (1.0 to 9.0 in 0.5 steps),
    "coherence_cohesion": number,
    "lexical_resource": number,
    "grammatical_range": number
  },
  "strengths": string[] (2-4 concise bullets),
  "weaknesses": string[] (2-4 actionable bullets),
  "grammar_corrections": [{ "original": string, "corrected": string, "explanation": string }] (2-4 concrete fixes from the essay),
  "improved_paragraph": string (rewrite one body/intro paragraph at Band 8.5 level preserving the student's ideas)
}`;

    const userPrompt = `Task Type: ${promptRow.task_type} (Recommended minimum: ${promptRow.min_words} words)
Prompt: ${promptRow.prompt_text}

Student Essay (${submission.word_count} words):
${submission.essay_text}`;

    let feedback: AiWritingFeedback | null = null;

    try {
      const gem = await callGeminiEvaluator(systemPrompt, userPrompt);
      if (gem && typeof gem.overall_band === "number") {
        const band = roundHalf(gem.overall_band);
        const crit = (gem.criteria ?? {}) as Record<string, number>;
        feedback = {
          exam_type: "ielts",
          overall_band: band,
          cefr_level: band >= 8.5 ? "C2" : band >= 7.0 ? "C1" : band >= 5.5 ? "B2" : "B1",
          criteria: {
            task_achievement: roundHalf(Number(crit.task_achievement ?? band)),
            coherence_cohesion: roundHalf(Number(crit.coherence_cohesion ?? band)),
            lexical_resource: roundHalf(Number(crit.lexical_resource ?? band)),
            grammatical_range: roundHalf(Number(crit.grammatical_range ?? band)),
          },
          strengths: Array.isArray(gem.strengths) ? gem.strengths.map(String) : [],
          weaknesses: Array.isArray(gem.weaknesses) ? gem.weaknesses.map(String) : [],
          grammar_corrections: Array.isArray(gem.grammar_corrections)
            ? (gem.grammar_corrections as AiGrammarCorrection[])
            : [],
          improved_paragraph: String(gem.improved_paragraph ?? ""),
          evaluator_mode: "gemini",
        };
      }
    } catch {
      feedback = null;
    }

    if (!feedback) {
      try {
        const claude = await callAnthropicEvaluator(systemPrompt, userPrompt);
        if (claude && typeof claude.overall_band === "number") {
          const band = roundHalf(claude.overall_band);
          const crit = (claude.criteria ?? {}) as Record<string, number>;
          feedback = {
            exam_type: "ielts",
            overall_band: band,
            cefr_level: band >= 8.5 ? "C2" : band >= 7.0 ? "C1" : band >= 5.5 ? "B2" : "B1",
            criteria: {
              task_achievement: roundHalf(Number(crit.task_achievement ?? band)),
              coherence_cohesion: roundHalf(Number(crit.coherence_cohesion ?? band)),
              lexical_resource: roundHalf(Number(crit.lexical_resource ?? band)),
              grammatical_range: roundHalf(Number(crit.grammatical_range ?? band)),
            },
            strengths: Array.isArray(claude.strengths) ? claude.strengths.map(String) : [],
            weaknesses: Array.isArray(claude.weaknesses) ? claude.weaknesses.map(String) : [],
            grammar_corrections: Array.isArray(claude.grammar_corrections)
              ? (claude.grammar_corrections as AiGrammarCorrection[])
              : [],
            improved_paragraph: String(claude.improved_paragraph ?? ""),
            evaluator_mode: "anthropic",
          };
        }
      } catch {
        feedback = null;
      }
    }

    if (!feedback) {
      await refundAiUsage(admin, user.id, "writing");
      return NextResponse.json({ error: AI_UNAVAILABLE_MESSAGE }, { status: 503 });
    }

    const aiScore = feedback.overall_band;

    const { error: updateErr } = await admin
      .from("writing_submissions")
      .update({
        ai_score: aiScore,
        ai_cefr_level: feedback.cefr_level,
        ai_feedback_json: feedback as unknown as Json,
        status: "ai_graded",
      })
      .eq("id", submission.id);

    if (updateErr) {
      return NextResponse.json({ error: "Failed to save writing evaluation." }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      feedback,
      remaining: quota.remaining ?? 0,
      hasFullAccess: Boolean(quota.has_full_access),
    });
  } catch {
    return NextResponse.json(
      { error: "Evaluation failed" },
      { status: 500 },
    );
  }
}
