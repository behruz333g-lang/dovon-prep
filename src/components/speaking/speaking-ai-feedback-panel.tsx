"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Mic, Sparkles, Volume2 } from "lucide-react";
import type { AiSpeakingFeedback } from "@/app/api/ai/evaluate-speaking/route";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function SpeakingAiFeedbackPanel({ feedback }: { feedback: AiSpeakingFeedback }) {
  const [showSample, setShowSample] = React.useState(false);

  const isIelts = feedback.exam_type === "ielts";
  const criteriaList = isIelts
    ? [
        { label: "Fluency & Coherence", value: feedback.criteria.fluency_coherence, max: 9 },
        { label: "Lexical Resource", value: feedback.criteria.lexical_resource, max: 9 },
        { label: "Grammatical Range & Accuracy", value: feedback.criteria.grammatical_range, max: 9 },
        { label: "Pronunciation", value: feedback.criteria.pronunciation, max: 9 },
      ]
    : [
        { label: "Fluency & Coherence", value: feedback.criteria.fluency, max: 19 },
        { label: "Vocabulary Range", value: feedback.criteria.vocabulary, max: 19 },
        { label: "Grammar Accuracy", value: feedback.criteria.grammar, max: 19 },
        { label: "Pronunciation", value: feedback.criteria.pronunciation, max: 18 },
      ];

  return (
    <Card className="border-primary/30 bg-secondary/20">
      <CardHeader className="border-b pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <CardTitle className="text-lg">AI Speaking Evaluation</CardTitle>
              <Badge variant="outline" className="text-[10px] uppercase">
                {feedback.evaluator_mode === "gemini" ? "Gemini 2.5 Flash Audio" : "Rubric Engine"}
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Spoken fluency, pronunciation, lexical variety, and transcript analysis.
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

        {feedback.transcript && (
          <div className="rounded-xl border bg-background p-3.5">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase text-muted-foreground">
              <Mic className="size-3.5" />
              Auto-Transcript
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">{feedback.transcript}</p>
          </div>
        )}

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
              Improvements
            </p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {feedback.weaknesses.map((w, i) => (
                <li key={i}>• {w}</li>
              ))}
            </ul>
          </div>
        </div>

        {feedback.pronunciation_tips.length > 0 && (
          <div className="rounded-xl border bg-background p-3.5">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase text-primary">
              <Volume2 className="size-3.5" />
              Pronunciation &amp; Delivery Tips
            </p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {feedback.pronunciation_tips.map((tip, i) => (
                <li key={i}>• {tip}</li>
              ))}
            </ul>
          </div>
        )}

        {feedback.improved_response && (
          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowSample((v) => !v)}
            >
              {showSample
                ? "Hide Model Response"
                : isIelts
                  ? "Show Band 8.5 Model Response"
                  : "Show C1 Model Response"}
            </Button>
            {showSample && (
              <div className="rounded-xl border bg-background p-4 text-sm leading-relaxed text-foreground/90">
                {feedback.improved_response}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
