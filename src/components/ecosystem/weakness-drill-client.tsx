"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Flame, RotateCcw, Target, TrendingUp, XCircle } from "lucide-react";
import { toast } from "sonner";
import { submitExamPracticeAction } from "@/app/actions/multi-exam";
import { submitPracticeAnswerAction } from "@/app/practice/actions";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { FocusQuestionSolver, type FocusQuestion } from "@/components/focus/focus-question-solver";
import { MathText } from "@/components/math/math-text";
import { PassageText } from "@/components/math/passage-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack, OptionKey, SafeExamQuestion, SafeQuestion } from "@/lib/questions";
import type { WeaknessTopic } from "@/lib/study-plan/daily-plan";
import { WHY_LABEL, whyPrompt } from "@/lib/ai/why-prompt";
import { cn } from "@/lib/utils";

interface WeaknessDrillClientProps {
  examType: ExamTrack;
  topics: WeaknessTopic[];
  weakestTopics: WeaknessTopic[];
  satQuestions: SafeQuestion[];
  examQuestions: SafeExamQuestion[];
}

export function WeaknessDrillClient({
  examType,
  topics,
  weakestTopics,
  satQuestions,
  examQuestions,
}: WeaknessDrillClientProps) {
  const { t } = useI18n();
  const wd = t.portal.ecosystem.weaknessDrill;

  const drillCount = examType === "sat" ? satQuestions.length : examQuestions.length;
  const [drilling, setDrilling] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [correctInDrill, setCorrectInDrill] = React.useState(0);
  const [answeredInDrill, setAnsweredInDrill] = React.useState(0);
  const [finished, setFinished] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    isCorrect: boolean;
    correctKey: string;
    explanation: string;
  } | null>(null);
  const startRef = React.useRef<number>(Date.now());

  const activeSatQ = examType === "sat" ? satQuestions[index] ?? null : null;
  const activeExamQ = examType !== "sat" ? examQuestions[index] ?? null : null;

  const focusQuestions = React.useMemo<FocusQuestion[]>(() => {
    if (examType === "sat") {
      return satQuestions.map((q) => ({
        id: q.id,
        source: "sat",
        examType: "sat",
        domain: q.domain,
        skill: q.skill,
        difficulty: q.difficulty,
        isMath: q.is_math,
        passage: q.passage,
        questionText: q.question_text,
        options: Object.entries(q.options_json).map(([key, label]) => ({ key, label })),
      }));
    }
    return examQuestions.map((q) => ({
      id: q.id,
      source: "exam",
      examType: q.exam_type,
      domain: `${q.skill === "listening" ? "Listening" : "Reading"} Part ${q.part_number}`,
      skill: q.question_type.toUpperCase(),
      difficulty: q.difficulty,
      isListening: q.skill === "listening",
      partNumber: q.part_number,
      questionType: q.question_type,
      passage: q.passage_or_transcript,
      audioUrl: q.audio_url,
      questionText: q.question_text,
      options: q.options_json
        ? Object.entries(q.options_json).map(([key, label]) => ({ key, label }))
        : [],
      visualMap: q.visual_map_json,
    }));
  }, [examType, satQuestions, examQuestions]);

  if (drilling && !finished && focusQuestions.length > 0) {
    return (
      <FocusQuestionSolver
        title={wd.title}
        questions={focusQuestions}
        onExit={() => setDrilling(false)}
        onQuestionSolved={(_qid, isCorrect) => {
          setAnsweredInDrill((c) => c + 1);
          if (isCorrect) setCorrectInDrill((c) => c + 1);
        }}
      />
    );
  }

  function startDrill() {
    if (drillCount === 0) {
      toast.error(wd.noWeakQuestions);
      return;
    }
    setDrilling(true);
    setIndex(0);
    setSelectedAnswer("");
    setFeedback(null);
    setCorrectInDrill(0);
    setAnsweredInDrill(0);
    setFinished(false);
    startRef.current = Date.now();
  }

  async function submitAnswer() {
    if (!selectedAnswer.trim() || submitting) return;
    setSubmitting(true);
    const elapsedSec = Math.max(1, Math.round((Date.now() - startRef.current) / 1000));

    if (examType === "sat" && activeSatQ) {
      const res = await submitPracticeAnswerAction({
        questionId: activeSatQ.id,
        selectedOption: selectedAnswer,
        timeSpentSec: elapsedSec,
      });
      setSubmitting(false);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setFeedback({
        isCorrect: res.isCorrect,
        correctKey: res.correctOption,
        explanation: res.explanation,
      });
      setAnsweredInDrill((c) => c + 1);
      if (res.isCorrect) setCorrectInDrill((c) => c + 1);
      return;
    }

    if (activeExamQ) {
      const res = await submitExamPracticeAction({
        examQuestionId: activeExamQ.id,
        answer: selectedAnswer.trim(),
        timeSpentSec: elapsedSec,
      });
      setSubmitting(false);
      if (res.ok && res.retry) return;
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setFeedback({
        isCorrect: res.isCorrect,
        correctKey: res.correctAnswer,
        explanation: res.explanation,
      });
      setAnsweredInDrill((c) => c + 1);
      if (res.isCorrect) setCorrectInDrill((c) => c + 1);
    }
  }

  function nextQuestion() {
    if (index + 1 >= drillCount) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelectedAnswer("");
    setFeedback(null);
    startRef.current = Date.now();
  }

  function heatmapTileStyle(acc: number | null, total: number) {
    if (total === 0 || acc === null) {
      return "border-border bg-muted/30 text-muted-foreground";
    }
    if (acc < 55) {
      return "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300";
    }
    if (acc < 80) {
      return "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300";
    }
    return "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
  }

  const baselineAttempted = weakestTopics.slice(0, 3).filter((t) => t.total_attempts > 0);
  const beforePct =
    baselineAttempted.length > 0
      ? Math.round(
          baselineAttempted.reduce((sum, t) => sum + (t.accuracy_pct ?? 0), 0) /
            baselineAttempted.length,
        )
      : null;
  const drillPct =
    answeredInDrill > 0 ? Math.round((correctInDrill / answeredInDrill) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            {examType}
          </Badge>
          <h1 className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
            <Target className="size-7 text-primary" />
            <span>{wd.title}</span>
          </h1>
          <p className="mt-1 max-w-3xl text-muted-foreground">{wd.subtitle}</p>
        </div>

        <Button
          type="button"
          onClick={startDrill}
          disabled={drillCount === 0}
          className="gap-2"
        >
          <Flame className="size-4" />
          <span>{wd.startDrill}</span>
        </Button>
      </div>

      {/* Active Drill Mode */}
      {drilling && (
        <Card className="border-primary/30">
          {finished ? (
            <CardContent className="space-y-5 py-8 text-center">
              <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
              <div>
                <h2 className="font-heading text-2xl font-semibold">{wd.drillComplete}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {correctInDrill} / {answeredInDrill} ({drillPct}%)
                </p>
              </div>
              <div className="mx-auto flex max-w-sm items-center justify-center gap-6 rounded-xl border bg-muted/30 p-4">
                <div>
                  <p className="text-xs text-muted-foreground">{wd.accuracyBefore}</p>
                  <p className="font-mono text-2xl font-bold">
                    {beforePct !== null ? `${beforePct}%` : "—"}
                  </p>
                </div>
                <ArrowRight className="size-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">{wd.accuracyAfter}</p>
                  <p className="font-mono text-2xl font-bold text-primary">{drillPct}%</p>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Button type="button" onClick={startDrill} className="gap-1.5">
                  <RotateCcw className="size-4" />
                  <span>{wd.startDrill}</span>
                </Button>
                <Button type="button" variant="outline" onClick={() => setDrilling(false)}>
                  {wd.heatmapTitle}
                </Button>
              </div>
            </CardContent>
          ) : activeSatQ ? (
            <>
              <CardHeader className="border-b">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      Q{index + 1} / {drillCount}
                    </Badge>
                    <Badge variant="outline">{activeSatQ.domain}</Badge>
                    {activeSatQ.skill && <Badge variant="outline">{activeSatQ.skill}</Badge>}
                  </div>
                  <Badge className="capitalize" variant="outline">
                    {activeSatQ.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-5">
                {activeSatQ.passage && (
                  <div className="rounded-xl border bg-muted/30 p-4 text-sm leading-relaxed">
                    <PassageText text={activeSatQ.passage} />
                  </div>
                )}
                <div className="text-base font-medium leading-relaxed">
                  <MathText text={activeSatQ.question_text} />
                </div>
                <div className="space-y-2">
                  {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                    const isSelected = selectedAnswer === opt;
                    const isRight = feedback?.correctKey === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => setSelectedAnswer(opt)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors",
                          !feedback && isSelected && "border-primary bg-primary/5",
                          feedback && isRight && "border-emerald-500 bg-emerald-500/10",
                          feedback && isSelected && !feedback.isCorrect && "border-destructive bg-destructive/10",
                        )}
                      >
                        <span className="font-mono font-semibold">{opt}.</span>
                        <span className="flex-1">
                          <MathText text={activeSatQ.options_json[opt]} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!feedback ? (
                  <Button
                    type="button"
                    disabled={!selectedAnswer || submitting}
                    onClick={() => void submitAnswer()}
                  >
                    {submitting ? "Checking…" : "Check Answer"}
                  </Button>
                ) : (
                  <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-semibold",
                          feedback.isCorrect ? "text-emerald-600" : "text-destructive",
                        )}
                      >
                        {feedback.isCorrect ? (
                          <CheckCircle2 className="size-4" />
                        ) : (
                          <XCircle className="size-4" />
                        )}
                        {feedback.isCorrect
                          ? "Correct!"
                          : `Incorrect — Answer: ${feedback.correctKey}`}
                      </span>
                      <AskAiDrawer
                        examType="sat"
                        contextType="sat_question"
                        contextId={activeSatQ.id}
                        questionPreview={activeSatQ.question_text}
                        isMathOrDesmos={activeSatQ.section === "math"}
                        selectedAnswer={selectedAnswer}
                        label={WHY_LABEL}
                        openingQuestion={whyPrompt(selectedAnswer, feedback.isCorrect)}
                        buttonSize="xs"
                      />
                    </div>
                    <div className="text-muted-foreground">
                      <MathText text={feedback.explanation} />
                    </div>
                    <Button type="button" onClick={nextQuestion}>
                      {index + 1 >= drillCount ? "Finish Drill" : "Next Question"}
                    </Button>
                  </div>
                )}
              </CardContent>
            </>
          ) : activeExamQ ? (
            <>
              <CardHeader className="border-b">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      Q{index + 1} / {drillCount}
                    </Badge>
                    <Badge variant="outline" className="uppercase">
                      {activeExamQ.skill} · Part {activeExamQ.part_number}
                    </Badge>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {activeExamQ.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-5">
                <div className="max-h-56 overflow-y-auto rounded-xl border bg-muted/30 p-4 text-sm leading-relaxed whitespace-pre-line">
                  {activeExamQ.passage_or_transcript}
                </div>
                <p className="text-base font-medium leading-relaxed">{activeExamQ.question_text}</p>
                {activeExamQ.question_type === "gap_fill" || !activeExamQ.options_json ? (
                  <Input
                    value={selectedAnswer}
                    disabled={Boolean(feedback)}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                    placeholder="Type your exact answer..."
                  />
                ) : (
                  <div className="space-y-2">
                    {Object.entries(activeExamQ.options_json).map(([key, label]) => {
                      const isSelected = selectedAnswer === key;
                      const isRight =
                        feedback &&
                        feedback.correctKey.trim().toLowerCase() === key.toLowerCase();
                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() => setSelectedAnswer(key)}
                          className={cn(
                            "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors",
                            !feedback && isSelected && "border-primary bg-primary/5",
                            feedback && isRight && "border-emerald-500 bg-emerald-500/10",
                            feedback && isSelected && !feedback.isCorrect && "border-destructive bg-destructive/10",
                          )}
                        >
                          <span className="font-mono font-semibold">{key}.</span>
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {!feedback ? (
                  <Button
                    type="button"
                    disabled={!selectedAnswer.trim() || submitting}
                    onClick={() => void submitAnswer()}
                  >
                    {submitting ? "Checking…" : "Check Answer"}
                  </Button>
                ) : (
                  <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-semibold",
                          feedback.isCorrect ? "text-emerald-600" : "text-destructive",
                        )}
                      >
                        {feedback.isCorrect ? (
                          <CheckCircle2 className="size-4" />
                        ) : (
                          <XCircle className="size-4" />
                        )}
                        {feedback.isCorrect
                          ? "Correct!"
                          : `Incorrect — Answer: ${feedback.correctKey}`}
                      </span>
                      <AskAiDrawer
                        examType={examType}
                        contextType="exam_question"
                        contextId={activeExamQ.id}
                        questionPreview={activeExamQ.question_text}
                        selectedAnswer={selectedAnswer}
                        label={WHY_LABEL}
                        openingQuestion={whyPrompt(selectedAnswer, feedback.isCorrect)}
                        buttonSize="xs"
                      />
                    </div>
                    <p className="text-muted-foreground">{feedback.explanation}</p>
                    <Button type="button" onClick={nextQuestion}>
                      {index + 1 >= drillCount ? "Finish Drill" : "Next Question"}
                    </Button>
                  </div>
                )}
              </CardContent>
            </>
          ) : null}
        </Card>
      )}

      {/* Top 3 Weakest Topics */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <TrendingUp className="size-5 text-primary" />
          <span>{wd.topWeakest}</span>
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {weakestTopics.slice(0, 3).map((topic, idx) => (
            <Card
              key={`${topic.domain}-${topic.skill}-${idx}`}
              className={cn("border", heatmapTileStyle(topic.accuracy_pct, topic.total_attempts))}
            >
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase">{topic.domain}</CardDescription>
                <CardTitle className="text-base">{topic.skill}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between text-xs">
                <span>
                  {topic.total_attempts > 0
                    ? wd.attemptsLabel
                        .replace("{correct}", String(topic.correct_count))
                        .replace("{total}", String(topic.total_attempts))
                    : wd.unattempted}
                </span>
                <span className="font-mono text-lg font-bold">
                  {topic.accuracy_pct !== null ? `${topic.accuracy_pct}%` : "—"}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Topic Mastery Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{wd.heatmapTitle}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, idx) => (
              <div
                key={`${topic.domain}-${topic.skill}-${idx}`}
                className={cn(
                  "rounded-xl border p-3.5",
                  heatmapTileStyle(topic.accuracy_pct, topic.total_attempts),
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[11px] uppercase opacity-80">{topic.domain}</p>
                    <p className="mt-0.5 truncate text-sm font-semibold">{topic.skill}</p>
                  </div>
                  <span className="shrink-0 font-mono text-base font-bold">
                    {topic.accuracy_pct !== null ? `${topic.accuracy_pct}%` : "—"}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] opacity-85">
                  {topic.total_attempts > 0
                    ? wd.attemptsLabel
                        .replace("{correct}", String(topic.correct_count))
                        .replace("{total}", String(topic.total_attempts))
                    : `${wd.unattempted} (${topic.bank_count} Qs)`}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
