import "server-only";
import type { ExamTrack } from "@/lib/questions";
import { fetchWeaknessProfile, type WeaknessTopic } from "@/lib/study-plan/daily-plan";
import { createClient } from "@/lib/supabase/server";

export interface ReportScorePoint {
  label: string;
  score: number;
}

export interface ReportDomainPoint {
  name: string;
  accuracy: number;
  total: number;
}

export interface ReportMockRow {
  id: string;
  title: string;
  scoreDisplay: string;
  subScores: string;
  completedAt: string | null;
}

export interface StudentProgressReportData {
  studentName: string;
  username: string | null;
  examType: ExamTrack;
  className: string | null;
  streakDays: number;
  xp: number;
  targetDisplay: string;
  bestScoreDisplay: string;
  completedHomeworkCount: number;
  totalHomeworkCount: number;
  avgHomeworkPercent: number | null;
  scoreTrend: ReportScorePoint[];
  domainAccuracy: ReportDomainPoint[];
  recentMocks: ReportMockRow[];
  focusAreas: WeaknessTopic[];
}

export async function loadStudentProgressReport(input: {
  studentId: string;
  examType: ExamTrack;
  classId?: string;
  className?: string | null;
}): Promise<StudentProgressReportData | null> {
  const supabase = await createClient();

  const { data: studentProfile } = await supabase
    .from("profiles")
    .select(
      "id, full_name, username, active_exam, target_score, target_ielts_band, target_multilevel_score, xp, streak_days",
    )
    .eq("id", input.studentId)
    .maybeSingle();

  if (!studentProfile) return null;

  const [weakness, { data: submissions }, satRes, multiRes] = await Promise.all([
    fetchWeaknessProfile(input.examType, input.studentId),
    supabase
      .from("assignment_submissions")
      .select("assignment_id, status, score_percent, assignments(class_id, exam_type)")
      .eq("student_id", input.studentId),
    input.examType === "sat"
      ? supabase
          .from("mock_attempts")
          .select("id, rw_score, math_score, total_score, completed_at, mock_exams(title)")
          .eq("user_id", input.studentId)
          .eq("status", "completed")
          .order("completed_at", { ascending: true })
      : Promise.resolve({ data: [] }),
    input.examType !== "sat"
      ? supabase
          .from("multi_exam_attempts")
          .select(
            "id, overall_score, listening_score, reading_score, cefr_level, completed_at, multi_exam_mocks(title)",
          )
          .eq("user_id", input.studentId)
          .eq("exam_type", input.examType)
          .eq("status", "completed")
          .order("completed_at", { ascending: true })
      : Promise.resolve({ data: [] }),
  ]);

  const scopedSubs = (submissions ?? []).filter((s) => {
    const a = s.assignments as { class_id?: string; exam_type?: string } | null;
    if (input.classId && a?.class_id !== input.classId) return false;
    return !a?.exam_type || a.exam_type === input.examType;
  });
  const completedSubs = scopedSubs.filter((s) => s.status === "completed");
  const avgHw =
    completedSubs.length > 0
      ? Math.round(
          completedSubs.reduce((sum, s) => sum + Number(s.score_percent ?? 0), 0) /
            completedSubs.length,
        )
      : null;

  let targetDisplay = `${studentProfile.target_score ?? 1400} / 1600`;
  let bestScoreDisplay = "—";
  let scoreTrend: ReportScorePoint[] = [];
  let recentMocks: ReportMockRow[] = [];

  if (input.examType === "sat") {
    const rows = (satRes.data ?? []) as {
      id: string;
      rw_score: number | null;
      math_score: number | null;
      total_score: number | null;
      completed_at: string | null;
      mock_exams: { title?: string } | null;
    }[];
    const best = rows.reduce((max, r) => Math.max(max, r.total_score ?? 0), 0);
    bestScoreDisplay = best > 0 ? `${best} / 1600` : "—";
    scoreTrend = rows.map((r, idx) => ({
      label: r.completed_at
        ? new Date(r.completed_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : `Mock ${idx + 1}`,
      score: r.total_score ?? 400,
    }));
    recentMocks = [...rows].reverse().slice(0, 8).map((r) => ({
      id: r.id,
      title: r.mock_exams?.title ?? "Digital SAT Mock",
      scoreDisplay: String(r.total_score ?? "—"),
      subScores: `R&W ${r.rw_score ?? "—"} · Math ${r.math_score ?? "—"}`,
      completedAt: r.completed_at,
    }));
  } else {
    targetDisplay =
      input.examType === "ielts"
        ? `Band ${Number(studentProfile.target_ielts_band ?? 7.5).toFixed(1)}`
        : `${studentProfile.target_multilevel_score ?? 65} / 75`;

    const rows = (multiRes.data ?? []) as {
      id: string;
      overall_score: number | null;
      listening_score: number | null;
      reading_score: number | null;
      cefr_level: string | null;
      completed_at: string | null;
      multi_exam_mocks: { title?: string } | null;
    }[];
    const best = rows.reduce((max, r) => Math.max(max, Number(r.overall_score ?? 0)), 0);
    bestScoreDisplay =
      best > 0
        ? input.examType === "ielts"
          ? `Band ${best.toFixed(1)}`
          : `${best} / 75`
        : "—";
    scoreTrend = rows.map((r, idx) => ({
      label: r.completed_at
        ? new Date(r.completed_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : `Mock ${idx + 1}`,
      score: Number(r.overall_score ?? 0),
    }));
    recentMocks = [...rows].reverse().slice(0, 8).map((r) => ({
      id: r.id,
      title: r.multi_exam_mocks?.title ?? `${input.examType.toUpperCase()} Mock`,
      scoreDisplay:
        r.overall_score !== null
          ? input.examType === "ielts"
            ? `Band ${Number(r.overall_score).toFixed(1)}`
            : `${r.overall_score} / 75`
          : "—",
      subScores: `L ${r.listening_score ?? "—"} · R ${r.reading_score ?? "—"} (${r.cefr_level ?? "—"})`,
      completedAt: r.completed_at,
    }));
  }

  // Group accuracy by domain
  const domainMap = new Map<string, { correct: number; total: number }>();
  for (const t of weakness.topics) {
    if (t.total_attempts <= 0) continue;
    const prev = domainMap.get(t.domain) ?? { correct: 0, total: 0 };
    domainMap.set(t.domain, {
      correct: prev.correct + t.correct_count,
      total: prev.total + t.total_attempts,
    });
  }
  const domainAccuracy: ReportDomainPoint[] = Array.from(domainMap.entries()).map(
    ([name, st]) => ({
      name,
      accuracy: Math.round((st.correct / st.total) * 100),
      total: st.total,
    }),
  );

  return {
    studentName: studentProfile.full_name || studentProfile.username || "Student",
    username: studentProfile.username,
    examType: input.examType,
    className: input.className ?? null,
    streakDays: studentProfile.streak_days,
    xp: studentProfile.xp,
    targetDisplay,
    bestScoreDisplay,
    completedHomeworkCount: completedSubs.length,
    totalHomeworkCount: scopedSubs.length,
    avgHomeworkPercent: avgHw,
    scoreTrend,
    domainAccuracy,
    recentMocks,
    focusAreas: weakness.weakest_topics.slice(0, 3),
  };
}
