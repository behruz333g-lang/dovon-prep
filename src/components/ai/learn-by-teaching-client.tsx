"use client";

import * as React from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  GraduationCap,
  Mic,
  MicOff,
  Send,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import type { FeynmanMessage } from "@/app/api/ai/feynman/route";
import { TutorFailure } from "@/components/ai/tutor-answer";
import { MathText } from "@/components/math/math-text";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { FeynmanGradeReport } from "@/lib/ai/reports";
import { isUnlimited, type StudentAccessStatus } from "@/lib/access/types";
import type { ExamTrack } from "@/lib/questions";
import { cn } from "@/lib/utils";

const CONCEPT_DECKS: Record<ExamTrack, string[]> = {
  sat: [
    "Discriminant & No-Solution Linear/Quadratic Systems",
    "Semicolons, Colons & Independent Clause Boundaries",
    "Words in Context: Tone, Precision & Contrast Clues",
    "Exponential Growth vs. Linear Slope Interpretation",
    "Rhetorical Synthesis & Evidence Selection",
  ],
  ielts: [
    "True / False / Not Given vs. Yes / No / Not Given Traps",
    "Writing Task 1: Writing a High-Scoring Overview Without Numbers",
    "Listening Part 3: Spotting Polite Disagreement & Self-Corrections",
    "Writing Task 2: Hedging & Given-to-New Cohesion",
    "Speaking Part 2: 4-Box Narrative Structure",
  ],
};

export interface FeynmanSessionSummary {
  id: string;
  exam_type: string;
  topic_title: string;
  mastery_score: number | null;
  status: string;
  xp_awarded: number;
  created_at: string;
}

