import { after, NextResponse } from "next/server";
import { z } from "zod";
import { getStudentAccess } from "@/lib/access/student-access";
import { isUnlimited } from "@/lib/access/types";
import { streamAnswer, type AiTier, type GeminiMessage } from "@/lib/ai/gemini";
import { followUpChips } from "@/lib/ai/tutor-chips";
import { buildCoachingBlock, buildTutorPrompt, type TutorQuestion } from "@/lib/ai/tutor-prompt";
import type { TutorEvent } from "@/lib/ai/tutor-stream";
import {
  aiUnavailable,
  chargeAiUsage,
  openAiRequest,
  refundAiUsage,
  requireQuota,
} from "@/lib/ai/usage";
import { getSessionContext } from "@/lib/auth/session";
import { getLessonLinks } from "@/lib/lessons/links";
import { isValidUuid, validateMagicBytes } from "@/lib/security/validators";
import { fetchWeaknessProfile } from "@/lib/study-plan/daily-plan";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_IMAGE_BASE64_CHARS = 4_200_000; // ~3 MB binary base64
const HISTORY_LIMIT = 12;

const askSchema = z.object({
  examType: z.enum(["sat", "ielts"]).default("sat"),
  message: z.string().trim().max(3000).default(""),
  mode: z.enum(["standard", "deep", "socratic"]).default("standard"),
  quickAction: z
    .enum(["how_am_i_doing", "marked_questions", "teach_skill", "vocab_check"])
    .nullable()
    .optional(),
  contextType: z.enum(["general", "sat_question", "exam_question"]).default("general"),
  contextId: z.string().uuid().nullable().optional(),
  selectedAnswer: z.string().max(500).nullable().optional(),
  threadId: z.string().uuid().nullable().optional(),
  imageBase64: z.string().max(MAX_IMAGE_BASE64_CHARS).nullable().optional(),
  imageMimeType: z.enum(["image/png", "image/jpeg", "image/webp"]).nullable().optional(),
});
type AskInput = z.infer<typeof askSchema>;

export interface TutorThreadMessage {
  id?: string;
  role: "user" | "assistant";
  content: string;
  mode?: "standard" | "deep" | "socratic";
  has_image?: boolean;
  created_at: string;
}

const QUICK_ACTIONS: Record<NonNullable<AskInput["quickAction"]>, { prompt: string; title: string }> = {
  how_am_i_doing: {
    prompt:
      "How am I doing overall? Review my recent mock scores, weakest areas and consistency, then tell me the one thing to do next.",
    title: "Progress Review",
  },
  marked_questions: {
    prompt: "Show my marked and missed questions so we can solve them step by step.",
    title: "Marked Questions",
  },
  teach_skill: {
    prompt: "Teach me my weakest skill with a 3-step micro-lesson and 1 practice question.",
    title: "Targeted Micro-Lesson",
  },
  vocab_check: {
    prompt: "Quiz me on 5 high-impact vocabulary words for my exam. Wait for my answers.",
    title: "Vocabulary Check",
  },
};

type Supabase = Awaited<ReturnType<typeof createClient>>;

/** What a chat without a question on screen may refer to. */
async function loadCoaching(supabase: Supabase, userId: string, input: AskInput): Promise<string> {
  const { examType, quickAction } = input;
  const [{ data: analytics }, weakness, lessons] = await Promise.all([
    supabase.rpc("get_student_deep_analytics", { p_exam_type: examType }),
    fetchWeaknessProfile(examType, userId),
    getLessonLinks(examType),
  ]);
  const blocks = [
    buildCoachingBlock({
      examType,
      analytics: analytics as Record<string, unknown> | null,
      weakest: weakness.weakest_topics,
      lessons,
    }),
  ];

  if (quickAction === "marked_questions") {
    const { data: marks } = await supabase
      .from("question_bookmarks")
      .select("question_id")
      .eq("user_id", userId)
      .eq("exam_type", examType)
      .order("created_at", { ascending: false })
      .limit(5);
    let ids = (marks ?? []).map((m) => m.question_id);
    if (ids.length === 0 && examType === "sat") {
      const { data: missed } = await supabase
        .from("mistake_bank")
        .select("question_id")
        .eq("user_id", userId)
        .eq("is_mastered", false)
        .limit(5);
      ids = (missed ?? []).map((m) => m.question_id);
    }
    const { data: questions } =
      ids.length === 0
        ? { data: [] }
        : examType === "sat"
          ? await supabase
              .from("questions")
              .select("domain, skill, passage, question_text, options_json")
              .in("id", ids)
          : await supabase
              .from("exam_questions")
              .select("skill, part_number, question_type, question_text, options_json")
              .in("id", ids);
    blocks.push(
      questions && questions.length > 0
        ? `Marked or missed questions: ${JSON.stringify(questions).slice(0, 9000)}`
        : "The student has no marked or missed questions. Say so.",
    );
  }

  if (quickAction === "vocab_check") {
    const { data: words } = await supabase
      .from("vocabulary_bank")
      .select("word, part_of_speech, definition")
      .eq("exam_type", examType)
      .limit(200);
    const picked = (words ?? []).sort(() => Math.random() - 0.5).slice(0, 5);
    if (picked.length > 0) blocks.push(`Words for the quiz: ${JSON.stringify(picked)}`);
  }
  return blocks.join("\n");
}

