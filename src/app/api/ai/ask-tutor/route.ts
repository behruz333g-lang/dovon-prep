import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionContext } from "@/lib/auth/session";
import { SAFE_EXAM_QUESTION_COLUMNS, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const runtime = "nodejs";
export const maxDuration = 60;

const askSchema = z.object({
  examType: z.enum(["sat", "ielts", "multilevel"]),
  message: z.string().trim().min(1).max(3000),
  language: z.enum(["uz", "en"]).default("en"),
  contextType: z
    .enum(["general", "sat_question", "exam_question", "writing"])
    .default("general"),
  contextId: z.string().uuid().nullable().optional(),
  selectedAnswer: z.string().max(500).nullable().optional(),
  knownExplanation: z.string().max(4000).nullable().optional(),
  conversationId: z.string().uuid().nullable().optional(),
});

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

function parseMessages(raw: Json | null | undefined): TutorMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const rec = item as Record<string, unknown>;
      if (
        (rec.role === "user" || rec.role === "assistant") &&
        typeof rec.content === "string"
      ) {
        return {
          role: rec.role,
          content: rec.content,
          createdAt:
            typeof rec.createdAt === "string"
              ? rec.createdAt
              : new Date().toISOString(),
        };
      }
      return null;
    })
    .filter((m): m is TutorMessage => m !== null);
}

async function callGeminiTutor(
  systemPrompt: string,
  history: TutorMessage[],
  latestPrompt: string,
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const contents = [
    ...history.slice(-8).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    {
      role: "user",
      parts: [{ text: latestPrompt }],
    },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 1200,
        },
      }),
    },
  );

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  return text || null;
}

