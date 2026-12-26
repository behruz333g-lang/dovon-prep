"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Mic, PenTool, Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { AiSpeakingFeedback } from "@/app/api/ai/evaluate-speaking/route";
import type { AiWritingFeedback } from "@/app/api/ai/evaluate-writing/route";
import {
  gradeSpeakingAttemptAction,
  gradeWritingSubmissionAction,
} from "@/app/teacher/actions";
import { SpeakingAiFeedbackPanel } from "@/components/speaking/speaking-ai-feedback-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { AiFeedbackPanel } from "@/components/writing/ai-feedback-panel";

export interface TeacherWritingGradeItem {
  id: string;
  studentName: string;
  studentUsername: string | null;
  examType: "ielts" | "multilevel";
  promptTitle: string;
  taskType: string;
  essayText: string;
  wordCount: number;
  aiScore: number | null;
  aiCefr: string | null;
  aiFeedback: AiWritingFeedback | null;
  teacherScore: number | null;
  teacherFeedback: string | null;
  status: string;
  createdAt: string;
}

export interface TeacherSpeakingGradeItem {
  id: string;
  studentName: string;
  studentUsername: string | null;
  examType: "ielts" | "multilevel";
  partLabel: string;
  topic: string;
  notes: string;
  signedAudioUrl: string | null;
  selfScore: number | null;
  aiScore: number | null;
  aiCefr: string | null;
  aiFeedback: AiSpeakingFeedback | null;
  teacherScore: number | null;
  teacherFeedback: string | null;
  status: string;
  createdAt: string;
}

