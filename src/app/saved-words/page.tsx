import { PortalShell } from "@/components/portal/portal-shell";
import { SavedWordsClient } from "@/components/student/saved-words-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

const PAGE_BATCH = 1000;

export default async function SavedWordsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: words } = await supabase
    .from("saved_words")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // Fetch past PostgREST's 1,000-row cap cleanly so all 1,193+ SAT words are available client-side.
  const bankWords: Tables<"vocabulary_bank">[] = [];
  for (let offset = 0; offset < 5000; offset += PAGE_BATCH) {
    const { data } = await supabase
      .from("vocabulary_bank")
      .select("*")
      .eq("exam_type", "sat")
      .order("word", { ascending: true })
      .range(offset, offset + PAGE_BATCH - 1);
    if (!data || data.length === 0) break;
    bankWords.push(...data);
    if (data.length < PAGE_BATCH) break;
  }

  const progressRows: Tables<"user_vocab_progress">[] = [];
  for (let offset = 0; offset < 5000; offset += PAGE_BATCH) {
    const { data } = await supabase
      .from("user_vocab_progress")
      .select("*")
      .eq("user_id", user.id)
      .range(offset, offset + PAGE_BATCH - 1);
    if (!data || data.length === 0) break;
    progressRows.push(...data);
    if (data.length < PAGE_BATCH) break;
  }

  return (
    <PortalShell profile={profile}>
      <SavedWordsClient
        initialWords={words ?? []}
        initialBankWords={bankWords}
        initialProgress={progressRows}
      />
    </PortalShell>
  );
}
