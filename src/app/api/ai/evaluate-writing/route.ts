import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { multilevelScoreToCefr } from "@/lib/scoring/multilevel-scoring";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifySameOrigin } from "@/lib/security/validators";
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
  evaluator_mode: "gemini" | "anthropic" | "rubric";
}

export interface MultilevelAiFeedback {
  exam_type: "multilevel";
  score_out_of_75: number;
  cefr_level: "Below B1" | "B1" | "B2" | "C1";
  criteria: {
    task_completion: number;
    organization: number;
    vocabulary: number;
    grammar: number;
  };
  strengths: string[];
  weaknesses: string[];
  grammar_corrections: AiGrammarCorrection[];
  improved_paragraph: string;
  evaluator_mode: "gemini" | "anthropic" | "rubric";
}

export type AiWritingFeedback = IeltsAiFeedback | MultilevelAiFeedback;

function roundHalf(val: number): number {
  return Math.min(9.0, Math.max(1.0, Math.round(val * 2) / 2));
}

function buildHeuristicEvaluation(input: {
  examType: "ielts" | "multilevel";
  taskType: string;
  promptText: string;
  essayText: string;
  minWords: number;
  sampleAnswer: string;
}): AiWritingFeedback {
  const words = input.essayText.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const paragraphs = input.essayText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const sentences = input.essayText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const uniqueWords = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter(Boolean));
  const lexicalDiversity = wordCount > 0 ? uniqueWords.size / wordCount : 0;
  const avgSentenceLen = sentences.length > 0 ? wordCount / sentences.length : wordCount;

  const cohesionMarkers = [
    "however",
    "moreover",
    "furthermore",
    "consequently",
    "nevertheless",
    "in contrast",
    "on the other hand",
    "for instance",
    "for example",
    "therefore",
    "although",
    "whereas",
    "overall",
    "firstly",
    "secondly",
    "in conclusion",
  ];
  const lowerEssay = input.essayText.toLowerCase();
  const markerHits = cohesionMarkers.filter((m) => lowerEssay.includes(m)).length;

  const lengthRatio = Math.min(1.2, wordCount / Math.max(1, input.minWords));
  const structureScore = Math.min(1, paragraphs.length / 4);
  const lexicalScore = Math.min(1, lexicalDiversity / 0.58);
  const cohesionScore = Math.min(1, markerHits / 4);
  const grammarComplexity = avgSentenceLen >= 13 && avgSentenceLen <= 26 ? 0.85 : avgSentenceLen >= 9 ? 0.72 : 0.55;

  const grammarCorrections: AiGrammarCorrection[] = [];
  if (/\bi\b/.test(input.essayText)) {
    grammarCorrections.push({
      original: "i think / i believe",
      corrected: "I think / I believe",
      explanation: "Always capitalize the first-person pronoun 'I' in formal and informal English writing.",
    });
  }
  const repeatedMatch = /\b([a-z]+)\s+\1\b/i.exec(input.essayText);
  if (repeatedMatch) {
    grammarCorrections.push({
      original: repeatedMatch[0],
      corrected: repeatedMatch[1],
      explanation: "Remove accidental duplicated word to improve clarity and proofreading accuracy.",
    });
  }
  if (/\ba lot of\b/i.test(input.essayText)) {
    grammarCorrections.push({
      original: "a lot of",
      corrected: "a substantial number of / a significant amount of",
      explanation: "Replace informal quantifiers with academic collocations for higher Lexical Resource.",
    });
  }
  if (/\bvery good\b/i.test(input.essayText)) {
    grammarCorrections.push({
      original: "very good",
      corrected: "highly effective / remarkably beneficial",
      explanation: "Precise evaluative adjectives strengthen lexical sophistication.",
    });
  }
  if (grammarCorrections.length === 0 && sentences[0]) {
    grammarCorrections.push({
      original: sentences[0].slice(0, 90),
      corrected: `${sentences[0].slice(0, 90).replace(/^[a-z]/, (c) => c.toUpperCase())}`,
      explanation: "Consider varying clause openings with subordinate structures (e.g., 'While...', 'Although...') to boost Grammatical Range.",
    });
  }

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (wordCount >= input.minWords) {
    strengths.push(`Met the target length requirement (${wordCount} words vs. ${input.minWords}+ recommended).`);
  } else {
    weaknesses.push(`Essay is below the recommended minimum (${wordCount}/${input.minWords} words); develop supporting reasons further.`);
  }
  if (paragraphs.length >= 3) {
    strengths.push(`Organized response into ${paragraphs.length} distinct paragraphs.`);
  } else {
    weaknesses.push("Separate introduction, body arguments, and conclusion into 3–4 clear paragraphs.");
  }
  if (markerHits >= 2) {
    strengths.push("Uses cohesive linking devices to connect ideas across sentences.");
  } else {
    weaknesses.push("Add explicit discourse markers (e.g., 'Moreover', 'Conversely', 'Consequently') to improve flow.");
  }
  if (lexicalDiversity >= 0.48) {
    strengths.push("Demonstrates solid vocabulary variety with minimal repetition.");
  } else {
    weaknesses.push("Expand lexical range by substituting repeated high-frequency words with precise synonyms.");
  }

  const firstPara = paragraphs[0] ?? input.essayText.slice(0, 260);
  const sampleFirst = input.sampleAnswer.split(/\n{2,}/)[0] ?? input.sampleAnswer.slice(0, 280);
  const improvedParagraph =
    firstPara.length > 30
      ? `${sampleFirst}`
      : input.sampleAnswer.slice(0, 280);

  if (input.examType === "ielts") {
    const taskAchievement = roundHalf(4.5 + lengthRatio * 2.5 + (wordCount >= input.minWords ? 0.5 : 0));
    const coherenceCohesion = roundHalf(4.5 + structureScore * 1.5 + cohesionScore * 1.5);
    const lexicalResource = roundHalf(4.5 + lexicalScore * 2.5);
    const grammaticalRange = roundHalf(4.5 + grammarComplexity * 2.5);
    const overall = roundHalf(
      (taskAchievement + coherenceCohesion + lexicalResource + grammaticalRange) / 4,
    );
    const cefr =
      overall >= 8.5 ? "C2" : overall >= 7.0 ? "C1" : overall >= 5.5 ? "B2" : "B1";

    return {
      exam_type: "ielts",
      overall_band: overall,
      cefr_level: cefr,
      criteria: {
        task_achievement: taskAchievement,
        coherence_cohesion: coherenceCohesion,
        lexical_resource: lexicalResource,
        grammatical_range: grammaticalRange,
      },
      strengths,
      weaknesses,
      grammar_corrections: grammarCorrections,
      improved_paragraph: improvedParagraph,
      evaluator_mode: "rubric",
    };
  }

  const scaleCriterion = (ratio: number) => Math.min(18, Math.max(7, Math.round(7 + ratio * 10)));
  const taskCompletion = scaleCriterion((lengthRatio / 1.2 + structureScore) / 2);
  const organization = scaleCriterion((structureScore + cohesionScore) / 2);
  const vocabulary = scaleCriterion(lexicalScore);
  const grammar = scaleCriterion(grammarComplexity);
  const total75 = Math.min(75, Math.max(25, taskCompletion + organization + vocabulary + grammar));

  return {
    exam_type: "multilevel",
    score_out_of_75: total75,
    cefr_level: multilevelScoreToCefr(total75),
    criteria: {
      task_completion: taskCompletion,
      organization,
      vocabulary,
      grammar,
    },
    strengths,
    weaknesses,
    grammar_corrections: grammarCorrections,
    improved_paragraph: improvedParagraph,
    evaluator_mode: "rubric",
  };
}

