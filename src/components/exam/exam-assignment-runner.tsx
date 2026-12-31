"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Headphones, Send } from "lucide-react";
import { toast } from "sonner";
import { submitExamAssignmentAnswersAction } from "@/app/actions/multi-exam";
import { ExamAudioPlayer } from "@/components/exam/exam-audio-player";
import { SubmitBlanksDialog } from "@/components/exam/submit-blanks-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { speakEnglish } from "@/lib/audio/tts-voice";
import {
  clearHomeworkDraft,
  loadHomeworkDraft,
  saveHomeworkDraft,
} from "@/lib/exam/homework-draft";
import type { SafeExamQuestion } from "@/lib/questions";
import { cn } from "@/lib/utils";

export function ExamAssignmentRunner({
  assignmentId,
  examType,
  title,
  instructions,
  questions,
}: {
  assignmentId: string;
  examType: "ielts";
  title: string;
  instructions: string;
  questions: SafeExamQuestion[];
}) {
  const router = useRouter();
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);

  const [blanksOpen, setBlanksOpen] = React.useState(false);
  const blanks = questions.filter((q) => !(answers[q.id] ?? "").trim()).length;

  React.useEffect(() => {
    setAnswers(loadHomeworkDraft(assignmentId));
  }, [assignmentId]);

  React.useEffect(() => {
    if (Object.keys(answers).length > 0) saveHomeworkDraft(assignmentId, answers);
  }, [assignmentId, answers]);

  async function handleSubmit(blanksAccepted = false) {
    if (!blanksAccepted && blanks > 0) {
      setBlanksOpen(true);
      return;
    }
    setSubmitting(true);
    const res = await submitExamAssignmentAnswersAction({
      assignmentId,
      answers: questions.map((q) => ({
        examQuestionId: q.id,
        submittedAnswer: answers[q.id] ?? "",
        timeSpentSec: 30,
      })),
    }).catch(() => ({
      ok: false,
      error: "Connection problem. Your answers are still here; please try again.",
    }));
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error || "Could not submit assignment");
      return;
    }
    clearHomeworkDraft(assignmentId);
    toast.success("Assignment submitted!");
    router.push("/classes");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            {examType} Assignment · {questions.length} Qs
          </Badge>
          <h1 className="text-2xl font-semibold">{title}</h1>
          {instructions && <p className="mt-1 text-sm text-muted-foreground">{instructions}</p>}
        </div>
        <Button onClick={() => void handleSubmit()} disabled={submitting} className="gap-1.5">
          <Send className="size-4" />
          <span>{submitting ? "Submitting..." : "Submit Assignment"}</span>
        </Button>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <Card key={q.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">
                  Q{idx + 1} · {q.skill.toUpperCase()} Part {q.part_number}
                </CardTitle>
                {q.skill === "listening" && !q.audio_url && (
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() => speakEnglish(q.passage_or_transcript)}
                    className="gap-1"
                  >
                    <Headphones className="size-3.5" /> Play Audio
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* One player per recording: its questions follow each other. */}
              {q.skill === "listening" &&
                q.audio_url &&
                q.audio_url !== questions[idx - 1]?.audio_url && (
                  <ExamAudioPlayer src={q.audio_url} />
                )}
              {q.skill === "reading" && (
                <div className="max-h-48 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                  {q.passage_or_transcript}
                </div>
              )}
              <p className="font-medium">{q.question_text}</p>
              {q.question_type === "gap_fill" || !q.options_json ? (
                <Input
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder="Type your answer..."
                />
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(q.options_json).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: k }))}
                      className={cn(
                        "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm",
                        answers[q.id] === k
                          ? "border-primary bg-secondary/70"
                          : "hover:bg-muted/50",
                      )}
                    >
                      <span className="font-mono font-semibold">{k}.</span>
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      <SubmitBlanksDialog
        open={blanksOpen}
        blanks={blanks}
        submitLabel="Submit Assignment"
        onOpenChange={setBlanksOpen}
        onConfirm={() => void handleSubmit(true)}
      />
    </div>
  );
}