async function loadHistory(
  supabase: Supabase,
  userId: string,
  threadId: string,
): Promise<GeminiMessage[] | null> {
  const { data: thread } = await supabase
    .from("ai_tutor_threads")
    .select("id")
    .eq("id", threadId)
    .eq("user_id", userId)
    .maybeSingle();
  if (!thread) return null;
  const { data: rows } = await supabase
    .from("ai_tutor_messages")
    .select("role, content")
    .eq("thread_id", threadId)
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(HISTORY_LIMIT);
  const messages = (rows ?? []).reverse().map((m) => ({
    role: m.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: m.content }],
  }));
  // Gemini expects the conversation to start with the student.
  while (messages[0]?.role === "model") messages.shift();
  return messages;
}

function wrongOptionsOf(question: TutorQuestion | null): string[] {
  if (!question?.unlocked || !question.answer || !question.options) return [];
  const keys = Array.isArray(question.options)
    ? question.options.map(String)
    : Object.keys(question.options);
  return keys.filter((k) => k !== question.answer);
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
        examType: "ielts" as const,
        contextType: "exam_question" as const,
        label: `IELTS · ${q.skill} P${q.part_number}`,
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
    const opened = await openAiRequest(request, "ask-tutor", 30);
    if (!opened.ok) return opened.response;
    const { userId, supabase } = opened;

    const parsed = askSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }
    const input = parsed.data;
    const imageBase64 = input.imageBase64?.replace(/^data:image\/\w+;base64,/, "") ?? null;
    if (
      imageBase64 &&
      (!input.imageMimeType ||
        !validateMagicBytes(new Uint8Array(Buffer.from(imageBase64, "base64")), "image"))
    ) {
      return NextResponse.json(
        { error: "Invalid image attachment. Only PNG, JPEG, and WebP are accepted." },
        { status: 400 },
      );
    }

    const { access, response: noQuota } = await requireQuota(userId, "ask_ai");
    if (noQuota) return noQuota;

    // The database refuses questions of a running mock or contest, and hides the key
    // of a question the student has not answered yet.
    let question: TutorQuestion | null = null;
    if (input.contextId && input.contextType !== "general") {
      const { data, error } = await supabase.rpc("get_tutor_question", {
        p_kind: input.contextType === "sat_question" ? "sat" : "exam",
        p_question_id: input.contextId,
      });
      if (error) {
        return error.code === "42501"
          ? NextResponse.json({ error: error.message }, { status: 403 })
          : NextResponse.json({ error: "Could not load this question." }, { status: 500 });
      }
      question = data as unknown as TutorQuestion | null;
      if (!question) return NextResponse.json({ error: "Question not found." }, { status: 404 });
    }

    const [loadedHistory, coaching] = await Promise.all([
      input.threadId ? loadHistory(supabase, userId, input.threadId) : null,
      question ? "" : loadCoaching(supabase, userId, input),
    ]);
    const existingThreadId = loadedHistory ? (input.threadId ?? null) : null;
    const history = loadedHistory ?? [];

    const message =
      input.message ||
      (input.quickAction
        ? QUICK_ACTIONS[input.quickAction].prompt
        : imageBase64
          ? "Explain the question in this image step by step."
          : "Help me review this.");

    // Priority routing: Max always gets the strong model.
    const tier: AiTier =
      access.tier === "max" || input.mode !== "standard" || imageBase64 ? "strong" : "fast";
    const answer = await streamAnswer({
      tier,
      system: buildTutorPrompt({
        examType: input.examType,
        mode: input.mode,
        question,
        selectedAnswer: input.selectedAnswer ?? null,
        isFirstTurn: history.length === 0,
        coaching,
      }),
      contents: [
        ...history,
        {
          role: "user",
          parts: [
            { text: message },
            ...(imageBase64
              ? [{ inline_data: { mime_type: input.imageMimeType!, data: imageBase64 } }]
              : []),
          ],
        },
      ],
      signal: request.signal,
    });
    if (!answer) return aiUnavailable();

    // The model is already answering, so this use is real.
    const charge = await chargeAiUsage(supabase, "ask_ai", input.examType);
    if (!charge.ok) {
      await answer.text.return(undefined);
      return charge.response;
    }

    const sourceLabel = question
      ? `${input.examType.toUpperCase()} · ${question.skill ?? question.domain}`
      : null;
    let threadId = existingThreadId;
    let threadTitle: string | null = null;
    if (!threadId) {
      threadTitle =
        sourceLabel ??
        (input.quickAction && !input.message
          ? QUICK_ACTIONS[input.quickAction].title
          : message.length > 48
            ? `${message.slice(0, 48)}…`
            : message);
      const { data: created, error } = await supabase
        .from("ai_tutor_threads")
        .insert({
          user_id: userId,
          exam_type: input.examType,
          title: threadTitle,
          source_question_id: input.contextId ?? null,
          source_label: sourceLabel,
        })
        .select("id")
        .single();
      if (error || !created) {
        await answer.text.return(undefined);
        await refundAiUsage(userId, "ask_ai");
        return NextResponse.json({ error: "Could not save this chat." }, { status: 500 });
      }
      threadId = created.id;
    }
    const savedThreadId = threadId;

    const save = async (reply: string) => {
      const now = Date.now();
      const { error } = await supabase.from("ai_tutor_messages").insert([
        {
          thread_id: savedThreadId,
          user_id: userId,
          role: "user",
          content: message,
          mode: input.mode,
          has_image: Boolean(imageBase64),
          created_at: new Date(now - 1).toISOString(),
        },
        {
          thread_id: savedThreadId,
          user_id: userId,
          role: "assistant",
          content: reply,
          mode: input.mode,
          has_image: false,
          created_at: new Date(now).toISOString(),
        },
      ]);
      if (error) console.error("[ask-tutor] Could not save messages:", error.message);
      await supabase
        .from("ai_tutor_threads")
        .update({
          preview_text: reply.replace(/[#*_`$]/g, "").replace(/\s+/g, " ").trim().slice(0, 140),
          updated_at: new Date(now).toISOString(),
        })
        .eq("id", savedThreadId)
        .eq("user_id", userId);
    };

    const encoder = new TextEncoder();
    let stopped = false;
    let finish: () => void = () => undefined;
    // Keeps the function alive until a stopped answer is saved.
    after(new Promise<void>((resolve) => (finish = resolve)));

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (event: TutorEvent) => {
          if (!stopped) controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
        };
        let reply = "";
        try {
          send({
            type: "meta",
            threadId: savedThreadId,
            threadTitle,
            sourceLabel,
            remaining: charge.remaining,
            limit: access.ai_ask_limit,
            usedFastModel: !answer.requestedTier,
          });
          for await (const text of answer.text) {
            if (stopped || request.signal.aborted) break;
            reply += text;
            send({ type: "delta", text });
          }
          if (reply.trim()) await save(reply);
          send({
            type: "done",
            chips: followUpChips({
              examType: input.examType,
              isMath: question
                ? question.section === "math"
                : input.examType === "sat" && /\$[^$]+\$|desmos/i.test(reply),
              wrongOptions: wrongOptionsOf(question),
              submitted: question?.submitted ?? null,
              isCorrect: question?.is_correct ?? null,
              hasQuestion: question !== null,
              socratic: input.mode === "socratic",
            }),
          });
        } catch (err) {
          if (stopped || request.signal.aborted) {
            // The student pressed Stop: keep what they saw.
            if (reply.trim()) await save(reply);
          } else {
            console.warn("[ask-tutor] stream broke:", err instanceof Error ? err.message : err);
            const refunded = await refundAiUsage(userId, "ask_ai");
            if (!existingThreadId) {
              await supabase.from("ai_tutor_threads").delete().eq("id", savedThreadId);
            }
            send({
              type: "error",
              message: refunded
                ? "The answer was interrupted. It was not deducted from your limit. Please try again."
                : "The answer was interrupted. Please try again.",
              remaining:
                refunded && !isUnlimited(charge.remaining)
                  ? charge.remaining + 1
                  : charge.remaining,
            });
          }
        } finally {
          finish();
          if (!stopped) {
            stopped = true;
            controller.close();
          }
        }
      },
      cancel() {
        stopped = true;
        // Ends the request to Gemini; `start` then saves the partial answer.
        void answer.text.return(undefined).catch(() => undefined);
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    console.error("[ask-tutor]", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ error: "Ask AI error" }, { status: 500 });
  }
}
