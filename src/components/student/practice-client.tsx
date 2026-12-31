"use client";

import * as React from "react";
import { CheckCircle2, Filter, XCircle } from "lucide-react";
import { toast } from "sonner";
import { submitPracticeAnswerAction } from "@/app/practice/actions";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { MathText } from "@/components/math/math-text";
import { PassageText } from "@/components/math/passage-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WHY_LABEL, whyPrompt } from "@/lib/ai/why-prompt";
import type { OptionKey, SafeQuestion } from "@/lib/questions";
import { cn } from "@/lib/utils";

export type QuestionStatus = "unanswered" | "correct" | "missed";

export interface PracticeQuestionItem extends SafeQuestion {
  status: QuestionStatus;
}

export function PracticeClient({ initialQuestions }: { initialQuestions: PracticeQuestionItem[] }) {
  const [items, setItems] = React.useState(initialQuestions);
  const [sectionFilter, setSectionFilter] = React.useState<string>("all");
  const [domainFilter, setDomainFilter] = React.useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = React.useState<string>("all");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [activeId, setActiveId] = React.useState<string | null>(initialQuestions[0]?.id ?? null);

  const [selectedOpt, setSelectedOpt] = React.useState<OptionKey | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    isCorrect: boolean;
    correctOption: string;
    explanation: string;
  } | null>(null);
  const enteredAtRef = React.useRef<number>(Date.now());

  const domains = React.useMemo(() => {
    const set = new Set<string>();
    for (const q of items) {
      if (sectionFilter === "all" || q.section === sectionFilter) {
        set.add(q.domain);
      }
    }
    return Array.from(set).sort();
  }, [items, sectionFilter]);

  const filtered = React.useMemo(() => {
    return items.filter((q) => {
      if (sectionFilter !== "all" && q.section !== sectionFilter) return false;
      if (domainFilter !== "all" && q.domain !== domainFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      if (statusFilter !== "all" && q.status !== statusFilter) return false;
      return true;
    });
  }, [items, sectionFilter, domainFilter, difficultyFilter, statusFilter]);

  const activeQuestion =
    filtered.find((q) => q.id === activeId) ?? filtered[0] ?? null;

  function selectQuestion(id: string) {
    setActiveId(id);
    setSelectedOpt(null);
    setFeedback(null);
    enteredAtRef.current = Date.now();
  }

  async function handleCheck() {
    if (!activeQuestion || !selectedOpt || submitting) return;
    setSubmitting(true);
    try {
      const elapsed = Math.round((Date.now() - enteredAtRef.current) / 1000);
      const res = await submitPracticeAnswerAction({
        questionId: activeQuestion.id,
        selectedOption: selectedOpt,
        timeSpentSec: elapsed,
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
      setItems((prev) =>
        prev.map((q) =>
          q.id === activeQuestion.id
            ? { ...q, status: res.isCorrect ? "correct" : "missed" }
            : q,
        ),
      );
      if (res.isCorrect) {
        toast.success("Correct!");
      } else {
        toast.error("Added to your Mistake Bank for review.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Question Bank</h1>
        <p className="mt-1 text-muted-foreground">
          Filter SAT questions by section, domain, difficulty, and past status with instant feedback.
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="grid gap-3 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            value={sectionFilter}
            onValueChange={(v) => {
              setSectionFilter(v);
              setDomainFilter("all");
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Section" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sections</SelectItem>
              <SelectItem value="reading_writing">Reading & Writing</SelectItem>
              <SelectItem value="math">Math</SelectItem>
            </SelectContent>
          </Select>

          <Select value={domainFilter} onValueChange={setDomainFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Domain" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Domains</SelectItem>
              {domains.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Difficulties</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="unanswered">Unanswered</SelectItem>
              <SelectItem value="correct">Correct</SelectItem>
              <SelectItem value="missed">Missed</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center text-sm text-muted-foreground">
            <Filter className="size-6" />
            <p>No questions match these filters.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Question List */}
          <div className="space-y-2 lg:col-span-4">
            <p className="text-xs font-medium text-muted-foreground">
              {filtered.length} question(s)
            </p>
            <div className="max-h-[65vh] space-y-2 overflow-y-auto pr-1">
              {filtered.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => selectQuestion(q.id)}
                  className={cn(
                    "w-full rounded-xl border bg-card p-3 text-left transition-colors",
                    activeQuestion?.id === q.id
                      ? "border-primary bg-secondary/60"
                      : "hover:bg-muted/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold">Q{idx + 1}</span>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px] capitalize">
                        {q.difficulty}
                      </Badge>
                      {q.status === "correct" && (
                        <CheckCircle2 className="size-3.5 text-success" />
                      )}
                      {q.status === "missed" && (
                        <XCircle className="size-3.5 text-destructive" />
                      )}
                    </div>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium">{q.domain}</p>
                  <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                    <MathText text={q.question_text} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Question Workspace */}
          {activeQuestion && (
            <Card className="lg:col-span-8">
              <CardHeader className="border-b">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{activeQuestion.section === "math" ? "Math" : "Reading & Writing"}</Badge>
                    <Badge variant="outline">{activeQuestion.domain}</Badge>
                    {activeQuestion.skill && (
                      <Badge variant="secondary">{activeQuestion.skill}</Badge>
                    )}
                  </div>
                  <CardTitle className="font-mono text-xs uppercase text-muted-foreground">
                    {activeQuestion.difficulty}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-5 pt-6">
                {activeQuestion.passage && (
                  <div className="rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
                    <PassageText text={activeQuestion.passage} />
                  </div>
                )}

                <div className="text-base leading-relaxed font-medium">
                  <MathText text={activeQuestion.question_text} />
                </div>

                <div className="space-y-2.5">
                  {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                    const isSelected = selectedOpt === opt;
                    const isCorrect = feedback?.correctOption === opt;
                    const isWrongSelected = feedback && isSelected && !feedback.isCorrect;

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => setSelectedOpt(opt)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-xl border bg-background p-3.5 text-left transition-all",
                          !feedback && isSelected && "border-primary bg-secondary/70 ring-2 ring-primary/25",
                          feedback && isCorrect && "border-success bg-success/10",
                          isWrongSelected && "border-destructive bg-destructive/10",
                        )}
                      >
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold">
                          {opt}
                        </span>
                        <span className="flex-1 text-sm leading-relaxed">
                          <MathText text={activeQuestion.options_json[opt]} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!feedback ? (
                  <Button
                    type="button"
                    disabled={!selectedOpt || submitting}
                    onClick={handleCheck}
                  >
                    {submitting ? "Checking…" : "Check Answer"}
                  </Button>
                ) : (
                  <div className="space-y-3 rounded-xl border bg-muted/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold">
                        {feedback.isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-success">
                            <CheckCircle2 className="size-4" />
                            Correct!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-destructive">
                            <XCircle className="size-4" />
                            Incorrect — Correct option is {feedback.correctOption}
                          </span>
                        )}
                      </div>
                      <AskAiDrawer
                        examType="sat"
                        contextType="sat_question"
                        contextId={activeQuestion.id}
                        questionPreview={activeQuestion.question_text}
                        isMathOrDesmos={activeQuestion.section === "math"}
                        label={WHY_LABEL}
                        openingQuestion={whyPrompt(selectedOpt, feedback.isCorrect)}
                        selectedAnswer={selectedOpt}
                        buttonSize="xs"
                      />
                    </div>
                    <div className="text-sm leading-relaxed text-muted-foreground">
                      <MathText text={feedback.explanation} />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
