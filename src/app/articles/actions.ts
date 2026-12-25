"use server";

import { revalidatePath } from "next/cache";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export async function createAnnotationAction(input: {
  articleId: string;
  selectedText: string;
  startOffset: number;
  endOffset: number;
  color: "yellow" | "blue" | "pink";
  note: string;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("article_annotations")
    .insert({
      user_id: user.id,
      article_id: input.articleId,
      selected_text: input.selectedText.slice(0, 20000),
      start_offset: Math.max(0, input.startOffset),
      end_offset: Math.max(input.startOffset + 1, input.endOffset),
      color: input.color,
      note: input.note.slice(0, 10000),
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Could not save highlight" };
  }

  revalidatePath("/articles");
  return { ok: true, id: data.id };
}

export async function deleteAnnotationAction(
  annotationId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { user } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { error } = await supabase
    .from("article_annotations")
    .delete()
    .eq("id", annotationId)
    .eq("user_id", user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath("/articles");
  return { ok: true };
}
