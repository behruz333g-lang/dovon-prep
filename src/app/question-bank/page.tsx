import type { Metadata } from "next";
import { QuestionBankBrowser } from "@/components/question-bank/question-bank-browser";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadBankFacets, searchBank } from "@/lib/question-bank/data";
import { toBankRow } from "@/lib/question-bank/rows";
import { parseBankFilters } from "@/lib/question-bank/taxonomy";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Question Bank" };

export default async function QuestionBankPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const filters = parseBankFilters(await searchParams);
  const supabase = await createClient();
  const [facets, page, bookmarks] = await Promise.all([
    loadBankFacets(filters),
    searchBank(filters),
    supabase.from("question_bookmarks").select("question_id").eq("user_id", user.id).eq("exam_type", "sat"),
  ]);

  return (
    <PortalShell profile={profile}>
      <QuestionBankBrowser
        filters={filters}
        facets={facets}
        total={page.total}
        rows={page.items.map(toBankRow)}
        fullAccess={page.full_access || facets.full_access}
        bookmarkedIds={(bookmarks.data ?? []).map((b) => b.question_id)}
      />
    </PortalShell>
  );
}
