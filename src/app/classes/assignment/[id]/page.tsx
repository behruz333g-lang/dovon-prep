import { notFound, redirect } from "next/navigation";
import { TestEngine } from "@/components/bluebook/test-engine";
import { ExamAssignmentRunner } from "@/components/exam/exam-assignment-runner";
import { PortalShell } from "@/components/portal/portal-shell";
import { SpeakingStudioClient } from "@/components/speaking/speaking-studio-client";
import { WritingStudioClient } from "@/components/writing/writing-studio-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeSafeExamQuestion,
  normalizeSafeQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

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

  // Writing/Speaking stays open after submission so the student can read the feedback.
  if (
    submission?.status === "completed" &&
    !assignment.writing_prompt_id &&
    !assignment.speaking_prompt_id
  ) {
    redirect("/classes");
  }

  if (assignment.exam_type === "ielts") {
    if (assignment.writing_prompt_id) {
      const { data: prompt } = await supabase
        .from("writing_prompts")
        .select("*")
        .eq("id", assignment.writing_prompt_id)
        .maybeSingle();
      if (!prompt) notFound();
      const { data: subs } = await supabase
        .from("writing_submissions")
        .select("*")
        .eq("user_id", user.id)
        .eq("prompt_id", prompt.id)
        .order("created_at", { ascending: false });
      return (
        <PortalShell profile={profile}>
          <WritingStudioClient
            examType={assignment.exam_type}
            prompts={[prompt]}
            assignmentId={assignment.id}
            initialSubmissions={(subs ?? []) as Tables<"writing_submissions">[]}
          />
        </PortalShell>
      );
    }

    if (assignment.speaking_prompt_id) {
      const { data: prompt } = await supabase
        .from("speaking_prompts")
        .select("*")
        .eq("id", assignment.speaking_prompt_id)
        .maybeSingle();
      if (!prompt) notFound();
      const { data: attempts } = await supabase
        .from("speaking_attempts")
        .select("*")
        .eq("user_id", user.id)
        .eq("prompt_id", prompt.id)
        .order("created_at", { ascending: false });
      return (
        <PortalShell profile={profile}>
          <SpeakingStudioClient
            examType={assignment.exam_type}
            userId={user.id}
            prompts={[prompt]}
            assignmentId={assignment.id}
            initialAttempts={(attempts ?? []) as Tables<"speaking_attempts">[]}
          />
        </PortalShell>
      );
    }

    const { data: rawExamQs } = await supabase
      .from("exam_questions")
      .select(SAFE_EXAM_QUESTION_COLUMNS)
      .in("id", assignment.exam_question_ids);
    const examMap = new Map(
      (rawExamQs ?? []).map((q) => [q.id, normalizeSafeExamQuestion(q)]),
    );
    const orderedExam = assignment.exam_question_ids
      .map((qid) => examMap.get(qid))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

    return (
      <PortalShell profile={profile}>
        <ExamAssignmentRunner
          assignmentId={assignment.id}
          examType={assignment.exam_type}
          title={assignment.title}
          instructions={assignment.instructions}
          questions={orderedExam}
        />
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
