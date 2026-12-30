import "server-only";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  ClipboardList,
  Flame,
  Headphones,
  PenTool,
  Printer,
  Sparkles,
  Target,
} from "lucide-react";
import { AdaptivePlanBanner } from "@/components/dashboard/adaptive-plan-banner";
import { StudentDashboardClassroomCard, type StudentClassroomPreview } from "@/components/classroom/student-dashboard-classroom-card";
import { DailyStudyPlanCard } from "@/components/dashboard/daily-study-plan-card";
import { ExamCountdownCard } from "@/components/dashboard/exam-countdown-card";
import { GreetingBanner } from "@/components/dashboard/greeting-banner";
import { QotdCard } from "@/components/dashboard/qotd-card";
import { StudyCalendarCard } from "@/components/dashboard/study-calendar-card";
import { getDashboardEngagementBundle } from "@/lib/dashboard/engagement-data";
import { ExamDashboardCharts } from "@/components/exam/exam-dashboard-charts";
import { ExamSkillPractice } from "@/components/exam/exam-skill-practice";
import { IeltsVocabHub } from "@/components/exam/ielts-vocab-hub";
import { MultiMockCatalog } from "@/components/exam/multi-mock-catalog";
import { MultilevelVocabHub } from "@/components/exam/multilevel-vocab-hub";
import { IeltsCbtSimulator } from "@/components/exam/ielts-cbt/ielts-cbt-simulator";
import { MultilevelCbtSimulator } from "@/components/exam/multilevel-cbt/multilevel-cbt-simulator";
import {
  MultiMockResultsView,
} from "@/components/exam/multi-mock-engine";
import { ProGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { SpeakingStudioClient } from "@/components/speaking/speaking-studio-client";
import { LessonsClient } from "@/components/student/lessons-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { WritingStudioClient } from "@/components/writing/writing-studio-client";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeFullExamQuestion,
  normalizeSafeExamQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  type FullExamQuestion,
} from "@/lib/questions";
import {
  calculateIeltsOverallBand,
  formatIeltsBand,
  rawToIeltsBand,
} from "@/lib/scoring/ielts-scoring";
import {
  calculateMultilevelOverall,
  multilevelScoreToCefr,
  rawToMultilevelScore,
} from "@/lib/scoring/multilevel-scoring";
import { ensureTodayStudyPlan } from "@/lib/study-plan/daily-plan";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export async function renderExamDashboard(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [
    { data: answers },
    { data: writings },
    { data: speakings },
    { data: attempts },
    { data: memberships },
    { data: submissions },
  ] = await Promise.all([
    supabase
      .from("exam_user_answers")
      .select("is_correct, exam_questions(exam_type,skill)")
      .eq("user_id", user.id),
    supabase
      .from("writing_submissions")
      .select("ai_score,teacher_score,writing_prompts(exam_type)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("speaking_attempts")
      .select("self_score,teacher_score,speaking_prompts(exam_type)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("multi_exam_attempts")
      .select("id,overall_score,cefr_level,listening_score,reading_score,status,completed_at,multi_exam_mocks(title)")
      .eq("user_id", user.id)
      .eq("exam_type", examType)
      .eq("status", "completed")
      .order("completed_at", { ascending: false })
      .limit(5),
    supabase.from("class_members").select("class_id").eq("student_id", user.id),
    supabase.from("assignment_submissions").select("assignment_id,status").eq("student_id", user.id),
  ]);

  const scopedAnswers = (answers ?? []).filter((a) => {
    const eq = a.exam_questions as { exam_type?: string; skill?: string } | null;
    return eq?.exam_type === examType;
  });

  const listeningAns = scopedAnswers.filter(
    (a) => (a.exam_questions as { skill?: string } | null)?.skill === "listening",
  );
  const readingAns = scopedAnswers.filter(
    (a) => (a.exam_questions as { skill?: string } | null)?.skill === "reading",
  );

  const lCorrect = listeningAns.filter((a) => a.is_correct).length;
  const rCorrect = readingAns.filter((a) => a.is_correct).length;
  const lAcc = listeningAns.length > 0 ? Math.round((lCorrect / listeningAns.length) * 100) : 0;
  const rAcc = readingAns.length > 0 ? Math.round((rCorrect / readingAns.length) * 100) : 0;

  const scopedWritings = (writings ?? []).filter(
    (w) => (w.writing_prompts as { exam_type?: string } | null)?.exam_type === examType,
  );
  const scopedSpeakings = (speakings ?? []).filter(
    (s) => (s.speaking_prompts as { exam_type?: string } | null)?.exam_type === examType,
  );

  const latestWriting = scopedWritings[0]?.teacher_score ?? scopedWritings[0]?.ai_score ?? null;
  const latestSpeaking = scopedSpeakings[0]?.teacher_score ?? scopedSpeakings[0]?.self_score ?? null;

  const isIelts = examType === "ielts";
  const lScore =
    listeningAns.length > 0
      ? isIelts
        ? rawToIeltsBand(lCorrect, listeningAns.length)
        : rawToMultilevelScore(lCorrect, listeningAns.length)
      : 0;
  const rScore =
    readingAns.length > 0
      ? isIelts
        ? rawToIeltsBand(rCorrect, readingAns.length)
        : rawToMultilevelScore(rCorrect, readingAns.length)
      : 0;
  const wScore = Number(latestWriting ?? 0);
  const sScore = Number(latestSpeaking ?? 0);

  const overall = isIelts
    ? calculateIeltsOverallBand([lScore, rScore, wScore, sScore])
    : calculateMultilevelOverall([lScore, rScore, wScore, sScore].filter((x) => x > 0));

  const targetVal = isIelts ? Number(profile.target_ielts_band ?? 7.5) : profile.target_multilevel_score ?? 65;
  const progressPct = isIelts
    ? Math.min(100, Math.round((overall / Math.max(1, targetVal)) * 100))
    : Math.min(100, Math.round((overall / Math.max(1, targetVal)) * 100));

  const classIds = (memberships ?? []).map((m) => m.class_id);
  const [{ data: assignments }, { data: activeClasses }] = await Promise.all([
    classIds.length > 0
      ? supabase
          .from("assignments")
          .select("id,title,deadline,class_id,classes(name)")
          .in("class_id", classIds)
          .eq("exam_type", examType)
          .order("created_at", { ascending: false })
          .limit(5)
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

  const completedAssignIds = new Set(
    (submissions ?? []).filter((s) => s.status === "completed").map((s) => s.assignment_id),
  );
  const activeHomework = (assignments ?? []).filter((a) => !completedAssignIds.has(a.id));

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

  const skillPoints = [
    { skill: "Listening", score: lScore, accuracy: lAcc },
    { skill: "Reading", score: rScore, accuracy: rAcc },
    { skill: "Writing", score: wScore, accuracy: isIelts ? Math.round((wScore / 9) * 100) : Math.round((wScore / 75) * 100) },
    { skill: "Speaking", score: sScore, accuracy: isIelts ? Math.round((sScore / 9) * 100) : Math.round((sScore / 75) * 100) },
  ];

  const examDate = isIelts ? profile.ielts_exam_date : profile.multilevel_exam_date;
  const daysLeft = examDate
    ? Math.round((new Date(`${examDate}T00:00:00Z`).getTime() - Date.now()) / 86400000)
    : null;
  const [todayPlan, engagement] = await Promise.all([
    ensureTodayStudyPlan(user.id, examType, daysLeft),
    getDashboardEngagementBundle(user.id, examType),
  ]);

  return (
    <PortalShell profile={profile}>
      <div className="space-y-6">
        <GreetingBanner
          fullName={profile.full_name || profile.username || "Student"}
          examType={examType}
          targetValue={isIelts ? targetVal.toFixed(1) : String(targetVal)}
          daysLeft={daysLeft}
          readinessPct={progressPct}
        />

        <StudentDashboardClassroomCard
          classroom={classroomPreview}
          totalClassCount={activeClasses?.length ?? 0}
        />

        <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-8">
            <QotdCard examType={examType} initialData={engagement.qotd} />
          </div>
          <div className="min-w-0 xl:col-span-4">
            <StudyCalendarCard examType={examType} initialData={engagement.calendar} />
          </div>
        </div>

        <AdaptivePlanBanner
          examType={examType}
          hasRoadmap={engagement.hasRoadmap}
          progressPct={engagement.roadmapProgressPct}
        />

        <div className="flex flex-wrap items-center justify-end gap-2">
            <Button variant="outline" asChild className="gap-1.5">
              <Link href="/reports/progress">
                <Printer className="size-4" /> PDF Report
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/practice/weakness-drill">Weakness Drill</Link>
            </Button>
            <Button variant="outline" asChild className="gap-1.5">
              <Link href={`/${examType}/listening`}>
                <Headphones className="size-4" /> Listening
              </Link>
            </Button>
            <Button variant="outline" asChild className="gap-1.5">
              <Link href={`/${examType}/writing`}>
                <PenTool className="size-4" /> Writing AI
              </Link>
            </Button>
            <Button asChild className="gap-1.5">
              <Link href={`/${examType}/mock-tests`}>
                <span>Mock Exam</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ExamCountdownCard examType={examType} initialDate={examDate ?? null} />
          <DailyStudyPlanCard examType={examType} initialPlan={todayPlan} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Target className="size-4 text-primary" />
                {isIelts ? "Estimated Band" : "Estimated Score"}
              </CardDescription>
              <CardTitle className="font-mono text-2xl">
                {isIelts
                  ? `${formatIeltsBand(overall)} / ${targetVal.toFixed(1)}`
                  : `${overall || "—"} / ${targetVal}`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressPct} />
              <p className="mt-2 text-xs text-muted-foreground">
                {isIelts ? "Target Band progress" : `Level: ${multilevelScoreToCefr(overall)}`}
              </p>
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
            <CardContent>
              <p className="text-xs text-muted-foreground">Daily Asia/Tashkent consistency</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-primary" />
                Total XP
              </CardDescription>
              <CardTitle className="font-mono text-2xl">{profile.xp}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">+10 XP per solved question</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Award className="size-4 text-primary" />
                Practice Volume
              </CardDescription>
              <CardTitle className="font-mono text-2xl">
                {scopedAnswers.length} Qs · {scopedWritings.length} Essays
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link href={`/${examType}/speaking`} className="text-xs text-primary hover:underline">
                {scopedSpeakings.length} Speaking attempt(s) →
              </Link>
            </CardContent>
          </Card>
        </div>

        <ExamDashboardCharts examType={examType} skillPoints={skillPoints} />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ClipboardList className="size-4 text-primary" />
                Active {examType.toUpperCase()} Homework
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {activeHomework.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No pending {examType.toUpperCase()} class assignments.
                </p>
              ) : (
                activeHomework.map((hw) => (
                  <Link
                    key={hw.id}
                    href={`/classes/assignment/${hw.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{hw.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {(hw.classes as { name?: string } | null)?.name ?? "Class"}
                      </p>
                    </div>
                    <Badge variant="outline">Open</Badge>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Mock Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(attempts ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No completed {examType.toUpperCase()} mock exams yet.
                </p>
              ) : (
                (attempts ?? []).map((att) => (
                  <Link
                    key={att.id}
                    href={`/${examType}/mock-tests/${att.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">
                        {(att.multi_exam_mocks as { title?: string } | null)?.title ?? "Mock Exam"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        L: {att.listening_score ?? "—"} · R: {att.reading_score ?? "—"}
                      </p>
                    </div>
                    <Badge>
                      {att.overall_score ?? "—"} ({att.cefr_level ?? "—"})
                    </Badge>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}

export async function renderExamSkillPage(
  examType: "ielts" | "multilevel",
  skill: "listening" | "reading",
) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: questions }, { data: answers }] = await Promise.all([
    supabase
      .from("exam_questions")
      .select(SAFE_EXAM_QUESTION_COLUMNS)
      .eq("exam_type", examType)
      .eq("skill", skill)
      .order("part_number", { ascending: true }),
    supabase
      .from("exam_user_answers")
      .select("exam_question_id")
      .eq("user_id", user.id),
  ]);

  const title =
    examType === "ielts"
      ? skill === "listening"
        ? "IELTS Academic Listening (Parts 1–4)"
        : "IELTS Academic Reading (Passages 1–3)"
      : skill === "listening"
        ? "Multilevel CEFR Listening (Parts 1–6)"
        : "Multilevel CEFR Reading (Parts 1–5)";

  const subtitle =
    skill === "listening"
      ? "Listen via built-in audio / voice playback and answer MCQ, Gap-Fill, and Matching tasks."
      : "Split-screen academic passages with highlighter, 1-click vocabulary capture, and TFNG/MCQ/Gap-Fill.";

  return (
    <PortalShell profile={profile}>
      <ExamSkillPractice
        examType={examType}
        skill={skill}
        title={title}
        subtitle={subtitle}
        questions={(questions ?? []).map(normalizeSafeExamQuestion)}
        answeredIds={(answers ?? []).map((a) => a.exam_question_id)}
      />
    </PortalShell>
  );
}

export async function renderExamWritingPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: prompts }, { data: submissions }, access] = await Promise.all([
    supabase
      .from("writing_prompts")
      .select("*")
      .eq("exam_type", examType)
      .order("task_type", { ascending: true }),
    supabase
      .from("writing_submissions")
      .select("*, writing_prompts!inner(exam_type)")
      .eq("user_id", user.id)
      .eq("writing_prompts.exam_type", examType)
      .order("created_at", { ascending: false })
      .limit(10),
    getStudentAccess(user.id),
  ]);

  return (
    <PortalShell profile={profile}>
      <WritingStudioClient
        examType={examType}
        prompts={prompts ?? []}
        initialSubmissions={(submissions ?? []) as unknown as Tables<"writing_submissions">[]}
        initialAccess={access}
      />
    </PortalShell>
  );
}

export async function renderExamSpeakingPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: prompts }, { data: attempts }, access] = await Promise.all([
    supabase
      .from("speaking_prompts")
      .select("*")
      .eq("exam_type", examType)
      .order("part_label", { ascending: true }),
    supabase
      .from("speaking_attempts")
      .select("*, speaking_prompts!inner(exam_type)")
      .eq("user_id", user.id)
      .eq("speaking_prompts.exam_type", examType)
      .order("created_at", { ascending: false })
      .limit(10),
    getStudentAccess(user.id),
  ]);

  return (
    <PortalShell profile={profile}>
      <SpeakingStudioClient
        examType={examType}
        userId={user.id}
        prompts={prompts ?? []}
        initialAttempts={(attempts ?? []) as unknown as Tables<"speaking_attempts">[]}
        initialAccess={access}
      />
    </PortalShell>
  );
}

export async function renderMultiMockCatalogPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: mocks }, { data: attempts }, access] = await Promise.all([
    supabase
      .from("multi_exam_mocks")
      .select("*")
      .eq("exam_type", examType)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("multi_exam_attempts")
      .select("*")
      .eq("user_id", user.id)
      .eq("exam_type", examType)
      .order("started_at", { ascending: false }),
    getStudentAccess(user.id),
  ]);

  return (
    <PortalShell profile={profile}>
      <MultiMockCatalog
        examType={examType}
        mocks={(mocks ?? []).map((mk) => ({
          id: mk.id,
          title: mk.title,
          description: mk.description,
          sort_order: mk.sort_order,
          is_free: mk.is_free,
          listeningCount: mk.listening_question_ids.length,
          readingCount: mk.reading_question_ids.length,
          writingCount: mk.writing_prompt_ids.length,
          speakingCount: mk.speaking_prompt_ids.length,
        }))}
        attempts={(attempts ?? []).map((a) => ({
          id: a.id,
          mock_id: a.mock_id,
          status: a.status,
          listening_score: a.listening_score,
          reading_score: a.reading_score,
          overall_score: a.overall_score,
          cefr_level: a.cefr_level,
          started_at: a.started_at,
          completed_at: a.completed_at,
        }))}
        access={access}
      />
    </PortalShell>
  );
}

