"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Send, Trophy, XCircle } from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
import { PassageText } from "@/components/math/passage-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface ContestQuestionItem {
  id: string;
  passage: string | null;
  question_text: string;
  options: { key: string; label: string }[];
  is_gap_fill: boolean;
}

export interface ContestBreakdownItem {
  question_id: string;
  submitted_answer: string;
  correct_answer: string;
  is_correct: boolean;
  explanation: string;
}

export interface ContestResultPayload {
  correct_count: number;
  total_questions: number;
  score_points: number;
  speed_bonus: number;
  accuracy_pct: number;
  time_spent_sec: number;
  xp_awarded: number;
  rank: number;
  /** Handed in after the clock ran out: graded for review, no points. */
  late: boolean;
  breakdown: ContestBreakdownItem[];
}

export function ContestRunnerClient({
  contestId,
  title,
  examType,
  initialSecondsLeft,
  questions,
  initialResult,
}: {
  contestId: string;
  title: string;
  examType: string;
  initialSecondsLeft: number;
  questions: ContestQuestionItem[];
  initialResult: ContestResultPayload | null;
}) {
  const draftKey = `orbis-contest-${contestId}`;
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const answersRef = React.useRef(answers);
  const [secondsLeft, setSecondsLeft] = React.useState(initialSecondsLeft);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<ContestResultPayload | null>(initialResult);
  const busyRef = React.useRef(false);
  const finished = result !== null;

  // Answers survive a reload.
  React.useEffect(() => {
    if (finished) return;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(draftKey) ?? "null");
      if (!saved || typeof saved !== "object") return;
      const draft = Object.fromEntries(
        Object.entries(saved).filter((e): e is [string, string] => typeof e[1] === "string"),
      );
      answersRef.current = draft;
      setAnswers(draft);
    } catch {
      // No usable draft on this device.
    }
  }, [draftKey, finished]);

  function answer(questionId: string, value: string) {
    const next = { ...answersRef.current, [questionId]: value };
    answersRef.current = next;
    setAnswers(next);
    try {
      localStorage.setItem(draftKey, JSON.stringify(next));
    } catch {
      // Storage is full or blocked: the answers stay in memory.
    }
  }

  const handleSubmit = React.useCallback(async (): Promise<boolean> => {
    if (busyRef.current) return false;
    busyRef.current = true;
    setSubmitting(true);
    try {
      const { data, error } = await createClient().rpc("submit_contest_entry", {
        p_contest_id: contestId,
        p_answers: answersRef.current,
        p_time_spent_sec: 0,
      });
      if (error || !data) throw new Error(error?.message ?? "Empty response");
      const parsed = data as unknown as ContestResultPayload;
      setResult(parsed);
      localStorage.removeItem(draftKey);
      toast.success(
        parsed.late
          ? `Contest submitted after time · +${parsed.xp_awarded} XP`
          : `Contest submitted! Rank #${parsed.rank} · +${parsed.xp_awarded} XP`,
      );
      return true;
    } catch {
      toast.error("Could not submit the contest. Your answers are saved. Please try again.", {
        id: "contest-submit",
      });
      return false;
    } finally {
      busyRef.current = false;
      setSubmitting(false);
    }
  }, [contestId, draftKey]);

  React.useEffect(() => {
    if (finished) return;
    // The server measured the time left, so a wrong device clock or a sleeping tab cannot stretch it.
    const endsAt = performance.now() + initialSecondsLeft * 1000;
    let retryAt = 0;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - performance.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0 && performance.now() >= retryAt) {
        retryAt = performance.now() + 5000;
        void handleSubmit();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, initialSecondsLeft, handleSubmit]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  if (result) {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    return (
      <div className="space-y-6">
        <Card className="border-emerald-500/30 bg-emerald-500/5">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="outline" className="uppercase">
                {examType} Contest Results
              </Badge>
              <Button asChild size="sm" variant="outline" className="gap-1.5">
                <Link href="/contests/rankings">
                  <Trophy className="size-4 text-amber-500" />
                  View Standings
                </Link>
              </Button>
            </div>
            <CardTitle className="mt-2 text-2xl">{title}</CardTitle>
            <CardDescription>
              {result.late
                ? "Submitted after the time ran out: graded for review, no contest points."
                : "Official server-graded scorecard"}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs text-muted-foreground">Live Rank</p>
              <p className="mt-1 font-mono text-2xl font-bold text-amber-600">#{result.rank}</p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs text-muted-foreground">Total Score</p>
              <p className="mt-1 font-mono text-2xl font-bold">{result.score_points} pts</p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs text-muted-foreground">Accuracy</p>
              <p className="mt-1 font-mono text-2xl font-bold">
                {result.correct_count}/{result.total_questions} ({result.accuracy_pct}%)
              </p>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs text-muted-foreground">Speed Bonus &amp; XP</p>
              <p className="mt-1 font-mono text-lg font-bold text-emerald-600">
                +{result.speed_bonus} pts · +{result.xp_awarded} XP
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {result.breakdown.map((b, idx) => {
            const q = qMap.get(b.question_id);
            return (
              <Card key={b.question_id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Question {idx + 1}</Badge>
                    {b.is_correct ? (
                      <Badge className="gap-1 bg-emerald-600 text-white">
                        <CheckCircle2 className="size-3" /> Correct
                      </Badge>
                    ) : (
                      <Badge variant="destructive" className="gap-1">
                        <XCircle className="size-3" /> Incorrect
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {q && (
                    <div className="font-medium">
                      <MathText text={q.question_text} />
                    </div>
                  )}
                  <p className="text-xs">
                    <strong>Your answer:</strong> {b.submitted_answer || "—"} ·{" "}
                    <strong>Correct:</strong> {b.correct_answer}
                  </p>
                  {b.explanation && (
                    <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                      <MathText text={b.explanation} />
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card/95 p-4 backdrop-blur">
        <div>
          <Badge variant="outline" className="mb-1 uppercase">
            {examType} Live Contest
          </Badge>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold">
            <Clock className="size-4 text-primary" />
            <span>
              {mm}:{ss}
            </span>
          </div>
          <Button
            type="button"
            disabled={submitting}
            onClick={() => void handleSubmit()}
            className="gap-1.5"
          >
            <Send className="size-4" />
            <span>{submitting ? "Grading..." : "Submit Contest"}</span>
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <Card key={q.id}>
            <CardHeader className="pb-2">
              <Badge variant="outline" className="w-fit">
                Question {idx + 1} of {questions.length}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {q.passage && (
                <div className="max-h-52 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                  <PassageText text={q.passage} />
                </div>
              )}
              <div className="font-medium">
                <MathText text={q.question_text} />
              </div>

              {q.is_gap_fill || q.options.length === 0 ? (
                <Input
                  value={answers[q.id] ?? ""}
                  onChange={(e) => answer(q.id, e.target.value)}
                  aria-label={`Answer to question ${idx + 1}`}
                  placeholder="Type your exact answer..."
                />
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => answer(q.id, opt.key)}
                      className={cn(
                        "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition",
                        answers[q.id] === opt.key
                          ? "border-primary bg-secondary/70"
                          : "hover:bg-muted/50",
                      )}
                    >
                      {opt.key !== opt.label && (
                        <span className="font-mono font-semibold">{opt.key}.</span>
                      )}
                      <span className="flex-1">
                        <MathText text={opt.label} />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
