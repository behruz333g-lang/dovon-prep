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
