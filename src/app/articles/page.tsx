import { ArticleIndex } from "@/components/articles/article-index";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function ArticlesPage() {
  const { profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("id,slug,title,summary,category,difficulty,reading_time_min")
    .order("created_at", { ascending: true })
    .order("id");
  if (error) throw new Error(`Could not load articles: ${error.message}`);

  return (
    <PortalShell profile={profile}>
      <ArticleIndex articles={data} />
    </PortalShell>
  );
}
