import { NextResponse } from "next/server";
import { z } from "zod";
import { getStudentAccess } from "@/lib/access/student-access";
import { getSessionContext } from "@/lib/auth/session";
import { SAFE_EXAM_QUESTION_COLUMNS, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isValidUuid, validateMagicBytes, verifySameOrigin } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_IMAGE_BASE64_CHARS = 4_200_000; // ~3 MB binary base64

const askSchema = z.object({
  examType: z.enum(["sat", "ielts", "multilevel"]).default("sat"),
  message: z.string().trim().max(3000).default(""),
  language: z.enum(["uz", "en"]).optional(),
  mode: z.enum(["standard", "deep", "socratic"]).default("standard"),
  quickAction: z
    .enum(["how_am_i_doing", "marked_questions", "teach_skill", "vocab_check"])
    .nullable()
    .optional(),
  contextType: z
    .enum(["general", "sat_question", "exam_question", "writing"])
    .default("general"),
  contextId: z.string().uuid().nullable().optional(),
  selectedAnswer: z.string().max(500).nullable().optional(),
  knownExplanation: z.string().max(4000).nullable().optional(),
  threadId: z.string().uuid().nullable().optional(),
  conversationId: z.string().uuid().nullable().optional(),
  imageBase64: z.string().max(MAX_IMAGE_BASE64_CHARS).nullable().optional(),
  imageMimeType: z
    .enum(["image/png", "image/jpeg", "image/webp"])
    .nullable()
    .optional(),
});

export interface TutorThreadMessage {
  id?: string;
  role: "user" | "assistant";
  content: string;
  mode?: "standard" | "deep" | "socratic";
  has_image?: boolean;
  created_at: string;
}

const QUICK_ACTION_PROMPTS: Record<
  "how_am_i_doing" | "marked_questions" | "teach_skill" | "vocab_check",
  { en: string; uz: string; title: string }
> = {
  how_am_i_doing: {
    en: "How am I doing overall? Summarize my recent mock scores, weakest areas, and study consistency.",
    uz: "Natijalarim qanday? So'nggi mock ballarim, eng zaif mavzularim va o'qish faolligimni tahlil qilib ber.",
    title: "Progress Review",
  },
  marked_questions: {
    en: "Show my marked and missed questions so we can solve them step-by-step.",
    uz: "Belgilagan va xato qilgan savollarimni chiqarib ber, birga yechaylik.",
    title: "Marked Questions",
  },
  teach_skill: {
    en: "Teach me my #1 weakest skill with a 3-step micro-lesson and 1 practice check question.",
    uz: "Eng zaif mavzuyimni 3 bosqichli qisqa dars va 1 ta mashq savol bilan o'rgat.",
    title: "Targeted Micro-Lesson",
  },
  vocab_check: {
    en: "Quiz me on 5 high-impact vocabulary words for my active exam.",
    uz: "Imtihonim uchun eng muhim 5 ta lug'at so'zidan tezkor test o'tkaz.",
    title: "Vocabulary Check",
  },
};

function detectLanguage(
  explicit: "uz" | "en" | undefined,
  text: string,
): "uz" | "en" {
  if (explicit) return explicit;
  const lower = text.toLowerCase();
  if (
    /[o‘g‘]|nima|qanday|tushuntir|savol|javob|mashq|kerak|uchun|mening|hisob|ball|yordam/.test(
      lower,
    )
  ) {
    return "uz";
  }
  return "en";
}

