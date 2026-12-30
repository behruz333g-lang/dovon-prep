import { PortalShell } from "@/components/portal/portal-shell";
import {
  ResultsOverviewClient,
  type CompletedMockReviewCard,
  type DomainStatBar,
  type TrackOverviewData,
} from "@/components/results/results-overview-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { formatIeltsBand } from "@/lib/scoring/ielts-scoring";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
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
  const activeExam: ExamTrack = isExamTrack(profile.active_exam) ? profile.active_exam : "sat";
  const supabase = await createClient();

  const [
    { data: satAnswers },
    { data: satAttempts },
    { data: examAnswers },
    { data: multiAttempts },
  ] = await Promise.all([
    supabase
      .from("user_answers")
      .select("question_id,mock_attempt_id,is_correct,questions(section,domain)")
      .eq("user_id", user.id),
    supabase
      .from("mock_attempts")
      .select("*, mock_exams(title,rw_m1_ids,rw_m2_easy_ids,rw_m2_hard_ids,math_m1_ids,math_m2_easy_ids,math_m2_hard_ids)")
      .eq("user_id", user.id)
      .eq("status", "completed")
      .order("completed_at", { ascending: false }),
    supabase
      .from("exam_user_answers")
      .select("exam_question_id,multi_exam_attempt_id,is_correct,exam_questions(exam_type,skill,part_number)")
      .eq("user_id", user.id),
    supabase
      .from("multi_exam_attempts")
      .select("*, multi_exam_mocks(title,listening_question_ids,reading_question_ids)")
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
      color: "#0F213B",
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
      color: "#1E6049",
      domains: calcDomainBars(satRwEntries, [
        "Information and Ideas",
        "Expression of Ideas",
        "Craft and Structure",
        "Standard English Conventions",
      ]),
    },
  };

  // 2. IELTS & Multilevel Overviews
  const ieltsL: { key: string; isCorrect: boolean }[] = [];
  const ieltsR: { key: string; isCorrect: boolean }[] = [];
  const mlL: { key: string; isCorrect: boolean }[] = [];
  const mlR: { key: string; isCorrect: boolean }[] = [];
  const multiWrongSetByAttempt = new Map<string, Set<string>>();

  for (const a of examAnswers ?? []) {
    if (a.multi_exam_attempt_id && !a.is_correct) {
      const s = multiWrongSetByAttempt.get(a.multi_exam_attempt_id) ?? new Set<string>();
      s.add(a.exam_question_id);
      multiWrongSetByAttempt.set(a.multi_exam_attempt_id, s);
    }
    const eq = a.exam_questions as unknown as {
      exam_type?: string;
      skill?: string;
      part_number?: number;
    } | null;
    if (!eq) continue;
    const lbl = `Part ${eq.part_number ?? 1}`;
    if (eq.exam_type === "ielts") {
      if (eq.skill === "listening") ieltsL.push({ key: lbl, isCorrect: a.is_correct });
      else ieltsR.push({ key: lbl, isCorrect: a.is_correct });
    } else if (eq.exam_type === "multilevel") {
      if (eq.skill === "listening") mlL.push({ key: lbl, isCorrect: a.is_correct });
      else mlR.push({ key: lbl, isCorrect: a.is_correct });
    }
  }

  const latestIelts = (multiAttempts ?? []).find((a) => a.exam_type === "ielts");
  const ieltsOverview: TrackOverviewData = {
    examType: "ielts",
    estimatedScoreLabel: latestIelts?.overall_score
      ? `Band ${formatIeltsBand(Number(latestIelts.overall_score))}`
      : "—",
    row1: {
      sectionLabel: "LISTENING",
      scoreDisplay: latestIelts?.listening_score
        ? formatIeltsBand(Number(latestIelts.listening_score))
        : "—",
      ringPct: latestIelts?.listening_score
        ? Math.round((Number(latestIelts.listening_score) / 9) * 100)
        : 0,
      color: "#0F213B",
      domains: calcDomainBars(ieltsL, ["Part 1", "Part 2", "Part 3", "Part 4"]),
    },
    row2: {
      sectionLabel: "READING",
      scoreDisplay: latestIelts?.reading_score
        ? formatIeltsBand(Number(latestIelts.reading_score))
        : "—",
      ringPct: latestIelts?.reading_score
        ? Math.round((Number(latestIelts.reading_score) / 9) * 100)
        : 0,
      color: "#B89352",
      domains: calcDomainBars(ieltsR, ["Part 1", "Part 2", "Part 3"]),
    },
  };

  const latestMl = (multiAttempts ?? []).find((a) => a.exam_type === "multilevel");
  const mlOverview: TrackOverviewData = {
    examType: "multilevel",
    estimatedScoreLabel: latestMl?.overall_score
      ? `${latestMl.overall_score} / 75 (${latestMl.cefr_level ?? "CEFR"})`
      : "—",
    row1: {
      sectionLabel: "LISTENING",
      scoreDisplay: latestMl?.listening_score ? `${latestMl.listening_score}/75` : "—",
      ringPct: latestMl?.listening_score
        ? Math.round((Number(latestMl.listening_score) / 75) * 100)
        : 0,
      color: "#0F213B",
      domains: calcDomainBars(mlL, ["Part 1", "Part 2", "Part 3", "Part 4", "Part 5", "Part 6"]),
    },
    row2: {
      sectionLabel: "READING",
      scoreDisplay: latestMl?.reading_score ? `${latestMl.reading_score}/75` : "—",
      ringPct: latestMl?.reading_score
        ? Math.round((Number(latestMl.reading_score) / 75) * 100)
        : 0,
      color: "#1E6049",
      domains: calcDomainBars(mlR, ["Part 1", "Part 2", "Part 3", "Part 4", "Part 5"]),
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

  for (const att of multiAttempts ?? []) {
    const mk = att.multi_exam_mocks as unknown as {
      title?: string;
      listening_question_ids?: string[];
      reading_question_ids?: string[];
    } | null;
    if (!mk) continue;
    const wrongSet = multiWrongSetByAttempt.get(att.id) ?? new Set<string>();
    const findMissed = (ids: string[]) =>
      ids.map((id, i) => (wrongSet.has(id) ? i + 1 : -1)).filter((n) => n > 0);
    const exType: ExamTrack = att.exam_type === "ielts" ? "ielts" : "multilevel";

    mockCards.push({
      attemptId: att.id,
      examType: exType,
      title: mk.title ?? `${exType.toUpperCase()} Mock`,
      completedAt: att.completed_at,
      scoreBadge:
        exType === "ielts"
          ? `Band ${formatIeltsBand(Number(att.overall_score ?? 0))}`
          : `${att.overall_score ?? 0}/75 (${att.cefr_level ?? "B1"})`,
      reviewHref: `/${exType}/mock-tests/${att.id}`,
      modules: [
        { label: "Listening", missedNumbers: findMissed(mk.listening_question_ids ?? []) },
        { label: "Reading", missedNumbers: findMissed(mk.reading_question_ids ?? []) },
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
        overviews={{ sat: satOverview, ielts: ieltsOverview, multilevel: mlOverview }}
        mocks={mockCards}
      />
    </PortalShell>
  );
}
