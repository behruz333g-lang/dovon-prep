"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import type { AiWritingFeedback } from "@/app/api/ai/evaluate-writing/route";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function AiFeedbackPanel({ feedback }: { feedback: AiWritingFeedback }) {
  const [showSample, setShowSample] = React.useState(false);

  const isIelts = feedback.exam_type === "ielts";
  const criteriaList = isIelts
    ? [
        { label: "Task Achievement / Response", value: feedback.criteria.task_achievement, max: 9 },
        { label: "Coherence & Cohesion", value: feedback.criteria.coherence_cohesion, max: 9 },
        { label: "Lexical Resource", value: feedback.criteria.lexical_resource, max: 9 },
        { label: "Grammatical Range & Accuracy", value: feedback.criteria.grammatical_range, max: 9 },
      ]
    : [
        { label: "Task Completion", value: feedback.criteria.task_completion, max: 19 },
        { label: "Organization & Cohesion", value: feedback.criteria.organization, max: 19 },
        { label: "Vocabulary Range", value: feedback.criteria.vocabulary, max: 19 },
        { label: "Grammar Accuracy", value: feedback.criteria.grammar, max: 18 },
      ];

  return (
    <Card className="border-primary/30 bg-secondary/20">
      <CardHeader className="border-b pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <CardTitle className="text-lg">AI Writing Evaluation</CardTitle>
              <Badge variant="outline" className="text-[10px] uppercase">
                {feedback.evaluator_mode === "rubric" ? "Instant Rubric Engine" : feedback.evaluator_mode}
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Official criteria breakdown and sentence-level revisions.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-xl border bg-background px-4 py-2 text-center">
              <p className="text-[10px] font-medium text-muted-foreground uppercase">
                {isIelts ? "Band Score" : "Score / 75"}
              </p>
              <p className="font-mono text-2xl font-bold text-primary">
                {isIelts ? feedback.overall_band.toFixed(1) : `${feedback.score_out_of_75}/75`}
              </p>
            </div>
            <Badge className="px-3 py-1 text-sm">{feedback.cefr_level}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {criteriaList.map((c) => (
            <div key={c.label} className="space-y-1.5 rounded-lg border bg-background p-3">
              <div className="flex items-center justify-between text-xs font-medium">
                <span>{c.label}</span>
                <span className="font-mono font-semibold">
                  {isIelts ? c.value.toFixed(1) : `${c.value}/${c.max}`}
                </span>
              </div>
              <Progress value={Math.min(100, Math.round((c.value / c.max) * 100))} />
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-background p-3.5">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success uppercase">
              <CheckCircle2 className="size-3.5" />
              Strengths
            </p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {feedback.strengths.map((s, i) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border bg-background p-3.5">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-destructive uppercase">
              <AlertCircle className="size-3.5" />
              Priority Improvements
            </p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {feedback.weaknesses.map((w, i) => (
                <li key={i}>• {w}</li>
              ))}
            </ul>
          </div>
        </div>

        {feedback.grammar_corrections.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Grammar & Vocabulary Corrections
            </p>
            <div className="space-y-2">
              {feedback.grammar_corrections.map((corr, idx) => (
                <div key={idx} className="rounded-lg border bg-background p-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-destructive/10 px-1.5 py-0.5 text-destructive line-through">
                      {corr.original}
                    </span>
                    <span className="text-muted-foreground">→</span>
                    <span className="rounded bg-success/10 px-1.5 py-0.5 font-medium text-success">
                      {corr.corrected}
                    </span>
                  </div>
                  <p className="mt-1.5 text-muted-foreground">{corr.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {feedback.improved_paragraph && (
          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowSample((v) => !v)}
            >
              {showSample
                ? "Hide Rewritten High-Scoring Paragraph"
                : isIelts
                  ? "Show Band 8.5 Rewritten Paragraph"
                  : "Show C1 Rewritten Paragraph"}
            </Button>
            {showSample && (
              <div className="rounded-xl border bg-background p-4 text-sm leading-relaxed text-foreground/90">
                {feedback.improved_paragraph}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
