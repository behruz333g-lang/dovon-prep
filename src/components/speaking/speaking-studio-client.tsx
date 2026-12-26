"use client";

import * as React from "react";
import { Clock, Eye, EyeOff, Mic, Play, Save, Square } from "lucide-react";
import { toast } from "sonner";
import { submitSpeakingAttemptAction } from "@/app/actions/multi-exam";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";

export function SpeakingStudioClient({
  examType,
  userId,
  prompts,
  initialAttempts,
}: {
  examType: "ielts" | "multilevel";
  userId: string;
  prompts: Tables<"speaking_prompts">[];
  initialAttempts: Tables<"speaking_attempts">[];
}) {
  const [activeId, setActiveId] = React.useState(prompts[0]?.id ?? "");
  const activePrompt = prompts.find((p) => p.id === activeId) ?? prompts[0] ?? null;

  const [phase, setPhase] = React.useState<"idle" | "prep" | "speak">("idle");
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [recording, setRecording] = React.useState(false);
  const [audioBlob, setAudioBlob] = React.useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = React.useState<string | null>(null);

  const [notes, setNotes] = React.useState("");
  const [selfScore, setSelfScore] = React.useState("");
  const [showSample, setShowSample] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [attempts, setAttempts] = React.useState(initialAttempts);

  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);

  React.useEffect(() => {
    setPhase("idle");
    setSecondsLeft(0);
    setAudioBlob(null);
    if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    setAudioPreviewUrl(null);
    setNotes("");
    setShowSample(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePrompt?.id]);

  React.useEffect(() => {
    if (phase === "idle" || secondsLeft <= 0) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (phase === "prep" && activePrompt) {
            setPhase("speak");
            return activePrompt.speak_sec;
          }
          setPhase("idle");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, secondsLeft, activePrompt]);

  function startPrepTimer() {
    if (!activePrompt) return;
    if (activePrompt.prep_sec > 0) {
      setPhase("prep");
      setSecondsLeft(activePrompt.prep_sec);
    } else {
      setPhase("speak");
      setSecondsLeft(activePrompt.speak_sec);
    }
  }

  async function startRecording() {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      toast.error("Microphone recording is not supported in this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioPreviewUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((tr) => tr.stop());
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
      if (activePrompt && phase === "idle") {
        setPhase("speak");
        setSecondsLeft(activePrompt.speak_sec);
      }
    } catch {
      toast.error("Microphone access denied. You can still save written speaking notes.");
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
    setPhase("idle");
  }

  async function handleSaveAttempt() {
    if (!activePrompt) return;
    setSaving(true);
    let uploadedUrl: string | null = null;

    try {
      if (audioBlob) {
        const supabase = createClient();
        const path = `${userId}/${activePrompt.id}-${Date.now()}.webm`;
        const { error: uploadErr } = await supabase.storage
          .from("speaking-audio")
          .upload(path, audioBlob, { contentType: "audio/webm", upsert: false });
        if (!uploadErr) {
          uploadedUrl = path;
        }
      }

      const parsedScore = selfScore.trim() ? Number(selfScore) : null;
      const res = await submitSpeakingAttemptAction({
        promptId: activePrompt.id,
        examType,
        audioUrl: uploadedUrl,
        notes,
        selfScore: parsedScore !== null && Number.isFinite(parsedScore) ? parsedScore : null,
      });

      if (!res.ok) {
        toast.error(res.error);
        return;
      }

      setAttempts((prev) => [
        {
          id: res.attemptId,
          user_id: userId,
          prompt_id: activePrompt.id,
          assignment_id: null,
          audio_url: uploadedUrl,
          notes,
          self_score: parsedScore,
          teacher_score: null,
          teacher_feedback: null,
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);
      toast.success("Speaking attempt saved!");
    } finally {
      setSaving(false);
    }
  }

  const bullets = Array.isArray(activePrompt?.cue_card_bullets_json)
    ? (activePrompt.cue_card_bullets_json as string[])
    : [];
  const followUps = Array.isArray(activePrompt?.follow_up_questions_json)
    ? (activePrompt.follow_up_questions_json as string[])
    : [];

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="mb-2 uppercase">
          {examType === "ielts" ? "IELTS Speaking Studio" : "Multilevel CEFR Speaking Studio"}
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight">Speaking Practice & Recorder</h1>
        <p className="mt-1 text-muted-foreground">
          Rehearse with real prep & speaking timers, record your voice in-browser, and compare with top-band model responses.
        </p>
      </div>

      {prompts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No speaking cue cards available yet.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {prompts.map((p) => (
              <Button
                key={p.id}
                type="button"
                size="sm"
                variant={activePrompt?.id === p.id ? "default" : "outline"}
                onClick={() => setActiveId(p.id)}
              >
                {p.part_label} · {p.topic}
              </Button>
            ))}
          </div>

          {activePrompt && (
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-6">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{activePrompt.part_label}</Badge>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Clock className="size-3.5" />
                      <span>
                        Prep {activePrompt.prep_sec}s · Speak {activePrompt.speak_sec}s
                      </span>
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-xl">{activePrompt.topic}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {bullets.length > 0 && (
                    <div className="rounded-xl border bg-muted/40 p-4">
                      <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                        You should say:
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {bullets.map((b, i) => (
                          <li key={i}>• {String(b)}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {followUps.length > 0 && (
                    <div className="rounded-xl border bg-background p-4">
                      <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                        Follow-up Examiner Questions
                      </p>
                      <ul className="space-y-1.5 text-sm text-muted-foreground">
                        {followUps.map((f, i) => (
                          <li key={i}>
                            {i + 1}. {String(f)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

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
                        ? "Hide Sample Response"
                        : examType === "ielts"
                          ? "Show Band 9 Sample Answer"
                          : "Show C1 Sample Answer"}
                    </span>
                  </Button>

                  {showSample && (
                    <div className="rounded-xl border bg-background p-4 text-sm leading-relaxed whitespace-pre-line">
                      {activePrompt.sample_answer}
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="space-y-4 lg:col-span-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg">Recorder & Timer</CardTitle>
                        <CardDescription>
                          {phase === "idle"
                            ? "Start prep timer or record immediately."
                            : phase === "prep"
                              ? "Preparation countdown"
                              : "Speaking countdown"}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={phase === "speak" ? "destructive" : "secondary"}
                        className="font-mono text-base"
                      >
                        {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                        {String(secondsLeft % 60).padStart(2, "0")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="outline" onClick={startPrepTimer} className="gap-1.5">
                        <Play className="size-4" />
                        <span>Start Timer</span>
                      </Button>
                      {!recording ? (
                        <Button type="button" onClick={() => void startRecording()} className="gap-1.5">
                          <Mic className="size-4" />
                          <span>Record Answer</span>
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={stopRecording}
                          className="gap-1.5"
                        >
                          <Square className="size-4" />
                          <span>Stop Recording</span>
                        </Button>
                      )}
                    </div>

                    {audioPreviewUrl && (
                      <div className="rounded-xl border bg-muted/40 p-3">
                        <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                          Playback Preview
                        </p>
                        <audio controls className="w-full" src={audioPreviewUrl} />
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <Label htmlFor="spk-notes">Preparation Notes / Bullet Outline</Label>
                      <Textarea
                        id="spk-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Jot down keywords, idioms, and examples..."
                      />
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                      <div className="w-44 space-y-1.5">
                        <Label htmlFor="spk-self">
                          Self-estimate ({examType === "ielts" ? "Band 1–9" : "0–75"})
                        </Label>
                        <Input
                          id="spk-self"
                          type="number"
                          step={examType === "ielts" ? 0.5 : 1}
                          min={examType === "ielts" ? 1 : 0}
                          max={examType === "ielts" ? 9 : 75}
                          value={selfScore}
                          onChange={(e) => setSelfScore(e.target.value)}
                        />
                      </div>
                      <Button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleSaveAttempt()}
                        className="gap-1.5"
                      >
                        <Save className="size-4" />
                        <span>{saving ? "Saving..." : "Save Attempt"}</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {attempts.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Saved Attempts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {attempts.slice(0, 5).map((a) => (
                        <div
                          key={a.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background p-3 text-xs"
                        >
                          <div>
                            <p className="font-medium">
                              {new Date(a.created_at).toLocaleString()}
                            </p>
                            {a.teacher_feedback && (
                              <p className="mt-1 text-muted-foreground">
                                Teacher: {a.teacher_feedback}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {a.self_score !== null && (
                              <Badge variant="outline">Self: {a.self_score}</Badge>
                            )}
                            {a.teacher_score !== null && (
                              <Badge className="bg-success text-white">
                                Teacher: {a.teacher_score}
                              </Badge>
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
    </div>
  );
}
