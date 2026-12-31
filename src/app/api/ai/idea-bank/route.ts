import { NextResponse } from "next/server";
import { z } from "zod";
import { generateJson } from "@/lib/ai/gemini";
import { ideaBankSchema } from "@/lib/ai/reports";
import { aiUnavailable, openAiRequest } from "@/lib/ai/usage";
import { tryCreateAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/types/database";

export const runtime = "nodejs";
export const maxDuration = 90;

const bodySchema = z.object({ promptId: z.string().uuid() });

const IDEA_PROMPT = `You help IELTS Academic candidates who are stuck before writing. Give raw material only, never essay sentences, an introduction, an outline or a model answer.
- arguments: exactly 3. For an essay question give balanced sides (for, against, nuanced). For a chart, table, map or process give the 3 most important features to report.
- point: a short note of at most 20 words. example: a real-world example, or the exact figures from the chart data. Never invent statistics.
- collocations: 6-8 C1 academic collocations for this topic, each with a short plain meaning.
Write in American English.`;

/** Practice help. One bank per prompt is generated and then shared, so it costs students nothing. */
export async function POST(request: Request) {
  try {
    const opened = await openAiRequest(request, "idea-bank", 10);
    if (!opened.ok) return opened.response;
    const { userId, supabase } = opened;

    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    const { promptId } = parsed.data;

    const admin = tryCreateAdminClient();
    if (!admin) return aiUnavailable();

    const [{ data: prompt }, { data: running, error: runningError }] = await Promise.all([
      supabase
        .from("writing_prompts")
        .select("id,task_type,prompt_text,visual_data_json")
        .eq("id", promptId)
        .eq("mock_only", false)
        .maybeSingle(),
      admin
        .from("multi_exam_attempts")
        .select("multi_exam_mocks!inner(writing_prompt_ids)")
        .eq("user_id", userId)
        .eq("status", "in_progress"),
    ]);
    if (!prompt) return NextResponse.json({ error: "Writing prompt not found" }, { status: 404 });
    if (runningError) throw new Error(runningError.message);
    const inMock = (running ?? []).some((a) =>
      (a.multi_exam_mocks as unknown as { writing_prompt_ids: string[] }).writing_prompt_ids.includes(
        promptId,
      ),
    );
    if (inMock) {
      return NextResponse.json(
        { error: "This task is part of your active mock exam. Finish the mock first." },
        { status: 403 },
      );
    }

    const { data: saved } = await admin
      .from("writing_idea_banks")
      .select("content")
      .eq("prompt_id", promptId)
      .maybeSingle();
    const cached = ideaBankSchema.safeParse(saved?.content);
    if (cached.success) return NextResponse.json({ ok: true, ideas: cached.data });

    const ideas = await generateJson({
      tier: "fast",
      system: IDEA_PROMPT,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Task: ${prompt.task_type}\nPrompt: ${prompt.prompt_text}${
                prompt.visual_data_json ? `\nChart data: ${JSON.stringify(prompt.visual_data_json)}` : ""
              }`,
            },
          ],
        },
      ],
      schema: ideaBankSchema,
      temperature: 0.5,
      maxOutputTokens: 4096,
      attemptMs: 35_000,
    });
    if (!ideas) return aiUnavailable();

    const { error } = await admin
      .from("writing_idea_banks")
      .upsert({ prompt_id: promptId, content: ideas as unknown as NonNullable<Json> });
    if (error) console.error("[idea-bank] Could not save:", error.message);
    return NextResponse.json({ ok: true, ideas });
  } catch (err) {
    console.error("[idea-bank]", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "The Idea Bank could not be opened." }, { status: 500 });
  }
}