async function buildStudentContextSnapshot(
  userId: string,
  examType: "sat" | "ielts" | "multilevel",
  quickAction: string | null | undefined,
): Promise<string> {
  const supabase = await createClient();
  const blocks: string[] = [];

  if (quickAction === "how_am_i_doing" || quickAction === "teach_skill") {
    const [{ data: analytics }, { data: weakness }] = await Promise.all([
      supabase.rpc("get_student_deep_analytics", { p_exam_type: examType }),
      supabase.rpc("get_student_weakness_profile", {
        p_exam_type: examType,
        p_user_id: userId,
      }),
    ]);

    if (analytics && typeof analytics === "object") {
      blocks.push(`STUDENT DEEP ANALYTICS (${examType.toUpperCase()}): ${JSON.stringify(analytics).slice(0, 1500)}`);
    }
    if (weakness && typeof weakness === "object") {
      blocks.push(`WEAKNESS PROFILE: ${JSON.stringify(weakness).slice(0, 1200)}`);
    }
  }

  if (quickAction === "marked_questions") {
    const { data: bms } = await supabase
      .from("question_bookmarks")
      .select("question_id, exam_type, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(5);

    const qIds = (bms ?? []).map((b) => b.question_id);
    if (qIds.length > 0) {
      if (examType === "sat") {
        const { data: qs } = await supabase
          .from("questions")
          .select("id, domain, skill, difficulty, question_text")
          .in("id", qIds);
        blocks.push(`MARKED SAT QUESTIONS: ${JSON.stringify(qs ?? []).slice(0, 1600)}`);
      } else {
        const { data: eqs } = await supabase
          .from("exam_questions")
          .select("id, exam_type, skill, part_number, question_text")
          .in("id", qIds);
        blocks.push(`MARKED EXAM QUESTIONS: ${JSON.stringify(eqs ?? []).slice(0, 1600)}`);
      }
    } else {
      const { data: mistakes } = await supabase
        .from("mistake_bank")
        .select("question_id, times_missed, questions(domain, skill, question_text)")
        .eq("user_id", userId)
        .eq("is_mastered", false)
        .limit(5);
      blocks.push(`MISTAKE BANK QUESTIONS: ${JSON.stringify(mistakes ?? []).slice(0, 1600)}`);
    }
  }

  if (quickAction === "vocab_check") {
    const { data: words } = await supabase
      .from("vocabulary_bank")
      .select("word, part_of_speech, definition, uzbek_translation, context_sentence")
      .eq("exam_type", examType)
      .limit(5);
    blocks.push(`VOCABULARY DECK SAMPLE (${examType.toUpperCase()}): ${JSON.stringify(words ?? []).slice(0, 1600)}`);
  }

  return blocks.join("\n\n");
}

async function callGeminiMultimodal(input: {
  systemPrompt: string;
  history: TutorThreadMessage[];
  latestPrompt: string;
  imageBase64?: string | null;
  imageMimeType?: string | null;
}): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const latestParts: Record<string, unknown>[] = [{ text: input.latestPrompt }];
  if (input.imageBase64 && input.imageMimeType) {
    latestParts.push({
      inline_data: {
        mime_type: input.imageMimeType,
        data: input.imageBase64,
      },
    });
  }

  const contents = [
    ...input.history.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    {
      role: "user",
      parts: latestParts,
    },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: input.systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 1600,
        },
      }),
    },
  );

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

function buildFallbackReply(input: {
  examType: "sat" | "ielts" | "multilevel";
  language: "uz" | "en";
  message: string;
  quickAction?: string | null;
  studentSnapshot: string;
  verifiedExplanation: string | null;
}): string {
  const isUz = input.language === "uz";
  if (input.verifiedExplanation) {
    return isUz
      ? `**Bosqichma-bosqich tahlil:**\n\n${input.verifiedExplanation}`
      : `**Step-by-Step Breakdown:**\n\n${input.verifiedExplanation}`;
  }
  if (input.quickAction === "how_am_i_doing") {
    return isUz
      ? `Sizning ${input.examType.toUpperCase()} ko'rsatkichlaringiz tizimda saqlanmoqda. Eng zaif mavzularingizni **Weakness Drill** va **Results** sahifasida ko'rib chiqib, kunlik 20 ta savol bilan ballingizni tez oshirishingiz mumkin.`
      : `Your ${input.examType.toUpperCase()} performance history is tracked live. Focus on your lowest-accuracy domains in **Results** and **Weakness Drill**, aiming for 20 focused questions per day.`;
  }
  return isUz
    ? `**Orbis AI (${input.examType.toUpperCase()}) ko'rsatmasi:**\n\nSavolingiz qabul qilindi: *"${input.message}"*. Asosiy shart va kalit so'zlarni ajratib olib bosqichma-bosqich tekshiring.`
    : `**Orbis AI (${input.examType.toUpperCase()} Coach):**\n\nLet's break down *"${input.message}"* step by step. Isolate the key constraint first, eliminate distractors systematically, and verify your logic.`;
}

