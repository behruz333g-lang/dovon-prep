import Link from "next/link";
import { BooksDashboardCard } from "@/components/books/books-dashboard-card";
import { ArrowRight, ClipboardList, Flame, Printer, Sparkles, Target, TrendingUp } from "lucide-react";
import { ScorePredictorCard } from "@/components/analytics/score-predictor-card";
import { AdaptivePlanBanner } from "@/components/dashboard/adaptive-plan-banner";
import { StudentDashboardClassroomCard, type StudentClassroomPreview } from "@/components/classroom/student-dashboard-classroom-card";
import { DailyStudyPlanCard } from "@/components/dashboard/daily-study-plan-card";
import { ExamCountdownCard } from "@/components/dashboard/exam-countdown-card";
import { GreetingBanner } from "@/components/dashboard/greeting-banner";
import { QotdCard } from "@/components/dashboard/qotd-card";
import { StudyCalendarCard } from "@/components/dashboard/study-calendar-card";
import { PortalShell } from "@/components/portal/portal-shell";
import { getDashboardEngagementBundle } from "@/lib/dashboard/engagement-data";
import {
  DashboardCharts,
  type DomainAccuracyPoint,
  type ScoreTrendPoint,
} from "@/components/student/dashboard-charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { requireOnboardedUser } from "@/lib/auth/session";
import { ensureTodayStudyPlan } from "@/lib/study-plan/daily-plan";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";
import { dayKey, formatDate, formatShortDate } from "@/lib/format-date";

