import { PortalShell } from "@/components/portal/portal-shell";
import { SavedWordsClient } from "@/components/student/saved-words-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function SavedWordsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: words } = await supabase
    .from("saved_words")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <PortalShell profile={profile}>
      <SavedWordsClient initialWords={words ?? []} />
    </PortalShell>
  );
}
