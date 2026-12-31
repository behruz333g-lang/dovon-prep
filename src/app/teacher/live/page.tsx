import { LiveHostConsole } from "@/components/live-battle/host-console";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeSafeExamQuestion,
  normalizeSafeQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherLivePage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [
    { data: classes },
    { data: questions },
    { data: examQuestions },
    { data: assignments },
    { data: activeSessions },
  ] = await Promise.all([
    supabase
      .from("classes")
      .select("id,name,exam_type")
      .eq("teacher_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),
    fetchAllRows((from, to) =>
      supabase
        .from("questions")
        .select(`${SAFE_QUESTION_COLUMNS},created_by`)
        .order("id")
        .range(from, to),
    ),
    fetchAllRows((from, to) =>
      supabase
        .from("exam_questions")
        .select(SAFE_EXAM_QUESTION_COLUMNS)
        .not("options_json", "is", null)
        .order("id")
        .range(from, to),
    ),
    supabase
      .from("assignments")
      .select("id,title,exam_type,question_ids,exam_question_ids")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("live_sessions")
      .select("*")
      .eq("host_id", user.id)
      .neq("status", "finished")
      .order("created_at", { ascending: false })
      .limit(1),
  ]);

  const satQuestions = (questions ?? []).map((q) => ({
    ...normalizeSafeQuestion(q),
    created_by: q.created_by ?? null,
  }));

  const multiQuestions = (examQuestions ?? []).map((eq) => ({
    ...normalizeSafeExamQuestion(eq),
    created_by: eq.created_by ?? null,
  }));

  return (
    <PortalShell profile={profile}>
      <LiveHostConsole
        userId={user.id}
        classes={classes ?? []}
        satQuestions={satQuestions}
        examQuestions={multiQuestions}
        assignments={assignments ?? []}
        activeSessionInitial={activeSessions?.[0] ?? null}
      />
    </PortalShell>
  );
}
