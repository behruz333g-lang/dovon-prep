"use client";

import * as React from "react";
import { CheckCircle2, Eye, EyeOff, X } from "lucide-react";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FullExamQuestion, FullQuestion, OptionKey } from "@/lib/questions";
import { cn } from "@/lib/utils";

export type BoardPresenterTarget =
  | { kind: "sat"; question: FullQuestion; missRate: number }
  | { kind: "exam"; question: FullExamQuestion; missRate: number };

export function BoardPresenterModal({
  target,
  onClose,
}: {
  target: BoardPresenterTarget | null;
  onClose: () => void;
}) {
  const [revealAnswer, setRevealAnswer] = React.useState(false);

  const qId = target?.question.id;
  React.useEffect(() => {
    setRevealAnswer(false);
  }, [qId]);

  if (!target) return null;

  if (target.kind === "exam") {
    const q = target.question;
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-background">
        <header className="flex items-center justify-between border-b bg-card px-6 py-4">
          <div className="flex items-center gap-3">
            <Badge variant="destructive" className="font-mono text-sm">
              {target.missRate}% Missed
            </Badge>
            <Badge variant="outline" className="uppercase">
              {q.exam_type} · {q.skill} Part {q.part_number}
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {q.difficulty}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={revealAnswer ? "secondary" : "default"}
              onClick={() => setRevealAnswer((v) => !v)}
              className="gap-2"
            >
              {revealAnswer ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              <span>{revealAnswer ? "Hide Answer" : "Reveal Answer & Explanation"}</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close board view">
              <X className="size-5" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="max-h-[75vh] overflow-y-auto rounded-2xl border bg-card p-6 text-base leading-relaxed whitespace-pre-line">
              {q.passage_or_transcript}
            </div>
            <div className="space-y-6">
              <div className="text-xl leading-relaxed font-semibold">{q.question_text}</div>
              {q.options_json ? (
                <div className="space-y-3">
                  {Object.entries(q.options_json).map(([opt, text]) => {
                    const isCorrect =
                      revealAnswer &&
                      q.correct_answer.trim().toLowerCase() === opt.toLowerCase();
                    return (
                      <div
                        key={opt}
                        className={cn(
                          "flex items-start gap-3 rounded-xl border bg-card p-4 text-base",
                          isCorrect && "border-success bg-success/10 ring-2 ring-success/30",
                        )}
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold">
                          {opt}
                        </span>
                        <span className="flex-1">{text}</span>
                        {isCorrect && <CheckCircle2 className="size-5 shrink-0 text-success" />}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border bg-card p-4 text-base">
                  <span className="text-sm text-muted-foreground">Gap-Fill / Short Answer: </span>
                  <span className="font-mono font-semibold">
                    {revealAnswer ? q.correct_answer : "••••••••"}
                  </span>
                </div>
              )}

              {revealAnswer && (
                <div className="rounded-2xl border bg-secondary/50 p-5 text-base leading-relaxed">
                  <p className="mb-1.5 font-semibold text-primary">
                    Answer: {q.correct_answer}
                  </p>
                  <p>{q.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = target.question;
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <header className="flex items-center justify-between border-b bg-card px-6 py-4">
        <div className="flex items-center gap-3">
          <Badge variant="destructive" className="font-mono text-sm">
            {target.missRate}% Missed
          </Badge>
          <Badge variant="outline">{question.domain}</Badge>
          <Badge variant="secondary" className="capitalize">
            {question.difficulty}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={revealAnswer ? "secondary" : "default"}
            onClick={() => setRevealAnswer((v) => !v)}
            className="gap-2"
          >
            {revealAnswer ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            <span>{revealAnswer ? "Hide Answer" : "Reveal Answer & Explanation"}</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close board view">
            <X className="size-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 md:p-10">
        <div
          className={cn(
            "mx-auto grid max-w-6xl gap-8",
            question.passage ? "lg:grid-cols-2" : "max-w-3xl",
          )}
        >
          {question.passage && (
            <div className="rounded-2xl border bg-card p-6 text-lg leading-relaxed">
              <MathText text={question.passage} />
            </div>
          )}

          <div className="space-y-6">
            <div className="text-xl leading-relaxed font-semibold">
              <MathText text={question.question_text} />
            </div>

            <div className="space-y-3">
              {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                const isCorrect = revealAnswer && question.correct_option === opt;
                return (
                  <div
                    key={opt}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border bg-card p-4 text-base",
                      isCorrect && "border-success bg-success/10 ring-2 ring-success/30",
                    )}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold">
                      {opt}
                    </span>
                    <span className="flex-1">
                      <MathText text={question.options_json[opt]} />
                    </span>
                    {isCorrect && <CheckCircle2 className="size-5 shrink-0 text-success" />}
                  </div>
                );
              })}
            </div>

            {revealAnswer && (
              <div className="rounded-2xl border bg-secondary/50 p-5 text-base leading-relaxed">
                <p className="mb-1.5 font-semibold text-primary">Step-by-step Explanation</p>
                <MathText text={question.explanation} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
