import { PortalShell } from "@/components/portal/portal-shell";
import { AskAiChatClient } from "@/components/ai/ask-ai-chat-client";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function AskAiPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [access, { data: conversations }] = await Promise.all([
    getStudentAccess(user.id),
    supabase
      .from("ai_tutor_conversations")
      .select("id, exam_type, title, messages_json, updated_at")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(20),
  ]);

  return (
    <PortalShell profile={profile}>
      <AskAiChatClient
        activeExam={profile.active_exam}
        initialRemaining={access.ai_ask_remaining}
        initialLimit={access.ai_ask_limit}
        initialConversations={conversations ?? []}
      />
    </PortalShell>
  );
}
