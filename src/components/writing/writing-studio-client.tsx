"use client";

import * as React from "react";
import { Clock, Eye, EyeOff, FileCheck2, Send, Sparkles } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { submitWritingEssayAction } from "@/app/actions/multi-exam";
import type { AiWritingFeedback } from "@/lib/ai/reports";
import { TutorFailure } from "@/components/ai/tutor-answer";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AiFeedbackPanel } from "@/components/writing/ai-feedback-panel";
import { IdeaBank } from "@/components/writing/idea-bank";
import { DEFAULT_FREE_ACCESS, formatQuota, type StudentAccessStatus } from "@/lib/access/types";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";
import type { Json, Tables } from "@/types/database";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format-date";

const RUBRIC_ITEMS = [
  "Clear overview / thesis answering all parts of the prompt",
  "Logical paragraphing with cohesive linking devices",
  "Precise academic collocations without repetition",
  "Mix of complex sentences and error-free clauses",
];

interface VisualChartData {
  chartType?: "bar" | "line";
  title?: string;
  unit?: string;
  series?: string[];
  data?: Record<string, string | number>[];
}

export function WritingStudioClient({
  examType,
  prompts,
  initialSubmissions,
  initialAccess = DEFAULT_FREE_ACCESS,
  assignmentId = null,
}: {
  examType: "ielts";
  prompts: Tables<"writing_prompts">[];
  initialSubmissions: Tables<"writing_submissions">[];
  initialAccess?: StudentAccessStatus;
  assignmentId?: string | null;
}) {
  const { t } = useI18n();
  const [activePromptId, setActivePromptId] = React.useState(prompts[0]?.id ?? "");
  const activePrompt = prompts.find((p) => p.id === activePromptId) ?? prompts[0] ?? null;

  const [essayText, setEssayText] = React.useState("");
  const [secondsElapsed, setSecondsElapsed] = React.useState(0);
  const [timerRunning, setTimerRunning] = React.useState(true);
  const [showSample, setShowSample] = React.useState(false);
  const [checkedRubric, setCheckedRubric] = React.useState<Set<string>>(new Set());

  const [submitting, setSubmitting] = React.useState(false);
  const [evaluating, setEvaluating] = React.useState(false);
  const [submissions, setSubmissions] = React.useState(initialSubmissions);
  const [lastSubmissionId, setLastSubmissionId] = React.useState<string | null>(null);
  const [activeFeedback, setActiveFeedback] = React.useState<AiWritingFeedback | null>(null);
  const [aiRemaining, setAiRemaining] = React.useState(initialAccess.ai_writing_remaining);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);
  const [failure, setFailure] = React.useState<{ error: string; retryable: boolean } | null>(null);

  React.useEffect(() => {
    if (!timerRunning) return;
    const timer = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [timerRunning]);

  React.useEffect(() => {
    setEssayText("");
    setSecondsElapsed(0);
    setShowSample(false);
    setLastSubmissionId(null);
    setActiveFeedback(null);
    setFailure(null);
    setCheckedRubric(new Set());
  }, [activePrompt?.id]);

  const wordCount = React.useMemo(
    () => essayText.trim().split(/\s+/).filter(Boolean).length,
    [essayText],
  );

  async function handleSubmitAndReturnId(): Promise<string | null> {
    if (!activePrompt) return null;
    if (essayText.trim().length < 20) {
      toast.error("Write at least a couple of sentences before submitting.");
      return null;
    }
    setSubmitting(true);
    const res = await submitWritingEssayAction({
      promptId: activePrompt.id,
      examType,
      essayText,
      timeSpentSec: secondsElapsed,
      assignmentId,
    });
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error);
      return null;
    }

    setLastSubmissionId(res.submissionId);
    const createdRow: Tables<"writing_submissions"> = {
      id: res.submissionId,
      user_id: "",
      prompt_id: activePrompt.id,
      assignment_id: assignmentId,
      multi_exam_attempt_id: null,
      essay_text: essayText.trim(),
      word_count: res.wordCount,
      time_spent_sec: secondsElapsed,
      ai_score: null,
      ai_cefr_level: null,
      ai_feedback_json: null,
      teacher_score: null,
      teacher_feedback: null,
      rubric_scores_json: null,
      status: "submitted",
      created_at: new Date().toISOString(),
    };
    setSubmissions((prev) => [createdRow, ...prev]);
    toast.success("Essay submitted! You can run AI Evaluation anytime.");
    return res.submissionId;
  }

  async function handleAiEvaluate() {
    let subId = lastSubmissionId;
    if (!subId) {
      subId = await handleSubmitAndReturnId();
    }
    if (!subId) return;

    setEvaluating(true);
    setFailure(null);
    try {
      const response = await fetch("/api/ai/evaluate-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: subId }),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        feedback?: AiWritingFeedback;
        error?: string;
        remaining?: number;
        upgradeRequired?: boolean;
      };
      if (!response.ok || !json.feedback) {
        if (response.status === 429) {
          setAiRemaining(0);
          if (json.upgradeRequired) {
            toast.error(t.portal.monetization.aiUpgradeRequired);
            setUpgradeOpen(true);
            return;
          }
          toast.error(t.portal.monetization.aiDailyLimitReached);
          return;
        }
        setFailure({
          error: json.error ?? "The evaluation failed.",
          retryable: response.status >= 500,
        });
        return;
      }
      if (typeof json.remaining === "number") {
        setAiRemaining(json.remaining);
      }
      setActiveFeedback(json.feedback);
      setSubmissions((prev) =>
        prev.map((s) =>
          s.id === subId
            ? {
                ...s,
                status: "ai_graded",
                ai_score: json.feedback!.overall_band,
                ai_feedback_json: json.feedback as unknown as Json,
              }
            : s,
        ),
      );
      toast.success("AI Evaluation complete!");
    } catch {
      setFailure({ error: "Network error. Check your connection.", retryable: true });
    } finally {
      setEvaluating(false);
    }
  }

  const mm = String(Math.floor(secondsElapsed / 60)).padStart(2, "0");
  const ss = String(secondsElapsed % 60).padStart(2, "0");
  const visual = activePrompt?.visual_data_json as VisualChartData | null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            IELTS Writing Studio
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Writing Practice & AI Grader</h1>
          <p className="mt-1 text-muted-foreground">
            Draft essays with live word count, timer, rubric checklist, instant AI evaluation, and model answers.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={aiRemaining > 0 ? "secondary" : "destructive"} className="gap-1 px-3 py-1.5">
            <Sparkles className="size-3.5" />
            <span>
              {initialAccess.has_full_access
                ? format(t.portal.monetization.aiQuotaToday, {
                    quota: formatQuota(aiRemaining, initialAccess.ai_writing_limit),
                  })
                : format(t.portal.monetization.aiQuotaTrial, {
                    quota: formatQuota(aiRemaining, initialAccess.ai_writing_limit),
                  })}
            </span>
          </Badge>
          <div className="flex items-center gap-2 rounded-xl border bg-card px-3 py-2 text-sm">
            <Clock className="size-4 text-primary" />
            <span className="font-mono font-semibold">
              {mm}:{ss}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => setTimerRunning((v) => !v)}
            >
              {timerRunning ? "Pause" : "Resume"}
            </Button>
          </div>
        </div>
      </div>

      {prompts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No writing prompts available yet.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="max-w-xl space-y-1.5">
            <Label htmlFor="writing-topic">Topic ({prompts.length})</Label>
            <Select value={activePrompt?.id ?? ""} onValueChange={setActivePromptId}>
              <SelectTrigger id="writing-topic">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[...new Set(prompts.map((p) => p.task_type))].map((task) => (
                  <SelectGroup key={task}>
                    <SelectLabel>{task.toUpperCase().replace(/_/g, " ")}</SelectLabel>
                    {prompts
                      .filter((p) => p.task_type === task)
                      .map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.title}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>
          </div>

          {activePrompt && (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* Left: Prompt, Chart & Checklist */}
              <div className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:col-span-5">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="secondary">
                        {activePrompt.task_type.toUpperCase().replace(/_/g, " ")}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        Min {activePrompt.min_words} words
                      </span>
                    </div>
                    <CardTitle className="mt-2 text-lg">{activePrompt.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed whitespace-pre-line">
                      {activePrompt.prompt_text}
                    </p>

                    {visual?.data && visual.data.length > 0 && (
                      <div className="rounded-xl border bg-background p-3">
                        {visual.title && (
                          <p className="mb-2 text-xs font-semibold text-muted-foreground">
                            {visual.title}
                          </p>
                        )}
                        <div className="h-[220px] w-full min-w-0">
                          <ResponsiveContainer width="100%" height="100%">
                            {visual.chartType === "line" ? (
                              <LineChart data={visual.data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis interval={0} dataKey="name" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                {(visual.series ?? ["value"]).map((key, i) => (
                                  <Line
                                    key={key}
                                    type="monotone"
                                    dataKey={key}
                                    stroke={i === 0 ? "#0B1B34" : "#8F7448"}
                                    strokeWidth={2}
                                  />
                                ))}
                              </LineChart>
                            ) : (
                              <BarChart data={visual.data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis interval={0} dataKey="name" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                {(visual.series ?? ["value"]).map((key, i) => (
                                  <Bar
                                    key={key}
                                    dataKey={key}
                                    fill={i === 0 ? "#0B1B34" : "#8F7448"}
                                    radius={[4, 4, 0, 0]}
                                  />
                                ))}
                              </BarChart>
                            )}
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2 rounded-xl border bg-muted/40 p-3.5">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Scoring Checklist
                      </p>
                      {RUBRIC_ITEMS.map((item) => (
                        <label key={item} className="flex cursor-pointer items-start gap-2 text-xs">
                          <Checkbox
                            checked={checkedRubric.has(item)}
                            onCheckedChange={() =>
                              setCheckedRubric((prev) => {
                                const next = new Set(prev);
                                if (next.has(item)) next.delete(item);
                                else next.add(item);
                                return next;
                              })
                            }
                            className="mt-0.5"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSample((v) => !v)}
                      className="w-full gap-1.5"
                    >
                      {showSample ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      <span>
                        {showSample
                          ? "Hide Model Answer"
                          : "View Band 8.5–9.0 Model Answer"}
                      </span>
                    </Button>

                    {showSample && (
                      <div className="rounded-xl border bg-background p-3.5 text-xs leading-relaxed whitespace-pre-line">
                        {activePrompt.sample_answer}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Right: Essay Editor & AI Evaluation */}
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg">Your Response</CardTitle>
                        <CardDescription>
                          Aim for at least {activePrompt.min_words} words.
                        </CardDescription>
                      </div>
                      <Badge
                        variant={wordCount >= activePrompt.min_words ? "default" : "secondary"}
                        className={cn(
                          "font-mono",
                          wordCount >= activePrompt.min_words && "bg-success text-white",
                        )}
                      >
                        {wordCount} / {activePrompt.min_words} words
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      rows={13}
                      value={essayText}
                      onChange={(e) => {
                        setEssayText(e.target.value);
                        setLastSubmissionId(null);
                      }}
                      placeholder="Write your essay here..."
                      className="text-sm leading-relaxed"
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        disabled={submitting || evaluating}
                        onClick={() => void handleSubmitAndReturnId()}
                        className="gap-1.5"
                      >
                        <Send className="size-4" />
                        <span>{submitting ? "Submitting..." : "Submit to Teacher / History"}</span>
                      </Button>
                      <Button
                        type="button"
                        disabled={submitting || evaluating}
                        onClick={() => void handleAiEvaluate()}
                        className="gap-1.5"
                      >
                        <Sparkles className="size-4" />
                        <span>{evaluating ? "Evaluating Essay..." : "Instant AI Evaluation"}</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {!assignmentId && <IdeaBank key={activePrompt.id} promptId={activePrompt.id} />}
                <TutorFailure failure={failure} onRetry={() => void handleAiEvaluate()} />
                {activeFeedback && <AiFeedbackPanel feedback={activeFeedback} />}

                {submissions.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <FileCheck2 className="size-4 text-primary" />
                        <span>Recent Submissions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {submissions.slice(0, 5).map((sub) => (
                        <div
                          key={sub.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background p-3 text-xs"
                        >
                          <div>
                            <p className="font-medium">
                              {sub.word_count} words ·{" "}
                              {formatDate(sub.created_at)}
                            </p>
                            {sub.teacher_feedback && (
                              <p className="mt-1 text-muted-foreground">
                                Teacher note: {sub.teacher_feedback}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {sub.ai_score !== null && (
                              <Badge variant="secondary">
                                AI: {sub.ai_score}
                              </Badge>
                            )}
                            {sub.teacher_score !== null && (
                              <Badge className="bg-success text-white">
                                Teacher: {sub.teacher_score}
                              </Badge>
                            )}
                            <Badge variant="outline" className="capitalize">
                              {sub.status.replace("_", " ")}
                            </Badge>
                            {sub.ai_feedback_json && (
                              <Button
                                type="button"
                                size="xs"
                                variant="ghost"
                                onClick={() =>
                                  setActiveFeedback(
                                    sub.ai_feedback_json as unknown as AiWritingFeedback,
                                  )
                                }
                              >
                                View Report
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}
        </>
      )}
      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </div>
  );
}
