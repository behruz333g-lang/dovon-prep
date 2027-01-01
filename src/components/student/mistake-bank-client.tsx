"use client";

import * as React from "react";
import { CheckCircle2, Play, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { toast } from "sonner";
import {
  submitPracticeAnswerAction,
  toggleMistakeMasteredAction,
} from "@/app/practice/actions";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { FocusQuestionSolver, type FocusQuestion } from "@/components/focus/focus-question-solver";
import { MathText } from "@/components/math/math-text";
import { PassageText } from "@/components/math/passage-text";
import { SprInput } from "@/components/math/spr-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OptionKey, SafeQuestion } from "@/lib/questions";
import { cn } from "@/lib/utils";

export interface MistakeItem {
  id: string;
  times_missed: number;
  is_mastered: boolean;
  updated_at: string;
  question: SafeQuestion;
}

export function MistakeBankClient({ initialItems }: { initialItems: MistakeItem[] }) {
  const [items, setItems] = React.useState(initialItems);
  const [showMastered, setShowMastered] = React.useState(false);
  const [retryingId, setRetryingId] = React.useState<string | null>(null);
  const [selectedOpt, setSelectedOpt] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<{
    isCorrect: boolean;
    correctOption: string;
    explanation: string;
  } | null>(null);

  const [domain, setDomain] = React.useState<string | null>(null);
  const [focusQuestions, setFocusQuestions] = React.useState<FocusQuestion[] | null>(null);

  const inTab = items.filter((item) => item.is_mastered === showMastered);
  const domainCounts = new Map<string, number>();
  for (const item of inTab) {
    domainCounts.set(item.question.domain, (domainCounts.get(item.question.domain) ?? 0) + 1);
  }
  // Mastering the last question of a domain must not leave an empty list behind.
  const activeDomain = domain !== null && domainCounts.has(domain) ? domain : null;
  const visible = activeDomain ? inTab.filter((i) => i.question.domain === activeDomain) : inTab;

  function startFocus() {
    setFocusQuestions(
      visible.map((m) => ({
        id: m.question.id,
        source: "sat",
        examType: "sat",
        domain: m.question.domain,
        skill: m.question.skill,
        difficulty: m.question.difficulty,
        isMath: m.question.is_math,
        passage: m.question.passage,
        questionText: m.question.question_text,
        options:
          m.question.question_format === "spr"
            ? []
            : Object.entries(m.question.options_json).map(([key, label]) => ({ key, label })),
        priorAttempts: m.times_missed,
      })),
    );
  }

  if (focusQuestions) {
    return (
      <FocusQuestionSolver
        title="Mistake Bank Focus Review"
        questions={focusQuestions}
        onExit={() => setFocusQuestions(null)}
      />
    );
  }

  async function handleToggleMastered(id: string, nextValue: boolean) {
    const res = await toggleMistakeMasteredAction(id, nextValue);
    if (!res.ok) {
      toast.error(res.error || "Could not update status");
      return;
    }
    setItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, is_mastered: nextValue } : m)),
    );
    toast.success(nextValue ? "Marked as mastered!" : "Moved back to active review.");
  }

  async function handleRetrySubmit(item: MistakeItem) {
    if (!selectedOpt) return;
    const res = await submitPracticeAnswerAction({
      questionId: item.question.id,
      selectedOption: selectedOpt,
      timeSpentSec: 15,
    });
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setFeedback({
      isCorrect: res.isCorrect,
      correctOption: res.correctOption,
      explanation: res.explanation,
    });
    if (res.isCorrect) {
      toast.success("Nice recovery! You can mark this question as mastered.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Mistake Bank</h1>
          <p className="mt-1 text-muted-foreground">
            Every missed question is collected automatically. Retry and mark mastered when confident.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {visible.length > 0 && (
            <Button
              type="button"
              size="sm"
              onClick={startFocus}
              className="gap-1.5 bg-[#0B1B34] text-[#FFFFFF]"
            >
              <Play className="size-3.5" />
              <span>Focus Mode ({visible.length})</span>
            </Button>
          )}
          <Button
            variant={!showMastered ? "default" : "outline"}
            size="sm"
            onClick={() => setShowMastered(false)}
          >
            To Review ({items.filter((i) => !i.is_mastered).length})
          </Button>
          <Button
            variant={showMastered ? "default" : "outline"}
            size="sm"
            onClick={() => setShowMastered(true)}
          >
            Mastered ({items.filter((i) => i.is_mastered).length})
          </Button>
        </div>
      </div>

      {domainCounts.size > 1 && (
        <div role="group" aria-label="Filter by domain" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {[[null, inTab.length] as const, ...[...domainCounts].sort(([a], [b]) => a.localeCompare(b))].map(
            ([name, count]) => (
              <Button
                key={name ?? "all"}
                type="button"
                size="sm"
                variant={activeDomain === name ? "default" : "outline"}
                aria-pressed={activeDomain === name}
                onClick={() => setDomain(name)}
                className="shrink-0"
              >
                {name ?? "All domains"} ({count})
              </Button>
            ),
          )}
        </div>
      )}

      {visible.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {showMastered
              ? "No mastered mistakes yet."
              : "Zero active mistakes! Any missed practice or test question appears here."}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => {
            const isRetrying = retryingId === item.id;
            return (
              <Card key={item.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{item.question.domain}</Badge>
                      <Badge variant="secondary" className="capitalize">
                        {item.question.difficulty}
                      </Badge>
                      <Badge variant="destructive" className="font-mono">
                        Missed {item.times_missed}×
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setRetryingId(isRetrying ? null : item.id);
                          setSelectedOpt(null);
                          setFeedback(null);
                        }}
                        className="gap-1.5"
                      >
                        <RotateCcw className="size-3.5" />
                        <span>{isRetrying ? "Close Retry" : "Retry"}</span>
                      </Button>
                      <Button
                        variant={item.is_mastered ? "outline" : "default"}
                        size="sm"
                        onClick={() => void handleToggleMastered(item.id, !item.is_mastered)}
                        className="gap-1.5"
                      >
                        <Sparkles className="size-3.5" />
                        <span>{item.is_mastered ? "Unmark" : "Mastered"}</span>
                      </Button>
                      <AskAiDrawer
                        examType="sat"
                        contextType="sat_question"
                        contextId={item.question.id}
                        questionPreview={item.question.question_text}
                        isMathOrDesmos={item.question.section === "math"}
                        selectedAnswer={selectedOpt}
                        buttonSize="sm"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {item.question.passage && (
                    <div className="rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
                      <PassageText text={item.question.passage} />
                    </div>
                  )}
                  <CardTitle className="text-base font-medium leading-relaxed">
                    <MathText text={item.question.question_text} />
                  </CardTitle>

                  {isRetrying && (
                    <div className="space-y-3 border-t pt-4">
                      {item.question.question_format === "spr" ? (
                        <SprInput
                          value={selectedOpt ?? ""}
                          onChange={setSelectedOpt}
                          disabled={Boolean(feedback)}
                        />
                      ) : (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(feedback)}
                              onClick={() => setSelectedOpt(opt)}
                              className={cn(
                                "flex items-start gap-2.5 rounded-lg border p-3 text-left text-sm transition-colors",
                                !feedback && selectedOpt === opt && "border-primary bg-secondary/70",
                                feedback && feedback.correctOption === opt && "border-success bg-success/10",
                                feedback &&
                                  selectedOpt === opt &&
                                  !feedback.isCorrect &&
                                  "border-destructive bg-destructive/10",
                              )}
                            >
                              <span className="font-mono font-semibold">{opt}.</span>
                              <span>
                                <MathText text={item.question.options_json[opt]} />
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      {!feedback ? (
                        <Button
                          size="sm"
                          disabled={!selectedOpt}
                          onClick={() => void handleRetrySubmit(item)}
                        >
                          Submit Retry
                        </Button>
                      ) : (
                        <div className="rounded-lg border bg-muted/40 p-3 text-sm">
                          <p className="mb-1 flex items-center gap-1.5 font-semibold">
                            {feedback.isCorrect ? (
                              <>
                                <CheckCircle2 className="size-4 text-success" />
                                <span className="text-success">Correct!</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="size-4 text-destructive" />
                                <span className="text-destructive">
                                  Still missed (Correct: {feedback.correctOption})
                                </span>
                              </>
                            )}
                          </p>
                          <MathText text={feedback.explanation} />
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
