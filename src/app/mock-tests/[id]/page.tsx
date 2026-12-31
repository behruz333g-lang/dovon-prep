import { notFound } from "next/navigation";
import { MockResultsView, type ReviewedAnswer } from "@/components/bluebook/mock-results-view";
import { TestEngine } from "@/components/bluebook/test-engine";
import { PlanGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { canAccessPlan } from "@/lib/access/types";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeFullQuestion,
  normalizeSafeQuestion,
  SAFE_QUESTION_COLUMNS,
  type OptionKey,
} from "@/lib/questions";
import type { PersistedModuleProgress } from "@/lib/stores/exam-store";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

const MODULE_LABELS: Record<string, string> = {
  rw_m1: "Section 1, Module 1: Reading and Writing",
  rw_m2: "Section 1, Module 2: Reading and Writing",
  math_m1: "Section 2, Module 1: Math",
  math_m2: "Section 2, Module 2: Math",
};

export default async function MockAttemptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: attempt } = await supabase
    .from("mock_attempts")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!attempt) {
    notFound();
  }

  const { data: exam } = await supabase
    .from("mock_exams")
    .select("*")
    .eq("id", attempt.mock_exam_id)
    .maybeSingle();

  if (!exam) {
    notFound();
  }

  if (attempt.status !== "completed" && exam.required_plan !== "free") {
    const access = await getStudentAccess(user.id);
    if (!canAccessPlan(access.tier, exam.required_plan)) {
      return (
        <PortalShell profile={profile}>
          <PlanGateCard
            title="Mock Test Locked"
            description={`${exam.title} is not included in your current plan.`}
            requiredPlan={exam.required_plan}
            mockTitle={exam.title}
            backHref="/mock-tests"
            backLabel="Back to Mock Catalog"
          />
        </PortalShell>
      );
    }
  }

  if (attempt.status === "completed") {
    // Ownership and completed status verified both above and inside get_completed_mock_review RPC.
    const { data: reviewData } = await supabase.rpc("get_completed_mock_review", {
      p_attempt_id: attempt.id,
    });
    const parsed = (reviewData as unknown as {
      answers?: Tables<"user_answers">[];
      questions?: Tables<"questions">[];
    } | null) ?? {};
    const answers = parsed.answers ?? [];
    const allQuestions = parsed.questions ?? [];

    const answerByQ = new Map(answers.map((a) => [a.question_id, a]));
    const qById = new Map(allQuestions.map((q) => [q.id, normalizeFullQuestion(q)]));

    const orderedIds = [
      ...exam.rw_m1_ids,
      ...(attempt.rw_route === "hard" ? exam.rw_m2_hard_ids : exam.rw_m2_easy_ids),
      ...exam.math_m1_ids,
      ...(attempt.math_route === "hard" ? exam.math_m2_hard_ids : exam.math_m2_easy_ids),
    ];

    const items: ReviewedAnswer[] = orderedIds
      .map((qid) => {
        const question = qById.get(qid);
        if (!question) return null;
        const ans = answerByQ.get(qid);
        const sel = ans?.selected_option;
        const selectedOption: OptionKey | null =
          sel === "A" || sel === "B" || sel === "C" || sel === "D" ? sel : null;
        return {
          question,
          selectedOption,
          isCorrect: Boolean(ans?.is_correct),
          timeSpentSec: ans?.time_spent_sec ?? 0,
        };
      })
      .filter((x): x is ReviewedAnswer => x !== null);

    return (
      <PortalShell profile={profile}>
        <MockResultsView
          examTitle={exam.title}
          rwScore={attempt.rw_score ?? 200}
          mathScore={attempt.math_score ?? 200}
          totalScore={attempt.total_score ?? 400}
          rwRoute={attempt.rw_route}
          mathRoute={attempt.math_route}
          items={items}
        />
      </PortalShell>
    );
  }

  const moduleIds =
    attempt.current_module === "rw_m1"
      ? exam.rw_m1_ids
      : attempt.current_module === "rw_m2"
        ? attempt.rw_route === "hard"
          ? exam.rw_m2_hard_ids
          : exam.rw_m2_easy_ids
        : attempt.current_module === "math_m1"
          ? exam.math_m1_ids
          : attempt.math_route === "hard"
            ? exam.math_m2_hard_ids
            : exam.math_m2_easy_ids;

  const { data: rawQuestions } = await supabase
    .from("questions")
    .select(SAFE_QUESTION_COLUMNS)
    .in("id", moduleIds);

  const qMap = new Map((rawQuestions ?? []).map((q) => [q.id, normalizeSafeQuestion(q)]));
  const orderedQuestions = moduleIds
    .map((qid) => qMap.get(qid))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const section: "reading_writing" | "math" = attempt.current_module.startsWith("math")
    ? "math"
    : "reading_writing";

  return (
    <TestEngine
      mode="mock"
      attemptOrAssignmentId={attempt.id}
      title={exam.title}
      moduleLabel={MODULE_LABELS[attempt.current_module] ?? attempt.current_module}
      studentName={profile.full_name || profile.username || "Student"}
      section={section}
      questions={orderedQuestions}
      deadlineIso={attempt.module_deadline}
      initialProgress={(attempt.progress_json as Partial<PersistedModuleProgress>) ?? undefined}
      exitHref="/mock-tests"
    />
  );
}