export default async function StudentDashboardPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [
    { data: attempts },
    { data: answers },
    { data: memberships },
    { data: submissions },
    { count: mistakeCount },
    { count: savedWordCount },
  ] = await Promise.all([
    supabase
      .from("mock_attempts")
      .select("id,rw_score,math_score,total_score,completed_at,status,mock_exams(title)")
      .eq("user_id", user.id)
      .eq("status", "completed")
      .order("completed_at", { ascending: true }),
    fetchAllRows((from, to) =>
      supabase
        .from("user_answers")
        .select("is_correct, questions(domain)")
        .eq("user_id", user.id)
        .order("id")
        .range(from, to),
    ),
    supabase.from("class_members").select("class_id").eq("student_id", user.id),
    supabase
      .from("assignment_submissions")
      .select("assignment_id,status")
      .eq("student_id", user.id),
    supabase
      .from("mistake_bank")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_mastered", false),
    supabase
      .from("saved_words")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const classIds = (memberships ?? []).map((m) => m.class_id);
  const [{ data: assignments }, { data: activeClasses }] = await Promise.all([
    classIds.length > 0
      ? supabase
          .from("assignments")
          .select("id,title,deadline,question_ids,class_id,classes(name)")
          .in("class_id", classIds)
          .order("deadline", { ascending: true, nullsFirst: false })
      : Promise.resolve({ data: [] }),
    classIds.length > 0
      ? supabase
          .from("classes")
          .select("id,name,exam_type,teacher_id,profiles!classes_teacher_id_fkey(full_name)")
          .in("id", classIds)
          .eq("is_active", true)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
  ]);

  const completedAssignmentIds = new Set(
    (submissions ?? []).filter((s) => s.status === "completed").map((s) => s.assignment_id),
  );
  const activeHomework = (assignments ?? []).filter((a) => !completedAssignmentIds.has(a.id));

  const primaryCls = activeClasses && activeClasses.length > 0 ? activeClasses[0] : null;
  const classroomPreview: StudentClassroomPreview | null = primaryCls
    ? {
        id: primaryCls.id,
        name: primaryCls.name,
        examType: primaryCls.exam_type,
        teacherName:
          (primaryCls.profiles as { full_name?: string } | null)?.full_name ?? "Teacher",
        pendingCount: activeHomework.filter((a) => a.class_id === primaryCls.id).length,
      }
    : null;

  const latestAttempt = attempts && attempts.length > 0 ? attempts[attempts.length - 1] : null;
  const currentScore = latestAttempt?.total_score ?? null;
  const targetScore = profile.target_score ?? 1400;
  const targetProgress =
    currentScore !== null
      ? Math.min(100, Math.max(0, Math.round(((currentScore - 400) / (targetScore - 400)) * 100)))
      : 0;

  const scoreTrend: ScoreTrendPoint[] = (attempts ?? []).map((a, idx) => ({
    label: a.completed_at
      ? formatShortDate(a.completed_at)
      : `Test ${idx + 1}`,
    total: a.total_score ?? 400,
    rw: a.rw_score ?? 200,
    math: a.math_score ?? 200,
  }));

  const domainMap = new Map<string, { correct: number; total: number }>();
  for (const row of answers ?? []) {
    const domain = (row.questions as { domain?: string } | null)?.domain;
    if (!domain) continue;
    const prev = domainMap.get(domain) ?? { correct: 0, total: 0 };
    domainMap.set(domain, {
      correct: prev.correct + (row.is_correct ? 1 : 0),
      total: prev.total + 1,
    });
  }
  const domainAccuracy: DomainAccuracyPoint[] = Array.from(domainMap.entries()).map(
    ([domain, stats]) => ({
      domain,
      accuracy: Math.round((stats.correct / stats.total) * 100),
      total: stats.total,
    }),
  );

  const satDaysLeft = profile.sat_exam_date
    ? Math.round((Date.parse(profile.sat_exam_date) - Date.parse(dayKey())) / 86_400_000)
    : null;
  const [todayPlan, engagement] = await Promise.all([
    ensureTodayStudyPlan(user.id, "sat", satDaysLeft),
    getDashboardEngagementBundle(user.id, "sat"),
  ]);

  return (
    <PortalShell profile={profile}>
      <div className="space-y-6">
        <GreetingBanner
          fullName={profile.full_name || profile.username || "Student"}
          targetValue={String(targetScore)}
          daysLeft={satDaysLeft}
          readinessPct={targetProgress}
        />

        <StudentDashboardClassroomCard
          classroom={classroomPreview}
          totalClassCount={activeClasses?.length ?? 0}
        />

        <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-8">
            <QotdCard examType="sat" initialData={engagement.qotd} />
          </div>
          <div className="min-w-0 xl:col-span-4">
            <StudyCalendarCard examType="sat" initialData={engagement.calendar} />
          </div>
        </div>

        <AdaptivePlanBanner
          hasRoadmap={engagement.hasRoadmap}
          progressPct={engagement.roadmapProgressPct}
        />

        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="outline" asChild className="gap-1.5">
            <Link href="/reports/progress">
              <Printer className="size-4" />
              <span>PDF Report</span>
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/practice/weakness-drill">Weakness Drill</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/practice">Practice Questions</Link>
          </Button>
          <Button asChild>
            <Link href="/mock-tests">Launch Digital Test</Link>
          </Button>
        </div>

        <BooksDashboardCard userId={user.id} />

        <div className="grid gap-6 lg:grid-cols-2">
          <ExamCountdownCard examType="sat" initialDate={profile.sat_exam_date ?? null} />
          <DailyStudyPlanCard examType="sat" initialPlan={todayPlan} />
        </div>

        <ScorePredictorCard exam="sat" userId={user.id} />

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Target className="size-4 text-primary" />
                Target Score
              </CardDescription>
              <CardTitle className="font-mono text-2xl">
                {currentScore ?? "—"} <span className="text-sm font-normal text-muted-foreground">/ {targetScore}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={targetProgress} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Flame className="size-4 text-summit" />
                Study Streak
              </CardDescription>
              <CardTitle className="font-mono text-2xl">{profile.streak_days} days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Keep answering daily to extend your streak.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-summit" />
                Total XP
              </CardDescription>
              <CardTitle className="font-mono text-2xl">{profile.xp}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              +10 XP for each newly solved question.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <TrendingUp className="size-4 text-primary" />
                Mistakes & Vocabulary
              </CardDescription>
              <CardTitle className="font-mono text-2xl">
                {mistakeCount ?? 0}{" "}
                <span className="text-sm font-normal text-muted-foreground">
                  to review · {savedWordCount ?? 0} words
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex gap-3 text-xs">
              <Link href="/mistake-bank" className="font-medium text-primary hover:underline">
                Mistake Bank →
              </Link>
              <Link href="/saved-words" className="font-medium text-primary hover:underline">
                Flashcards →
              </Link>
            </CardContent>
          </Card>
        </div>

        <DashboardCharts scoreTrend={scoreTrend} domainAccuracy={domainAccuracy} />

        {/* Active Homework & Recent Mock Scores */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Active Homework</CardTitle>
                <CardDescription>Assignments from your enrolled classes</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/classes">All Classes</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {activeHomework.length === 0 ? (
                <p className="py-4 text-sm text-muted-foreground">
                  No pending homework. Join a class with your tutor&apos;s code on the Classes page.
                </p>
              ) : (
                <div className="space-y-3">
                  {activeHomework.slice(0, 5).map((hw) => {
                    const clsName = (hw.classes as { name?: string } | null)?.name ?? "Class";
                    return (
                      <div
                        key={hw.id}
                        className="flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <ClipboardList className="size-4 shrink-0 text-primary" />
                          <div>
                            <p className="text-sm font-medium">{hw.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {clsName} · {hw.question_ids.length} Qs
                              {hw.deadline ? ` · Due ${formatDate(hw.deadline)}` : ""}
                            </p>
                          </div>
                        </div>
                        <Button size="xs" asChild>
                          <Link href={`/classes?assignment=${hw.id}`}>Start</Link>
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Digital Tests</CardTitle>
                <CardDescription>Your latest adaptive test results</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/mock-tests">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {(attempts ?? []).length === 0 ? (
                <p className="py-4 text-sm text-muted-foreground">
                  No completed digital tests yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {[...(attempts ?? [])]
                    .reverse()
                    .slice(0, 5)
                    .map((a) => {
                      const title =
                        (a.mock_exams as { title?: string } | null)?.title ?? "Digital Test";
                      return (
                        <div
                          key={a.id}
                          className="flex items-center justify-between gap-3 rounded-xl border bg-background p-3.5"
                        >
                          <div>
                            <p className="text-sm font-medium">{title}</p>
                            <p className="text-xs text-muted-foreground">
                              R&W {a.rw_score} · Math {a.math_score}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="font-mono">{a.total_score}</Badge>
                            <Button variant="ghost" size="icon-xs" asChild>
                              <Link href={`/mock-tests/${a.id}`} aria-label="Open result">
                                <ArrowRight className="size-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
