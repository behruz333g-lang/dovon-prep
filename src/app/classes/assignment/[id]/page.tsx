import { notFound, redirect } from "next/navigation";
import { StartMockButton } from "@/components/bluebook/start-mock-button";
import { TestEngine } from "@/components/bluebook/test-engine";
import { PortalShell } from "@/components/portal/portal-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeSafeQuestion,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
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

  if (assignment.assignment_kind === "mock") {
    const mockId = assignment.mock_exam_id;
    if (!mockId) notFound();
    const [{ data: mock }, { data: running }, access] = await Promise.all([
      supabase.from("mock_exams").select("id,title,required_plan").eq("id", mockId).maybeSingle(),
      supabase
        .from("mock_attempts")
        .select("id")
        .eq("user_id", user.id)
        .eq("mock_exam_id", mockId)
        .eq("status", "in_progress")
        .limit(1),
      getStudentAccess(user.id),
    ]);
    if (!mock) notFound();
    const inProgress = Boolean(running?.length);

    return (
      <PortalShell profile={profile}>
        <Card className="mx-auto max-w-xl">
          <CardHeader>
            <CardTitle className="text-xl">{assignment.title}</CardTitle>
            <CardDescription>{mock.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {assignment.instructions && <p>{assignment.instructions}</p>}
            <p className="text-muted-foreground">
              This homework is marked completed when you finish the full mock exam.
            </p>
            <StartMockButton
              mockExamId={mock.id}
              mockTitle={mock.title}
              requiredPlan={mock.required_plan}
              tier={access.tier}
              unlockedLabel={inProgress ? "Resume Exam" : "Start Exam"}
            />
          </CardContent>
        </Card>
      </PortalShell>
    );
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