export function GradingQueueClient({
  writings,
  speakings,
}: {
  writings: TeacherWritingGradeItem[];
  speakings: TeacherSpeakingGradeItem[];
}) {
  const router = useRouter();
  const [scores, setScores] = React.useState<Record<string, string>>({});
  const [feedbacks, setFeedbacks] = React.useState<Record<string, string>>({});
  const [savingId, setSavingId] = React.useState<string | null>(null);
  const [aiLoadingId, setAiLoadingId] = React.useState<string | null>(null);

  async function handleRunAi(id: string) {
    setAiLoadingId(id);
    try {
      const res = await fetch("/api/ai/evaluate-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: id }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        toast.error(json.error || "AI evaluation failed.");
        return;
      }
      toast.success("AI pre-evaluation ready!");
      router.refresh();
    } finally {
      setAiLoadingId(null);
    }
  }

  async function handleRunSpeakingAi(id: string) {
    setAiLoadingId(id);
    try {
      const res = await fetch("/api/ai/evaluate-speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId: id }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        toast.error(json.error || "AI speaking evaluation failed.");
        return;
      }
      toast.success("AI speaking pre-evaluation ready!");
      router.refresh();
    } finally {
      setAiLoadingId(null);
    }
  }

  async function handleSaveWritingGrade(item: TeacherWritingGradeItem) {
    const raw = scores[item.id] ?? (item.teacherScore ?? item.aiScore ?? "").toString();
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      toast.error("Enter a valid numeric score.");
      return;
    }
    setSavingId(item.id);
    const res = await gradeWritingSubmissionAction({
      submissionId: item.id,
      teacherScore: num,
      teacherFeedback: feedbacks[item.id] ?? item.teacherFeedback ?? "",
      rubricScores: {},
    });
    setSavingId(null);
    if (!res.ok) {
      toast.error(res.error || "Failed to save grade");
      return;
    }
    toast.success("Writing grade saved!");
    router.refresh();
  }

  async function handleSaveSpeakingGrade(item: TeacherSpeakingGradeItem) {
    const raw =
      scores[item.id] ?? (item.teacherScore ?? item.aiScore ?? item.selfScore ?? "").toString();
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      toast.error("Enter a valid numeric score.");
      return;
    }
    setSavingId(item.id);
    const res = await gradeSpeakingAttemptAction({
      attemptId: item.id,
      teacherScore: num,
      teacherFeedback: feedbacks[item.id] ?? item.teacherFeedback ?? "",
    });
    setSavingId(null);
    if (!res.ok) {
      toast.error(res.error || "Failed to save speaking grade");
      return;
    }
    toast.success("Speaking grade saved!");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Writing & Speaking Grading Queue</h1>
        <p className="mt-1 text-muted-foreground">
          Review student essays alongside AI pre-evaluations and listen to speaking recordings.
        </p>
      </div>

      <Tabs defaultValue="writing">
        <TabsList>
          <TabsTrigger value="writing" className="gap-1.5">
            <PenTool className="size-4" />
            <span>Writing ({writings.length})</span>
          </TabsTrigger>
          <TabsTrigger value="speaking" className="gap-1.5">
            <Mic className="size-4" />
            <span>Speaking ({speakings.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="writing" className="mt-6 space-y-4">
          {writings.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                No student writing submissions from your classes yet.
              </CardContent>
            </Card>
          ) : (
            writings.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className="uppercase">{item.examType}</Badge>
                        <CardTitle className="text-lg">
                          {item.studentName} — {item.promptTitle}
                        </CardTitle>
                      </div>
                      <CardDescription className="mt-1">
                        {item.taskType.toUpperCase()} · {item.wordCount} words ·{" "}
                        {new Date(item.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.aiScore !== null && (
                        <Badge variant="secondary">
                          AI: {item.aiScore} ({item.aiCefr})
                        </Badge>
                      )}
                      {item.status === "teacher_graded" ? (
                        <Badge className="gap-1 bg-success text-white">
                          <CheckCircle2 className="size-3" /> Graded: {item.teacherScore}
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={aiLoadingId === item.id}
                          onClick={() => void handleRunAi(item.id)}
                          className="gap-1.5"
                        >
                          <Sparkles className="size-3.5" />
                          <span>{aiLoadingId === item.id ? "Running AI..." : "Run AI Pre-Check"}</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border bg-muted/30 p-4 text-sm leading-relaxed whitespace-pre-line">
                    {item.essayText}
                  </div>

                  {item.aiFeedback && <AiFeedbackPanel feedback={item.aiFeedback} />}

                  <div className="grid gap-4 rounded-xl border bg-card p-4 sm:grid-cols-12">
                    <div className="space-y-1.5 sm:col-span-3">
                      <Label>
                        Teacher Score ({item.examType === "ielts" ? "Band 1.0–9.0" : "0–75"})
                      </Label>
                      <Input
                        type="number"
                        step={item.examType === "ielts" ? 0.5 : 1}
                        min={item.examType === "ielts" ? 1 : 0}
                        max={item.examType === "ielts" ? 9 : 75}
                        value={scores[item.id] ?? (item.teacherScore ?? item.aiScore ?? "").toString()}
                        onChange={(e) => setScores((p) => ({ ...p, [item.id]: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-7">
                      <Label>Written Feedback</Label>
                      <Textarea
                        rows={2}
                        placeholder="Actionable comments for your student..."
                        value={feedbacks[item.id] ?? item.teacherFeedback ?? ""}
                        onChange={(e) => setFeedbacks((p) => ({ ...p, [item.id]: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-end sm:col-span-2">
                      <Button
                        className="w-full"
                        disabled={savingId === item.id}
                        onClick={() => void handleSaveWritingGrade(item)}
                      >
                        {savingId === item.id ? "Saving..." : "Save Grade"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="speaking" className="mt-6 space-y-4">
          {speakings.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                No speaking recordings from your classes yet.
              </CardContent>
            </Card>
          ) : (
            speakings.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className="uppercase">{item.examType}</Badge>
                        <CardTitle className="text-lg">
                          {item.studentName} — {item.partLabel}: {item.topic}
                        </CardTitle>
                      </div>
                      <CardDescription className="mt-1">
                        {new Date(item.createdAt).toLocaleString()}
                        {item.selfScore !== null ? ` · Self-estimate: ${item.selfScore}` : ""}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.aiScore !== null && (
                        <Badge variant="secondary">
                          AI: {item.aiScore} ({item.aiCefr})
                        </Badge>
                      )}
                      {item.status === "teacher_graded" && item.teacherScore !== null ? (
                        <Badge className="gap-1 bg-success text-white">
                          <CheckCircle2 className="size-3" /> Teacher Score: {item.teacherScore}
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={aiLoadingId === item.id}
                          onClick={() => void handleRunSpeakingAi(item.id)}
                          className="gap-1.5"
                        >
                          <Sparkles className="size-3.5" />
                          <span>
                            {aiLoadingId === item.id ? "Running AI..." : "Run AI Pre-Check"}
                          </span>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {item.signedAudioUrl ? (
                    <audio controls className="w-full" src={item.signedAudioUrl} />
                  ) : (
                    <p className="text-xs text-muted-foreground">No audio file uploaded (notes only).</p>
                  )}
                  {item.notes && (
                    <div className="rounded-lg border bg-muted/30 p-3 text-sm">
                      <p className="mb-1 text-xs font-semibold text-muted-foreground">Student Notes</p>
                      <p>{item.notes}</p>
                    </div>
                  )}
                  {item.aiFeedback && <SpeakingAiFeedbackPanel feedback={item.aiFeedback} />}
                  <div className="grid gap-4 rounded-xl border bg-card p-4 sm:grid-cols-12">
                    <div className="space-y-1.5 sm:col-span-3">
                      <Label>
                        Teacher Score ({item.examType === "ielts" ? "Band 1.0–9.0" : "0–75"})
                      </Label>
                      <Input
                        type="number"
                        step={item.examType === "ielts" ? 0.5 : 1}
                        min={item.examType === "ielts" ? 1 : 0}
                        max={item.examType === "ielts" ? 9 : 75}
                        value={
                          scores[item.id] ??
                          (item.teacherScore ?? item.aiScore ?? item.selfScore ?? "").toString()
                        }
                        onChange={(e) => setScores((p) => ({ ...p, [item.id]: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-7">
                      <Label>Feedback</Label>
                      <Textarea
                        rows={2}
                        placeholder="Fluency, pronunciation, and lexical suggestions..."
                        value={feedbacks[item.id] ?? item.teacherFeedback ?? ""}
                        onChange={(e) => setFeedbacks((p) => ({ ...p, [item.id]: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-end sm:col-span-2">
                      <Button
                        className="w-full"
                        disabled={savingId === item.id}
                        onClick={() => void handleSaveSpeakingGrade(item)}
                      >
                        {savingId === item.id ? "Saving..." : "Save Grade"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
