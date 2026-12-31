"use client";

import * as React from "react";
import { Loader2, Mic, SkipForward, Square, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { TutorFailure } from "@/components/ai/tutor-answer";
import { SpeakingAiFeedbackPanel } from "@/components/speaking/speaking-ai-feedback-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AiSpeakingFeedback } from "@/lib/ai/reports";
import { sayAsExaminer, silenceExaminer } from "@/lib/audio/examiner-voice";
import {
  startVoiceRecording,
  type VoiceRecorder,
  type VoiceRecording,
} from "@/lib/audio/voice-recorder";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";

type Prompt = Tables<"speaking_prompts">;
type Part = 1 | 2 | 3;

export interface PastSpeakingExam {
  id: string;
  overall_band: number | null;
  completed_at: string | null;
  report: AiSpeakingFeedback;
}

interface Turn {
  part: Part;
  question: string;
  recording: VoiceRecording;
  /** Set once the recording is stored. */
  path: string | null;
}

type Step =
  | { name: "intro" }
  | { name: "examiner"; part: Part; index: number }
  | { name: "prep" }
  | { name: "recording"; part: Part; index: number }
  | { name: "follow_ups" }
  | { name: "grading" }
  | { name: "report"; feedback: AiSpeakingFeedback };

const PART1_QUESTIONS = 4;
const ANSWER_SECONDS: Record<Part, number> = { 1: 45, 2: 120, 3: 75 };
const PREP_SECONDS = 60;

const bulletsOf = (prompt: Prompt | null): string[] =>
  Array.isArray(prompt?.cue_card_bullets_json) ? prompt.cue_card_bullets_json.map(String) : [];

const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** All three parts in order, spoken by the examiner, with one report at the end. */
export function SpeakingExam({
  userId,
  prompts,
  pastExams,
  onRemaining,
  onUpgrade,
}: {
  userId: string;
  prompts: Prompt[];
  pastExams: PastSpeakingExam[];
  onRemaining: (value: number) => void;
  onUpgrade: () => void;
}) {
  const [step, setStep] = React.useState<Step>({ name: "intro" });
  const [starting, setStarting] = React.useState(false);
  const [failure, setFailure] = React.useState<{ error: string; retryable: boolean } | null>(null);
  const [part1, setPart1] = React.useState<Prompt | null>(null);
  const [part2, setPart2] = React.useState<Prompt | null>(null);
  const [followUps, setFollowUps] = React.useState<string[]>([]);
  const [notes, setNotes] = React.useState("");
  const [secondsLeft, setSecondsLeft] = React.useState(0);

  const sessionId = React.useRef<string | null>(null);
  const turns = React.useRef<Turn[]>([]);
  const recorder = React.useRef<VoiceRecorder | null>(null);
  /** Changes when the exam is left, so late async steps know they are stale. */
  const run = React.useRef(0);

  function halt() {
    run.current += 1;
    silenceExaminer();
    recorder.current?.cancel();
    recorder.current = null;
  }
  const haltRef = React.useRef(halt);
  React.useEffect(() => () => haltRef.current(), []);

  const inProgress = step.name !== "intro" && step.name !== "report";
  React.useEffect(() => {
    if (!inProgress) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [inProgress]);

  function questionAt(part: Part, index: number, asked: string[] = followUps): string {
    if (part === 1) return bulletsOf(part1)[index] ?? "";
    if (part === 2) return part2?.topic ?? "";
    return asked[index] ?? "";
  }

  // One countdown for preparation and answers.
  const timeUp = React.useRef<() => void>(() => undefined);
  const timed = step.name === "prep" || step.name === "recording";
  React.useEffect(() => {
    if (!timed) return;
    const total =
      step.name === "recording" ? ANSWER_SECONDS[step.part] : PREP_SECONDS;
    const deadline = Date.now() + total * 1000;
    setSecondsLeft(total);
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(timer);
        timeUp.current();
      }
    }, 250);
    return () => clearInterval(timer);
  }, [step, timed]);

  async function post<T>(body: Record<string, unknown>): Promise<(T & { ok: true }) | null> {
    const id = run.current;
    try {
      const res = await fetch("/api/ai/speaking-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as T & {
        ok?: true;
        error?: string;
        reason?: string;
        remaining?: number;
        upgradeRequired?: boolean;
      };
      if (id !== run.current) return null;
      if (typeof data.remaining === "number") onRemaining(data.remaining);
      if (res.ok && data.ok) return data as T & { ok: true };
      if (data.upgradeRequired) onUpgrade();
      // A recording the server could not read is uploaded again on the next try.
      if (res.status === 422) turns.current.forEach((t) => (t.path = null));
      setFailure({
        error: data.error ?? "Something went wrong. Please try again.",
        // A 429 without a reason is the per-minute limit, which passes by itself.
        retryable:
          res.status >= 500 || res.status === 422 || (res.status === 429 && !data.reason),
      });
    } catch {
      if (id === run.current) {
        setFailure({ error: "Network error. Your answers are safe. Try again.", retryable: true });
      }
    }
    return null;
  }

  async function startExam() {
    halt();
    const id = run.current;
    setStarting(true);
    setFailure(null);
    try {
      // Ask for the microphone before anything is timed.
      (await startVoiceRecording()).cancel();
      if (id !== run.current) return;
      const started = await post<{
        sessionId: string;
        part1PromptId: string;
        part2PromptId: string;
      }>({ action: "start" });
      if (!started) return;
      const first = prompts.find((p) => p.id === started.part1PromptId) ?? null;
      const second = prompts.find((p) => p.id === started.part2PromptId) ?? null;
      if (!first || !second) {
        setFailure({ error: "This exam could not be loaded. Refresh the page.", retryable: false });
        return;
      }
      sessionId.current = started.sessionId;
      turns.current = [];
      setPart1(first);
      setPart2(second);
      setFollowUps([]);
      setNotes("");
      void ask(1, 0, bulletsOf(first)[0], first);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "The microphone could not be opened.");
    } finally {
      setStarting(false);
    }
  }

  /** The examiner asks, then recording starts by itself. */
  async function ask(part: Part, index: number, question: string, prompt: Prompt | null) {
    const id = run.current;
    setFailure(null);
    setStep({ name: "examiner", part, index });
    await sayAsExaminer(question, prompt, part === 2);
    if (id !== run.current) return;
    if (part === 2) setStep({ name: "prep" });
    else await record(part, index);
  }

  async function record(part: Part, index: number) {
    const id = run.current;
    setFailure(null);
    try {
      const started = await startVoiceRecording();
      if (id !== run.current) {
        started.cancel();
        return;
      }
      recorder.current = started;
      setStep({ name: "recording", part, index });
    } catch (err) {
      if (id === run.current) {
        toast.error(err instanceof Error ? err.message : "The microphone could not be opened.");
        setStep({ name: "examiner", part, index });
        setFailure({ error: "Recording did not start. Check your microphone.", retryable: true });
      }
    }
  }

  async function finishAnswer() {
    const current = recorder.current;
    if (!current || step.name !== "recording") return;
    recorder.current = null;
    const { part, index } = step;
    const id = run.current;
    const recording = await current.stop();
    if (id !== run.current) return;
    turns.current.push({ part, question: questionAt(part, index), recording, path: null });
    // Upload in the background; anything that fails is sent again before grading.
    void upload(turns.current[turns.current.length - 1]).catch(() => undefined);

    const part1Count = Math.min(PART1_QUESTIONS, bulletsOf(part1).length);
    if (part === 1) {
      if (index + 1 < part1Count) void ask(1, index + 1, questionAt(1, index + 1), part1);
      else void ask(2, 0, questionAt(2, 0), part2);
    } else if (part === 2) void loadFollowUps();
    else if (index + 1 < followUps.length) void ask(3, index + 1, followUps[index + 1], null);
    else void grade();
  }

  const uploads = React.useRef(new WeakMap<Turn, Promise<string>>());
  function upload(turn: Turn): Promise<string> {
    if (turn.path) return Promise.resolve(turn.path);
    const running = uploads.current.get(turn);
    if (running) return running;
    const n = turns.current.indexOf(turn) + 1;
    const path = `${userId}/exam-${sessionId.current}/p${turn.part}-${n}-${Date.now().toString(36)}.${turn.recording.extension}`;
    const job = createClient()
      .storage.from("speaking-audio")
      .upload(path, turn.recording.blob, { contentType: turn.recording.mimeType, upsert: false })
      .then(({ error }) => {
        if (error) throw new Error(error.message);
        turn.path = path;
        return path;
      })
      .finally(() => uploads.current.delete(turn));
    uploads.current.set(turn, job);
    return job;
  }

  const uploadFailed = () =>
    setFailure({
      error: "A recording could not be uploaded. Check your connection and try again.",
      retryable: true,
    });

  async function loadFollowUps() {
    const id = run.current;
    setFailure(null);
    setStep({ name: "follow_ups" });
    const turn = turns.current.find((t) => t.part === 2);
    if (!turn) return;
    let path: string;
    try {
      path = await upload(turn);
    } catch {
      if (id === run.current) uploadFailed();
      return;
    }
    if (id !== run.current) return;
    const data = await post<{ questions: string[] }>({
      action: "follow_ups",
      sessionId: sessionId.current,
      recording: { path, seconds: turn.recording.seconds },
    });
    if (!data) return;
    setFollowUps(data.questions);
    void ask(3, 0, data.questions[0], null);
  }

  async function grade() {
    const id = run.current;
    setFailure(null);
    setStep({ name: "grading" });
    let paths: string[];
    try {
      paths = await Promise.all(turns.current.map(upload));
    } catch {
      if (id === run.current) uploadFailed();
      return;
    }
    if (id !== run.current) return;
    const data = await post<{ feedback: AiSpeakingFeedback }>({
      action: "grade",
      sessionId: sessionId.current,
      turns: turns.current.map((t, i) => ({
        part: t.part,
        question: t.question,
        path: paths[i],
        seconds: t.recording.seconds,
      })),
    });
    if (data) setStep({ name: "report", feedback: data.feedback });
  }

  timeUp.current = () => {
    if (step.name === "prep") void record(2, 0);
    else void finishAnswer();
  };

  function leave() {
    halt();
    setFailure(null);
    setStep({ name: "intro" });
  }

  if (step.name === "intro" || step.name === "report") {
    return (
      <div className="space-y-6">
        {step.name === "report" && <SpeakingAiFeedbackPanel feedback={step.feedback} />}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Full 3-Part Speaking Exam</CardTitle>
            <CardDescription>
              About 11–14 minutes. Uses one AI Speaking evaluation. Find a quiet place and allow the
              microphone.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <ol className="grid gap-3 sm:grid-cols-3">
              {[
                ["Part 1", "Interview", "Short questions about familiar topics."],
                ["Part 2", "Long turn", "1 minute to prepare, then speak for up to 2 minutes."],
                ["Part 3", "Discussion", "New questions based on what you said in Part 2."],
              ].map(([part, name, text]) => (
                <li key={part} className="rounded-xl border bg-muted/40 p-3">
                  <p className="font-semibold">
                    {part} · {name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
            <TutorFailure failure={failure} onRetry={() => void startExam()} />
            <Button type="button" onClick={() => void startExam()} disabled={starting} className="gap-1.5">
              {starting ? <Loader2 className="size-4 animate-spin" /> : <Mic className="size-4" />}
              {step.name === "report" ? "Take Another Exam" : "Start Speaking Exam"}
            </Button>
          </CardContent>
        </Card>

        {pastExams.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Past Speaking Exams</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {pastExams.map((exam) => (
                <div
                  key={exam.id}
                  className="flex items-center justify-between gap-2 rounded-lg border p-3 text-xs"
                >
                  <span>{exam.completed_at && new Date(exam.completed_at).toLocaleDateString("en-US")}</span>
                  <span className="flex items-center gap-2">
                    <Badge variant="secondary">Band {exam.overall_band?.toFixed(1)}</Badge>
                    <Button
                      type="button"
                      size="xs"
                      variant="ghost"
                      onClick={() => setStep({ name: "report", feedback: exam.report })}
                    >
                      View Report
                    </Button>
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  const part: Part =
    step.name === "examiner" || step.name === "recording" ? step.part : step.name === "prep" ? 2 : 3;
  const index = step.name === "examiner" || step.name === "recording" ? step.index : 0;
  const waiting = step.name === "follow_ups" || step.name === "grading";
  const total = part === 1 ? Math.min(PART1_QUESTIONS, bulletsOf(part1).length) : followUps.length;

  function retry() {
    if (step.name === "follow_ups") void loadFollowUps();
    else if (step.name === "grading") void grade();
    else if (step.name === "examiner") void record(step.part, step.index);
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge>Part {part}</Badge>
            {!waiting && part !== 2 && (
              <span className="text-xs text-muted-foreground">
                Question {index + 1} of {total}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {timed && (
              <Badge
                role="timer"
                variant={step.name === "recording" ? "destructive" : "secondary"}
                className="font-mono text-base"
              >
                {clock(secondsLeft)}
              </Badge>
            )}
            <Button type="button" size="xs" variant="ghost" onClick={leave}>
              Leave exam
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 pt-6">
        {waiting ? (
          <div className="space-y-3 py-6 text-center">
            {!failure && (
              <p role="status" className="flex items-center justify-center gap-2 text-sm">
                <Loader2 className="size-4 animate-spin" />
                {step.name === "follow_ups"
                  ? "The examiner is thinking about what you said..."
                  : "Listening to your whole exam and writing your report. This can take a minute or two."}
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <p className="text-lg font-medium leading-relaxed">{questionAt(part, index)}</p>
              {part === 2 && (
                <ul className="list-disc space-y-1 rounded-xl border bg-muted/40 p-4 pl-8 text-sm">
                  {bulletsOf(part2).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>

            {part === 2 && (
              <div className="space-y-1.5">
                <Label htmlFor="exam-notes">Scratchpad (not graded)</Label>
                <Textarea
                  id="exam-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Key words only. You can look at them while you speak."
                />
              </div>
            )}

            <div aria-live="polite" className="flex flex-wrap items-center gap-3 text-sm">
              {step.name === "examiner" && !failure && (
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Volume2 className="size-4 animate-pulse" /> The examiner is speaking. Recording
                  starts {part === 2 ? "after your preparation time" : "right after the question"}.
                </span>
              )}
              {step.name === "prep" && (
                <>
                  <span className="text-muted-foreground">Prepare your answer.</span>
                  <Button type="button" onClick={() => void record(2, 0)} className="gap-1.5">
                    <Mic className="size-4" /> Start Speaking Now
                  </Button>
                </>
              )}
              {step.name === "recording" && (
                <>
                  <span className="flex items-center gap-2 font-medium text-destructive">
                    <span className="size-2.5 animate-pulse rounded-full bg-destructive" /> Recording
                  </span>
                  <Button type="button" onClick={() => void finishAnswer()} className="gap-1.5">
                    {part === 2 ? <Square className="size-4" /> : <SkipForward className="size-4" />}
                    {part === 2 ? "Finish Part 2" : "Finish Answer"}
                  </Button>
                </>
              )}
            </div>
          </>
        )}

        <TutorFailure failure={failure} onRetry={retry} />
        {step.name === "follow_ups" && failure && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              turns.current = turns.current.filter((t) => t.part !== 2);
              void record(2, 0);
            }}
          >
            Record Part 2 Again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