export async function renderMultiMockAttemptPage(
  examType: "ielts" | "multilevel",
  attemptId: string,
) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: attempt } = await supabase
    .from("multi_exam_attempts")
    .select("*")
    .eq("id", attemptId)
    .eq("user_id", user.id)
    .eq("exam_type", examType)
    .maybeSingle();

  if (!attempt) notFound();

  const { data: mock } = await supabase
    .from("multi_exam_mocks")
    .select("*")
    .eq("id", attempt.mock_id)
    .maybeSingle();

  if (!mock) notFound();

  if (attempt.status !== "completed" && !mock.is_free) {
    const access = await getStudentAccess(user.id);
    if (!access.has_full_access) {
      return (
        <PortalShell profile={profile}>
          <ProGateCard mockTitle={mock.title} backHref={`/${examType}/mock-tests`} />
        </PortalShell>
      );
    }
  }

  if (attempt.status === "completed") {
    const { data: reviewData } = await supabase.rpc("get_completed_multi_exam_review", {
      p_attempt_id: attempt.id,
    });
    const parsed =
      (reviewData as unknown as {
        answers?: Tables<"exam_user_answers">[];
        questions?: Tables<"exam_questions">[];
      } | null) ?? {};

    const ansByQ = new Map((parsed.answers ?? []).map((a) => [a.exam_question_id, a]));
    const qById = new Map(
      (parsed.questions ?? []).map((q) => [q.id, normalizeFullExamQuestion(q)]),
    );
    const orderedIds = [...mock.listening_question_ids, ...mock.reading_question_ids];
    const items = orderedIds
      .map((qid) => {
        const question = qById.get(qid);
        if (!question) return null;
        const ans = ansByQ.get(qid);
        return {
          question,
          submittedAnswer: ans?.submitted_answer ?? "",
          isCorrect: Boolean(ans?.is_correct),
        };
      })
      .filter(
        (x): x is { question: FullExamQuestion; submittedAnswer: string; isCorrect: boolean } =>
          x !== null,
      );

    return (
      <PortalShell profile={profile}>
        <MultiMockResultsView
          examType={examType}
          title={mock.title}
          listeningScore={attempt.listening_score}
          readingScore={attempt.reading_score}
          overallScore={attempt.overall_score}
          cefrLevel={attempt.cefr_level}
          items={items}
        />
      </PortalShell>
    );
  }

  const allIds = [...mock.listening_question_ids, ...mock.reading_question_ids];
  const writingIds = mock.writing_prompt_ids ?? [];
  const speakingIds = mock.speaking_prompt_ids ?? [];

  const [{ data: rawQs }, { data: rawWritings }, { data: rawSpeakings }] = await Promise.all([
    allIds.length > 0
      ? supabase
          .from("exam_questions")
          .select(SAFE_EXAM_QUESTION_COLUMNS)
          .in("id", allIds)
      : Promise.resolve({ data: [] as Tables<"exam_questions">[] }),
    writingIds.length > 0
      ? supabase.from("writing_prompts").select("*").in("id", writingIds)
      : Promise.resolve({ data: [] as Tables<"writing_prompts">[] }),
    speakingIds.length > 0
      ? supabase.from("speaking_prompts").select("*").in("id", speakingIds)
      : Promise.resolve({ data: [] as Tables<"speaking_prompts">[] }),
  ]);

  const qMap = new Map((rawQs ?? []).map((q) => [q.id, normalizeSafeExamQuestion(q)]));
  const listeningQs = mock.listening_question_ids
    .map((id) => qMap.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));
  const readingQs = mock.reading_question_ids
    .map((id) => qMap.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const wMap = new Map(
    (rawWritings ?? []).map((w) => [w.id, { ...w, sample_answer: "" }]),
  );
  const writingPrompts = writingIds
    .map((id) => wMap.get(id))
    .filter((w): w is Tables<"writing_prompts"> => Boolean(w));

  const sMap = new Map(
    (rawSpeakings ?? []).map((s) => [s.id, { ...s, sample_answer: "" }]),
  );
  const speakingPrompts = speakingIds
    .map((id) => sMap.get(id))
    .filter((s): s is Tables<"speaking_prompts"> => Boolean(s));

  const savedProgress = (attempt.progress_json as {
    answers?: Record<string, string>;
    writingTexts?: Record<string, string>;
  } | null) ?? {};
  const savedAnswers = savedProgress.answers ?? {};
  const savedWritingTexts = savedProgress.writingTexts ?? {};

  if (examType === "ielts") {
    return (
      <IeltsCbtSimulator
        attemptId={attempt.id}
        userId={user.id}
        candidateName={profile.full_name || profile.username || "Candidate"}
        title={mock.title}
        listeningQuestions={listeningQs}
        readingQuestions={readingQs}
        writingPrompts={writingPrompts}
        speakingPrompts={speakingPrompts}
        initialAnswers={savedAnswers}
        initialWritingTexts={savedWritingTexts}
      />
    );
  }

  return (
    <MultilevelCbtSimulator
      attemptId={attempt.id}
      userId={user.id}
      candidateName={profile.full_name || profile.username || "Candidate"}
      title={mock.title}
      listeningQuestions={listeningQs}
      readingQuestions={readingQs}
      writingPrompts={writingPrompts}
      speakingPrompts={speakingPrompts}
      initialAnswers={savedAnswers}
      initialWritingTexts={savedWritingTexts}
    />
  );
}

