import { PortalShell } from "@/components/portal/portal-shell";
import {
  ResultsOverviewClient,
  type CompletedMockReviewCard,
  type DomainStatBar,
  type TrackOverviewData,
} from "@/components/results/results-overview-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { type ExamTrack } from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";

function calcDomainBars(
  entries: { key: string; isCorrect: boolean }[],
  defaultLabels: string[],
): DomainStatBar[] {
  const map = new Map<string, { correct: number; total: number }>();
  for (const lbl of defaultLabels) {
    map.set(lbl, { correct: 0, total: 0 });
  }
  for (const e of entries) {
    const cur = map.get(e.key) ?? { correct: 0, total: 0 };
    cur.total++;
    if (e.isCorrect) cur.correct++;
    map.set(e.key, cur);
  }
  return Array.from(map.entries()).map(([label, v]) => ({
    label,
    correct: v.correct,
    total: v.total,
    pct: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
  }));
}

export default async function ResultsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const activeExam: ExamTrack = "sat";
  const supabase = await createClient();

  const [
    { data: satAnswers },
    { data: satAttempts },
  ] = await Promise.all([
    fetchAllRows((from, to) =>
      supabase
        .from("user_answers")
        .select("question_id,mock_attempt_id,is_correct,questions(section,domain)")
        .eq("user_id", user.id)
        .order("id")
        .range(from, to),
    ),
    supabase
      .from("mock_attempts")
      .select("*, mock_exams(title,rw_m1_ids,rw_m2_easy_ids,rw_m2_hard_ids,math_m1_ids,math_m2_easy_ids,math_m2_hard_ids)")
      .eq("user_id", user.id)
      .eq("status", "completed")
      .order("completed_at", { ascending: false }),
  ]);

  // 1. SAT Overview
  const satMathEntries: { key: string; isCorrect: boolean }[] = [];
  const satRwEntries: { key: string; isCorrect: boolean }[] = [];
  const satWrongSetByAttempt = new Map<string, Set<string>>();

  for (const a of satAnswers ?? []) {
    if (a.mock_attempt_id && !a.is_correct) {
      const s = satWrongSetByAttempt.get(a.mock_attempt_id) ?? new Set<string>();
      s.add(a.question_id);
      satWrongSetByAttempt.set(a.mock_attempt_id, s);
    }
    const q = a.questions as unknown as { section?: string; domain?: string } | null;
    if (!q?.domain) continue;
    if (q.section === "math") satMathEntries.push({ key: q.domain, isCorrect: a.is_correct });
    else satRwEntries.push({ key: q.domain, isCorrect: a.is_correct });
  }

  const latestSat = (satAttempts ?? [])[0];
  const satMathScore = latestSat?.math_score ?? 200;
  const satRwScore = latestSat?.rw_score ?? 200;
  const satTotalScore = latestSat?.total_score ?? null;

  const satOverview: TrackOverviewData = {
    examType: "sat",
    estimatedScoreLabel: satTotalScore ? String(satTotalScore) : "—",
    row1: {
      sectionLabel: "MATH",
      scoreDisplay: latestSat ? String(satMathScore) : "—",
      ringPct: Math.round(((satMathScore - 200) / 600) * 100),
      color: "#0B1B34",
      domains: calcDomainBars(satMathEntries, [
        "Algebra",
        "Problem-Solving and Data Analysis",
        "Advanced Math",
        "Geometry and Trigonometry",
      ]),
    },
    row2: {
      sectionLabel: "ENGLISH",
      scoreDisplay: latestSat ? String(satRwScore) : "—",
      ringPct: Math.round(((satRwScore - 200) / 600) * 100),
      color: "#15623B",
      domains: calcDomainBars(satRwEntries, [
        "Information and Ideas",
        "Expression of Ideas",
        "Craft and Structure",
        "Standard English Conventions",
      ]),
    },
  };

  // Build completed Mock Review cards with missed question numbers per module
  const mockCards: CompletedMockReviewCard[] = [];

  for (const att of satAttempts ?? []) {
    const ex = att.mock_exams as unknown as {
      title?: string;
      rw_m1_ids?: string[];
      rw_m2_easy_ids?: string[];
      rw_m2_hard_ids?: string[];
      math_m1_ids?: string[];
      math_m2_easy_ids?: string[];
      math_m2_hard_ids?: string[];
    } | null;
    if (!ex) continue;
    const wrongSet = satWrongSetByAttempt.get(att.id) ?? new Set<string>();
    const rw2Ids = att.rw_route === "hard" ? ex.rw_m2_hard_ids ?? [] : ex.rw_m2_easy_ids ?? [];
    const math2Ids = att.math_route === "hard" ? ex.math_m2_hard_ids ?? [] : ex.math_m2_easy_ids ?? [];
    const findMissed = (ids: string[]) =>
      ids.map((id, i) => (wrongSet.has(id) ? i + 1 : -1)).filter((n) => n > 0);

    mockCards.push({
      attemptId: att.id,
      examType: "sat",
      title: ex.title ?? "SAT Mock Exam",
      completedAt: att.completed_at,
      scoreBadge: `${att.total_score ?? 400} / 1600`,
      reviewHref: `/mock-tests/${att.id}`,
      modules: [
        { label: "R&W Module 1", missedNumbers: findMissed(ex.rw_m1_ids ?? []) },
        { label: "R&W Module 2", missedNumbers: findMissed(rw2Ids) },
        { label: "Math Module 1", missedNumbers: findMissed(ex.math_m1_ids ?? []) },
        { label: "Math Module 2", missedNumbers: findMissed(math2Ids) },
      ],
    });
  }

  mockCards.sort(
    (a, b) =>
      new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime(),
  );

  return (
    <PortalShell profile={profile}>
      <ResultsOverviewClient
        activeExam={activeExam}
        overviews={{ sat: satOverview, }}
        mocks={mockCards}
      />
    </PortalShell>
  );
}
