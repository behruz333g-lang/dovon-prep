import { PortalShell } from "@/components/portal/portal-shell";
import {
  AssignmentsClient,
  type TeacherAssignmentSummary,
} from "@/components/teacher/assignments-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherAssignmentsPage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [{ data: classes }, { data: questions }, { data: assignments }] = await Promise.all([
    supabase
      .from("classes")
      .select("id,name")
      .eq("teacher_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),
    supabase.from("questions").select(SAFE_QUESTION_COLUMNS),
    supabase
      .from("assignments")
      .select("*, classes(name), assignment_submissions(status)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const summaries: TeacherAssignmentSummary[] = (assignments ?? []).map((a) => {
    const subs = (a.assignment_submissions as { status: string }[] | null) ?? [];
    return {
      id: a.id,
      classId: a.class_id,
      className: (a.classes as { name?: string } | null)?.name ?? "Class",
      title: a.title,
      instructions: a.instructions,
      questionCount: a.question_ids.length,
      deadline: a.deadline,
      completedCount: subs.filter((s) => s.status === "completed").length,
    };
  });

  return (
    <PortalShell profile={profile}>
      <AssignmentsClient
        classes={classes ?? []}
        questions={(questions ?? []).map(normalizeSafeQuestion)}
        initialAssignments={summaries}
      />
    </PortalShell>
  );
}
