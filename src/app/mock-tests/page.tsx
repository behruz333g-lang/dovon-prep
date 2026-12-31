import {
  MockCatalogClient,
  type CatalogMockAttempt,
  type CatalogMockExam,
} from "@/components/bluebook/mock-catalog-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isFullSatMock } from "@/lib/mocks/integrity";
import { createClient } from "@/lib/supabase/server";

export default async function MockTestsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: exams }, { data: attempts }, access] = await Promise.all([
    supabase
      .from("mock_exams")
      .select(
        "id, title, description, sort_order, required_plan, difficulty_tier, target_score_label, rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids, math_m1_ids, math_m2_easy_ids, math_m2_hard_ids",
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("mock_attempts")
      .select("id, mock_exam_id, status, current_module, rw_score, math_score, total_score, started_at, completed_at, mock_exams(title)")
      .eq("user_id", user.id)
      .order("started_at", { ascending: false }),
    getStudentAccess(user.id),
  ]);

  const catalogExams: CatalogMockExam[] = (exams ?? []).filter(isFullSatMock).map((exam) => ({
    id: exam.id,
    title: exam.title,
    description: exam.description,
    sort_order: exam.sort_order,
    required_plan: exam.required_plan,
    difficulty_tier: exam.difficulty_tier,
    target_score_label: exam.target_score_label,
    rwCount: exam.rw_m1_ids.length + exam.rw_m2_easy_ids.length,
    mathCount: exam.math_m1_ids.length + exam.math_m2_easy_ids.length,
  }));

  const catalogAttempts: CatalogMockAttempt[] = (attempts ?? []).map((a) => ({
    id: a.id,
    mock_exam_id: a.mock_exam_id,
    status: a.status,
    current_module: a.current_module,
    rw_score: a.rw_score,
    math_score: a.math_score,
    total_score: a.total_score,
    started_at: a.started_at,
    completed_at: a.completed_at,
    examTitle:
      a.mock_exams && typeof a.mock_exams === "object" && "title" in a.mock_exams
        ? a.mock_exams.title
        : null,
  }));

  return (
    <PortalShell profile={profile}>
      <MockCatalogClient
        exams={catalogExams}
        attempts={catalogAttempts}
        access={access}
      />
    </PortalShell>
  );
}
