import { notFound, redirect } from "next/navigation";
import { TestEngine } from "@/components/bluebook/test-engine";
import { requireOnboardedUser } from "@/lib/auth/session";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function StudentAssignmentRunnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: assignment }, { data: submission }] = await Promise.all([
    supabase.from("assignments").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("assignment_submissions")
      .select("status")
      .eq("assignment_id", id)
      .eq("student_id", user.id)
      .maybeSingle(),
  ]);

  if (!assignment) {
    notFound();
  }

  if (submission?.status === "completed") {
    redirect("/classes");
  }

  const { data: rawQuestions } = await supabase
    .from("questions")
    .select(SAFE_QUESTION_COLUMNS)
    .in("id", assignment.question_ids);

  const qMap = new Map((rawQuestions ?? []).map((q) => [q.id, normalizeSafeQuestion(q)]));
  const ordered = assignment.question_ids
    .map((qid) => qMap.get(qid))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const hasMath = ordered.some((q) => q.is_math);

  return (
    <TestEngine
      mode="assignment"
      attemptOrAssignmentId={assignment.id}
      title={assignment.title}
      moduleLabel={`Homework · ${ordered.length} Questions`}
      studentName={profile.full_name || profile.username || "Student"}
      section={hasMath ? "math" : "reading_writing"}
      questions={ordered}
      deadlineIso={null}
      exitHref="/classes"
    />
  );
}