export function LearnByTeachingClient({
  initialExam,
  initialAccess,
  pastSessions,
  mistakeTopics,
}: {
  initialExam: ExamTrack;
  initialAccess: StudentAccessStatus;
  pastSessions: FeynmanSessionSummary[];
  mistakeTopics: { id: string; title: string }[];
}) {
  const [examType, setExamType] = React.useState<ExamTrack>(initialExam);
  const [topic, setTopic] = React.useState<string>(CONCEPT_DECKS[initialExam][0]);
  const [sourceQuestionId, setSourceQuestionId] = React.useState<string | null>(null);

  const [sessionId, setSessionId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<FeynmanMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [report, setReport] = React.useState<FeynmanGradeReport | null>(null);
  const [sessions, setSessions] = React.useState(pastSessions);
  const [remaining, setRemaining] = React.useState(initialAccess.ai_feynman_remaining);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);
  const [listeningMic, setListeningMic] = React.useState(false);
  /** The last request that failed, so Retry repeats exactly that step. */
  const [failure, setFailure] = React.useState<{
    error: string;
    retryable: boolean;
    action: "turn" | "grade";
  } | null>(null);

  React.useEffect(() => {
    setTopic(CONCEPT_DECKS[examType][0]);
    setSourceQuestionId(null);
    resetSession();
  }, [examType]);

  function resetSession() {
    setSessionId(null);
    setMessages([]);
    setReport(null);
    setInput("");
    setFailure(null);
  }

  function toggleMic() {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    if (!SpeechRec) {
      toast.error("Voice dictation is not supported in this browser.");
      return;
    }
    if (listeningMic) {
      setListeningMic(false);
      return;
    }
    const rec = new (SpeechRec as new () => {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
      onend: () => void;
      start: () => void;
    })();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const text = ev.results?.[0]?.[0]?.transcript ?? "";
      if (text) setInput((prev) => (prev ? `${prev} ${text}` : text));
    };
    rec.onend = () => setListeningMic(false);
    setListeningMic(true);
    rec.start();
  }

  async function handleSendTurn() {
    if (!input.trim() || loading) return;
    setLoading(true);
    setFailure(null);
    try {
      const res = await fetch("/api/ai/feynman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "turn",
          examType,
          topicTitle: topic,
          message: input.trim(),
          sessionId,
          sourceQuestionId,
        }),
      });
      const json = (await res.json()) as {
        sessionId?: string;
        messages?: FeynmanMessage[];
        remaining?: number;
        error?: string;
        reason?: string;
        upgradeRequired?: boolean;
      };
      if (!res.ok) {
        if (json.upgradeRequired) setUpgradeOpen(true);
        if (json.reason) setRemaining(0);
        setFailure({
          error: json.error ?? "Failed to send explanation.",
          retryable: res.status >= 500,
          action: "turn",
        });
        return;
      }
      setSessionId(json.sessionId ?? null);
      setMessages(json.messages ?? []);
      if (typeof json.remaining === "number") setRemaining(json.remaining);
      setInput("");
    } catch {
      setFailure({ error: "Network error. Check your connection.", retryable: true, action: "turn" });
    } finally {
      setLoading(false);
    }
  }

  async function handleGrade() {
    if (messages.length === 0 || loading) return;
    setLoading(true);
    setFailure(null);
    try {
      const res = await fetch("/api/ai/feynman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "grade",
          examType,
          topicTitle: topic,
          sessionId,
          sourceQuestionId,
        }),
      });
      const json = (await res.json()) as {
        report?: FeynmanGradeReport;
        xpAwarded?: number;
        remaining?: number;
        error?: string;
        reason?: string;
        upgradeRequired?: boolean;
      };
      if (!res.ok || !json.report) {
        if (json.upgradeRequired) setUpgradeOpen(true);
        if (json.reason) setRemaining(0);
        setFailure({
          error: json.error ?? "Could not grade session.",
          retryable: res.status >= 500,
          action: "grade",
        });
        return;
      }
      setReport(json.report);
      if (typeof json.remaining === "number") setRemaining(json.remaining);
      if ((json.xpAwarded ?? 0) > 0) {
        toast.success(`Mastery ${json.report.mastery_score}%! +${json.xpAwarded} XP earned!`);
      }
      setSessions((prev) => [
        {
          id: sessionId ?? crypto.randomUUID(),
          exam_type: examType,
          topic_title: topic,
          mastery_score: json.report!.mastery_score,
          status: "completed",
          xp_awarded: json.xpAwarded ?? 0,
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);
    } catch {
      setFailure({ error: "Network error. Check your connection.", retryable: true, action: "grade" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Feynman Technique AI Studio
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Learn by Teaching</h1>
          <p className="mt-1 text-muted-foreground">
            Explain a concept in your own words to Alex, your curious study partner. Teach clearly to hit 70%+ mastery and earn +30 XP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={remaining > 0 ? "secondary" : "destructive"} className="gap-1 px-3 py-1.5">
            <Sparkles className="size-3.5" />
            <span>{isUnlimited(remaining) ? "Unlimited turns" : `${remaining} turns left today`}</span>
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Concept Selector */}
        <div className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:col-span-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">1. Choose Topic to Teach</CardTitle>
              <div className="flex gap-1.5 pt-2">
                {(["sat", "ielts"] as ExamTrack[]).map((ex) => (
                  <Button
                    key={ex}
                    type="button"
                    size="xs"
                    variant={examType === ex ? "default" : "outline"}
                    onClick={() => setExamType(ex)}
                    className="uppercase"
                  >
                    {ex}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {CONCEPT_DECKS[examType].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setTopic(c);
                    setSourceQuestionId(null);
                    resetSession();
                  }}
                  className={cn(
                    "w-full rounded-lg border p-2.5 text-left text-xs transition",
                    topic === c ? "border-primary bg-primary/5 font-semibold" : "hover:bg-muted/50",
                  )}
                >
                  {c}
                </button>
              ))}

              {mistakeTopics.length > 0 && (
                <div className="pt-3">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase text-muted-foreground">
                    From Your Mistake Bank
                  </p>
                  {mistakeTopics.slice(0, 3).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setTopic(m.title);
                        setSourceQuestionId(m.id);
                        resetSession();
                      }}
                      className={cn(
                        "mb-1.5 w-full rounded-lg border p-2 text-left text-xs transition",
                        topic === m.title ? "border-primary bg-primary/5 font-semibold" : "hover:bg-muted/50",
                      )}
                    >
                      {m.title}
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {sessions.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Past Teaching Sessions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {sessions.slice(0, 5).map((s) => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg border p-2 text-xs">
                    <span className="line-clamp-1 flex-1 pr-2">{s.topic_title}</span>
                    <Badge variant="secondary" className="font-mono">
                      {s.mastery_score !== null ? `${s.mastery_score}%` : "In Progress"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Interactive Roleplay & Grading */}
        <div className="space-y-4 lg:col-span-8">
          <Card>
            <CardHeader className="border-b pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="size-5 text-[#0B1B34]" />
                  <div>
                    <CardTitle className="text-base">{topic}</CardTitle>
                    <CardDescription className="text-xs">
                      Alex, your Curious Study Partner, is listening. Explain it simply!
                    </CardDescription>
                  </div>
                </div>
                {messages.length > 0 && !report && (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={loading}
                    onClick={() => void handleGrade()}
                    className="gap-1.5"
                  >
                    <Award className="size-4" />
                    Finish &amp; Grade My Teaching
                  </Button>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              <div className="max-h-[42vh] space-y-3 overflow-y-auto pr-1">
                <div className="flex gap-2.5 rounded-xl border bg-muted/40 p-3 text-sm">
                  <Bot className="mt-0.5 size-4 shrink-0 text-[#8F7448]" />
                  <p>
                    {`Hi! I'm Alex. Can you explain "${topic}" to me in simple words like I'm learning it for the first time?`}
                  </p>
                </div>

                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-xl p-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "ml-8 bg-primary text-primary-foreground"
                        : "mr-8 border bg-muted/40",
                    )}
                  >
                    <MathText text={m.content} />
                  </div>
                ))}
              </div>

              <TutorFailure
                failure={failure}
                onRetry={() =>
                  void (failure?.action === "grade" ? handleGrade() : handleSendTurn())
                }
              />

              {!report ? (
                <div className="space-y-2">
                  <Textarea
                    rows={4}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your explanation in simple words, or use the mic..."
                  />
                  <div className="flex items-center justify-between gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={listeningMic ? "destructive" : "outline"}
                      onClick={toggleMic}
                      className="gap-1.5"
                    >
                      {listeningMic ? <MicOff className="size-4" /> : <Mic className="size-4" />}
                      <span>{listeningMic ? "Stop Mic" : "Dictate"}</span>
                    </Button>
                    <Button
                      type="button"
                      disabled={!input.trim() || loading}
                      onClick={() => void handleSendTurn()}
                      className="gap-1.5"
                    >
                      <Send className="size-4" />
                      <span>{loading ? "Thinking..." : "Teach Alex"}</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-lg font-semibold">
                      <Award className="size-5 text-emerald-600" />
                      Teaching Mastery Report
                    </h3>
                    <Badge className="bg-emerald-600 font-mono text-sm text-white">
                      {report.mastery_score}% Mastery
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border bg-background p-3">
                      <p className="text-muted-foreground">Clarity</p>
                      <p className="mt-0.5 font-mono text-lg font-bold">{report.clarity_score}%</p>
                    </div>
                    <div className="rounded-lg border bg-background p-3">
                      <p className="text-muted-foreground">Accuracy</p>
                      <p className="mt-0.5 font-mono text-lg font-bold">{report.accuracy_score}%</p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 text-xs">
                    <div className="space-y-1.5 rounded-lg border bg-background p-3">
                      <p className="flex items-center gap-1 font-semibold text-emerald-600">
                        <CheckCircle2 className="size-3.5" /> Explained Brilliantly
                      </p>
                      <ul className="space-y-1 text-muted-foreground">
                        {report.strengths.map((s, i) => (
                          <li key={i}>• <MathText text={s} /></li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1.5 rounded-lg border bg-background p-3">
                      <p className="flex items-center gap-1 font-semibold text-amber-600">
                        <AlertCircle className="size-3.5" /> Knowledge Gaps Caught
                      </p>
                      <ul className="space-y-1 text-muted-foreground">
                        {report.gaps.map((g, i) => (
                          <li key={i}>• <MathText text={g} /></li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="text-sm leading-relaxed text-muted-foreground">
                    <MathText text={report.summary} />
                  </div>

                  {report.lessons.length > 0 && (
                    <div className="space-y-2 rounded-lg border bg-background p-3 text-xs">
                      <p className="font-semibold">Close these gaps in a lesson</p>
                      <div className="flex flex-wrap gap-2">
                        {report.lessons.map((lesson) => (
                          <Button key={lesson.href} asChild size="sm" variant="secondary" className="gap-1.5">
                            <Link href={lesson.href}>
                              <BookOpen className="size-3.5" /> {lesson.title}
                            </Link>
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button type="button" variant="outline" onClick={resetSession}>
                    Teach Another Concept
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </div>
  );
}