function buildFallbackTutorReply(input: {
  examType: "sat" | "ielts" | "multilevel";
  language: "uz" | "en";
  message: string;
  questionSummary: string | null;
  selectedAnswer: string | null;
  verifiedExplanation: string | null;
}): string {
  const isUz = input.language === "uz";
  const lower = input.message.toLowerCase();

  if (input.verifiedExplanation) {
    if (isUz) {
      return [
        "**Bosqichma-bosqich tahlil:**",
        input.selectedAnswer
          ? `Siz tanlagan javob: **${input.selectedAnswer}**.`
          : "",
        input.verifiedExplanation,
        lower.includes("desmos") || lower.includes("tez")
          ? "\n**Tez yechish / Desmos maslahati:** Tenglamalarni Desmos’da alohida $y = \\text{LHS}$ va $y = \\text{RHS}$ qilib chizing va kesishish nuqtasini tekshiring; teng kuchli ifodalarda esa ikkala funksiyani grafikda ustma-ust tushishini solishtiring."
          : "\n**Keyingi qadam:** Xato qilgan chalg‘ituvchi variant nega matn yoki tenglama shartiga mos kelmaganini belgilab oling va `/cheat-sheets` bo‘limidagi qoidani takrorlang.",
      ]
        .filter(Boolean)
        .join("\n\n");
    }
    return [
      "**Step-by-Step Breakdown:**",
      input.selectedAnswer ? `Your selected choice: **${input.selectedAnswer}**.` : "",
      input.verifiedExplanation,
      lower.includes("desmos") || lower.includes("shortcut")
        ? "\n**Speed / Desmos Tip:** Graph left-hand and right-hand expressions separately in Desmos ($y = \\text{LHS}$, $y = \\text{RHS}$) to verify intersection points directly without algebraic sign slips."
        : "\n**Takeaway:** Pinpoint the exact constraint or text clue that rules out your distractor, and review the matching rule in Cheat-Sheets.",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  if (input.examType === "sat") {
    return isUz
      ? "SAT savolida avval asosiy shartni (yoki matn bog‘lovchisini) ajratib oling:\n1. Matematika bo‘lsa, noma’lum qiymat $x$ emas, balki $2x + 1$ kabi ifoda so‘ralayotganini tekshiring va Desmos’dan foydalaning.\n2. Reading & Writing bo‘lsa, grammatika chegaralari (`;`, `:`, `—`) yoki ohangni tekshiring.\n\n*(GEMINI_API_KEY ulansa, jonli AI repetitor to‘liq shaxsiy misollar ham yaratib beradi.)*"
      : "For Digital SAT items, isolate the target constraint first:\n1. In Math, check whether the question asks for $x$ or an expression like $2x + 1$, and verify with Desmos sliders or regression.\n2. In Reading & Writing, verify sentence boundaries (`;`, `:`, `—`) and tone match before choosing.\n\n*(Configure `GEMINI_API_KEY` in environment variables for full generative Socratic tutoring.)*";
  }

  if (input.examType === "ielts") {
    return isUz
      ? "IELTS Academic uchun asosiy strategiya:\n- **Reading (TFNG):** Matnda aniq ma’no bo‘lsa *True*, teskari fakt bo‘lsa *False*, umuman aytilmagan bo‘lsa *Not Given*.\n- **Writing:** Task 1 da aniq Overview yozing; Task 2 da har bir tana xatboshida 1 ta asosiy g‘oya + dalil/misol bering.\n- **Speaking:** Javobni P-E-E (Point → Explain → Example) formulasi bilan 3–4 gapga kengaytiring."
      : "Core IELTS Academic strategy:\n- **Reading (TFNG):** Confirm whether the passage directly agrees (*True*), contradicts (*False*), or omits the comparison (*Not Given*).\n- **Writing:** Include a clear trend Overview in Task 1 and one developed idea + specific example per body paragraph in Task 2.\n- **Speaking:** Extend answers using Point → Explain → Example (P-E-E).";
  }

  return isUz
    ? "Multilevel (CEFR) tayyorgarlik bo‘yicha maslahat:\n- **Writing Task 1.1:** 50–70 so‘z, norasmiy uslub va barcha punktlarga javob.\n- **Task 1.2:** 120–150 so‘z, rasmiy murojaat (*Dear Sir or Madam* → *Yours faithfully*).\n- **Task 2:** 180–200 so‘z, kirish + 2 ta asosli xatboshi + xulosa."
    : "Multilevel (CEFR) focus tips:\n- **Writing Task 1.1:** 50–70 words, friendly informal register covering every prompt bullet.\n- **Task 1.2:** 120–150 words, formal tone matching salutation and sign-off.\n- **Task 2:** 180–200 words with a balanced thesis and two supported body paragraphs.";
}

export async function POST(request: Request) {
  try {
    const { user, profile } = await getSessionContext();
    if (!user || user.isAnonymous || !profile?.role) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rawBody = await request.json();
    const parsed = askSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const supabase = await createClient();

    // Check & log daily Ask AI quota atomically
    const { data: quotaRaw, error: quotaErr } = await supabase.rpc(
      "check_and_log_ai_usage",
      {
        p_feature: "ask_ai",
        p_exam_type: input.examType,
      },
    );

    if (quotaErr) {
      return NextResponse.json({ error: quotaErr.message }, { status: 500 });
    }

    const quota = (quotaRaw ?? {}) as {
      allowed?: boolean;
      reason?: string | null;
      remaining?: number;
      has_full_access?: boolean;
    };

    if (!quota.allowed) {
      const limitNum = quota.has_full_access ? 25 : 5;
      return NextResponse.json(
        {
          error:
            quota.reason === "upgrade_required"
              ? "You have reached your 5 free Ask AI questions for today. Upgrade to Student Pro or join a teacher class for 25/day."
              : `Daily Ask AI limit (${limitNum}/day) reached for today. Resets at midnight Tashkent time.`,
          reason: quota.reason ?? "limit_reached",
          remaining: 0,
        },
        { status: 429 },
      );
    }

    // Fetch context safely server-side without leaking unattempted answer keys
    let contextBlock = "";
    let verifiedExplanation: string | null = null;
    let hasAnsweredContext = false;

    if (input.contextId && input.contextType === "sat_question") {
      const [{ data: qRow }, { data: ansRow }, { data: mbRow }] =
        await Promise.all([
          supabase
            .from("questions")
            .select(SAFE_QUESTION_COLUMNS)
            .eq("id", input.contextId)
            .maybeSingle(),
          supabase
            .from("user_answers")
            .select("selected_option,is_correct")
            .eq("user_id", user.id)
            .eq("question_id", input.contextId)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle(),
          supabase
            .from("mistake_bank")
            .select("id")
            .eq("user_id", user.id)
            .eq("question_id", input.contextId)
            .maybeSingle(),
        ]);

      hasAnsweredContext = Boolean(ansRow || mbRow);
      if (qRow) {
        contextBlock = [
          `Section: ${qRow.section} | Domain: ${qRow.domain} | Difficulty: ${qRow.difficulty}`,
          qRow.passage ? `Passage: ${qRow.passage}` : "",
          `Question: ${qRow.question_text}`,
          `Options: ${JSON.stringify(qRow.options_json)}`,
          ansRow?.selected_option
            ? `Student's recorded answer: ${ansRow.selected_option} (correct=${ansRow.is_correct})`
            : input.selectedAnswer
              ? `Student selected: ${input.selectedAnswer}`
              : "",
        ]
          .filter(Boolean)
          .join("\n");
      }
      if (hasAnsweredContext && input.knownExplanation) {
        verifiedExplanation = input.knownExplanation;
      }
    } else if (input.contextId && input.contextType === "exam_question") {
      const [{ data: eqRow }, { data: ansRow }] = await Promise.all([
        supabase
          .from("exam_questions")
          .select(SAFE_EXAM_QUESTION_COLUMNS)
          .eq("id", input.contextId)
          .maybeSingle(),
        supabase
          .from("exam_user_answers")
          .select("submitted_answer,is_correct")
          .eq("user_id", user.id)
          .eq("exam_question_id", input.contextId)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);

      hasAnsweredContext = Boolean(ansRow);
      if (eqRow) {
        contextBlock = [
          `Exam: ${eqRow.exam_type.toUpperCase()} | Skill: ${eqRow.skill} | Part ${eqRow.part_number} | Type: ${eqRow.question_type}`,
          `Passage/Transcript excerpt: ${eqRow.passage_or_transcript.slice(0, 1800)}`,
          `Question: ${eqRow.question_text}`,
          eqRow.options_json
            ? `Options: ${JSON.stringify(eqRow.options_json)}`
            : "",
          ansRow?.submitted_answer
            ? `Student submitted: ${ansRow.submitted_answer} (correct=${ansRow.is_correct})`
            : input.selectedAnswer
              ? `Student selected: ${input.selectedAnswer}`
              : "",
        ]
          .filter(Boolean)
          .join("\n");
      }
      if (hasAnsweredContext && input.knownExplanation) {
        verifiedExplanation = input.knownExplanation;
      }
    }

    // Load existing conversation if continuing one
    let existingMessages: TutorMessage[] = [];
    let conversationId = input.conversationId ?? null;

    if (conversationId) {
      const { data: conv } = await supabase
        .from("ai_tutor_conversations")
        .select("id, messages_json")
        .eq("id", conversationId)
        .eq("user_id", user.id)
        .maybeSingle();

      if (conv) {
        existingMessages = parseMessages(conv.messages_json);
      } else {
        conversationId = null;
      }
    }

    const langDirective =
      input.language === "uz"
        ? "Reply in clear, natural Uzbek (Latin script). Keep SAT/IELTS/Multilevel terms and math formulas exact."
        : "Reply in clear, encouraging English.";

    const answerGuard =
      input.contextId && !hasAnsweredContext
        ? "The student has NOT submitted an answer for this question yet. Use Socratic hints only — DO NOT state the final answer key letter."
        : "The student has already attempted/reviewed this question. Give a clear explanation of why the correct approach works and why distractors fail.";

    const systemPrompt = [
      `You are Dovon Prep's expert ${input.examType.toUpperCase()} AI Tutor.`,
      langDirective,
      "Format math formulas cleanly using KaTeX delimiters ($...$ inline or $$...$$ display).",
      "Keep explanations concise, structured, and high-yield.",
      answerGuard,
      contextBlock ? `\n--- QUESTION CONTEXT ---\n${contextBlock}` : "",
      verifiedExplanation
        ? `\n--- VERIFIED EXPLANATION ---\n${verifiedExplanation}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    let reply = await callGeminiTutor(
      systemPrompt,
      existingMessages,
      input.message,
    );
    let evaluatorMode: "gemini" | "coach" = "gemini";

    if (!reply) {
      evaluatorMode = "coach";
      reply = buildFallbackTutorReply({
        examType: input.examType,
        language: input.language,
        message: input.message,
        questionSummary: contextBlock || null,
        selectedAnswer: input.selectedAnswer ?? null,
        verifiedExplanation,
      });
    }

    const nowIso = new Date().toISOString();
    const updatedMessages: TutorMessage[] = [
      ...existingMessages,
      { role: "user", content: input.message, createdAt: nowIso },
      { role: "assistant", content: reply, createdAt: nowIso },
    ];

    const title =
      input.message.length > 56
        ? `${input.message.slice(0, 56)}…`
        : input.message;

    if (conversationId) {
      await supabase
        .from("ai_tutor_conversations")
        .update({
          messages_json: updatedMessages as unknown as NonNullable<Json>,
          updated_at: nowIso,
        })
        .eq("id", conversationId)
        .eq("user_id", user.id);
    } else {
      const { data: inserted } = await supabase
        .from("ai_tutor_conversations")
        .insert({
          user_id: user.id,
          exam_type: input.examType,
          context_type: input.contextType,
          context_id: input.contextId ?? null,
          title,
          messages_json: updatedMessages as unknown as NonNullable<Json>,
          updated_at: nowIso,
        })
        .select("id")
        .single();
      conversationId = inserted?.id ?? null;
    }

    return NextResponse.json({
      ok: true,
      conversationId,
      reply,
      messages: updatedMessages,
      remaining: Number(quota.remaining ?? 0),
      evaluatorMode,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Ask AI error" },
      { status: 500 },
    );
  }
}