export async function renderExamVocabularyPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: entries }, { data: progress }] = await Promise.all([
    supabase
      .from("vocabulary_bank")
      .select("*")
      .eq("exam_type", examType)
      .order("unit_number", { ascending: true })
      .order("word", { ascending: true }),
    supabase
      .from("user_vocab_progress")
      .select("vocab_id,status,times_reviewed")
      .eq("user_id", user.id),
  ]);

  const initialProgress: Record<
    string,
    { status: "new" | "learning" | "mastered"; times_reviewed: number }
  > = {};
  for (const p of progress ?? []) {
    if (p.status === "new" || p.status === "learning" || p.status === "mastered") {
      initialProgress[p.vocab_id] = {
        status: p.status,
        times_reviewed: p.times_reviewed,
      };
    }
  }

  return (
    <PortalShell profile={profile}>
      {examType === "ielts" ? (
        <IeltsVocabHub entries={entries ?? []} initialProgress={initialProgress} />
      ) : (
        <MultilevelVocabHub entries={entries ?? []} initialProgress={initialProgress} />
      )}
    </PortalShell>
  );
}

export async function renderExamLessonsPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: lessons }, { data: progress }] = await Promise.all([
    supabase
      .from("lessons")
      .select("*")
      .eq("exam_type", examType)
      .order("order_index", { ascending: true }),
    supabase.from("lesson_progress").select("lesson_id").eq("user_id", user.id),
  ]);

  return (
    <PortalShell profile={profile}>
      <div className="space-y-4">
        <Badge variant="outline" className="uppercase">
          {examType === "ielts" ? "IELTS Strategy Guides" : "Multilevel CEFR Strategy Guides"}
        </Badge>
        <LessonsClient
          lessons={lessons ?? []}
          initialCompletedIds={(progress ?? []).map((p) => p.lesson_id)}
        />
      </div>
    </PortalShell>
  );
}
