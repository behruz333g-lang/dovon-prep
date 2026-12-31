import { PortalShell } from "@/components/portal/portal-shell";
import {
  AssignmentsClient,
  type TeacherAssignmentSummary,
} from "@/components/teacher/assignments-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeSafeExamQuestion,
  normalizeSafeQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherAssignmentsPage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [
    { data: classes },
    { data: questions },
    { data: examQuestions },
    { data: writingPrompts },
    { data: speakingPrompts },
    { data: assignments },
  ] = await Promise.all([
    supabase
      .from("classes")
      .select("id,name,exam_type")
      .eq("teacher_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),
    fetchAllRows((from, to) =>
      supabase.from("questions").select(SAFE_QUESTION_COLUMNS).order("id").range(from, to),
    ),
    fetchAllRows((from, to) =>
      supabase.from("exam_questions").select(SAFE_EXAM_QUESTION_COLUMNS).order("id").range(from, to),
    ),
    supabase.from("writing_prompts").select("id,exam_type,task_type,title"),
    supabase.from("speaking_prompts").select("id,exam_type,part_label,topic"),
    supabase
      .from("assignments")
      .select("*, classes(name), assignment_submissions(status)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const summaries: TeacherAssignmentSummary[] = (assignments ?? []).map((a) => {
    const subs = (a.assignment_submissions as { status: string }[] | null) ?? [];
    const count =
      a.exam_type === "sat"
        ? a.question_ids.length
        : a.exam_question_ids.length > 0
          ? a.exam_question_ids.length
          : 1;
    return {
      id: a.id,
      classId: a.class_id,
      className: (a.classes as { name?: string } | null)?.name ?? "Class",
      examType: a.exam_type,
      title: a.title,
      instructions: a.instructions,
      questionCount: count,
      deadline: a.deadline,
      completedCount: subs.filter((s) => s.status === "completed").length,
    };
  });

  return (
    <PortalShell profile={profile}>
      <AssignmentsClient
        classes={classes ?? []}
        // The picker never shows passages; leaving them out saves several megabytes.
        questions={questions.map((q) => normalizeSafeQuestion({ ...q, passage: null }))}
        examQuestions={examQuestions.map((q) =>
          normalizeSafeExamQuestion({ ...q, passage_or_transcript: "" }),
        )}
        writingPrompts={writingPrompts ?? []}
        speakingPrompts={speakingPrompts ?? []}
        initialAssignments={summaries}
      />
    </PortalShell>
  );
}
