"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const wordSchema = z.object({
  word: z.string().trim().min(1).max(200),
  definition: z.string().trim().max(1000).optional(),
  translation: z.string().trim().max(500).optional(),
  contextSentence: z.string().trim().max(1000).optional(),
});

export async function upsertSavedWordAction(
  input: z.infer<typeof wordSchema>,
): Promise<{ ok: true; wordId: string } | { ok: false; error: string }> {
  const parsed = wordSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid word" };
  }
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("saved_words")
    .upsert(
      {
        user_id: user.id,
        word: parsed.data.word,
        definition: parsed.data.definition || null,
        translation: parsed.data.translation || null,
        context_sentence: parsed.data.contextSentence || null,
      },
      { onConflict: "user_id,word" },
    )
    .select("id")
    .single();

  if (error || !data) return { ok: false, error: error?.message ?? "Failed to save word" };
  revalidatePath("/saved-words");
  revalidatePath("/dashboard");
  return { ok: true, wordId: data.id };
}

export async function toggleWordMasteredAction(
  wordId: string,
  isMastered: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { error } = await supabase
    .from("saved_words")
    .update({ is_mastered: isMastered })
    .eq("id", wordId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/saved-words");
  return { ok: true };
}

export async function deleteSavedWordAction(
  wordId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { error } = await supabase
    .from("saved_words")
    .delete()
    .eq("id", wordId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/saved-words");
  revalidatePath("/dashboard");
  return { ok: true };
}

const reviewSchema = z.object({
  vocabId: z.string().uuid(),
  status: z.enum(["new", "learning", "mastered"]),
});

export async function recordVocabReviewAction(
  vocabId: string,
  status: "new" | "learning" | "mastered",
): Promise<
  | { ok: true; status: string; timesReviewed: number; xpAwarded: number }
  | { ok: false; error: string }
> {
  const parsed = reviewSchema.safeParse({ vocabId, status });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid request" };
  }
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("record_vocab_review", {
    p_vocab_id: parsed.data.vocabId,
    p_status: parsed.data.status,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  const payload = (data ?? {}) as {
    status?: string;
    times_reviewed?: number;
    xp_awarded?: number;
  };

  revalidatePath("/saved-words");
  revalidatePath("/dashboard");

  return {
    ok: true,
    status: payload.status ?? parsed.data.status,
    timesReviewed: Number(payload.times_reviewed ?? 1),
    xpAwarded: Number(payload.xp_awarded ?? 0),
  };
}

const quizSchema = z.object({
  correctCount: z.number().int().min(0).max(20),
});

export async function recordVocabQuizAction(
  correctCount: number,
): Promise<{ ok: true; xpAwarded: number } | { ok: false; error: string }> {
  const parsed = quizSchema.safeParse({ correctCount });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid quiz score" };
  }
  await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("record_vocab_quiz_completion", {
    p_correct_count: parsed.data.correctCount,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  const payload = (data ?? {}) as { xp_awarded?: number };
  revalidatePath("/saved-words");
  revalidatePath("/dashboard");

  return {
    ok: true,
    xpAwarded: Number(payload.xp_awarded ?? 0),
  };
}
