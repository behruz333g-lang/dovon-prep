import "server-only";
import { lessonHref, type LessonExam } from "@/lib/lessons/types";
import { createClient } from "@/lib/supabase/server";

export interface LessonLink {
  slug: string;
  title: string;
  href: string;
}

/** Published lessons only, so a link we hand out always opens. */
export async function getLessonLinks(exam: LessonExam): Promise<LessonLink[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("lessons")
    .select("slug,title")
    .eq("exam_type", exam)
    .eq("is_published", true)
    .order("order_index", { ascending: true });
  return (data ?? []).flatMap((l) =>
    l.slug ? [{ slug: l.slug, title: l.title, href: lessonHref(exam, l.slug) }] : [],
  );
}
