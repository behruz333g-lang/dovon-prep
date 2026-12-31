"use client";

import Link from "next/link";
import { CheckCircle2, ArrowLeft, XCircle } from "lucide-react";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { MathText } from "@/components/math/math-text";
import { PassageText } from "@/components/math/passage-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WHY_LABEL, whyPrompt } from "@/lib/ai/why-prompt";
import type { FullQuestion, OptionKey } from "@/lib/questions";
import { cn } from "@/lib/utils";

export interface ReviewedAnswer {
  question: FullQuestion;
  /** Option letter, or the typed number for a grid-in. */
  answer: string | null;
  isCorrect: boolean;
  timeSpentSec: number;
}

export function MockResultsView({
  examTitle,
  rwScore,
  mathScore,
  totalScore,
  rwRoute,
  mathRoute,
  items,
}: {
  examTitle: string;
  rwScore: number;
  mathScore: number;
  totalScore: number;
  rwRoute: string | null;
  mathRoute: string | null;
  items: ReviewedAnswer[];
}) {
  const correctCount = items.filter((i) => i.isCorrect).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-1 -ml-2 gap-1">
            <Link href="/mock-tests">
              <ArrowLeft className="size-4" />
              <span>All Digital Tests</span>
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight">{examTitle}</h1>
        </div>
        <Badge variant="secondary" className="font-mono text-sm">
          {correctCount} / {items.length} Correct
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-primary/30 bg-secondary/40">
          <CardHeader className="pb-2">
            <CardDescription>Total Score (400–1600)</CardDescription>
            <CardTitle className="font-mono text-4xl text-primary">{totalScore}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center justify-between">
              <span>Reading & Writing</span>
              {rwRoute && (
                <Badge variant="outline" className="capitalize">
                  M2 {rwRoute}
                </Badge>
              )}
            </CardDescription>
            <CardTitle className="font-mono text-3xl">{rwScore}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center justify-between">
              <span>Math</span>
              {mathRoute && (
                <Badge variant="outline" className="capitalize">
                  M2 {mathRoute}
                </Badge>
              )}
            </CardDescription>
            <CardTitle className="font-mono text-3xl">{mathScore}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Question Review</h2>
        {items.map((item, idx) => (
          <Card key={item.question.id}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold">Q{idx + 1}</span>
                  <Badge variant="outline">{item.question.domain}</Badge>
                  <Badge variant="secondary" className="capitalize">
                    {item.question.difficulty}
                  </Badge>
                </div>
                {item.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                    <CheckCircle2 className="size-4" />
                    Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-destructive">
                    <XCircle className="size-4" />
                    Missed (Your answer: {item.answer ?? "—"})
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {item.question.passage && (
                <div className="rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
                  <PassageText text={item.question.passage} />
                </div>
              )}
              <div className="text-sm font-medium leading-relaxed">
                <MathText text={item.question.question_text} />
              </div>
              {item.question.question_format === "spr" ? (
                <p className="rounded-lg border border-success bg-success/10 p-2.5 text-sm">
                  Correct answer:{" "}
                  <span className="font-mono font-semibold">{item.question.accepted_answers.join(" or ")}</span>
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                    const isCorrectOpt = item.question.correct_option === opt;
                    const isSelectedOpt = item.answer === opt;
                    return (
                      <div
                        key={opt}
                        className={cn(
                          "rounded-lg border p-2.5 text-xs leading-relaxed",
                          isCorrectOpt && "border-success bg-success/10 font-medium",
                          isSelectedOpt && !isCorrectOpt && "border-destructive bg-destructive/10",
                        )}
                      >
                        <span className="mr-1.5 font-mono font-semibold">{opt}.</span>
                        <MathText text={item.question.options_json[opt]} />
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="rounded-lg border bg-background p-3 text-xs leading-relaxed text-muted-foreground">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-semibold text-foreground">Explanation: </span>
                    <MathText text={item.question.explanation} />
                  </div>
                  <AskAiDrawer
                    examType="sat"
                    contextType="sat_question"
                    contextId={item.question.id}
                    questionPreview={item.question.question_text}
                    isMathOrDesmos={item.question.section === "math"}
                    selectedAnswer={item.answer}
                    label={WHY_LABEL}
                    openingQuestion={whyPrompt(item.answer, item.isCorrect)}
                    buttonSize="xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
