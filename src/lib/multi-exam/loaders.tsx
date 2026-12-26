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
import { DailyStudyPlanCard } from "@/components/dashboard/daily-study-plan-card";
import { ExamCountdownCard } from "@/components/dashboard/exam-countdown-card";
import { ExamDashboardCharts } from "@/components/exam/exam-dashboard-charts";
import { ExamSkillPractice } from "@/components/exam/exam-skill-practice";
import {
  MultiMockEngine,
  MultiMockResultsView,
  StartMultiMockButton,
} from "@/components/exam/multi-mock-engine";
import {
  AccessStatusBanner,
  MockTierBadge,
  ProGateCard,
} from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { SpeakingStudioClient } from "@/components/speaking/speaking-studio-client";
import { LessonsClient } from "@/components/student/lessons-client";
import { SavedWordsClient } from "@/components/student/saved-words-client";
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
  const { data: assignments } =
    classIds.length > 0
      ? await supabase
          .from("assignments")
          .select("id,title,deadline,classes(name)")
          .in("class_id", classIds)
          .eq("exam_type", examType)
          .order("created_at", { ascending: false })
          .limit(5)
      : { data: [] };

  const completedAssignIds = new Set(
    (submissions ?? []).filter((s) => s.status === "completed").map((s) => s.assignment_id),
  );
  const activeHomework = (assignments ?? []).filter((a) => !completedAssignIds.has(a.id));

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
  const todayPlan = await ensureTodayStudyPlan(user.id, examType, daysLeft);

  return (
    <PortalShell profile={profile}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="outline" className="mb-2 uppercase">
              {isIelts ? "IELTS Academic Portal" : "Uzbekistan Multilevel (CEFR) Portal"}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight">
              Welcome back, {profile.full_name || profile.username || "Student"}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {isIelts
                ? "Track your 4-skill Band progress across Listening, Reading, Writing, and Speaking."
                : "Track your 0–75 CEFR score and B1 / B2 / C1 readiness across all 4 skills."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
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

  const inProgressByMock = new Map(
    (attempts ?? []).filter((a) => a.status === "in_progress").map((a) => [a.mock_id, a.id]),
  );

  return (
    <PortalShell profile={profile}>
      <div className="space-y-6">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            {examType === "ielts" ? "IELTS Academic Mock Exams" : "Multilevel CEFR Mock Exams"}
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Full Timed Mock Tests</h1>
          <p className="mt-1 text-muted-foreground">
            Simulate computer-delivered Listening and Reading modules with automated scoring and full explanations. Mocks #1–#5 are free for everyone.
          </p>
        </div>

        <AccessStatusBanner access={access} />

        <div className="grid gap-4 md:grid-cols-2">
          {(mocks ?? []).map((mk) => (
            <Card key={mk.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <MockTierBadge isFree={mk.is_free} hasFullAccess={access.has_full_access} />
                  <div className="flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                    <Badge variant="secondary">
                      Listening: {mk.listening_question_ids.length} Qs
                    </Badge>
                    <Badge variant="secondary">
                      Reading: {mk.reading_question_ids.length} Qs
                    </Badge>
                  </div>
                </div>
                <CardTitle>{mk.title}</CardTitle>
                <CardDescription>{mk.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center justify-end gap-3 pt-0">
                <StartMultiMockButton
                  mockId={mk.id}
                  mockTitle={mk.title}
                  examType={examType}
                  isFree={mk.is_free}
                  hasFullAccess={access.has_full_access}
                  hasInProgress={inProgressByMock.has(mk.id)}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {(attempts ?? []).filter((a) => a.status === "completed").length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Attempt History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(attempts ?? [])
                .filter((a) => a.status === "completed")
                .map((att) => (
                  <Link
                    key={att.id}
                    href={`/${examType}/mock-tests/${att.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm hover:bg-muted/50"
                  >
                    <span>
                      Completed {att.completed_at ? new Date(att.completed_at).toLocaleString() : ""}
                    </span>
                    <Badge>
                      Overall {att.overall_score ?? "—"} ({att.cefr_level ?? "—"})
                    </Badge>
                  </Link>
                ))}
            </CardContent>
          </Card>
        )}
      </div>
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
  const { data: rawQs } =
    allIds.length > 0
      ? await supabase
          .from("exam_questions")
          .select(SAFE_EXAM_QUESTION_COLUMNS)
          .in("id", allIds)
      : { data: [] };

  const qMap = new Map((rawQs ?? []).map((q) => [q.id, normalizeSafeExamQuestion(q)]));
  const listeningQs = mock.listening_question_ids
    .map((id) => qMap.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));
  const readingQs = mock.reading_question_ids
    .map((id) => qMap.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const savedAnswers =
    ((attempt.progress_json as { answers?: Record<string, string> } | null)?.answers) ?? {};

  return (
    <PortalShell profile={profile}>
      <MultiMockEngine
        attemptId={attempt.id}
        examType={examType}
        title={mock.title}
        listeningQuestions={listeningQs}
        readingQuestions={readingQs}
        initialAnswers={savedAnswers}
      />
    </PortalShell>
  );
}

export async function renderExamVocabularyPage(examType: "ielts" | "multilevel") {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: words } = await supabase
    .from("saved_words")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <PortalShell profile={profile}>
      <div className="space-y-4">
        <Badge variant="outline" className="uppercase">
          {examType === "ielts" ? "IELTS Band 7–9 Vocabulary" : "Multilevel B2–C1 Vocabulary"}
        </Badge>
        <SavedWordsClient initialWords={words ?? []} />
      </div>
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
