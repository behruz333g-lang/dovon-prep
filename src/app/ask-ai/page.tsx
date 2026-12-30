import { PortalShell } from "@/components/portal/portal-shell";
import { AskAiChatClient } from "@/components/ai/ask-ai-chat-client";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function AskAiPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [access, { data: threads }, { data: bookmarks }] = await Promise.all([
    getStudentAccess(user.id),
    supabase
      .from("ai_tutor_threads")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(40),
    supabase
      .from("question_bookmarks")
      .select("question_id, exam_type")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const satIds = (bookmarks ?? []).filter((b) => b.exam_type === "sat").map((b) => b.question_id);
  const examIds = (bookmarks ?? []).filter((b) => b.exam_type !== "sat").map((b) => b.question_id);

  const [{ data: satBms }, { data: examBms }] = await Promise.all([
    satIds.length > 0
      ? supabase.from("questions").select("id, domain, question_text").in("id", satIds)
      : Promise.resolve({ data: [] as { id: string; domain: string; question_text: string }[] }),
    examIds.length > 0
      ? supabase
          .from("exam_questions")
          .select("id, exam_type, skill, part_number, question_text")
          .in("id", examIds)
      : Promise.resolve({
          data: [] as {
            id: string;
            exam_type: string;
            skill: string;
            part_number: number;
            question_text: string;
          }[],
        }),
  ]);

  const markedQuestions = [
    ...(satBms ?? []).map((q) => ({
      id: q.id,
      examType: "sat" as const,
      contextType: "sat_question" as const,
      label: `SAT · ${q.domain}`,
      preview: q.question_text.slice(0, 120),
    })),
    ...(examBms ?? []).map((q) => ({
      id: q.id,
      examType: (q.exam_type === "multilevel" ? "multilevel" : "ielts") as "ielts" | "multilevel",
      contextType: "exam_question" as const,
      label: `${q.exam_type.toUpperCase()} · ${q.skill} P${q.part_number}`,
      preview: q.question_text.slice(0, 120),
    })),
  ];

  return (
    <PortalShell profile={profile}>
      <AskAiChatClient
        activeExam={profile.active_exam}
        initialRemaining={access.ai_ask_remaining}
        initialLimit={access.ai_ask_limit}
        initialThreads={threads ?? []}
        markedQuestions={markedQuestions}
      />
    </PortalShell>
  );
}