export async function GET(request: Request) {
  try {
    const { user, profile } = await getSessionContext();
    if (!user || user.isAnonymous || !profile?.role) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (profile.is_suspended) {
      return NextResponse.json({ error: "Account suspended" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const threadId = searchParams.get("threadId");
    if (threadId && !isValidUuid(threadId)) {
      return NextResponse.json({ error: "Invalid threadId" }, { status: 400 });
    }
    const supabase = await createClient();

    const [{ data: threads }, access, { data: bookmarks }] = await Promise.all([
      supabase
        .from("ai_tutor_threads")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false })
        .limit(40),
      getStudentAccess(user.id),
      supabase
        .from("question_bookmarks")
        .select("question_id, exam_type")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(8),
    ]);

    let messages: TutorThreadMessage[] = [];
    if (threadId) {
      const { data: msgRows } = await supabase
        .from("ai_tutor_messages")
        .select("id, role, content, mode, has_image, created_at")
        .eq("thread_id", threadId)
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
      messages = (msgRows ?? []).map((m) => ({
        id: m.id,
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
        mode:
          m.mode === "deep" || m.mode === "socratic" ? m.mode : "standard",
        has_image: m.has_image,
        created_at: m.created_at,
      }));
    }

    const satIds = (bookmarks ?? []).filter((b) => b.exam_type === "sat").map((b) => b.question_id);
    const examIds = (bookmarks ?? []).filter((b) => b.exam_type !== "sat").map((b) => b.question_id);

    const [{ data: satBms }, { data: examBms }] = await Promise.all([
      satIds.length > 0
        ? supabase.from("questions").select("id, domain, question_text").in("id", satIds)
        : Promise.resolve({ data: [] as { id: string; domain: string; question_text: string }[] }),
      examIds.length > 0
        ? supabase.from("exam_questions").select("id, exam_type, skill, part_number, question_text").in("id", examIds)
        : Promise.resolve({
            data: [] as { id: string; exam_type: string; skill: string; part_number: number; question_text: string }[],
          }),
    ]);

    const markedQuestions = [
      ...(satBms ?? []).map((q) => ({
        id: q.id,
        examType: "sat" as const,
        contextType: "sat_question" as const,
        label: `SAT · ${q.domain}`,
        preview: q.question_text.slice(0, 120),
      })),
      ...(examBms ?? []).map((q) => ({
        id: q.id,
        examType: (q.exam_type === "multilevel" ? "multilevel" : "ielts") as "ielts" | "multilevel",
        contextType: "exam_question" as const,
        label: `${q.exam_type.toUpperCase()} · ${q.skill} P${q.part_number}`,
        preview: q.question_text.slice(0, 120),
      })),
    ];

    const maxQuota = Math.max(1, access.ai_ask_limit);
    const remainingQuota = Math.max(0, access.ai_ask_remaining);
    const quotaPct = Math.round((remainingQuota / maxQuota) * 100);

    return NextResponse.json({
      ok: true,
      threads: threads ?? [],
      messages,
      remainingQuota,
      maxQuota,
      quotaPct,
      markedQuestions,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load tutor state" },
      { status: 500 },
    );
  }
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

    const rate = checkRateLimit(`ask-tutor:${user.id}`, 30, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many tutor messages. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
      );
    }

    const parsed = askSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }

    const input = parsed.data;
    if (input.imageBase64) {
      const cleanBase64 = input.imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const imgBytes = new Uint8Array(Buffer.from(cleanBase64, "base64"));
      if (!validateMagicBytes(imgBytes, "image")) {
        return NextResponse.json(
          { error: "Invalid image attachment. Only PNG, JPEG, and WebP are accepted." },
          { status: 400 },
        );
      }
    }

    const supabase = await createClient();

    // Anti-cheat guard: block AI Tutor assistance for questions in an active in-progress mock or contest
    if (input.contextId && (input.contextType === "sat_question" || input.contextType === "exam_question")) {
      const activeIds = new Set<string>();
      const [{ data: activeContests }, { data: activeSat }, { data: activeMulti }] = await Promise.all([
        supabase
          .from("contest_entries")
          .select("contests!inner(question_ids)")
          .eq("user_id", user.id)
          .eq("status", "in_progress"),
        input.contextType === "sat_question"
          ? supabase
              .from("mock_attempts")
              .select("mock_exams!inner(rw_m1_ids,rw_m2_easy_ids,rw_m2_hard_ids,math_m1_ids,math_m2_easy_ids,math_m2_hard_ids)")
              .eq("user_id", user.id)
              .is("completed_at", null)
          : Promise.resolve({ data: null }),
        input.contextType === "exam_question"
          ? supabase
              .from("multi_exam_attempts")
              .select("multi_exam_mocks!inner(listening_question_ids,reading_question_ids)")
              .eq("user_id", user.id)
              .is("completed_at", null)
          : Promise.resolve({ data: null }),
      ]);

      for (const row of activeContests ?? []) {
        const c = row.contests as unknown as { question_ids?: string[] } | null;
        for (const id of c?.question_ids ?? []) activeIds.add(id);
      }
      for (const row of activeSat ?? []) {
        const m = row.mock_exams as unknown as {
          rw_m1_ids?: string[];
          rw_m2_easy_ids?: string[];
          rw_m2_hard_ids?: string[];
          math_m1_ids?: string[];
          math_m2_easy_ids?: string[];
          math_m2_hard_ids?: string[];
        } | null;
        for (const id of [
          ...(m?.rw_m1_ids ?? []),
          ...(m?.rw_m2_easy_ids ?? []),
          ...(m?.rw_m2_hard_ids ?? []),
          ...(m?.math_m1_ids ?? []),
          ...(m?.math_m2_easy_ids ?? []),
          ...(m?.math_m2_hard_ids ?? []),
        ]) {
          activeIds.add(id);
        }
      }
      for (const row of activeMulti ?? []) {
        const m = row.multi_exam_mocks as unknown as {
          listening_question_ids?: string[];
          reading_question_ids?: string[];
        } | null;
        for (const id of [...(m?.listening_question_ids ?? []), ...(m?.reading_question_ids ?? [])]) {
          activeIds.add(id);
        }
      }

      if (activeIds.has(input.contextId)) {
        return NextResponse.json(
          { error: "AI Tutor is disabled for questions in an active timed mock or contest." },
          { status: 403 },
        );
      }
    }

    // Quota check via server RPC
    const { data: quotaRaw, error: quotaErr } = await supabase.rpc("check_and_log_ai_usage", {
      p_feature: "ask_ai",
      p_exam_type: input.examType,
    });
    if (quotaErr) {
      return NextResponse.json({ error: "Unable to verify AI quota." }, { status: 500 });
    }

    const quota = (quotaRaw ?? {}) as {
      allowed?: boolean;
      reason?: string;
      remaining?: number;
      limit?: number;
    };
    if (!quota.allowed) {
      return NextResponse.json(
        {
          error:
            quota.reason === "upgrade_required"
              ? "Free trial AI limit reached. Upgrade to Student Pro for 25/day."
              : "Daily Ask AI limit reached. Resets at midnight Tashkent time.",
          reason: quota.reason ?? "limit_reached",
          upgradeRequired: quota.reason === "upgrade_required",
          remainingQuota: 0,
          quotaPct: 0,
        },
        { status: 429 },
      );
    }

    const lang = detectLanguage(input.language, input.message);
    const effectiveMessage =
      input.message.trim() ||
      (input.quickAction
        ? QUICK_ACTION_PROMPTS[input.quickAction][lang]
        : "Help me review my active exam.");

    // Context lookup for specific questions
    let contextBlock = "";
    let sourceLabel: string | null = null;
    let hasAnsweredContext = false;
    const verifiedExplanation: string | null = null;

    if (input.contextId && input.contextType === "sat_question") {
      const [{ data: qRow }, { data: ansRow }] = await Promise.all([
        supabase.from("questions").select(SAFE_QUESTION_COLUMNS).eq("id", input.contextId).maybeSingle(),
        supabase
          .from("user_answers")
          .select("selected_option,is_correct")
          .eq("user_id", user.id)
          .eq("question_id", input.contextId)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      hasAnsweredContext = Boolean(ansRow);
      if (qRow) {
        sourceLabel = `SAT · ${qRow.skill ?? qRow.domain}`;
        contextBlock = [
          `SAT ${qRow.section.toUpperCase()} | Domain: ${qRow.domain} | Skill: ${qRow.skill ?? ""}`,
          qRow.passage ? `Passage: ${qRow.passage}` : "",
          `Question: ${qRow.question_text}`,
          `Options: ${JSON.stringify(qRow.options_json)}`,
          ansRow?.selected_option
            ? `Student recorded answer: ${ansRow.selected_option} (correct=${ansRow.is_correct})`
            : input.selectedAnswer
              ? `Student selected: ${input.selectedAnswer}`
              : "",
        ]
          .filter(Boolean)
          .join("\n");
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
        sourceLabel = `${eqRow.exam_type.toUpperCase()} · ${eqRow.skill} P${eqRow.part_number}`;
        contextBlock = [
          `Exam: ${eqRow.exam_type.toUpperCase()} | Skill: ${eqRow.skill} | Part ${eqRow.part_number}`,
          `Passage/Transcript: ${eqRow.passage_or_transcript.slice(0, 1800)}`,
          `Question: ${eqRow.question_text}`,
          eqRow.options_json ? `Options: ${JSON.stringify(eqRow.options_json)}` : "",
        ]
          .filter(Boolean)
          .join("\n");
      }
    }

    const studentSnapshot = await buildStudentContextSnapshot(
      user.id,
      input.examType,
      input.quickAction,
    );

    // Load or verify existing threadId
    let activeThreadId = input.threadId ?? input.conversationId ?? null;
    let history: TutorThreadMessage[] = [];
    let threadTitle = "";

    if (activeThreadId) {
      const { data: th } = await supabase
        .from("ai_tutor_threads")
        .select("id, title")
        .eq("id", activeThreadId)
        .eq("user_id", user.id)
        .maybeSingle();

      if (th) {
        threadTitle = th.title;
        const { data: msgRows } = await supabase
          .from("ai_tutor_messages")
          .select("id, role, content, mode, has_image, created_at")
          .eq("thread_id", activeThreadId)
          .eq("user_id", user.id)
          .order("created_at", { ascending: true });
        history = (msgRows ?? []).map((m) => ({
          id: m.id,
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
          created_at: m.created_at,
        }));
      } else {
        activeThreadId = null;
      }
    }

    const modeDirective =
      input.mode === "socratic"
        ? "SOCRATIC MODE: Do NOT reveal the final answer right away. Ask 1–2 guiding questions and give small incremental hints so the student discovers the solution."
        : input.mode === "deep"
          ? "DEEP MODE: Give a thorough conceptual breakdown, distractor/trap-answer analysis, and Desmos or exam-day shortcuts."
          : "STANDARD MODE: Clear, direct, well-structured step-by-step explanation.";

    const langDirective =
      lang === "uz"
        ? "Reply in natural, accurate Uzbek (Latin script). Keep SAT/IELTS/Multilevel terms and KaTeX math formulas exact."
        : "Reply in crisp, encouraging Academic English.";

    const answerGuard =
      input.contextId && !hasAnsweredContext && input.mode !== "deep"
        ? "The student has NOT submitted this question yet — guide them step-by-step without flatly giving away the final key."
        : "";

    const systemPrompt = [
      `You are Orbis AI, the premier ${input.examType.toUpperCase()} Tutor on Orbis.`,
      modeDirective,
      langDirective,
      answerGuard,
      "Format math cleanly using KaTeX delimiters ($...$ inline, $$...$$ display) and markdown headings/bullets.",
      studentSnapshot ? `\n--- LIVE STUDENT PERFORMANCE CONTEXT ---\n${studentSnapshot}` : "",
      contextBlock ? `\n--- QUESTION CONTEXT ---\n${contextBlock}` : "",
      verifiedExplanation ? `\n--- VERIFIED EXPLANATION ---\n${verifiedExplanation}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    let reply = await callGeminiMultimodal({
      systemPrompt,
      history,
      latestPrompt: effectiveMessage,
      imageBase64: input.imageBase64,
      imageMimeType: input.imageMimeType,
    });
    const evaluatorMode: "gemini" | "coach" = reply ? "gemini" : "coach";

    if (!reply) {
      reply = buildFallbackReply({
        examType: input.examType,
        language: lang,
        message: effectiveMessage,
        quickAction: input.quickAction,
        studentSnapshot,
        verifiedExplanation,
      });
    }

    const nowIso = new Date().toISOString();
    const generatedTitle =
      sourceLabel ??
      (input.quickAction
        ? QUICK_ACTION_PROMPTS[input.quickAction].title
        : effectiveMessage.length > 48
          ? `${effectiveMessage.slice(0, 48)}…`
          : effectiveMessage);

    const previewText = reply.replace(/[#*_`$]/g, "").replace(/\s+/g, " ").trim().slice(0, 140);

    if (!activeThreadId) {
      const { data: created, error: createErr } = await supabase
        .from("ai_tutor_threads")
        .insert({
          user_id: user.id,
          exam_type: input.examType,
          title: generatedTitle,
          preview_text: previewText,
          source_question_id: input.contextId ?? null,
          source_label: sourceLabel,
          updated_at: nowIso,
        })
        .select("id, title")
        .single();
      if (createErr || !created) {
        return NextResponse.json({ error: "Failed to create thread" }, { status: 500 });
      }
      activeThreadId = created.id;
      threadTitle = created.title;
    } else {
      await supabase
        .from("ai_tutor_threads")
        .update({ preview_text: previewText, updated_at: nowIso })
        .eq("id", activeThreadId)
        .eq("user_id", user.id);
    }

    const hasImage = Boolean(input.imageBase64);
    await supabase.from("ai_tutor_messages").insert([
      {
        thread_id: activeThreadId,
        user_id: user.id,
        role: "user",
        content: effectiveMessage,
        mode: input.mode,
        has_image: hasImage,
      },
      {
        thread_id: activeThreadId,
        user_id: user.id,
        role: "assistant",
        content: reply,
        mode: input.mode,
        has_image: false,
      },
    ]);

    const access = await getStudentAccess(user.id);
    const maxQuota = Math.max(1, access.ai_ask_limit);
    const remainingQuota = Math.max(0, Number(quota.remaining ?? access.ai_ask_remaining));
    const quotaPct = Math.round((remainingQuota / maxQuota) * 100);

    const updatedMessages: TutorThreadMessage[] = [
      ...history,
      { role: "user", content: effectiveMessage, mode: input.mode, has_image: hasImage, created_at: nowIso },
      { role: "assistant", content: reply, mode: input.mode, has_image: false, created_at: nowIso },
    ];

    return NextResponse.json({
      ok: true,
      threadId: activeThreadId,
      conversationId: activeThreadId,
      threadTitle,
      sourceLabel,
      reply,
      messages: updatedMessages,
      remainingQuota,
      maxQuota,
      quotaPct,
      remaining: remainingQuota,
      evaluatorMode,
    });
  } catch {
    return NextResponse.json(
      { error: "Ask AI error" },
      { status: 500 },
    );
  }
}