async function callGeminiEvaluator(systemPrompt: string, userPrompt: string): Promise<Record<string, unknown> | null> {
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
      exam_type: "ielts" | "multilevel";
      task_type: string;
      title: string;
      prompt_text: string;
      min_words: number;
      sample_answer: string;
    } | null;

    if (!promptRow) {
      return NextResponse.json({ error: "Writing prompt not found" }, { status: 404 });
    }

    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "writing",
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
            : "Daily limit of 5 AI Writing evaluations reached. Resets at midnight Tashkent time.",
          reason: quota.reason ?? "limit_reached",
          upgradeRequired,
          remaining: 0,
        },
        { status: 429 },
      );
    }

    const isIelts = promptRow.exam_type === "ielts";
    const systemPrompt = isIelts
      ? `You are a certified IELTS Academic Writing Examiner. Evaluate the student's essay strictly and return ONLY valid JSON matching:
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
}`
      : `You are an official Uzbekistan Multilevel (CEFR) Writing Assessor. Score out of 75 (<38 Below B1, 38-50 B1, 51-64 B2, 65-75 C1) and return ONLY valid JSON matching:
{
  "score_out_of_75": integer (0-75),
  "cefr_level": "Below B1" | "B1" | "B2" | "C1",
  "criteria": {
    "task_completion": number (0-19),
    "organization": number (0-19),
    "vocabulary": number (0-19),
    "grammar": number (0-18)
  },
  "strengths": string[] (2-4 bullets),
  "weaknesses": string[] (2-4 bullets),
  "grammar_corrections": [{ "original": string, "corrected": string, "explanation": string }],
  "improved_paragraph": string (rewrite one paragraph at C1 level preserving the student's ideas)
}`;

    const userPrompt = `Task Type: ${promptRow.task_type} (Recommended minimum: ${promptRow.min_words} words)
Prompt: ${promptRow.prompt_text}

Student Essay (${submission.word_count} words):
${submission.essay_text}`;

    let feedback: AiWritingFeedback | null = null;

    try {
      const gem = await callGeminiEvaluator(systemPrompt, userPrompt);
      if (gem) {
        if (isIelts && typeof gem.overall_band === "number") {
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
        } else if (!isIelts && typeof gem.score_out_of_75 === "number") {
          const score75 = Math.min(75, Math.max(0, Math.round(gem.score_out_of_75)));
          const crit = (gem.criteria ?? {}) as Record<string, number>;
          feedback = {
            exam_type: "multilevel",
            score_out_of_75: score75,
            cefr_level: multilevelScoreToCefr(score75),
            criteria: {
              task_completion: Number(crit.task_completion ?? Math.round(score75 / 4)),
              organization: Number(crit.organization ?? Math.round(score75 / 4)),
              vocabulary: Number(crit.vocabulary ?? Math.round(score75 / 4)),
              grammar: Number(crit.grammar ?? Math.round(score75 / 4)),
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
      }
    } catch {
      feedback = null;
    }

    if (!feedback) {
      try {
        const claude = await callAnthropicEvaluator(systemPrompt, userPrompt);
        if (claude) {
          if (isIelts && typeof claude.overall_band === "number") {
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
          } else if (!isIelts && typeof claude.score_out_of_75 === "number") {
            const score75 = Math.min(75, Math.max(0, Math.round(claude.score_out_of_75)));
            const crit = (claude.criteria ?? {}) as Record<string, number>;
            feedback = {
              exam_type: "multilevel",
              score_out_of_75: score75,
              cefr_level: multilevelScoreToCefr(score75),
              criteria: {
                task_completion: Number(crit.task_completion ?? Math.round(score75 / 4)),
                organization: Number(crit.organization ?? Math.round(score75 / 4)),
                vocabulary: Number(crit.vocabulary ?? Math.round(score75 / 4)),
                grammar: Number(crit.grammar ?? Math.round(score75 / 4)),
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
        }
      } catch {
        feedback = null;
      }
    }

    if (!feedback) {
      feedback = buildHeuristicEvaluation({
        examType: promptRow.exam_type,
        taskType: promptRow.task_type,
        promptText: promptRow.prompt_text,
        essayText: submission.essay_text,
        minWords: promptRow.min_words,
        sampleAnswer: promptRow.sample_answer,
      });
    }

    const aiScore =
      feedback.exam_type === "ielts"
        ? feedback.overall_band
        : feedback.score_out_of_75;

    const { error: updateErr } = await supabase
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
