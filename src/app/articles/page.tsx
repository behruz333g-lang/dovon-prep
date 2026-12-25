import { PortalShell } from "@/components/portal/portal-shell";
import { ArticlesClient } from "@/components/student/articles-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function ArticlesPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: articles }, { data: annotations }] = await Promise.all([
    supabase.from("articles").select("*").order("created_at", { ascending: true }),
    supabase
      .from("article_annotations")
      .select("*")
      .eq("user_id", user.id)
      .order("start_offset", { ascending: true }),
  ]);

  return (
    <PortalShell profile={profile}>
      <ArticlesClient
        articles={articles ?? []}
        initialAnnotations={annotations ?? []}
      />
    </PortalShell>
  );
}
