import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleReader } from "@/components/articles/article-reader";
import { PortalShell } from "@/components/portal/portal-shell";
import { articleGroup } from "@/lib/articles/categories";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

const RELATED_COUNT = 3;

const loadArticle = cache(async (slug: string) => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("articles").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(`Could not load the article: ${error.message}`);
  return data;
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await loadArticle((await params).slug);
  return article ? { title: article.title, description: article.summary || undefined } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const article = await loadArticle((await params).slug);
  if (!article) notFound();

  const supabase = await createClient();
  const [annotations, others] = await Promise.all([
    supabase
      .from("article_annotations")
      .select("*")
      .eq("user_id", user.id)
      .eq("article_id", article.id)
      .order("start_offset", { ascending: true }),
    supabase
      .from("articles")
      .select("id,slug,title,summary,category,difficulty,reading_time_min")
      .neq("id", article.id)
      .order("created_at", { ascending: true })
      .order("id"),
  ]);
  if (annotations.error) throw new Error(`Could not load highlights: ${annotations.error.message}`);
  if (others.error) throw new Error(`Could not load related articles: ${others.error.message}`);

  const group = articleGroup(article.category);
  const sameGroup = others.data.filter((a) => articleGroup(a.category) === group);
  const rest = others.data.filter((a) => articleGroup(a.category) !== group);

  return (
    <PortalShell profile={profile}>
      <ArticleReader
        key={article.id}
        article={article}
        initialAnnotations={annotations.data}
        related={[...sameGroup, ...rest].slice(0, RELATED_COUNT)}
      />
    </PortalShell>
  );
}
