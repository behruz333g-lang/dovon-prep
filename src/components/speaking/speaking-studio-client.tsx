"use client";

import * as React from "react";
import { Clock, Eye, EyeOff, Mic, Play, Save, Sparkles, Square } from "lucide-react";
import { toast } from "sonner";
import { submitSpeakingAttemptAction } from "@/app/actions/multi-exam";
import type { AiSpeakingFeedback } from "@/app/api/ai/evaluate-speaking/route";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { SpeakingAiFeedbackPanel } from "@/components/speaking/speaking-ai-feedback-panel";
import { PlayClipButton } from "@/components/exam/play-clip-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { parseTranscriptSegments } from "@/lib/audio/transcript";
import { DEFAULT_FREE_ACCESS, formatQuota, type StudentAccessStatus } from "@/lib/access/types";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";
import { createClient } from "@/lib/supabase/client";
import type { Json, Tables } from "@/types/database";

export function SpeakingStudioClient({
  examType,
  userId,
  prompts,
  initialAttempts,
  initialAccess = DEFAULT_FREE_ACCESS,
  assignmentId = null,
}: {
  examType: "ielts";
  userId: string;
  prompts: Tables<"speaking_prompts">[];
  initialAttempts: Tables<"speaking_attempts">[];
  initialAccess?: StudentAccessStatus;
  assignmentId?: string | null;
}) {
  const { t } = useI18n();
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
  const [evaluating, setEvaluating] = React.useState(false);
  const [attempts, setAttempts] = React.useState(initialAttempts);
  const [lastAttemptId, setLastAttemptId] = React.useState<string | null>(null);
  const [activeFeedback, setActiveFeedback] = React.useState<AiSpeakingFeedback | null>(null);
  const [aiRemaining, setAiRemaining] = React.useState(initialAccess.ai_speaking_remaining);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);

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
    setLastAttemptId(null);
    setActiveFeedback(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePrompt?.id]);

  React.useEffect(() => {
    if (phase === "idle" || secondsLeft <= 0) return;
    const tmr = setInterval(() => {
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
    return () => clearInterval(tmr);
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
        setLastAttemptId(null);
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

  async function handleSaveAttempt(silentToast = false): Promise<string | null> {
    if (!activePrompt) return null;
    if (!audioBlob && notes.trim().length < 5) {
      toast.error("Record your voice or add preparation notes before saving.");
      return null;
    }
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
        assignmentId,
      });

      if (!res.ok) {
        toast.error(res.error);
        return null;
      }

      setLastAttemptId(res.attemptId);
      setAttempts((prev) => [
        {
          id: res.attemptId,
          user_id: userId,
          prompt_id: activePrompt.id,
          assignment_id: assignmentId,
          multi_exam_attempt_id: null,
          audio_url: uploadedUrl,
          notes,
          self_score: parsedScore,
          ai_score: null,
          ai_cefr_level: null,
          ai_feedback_json: null,
          status: "submitted",
          teacher_score: null,
          teacher_feedback: null,
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);
      if (!silentToast) {
        toast.success("Speaking attempt saved!");
      }
      return res.attemptId;
    } finally {
      setSaving(false);
    }
  }

  async function handleAiEvaluate() {
    let attemptId = lastAttemptId;
    if (!attemptId) {
      attemptId = await handleSaveAttempt(true);
    }
    if (!attemptId) return;

    setEvaluating(true);
    try {
      const formData = new FormData();
      formData.append("attemptId", attemptId);
      if (audioBlob) {
        formData.append("audio", audioBlob, "speaking-response.webm");
      }

      const res = await fetch("/api/ai/evaluate-speaking", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        feedback?: AiSpeakingFeedback;
        error?: string;
        remaining?: number;
        upgradeRequired?: boolean;
      };

      if (!res.ok || !json.feedback) {
        if (res.status === 429) {
          setAiRemaining(0);
          if (json.upgradeRequired) {
            toast.error(t.portal.monetization.aiUpgradeRequired);
            setUpgradeOpen(true);
            return;
          }
          toast.error(t.portal.monetization.aiDailyLimitReached);
          return;
        }
        toast.error(json.error || "AI Speaking evaluation failed.");
        return;
      }

      if (typeof json.remaining === "number") {
        setAiRemaining(json.remaining);
      }

      setActiveFeedback(json.feedback);
      const aiScore = json.feedback.overall_band;

      setAttempts((prev) =>
        prev.map((a) =>
          a.id === attemptId
            ? {
                ...a,
                status: "ai_graded",
                ai_score: aiScore,
                ai_cefr_level: json.feedback!.cefr_level,
                ai_feedback_json: json.feedback as unknown as Json,
              }
            : a,
        ),
      );
      toast.success("AI Speaking evaluation complete!");
    } catch {
      toast.error("Network error during AI Speaking evaluation.");
    } finally {
      setEvaluating(false);
    }
  }

  const bullets = Array.isArray(activePrompt?.cue_card_bullets_json)
    ? (activePrompt.cue_card_bullets_json as string[])
    : [];
  const examinerLines = parseTranscriptSegments(activePrompt?.transcript_segments);
  const followUps = Array.isArray(activePrompt?.follow_up_questions_json)
    ? (activePrompt.follow_up_questions_json as string[])
    : [];
  const partData = (activePrompt?.part_data_json ?? null) as {
    part1_2?: {
      picture_a?: { title: string; setting: string; details: string[] };
      picture_b?: { title: string; setting: string; details: string[] };
      comparison_prompt?: string;
    };
    part3?: {
      thesis?: string;
      for_points?: string[];
      against_points?: string[];
    };
  } | null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            IELTS Speaking Studio
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Speaking Practice &amp; AI Grader</h1>
          <p className="mt-1 text-muted-foreground">
            Rehearse with real prep &amp; speaking timers, record your voice in-browser, and get Gemini AI fluency &amp; pronunciation feedback.
          </p>
        </div>
        <Badge variant={aiRemaining > 0 ? "secondary" : "destructive"} className="gap-1 px-3 py-1.5">
          <Sparkles className="size-3.5" />
          <span>
            {initialAccess.has_full_access
              ? format(t.portal.monetization.aiQuotaToday, {
                  quota: formatQuota(aiRemaining, initialAccess.ai_speaking_limit),
                })
              : format(t.portal.monetization.aiQuotaTrial, {
                  quota: formatQuota(aiRemaining, initialAccess.ai_speaking_limit),
                })}
          </span>
        </Badge>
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
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <Card className="min-w-0 lg:sticky lg:top-6 lg:col-span-6">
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
                  {activePrompt.prep_sec > 0 && (
                    <PlayClipButton
                      key={activePrompt.id}
                      src={activePrompt.audio_url}
                      segments={examinerLines}
                      text={activePrompt.topic}
                      label="Hear the examiner"
                      fromStart
                    />
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {bullets.length > 0 && (
                    <div className="rounded-xl border bg-muted/40 p-4">
                      <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                        You should say:
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {bullets.map((b, i) => (
                          <li key={i}>
                            <span className="mr-2">• {String(b)}</span>
                            <PlayClipButton
                              key={activePrompt.id}
                              src={activePrompt.audio_url}
                              segments={examinerLines}
                              text={String(b)}
                              label="Listen"
                            />
                          </li>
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
                            <span className="mr-2">
                              {i + 1}. {String(f)}
                            </span>
                            <PlayClipButton
                              key={activePrompt.id}
                              src={activePrompt.audio_url}
                              segments={examinerLines}
                              text={String(f)}
                              label="Listen"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {partData?.part1_2?.picture_a && partData.part1_2.picture_b && (
                    <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Part 1.2 · Picture Comparison
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          { label: "Picture A", pic: partData.part1_2.picture_a },
                          { label: "Picture B", pic: partData.part1_2.picture_b },
                        ].map(({ label, pic }) => (
                          <div key={label} className="rounded-lg border bg-background p-3 text-xs">
                            <Badge variant="secondary" className="mb-1.5 text-[10px]">
                              {label} · {pic.setting}
                            </Badge>
                            <p className="font-semibold text-foreground">{pic.title}</p>
                            <ul className="mt-1.5 space-y-1 text-muted-foreground">
                              {pic.details.map((d, idx) => (
                                <li key={idx}>• {d}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {partData.part1_2.comparison_prompt && (
                        <p className="text-xs font-medium text-foreground">
                          {partData.part1_2.comparison_prompt}
                        </p>
                      )}
                    </div>
                  )}

                  {partData?.part3?.for_points && partData.part3.against_points && (
                    <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Part 3 · Pros &amp; Cons Discussion
                      </p>
                      {partData.part3.thesis && (
                        <p className="text-sm font-medium">{partData.part3.thesis}</p>
                      )}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs">
                          <p className="mb-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                            FOR
                          </p>
                          <ul className="space-y-1 text-muted-foreground">
                            {partData.part3.for_points.map((pt, idx) => (
                              <li key={idx}>+ {pt}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3 text-xs">
                          <p className="mb-1.5 font-semibold text-rose-700 dark:text-rose-300">
                            AGAINST
                          </p>
                          <ul className="space-y-1 text-muted-foreground">
                            {partData.part3.against_points.map((pt, idx) => (
                              <li key={idx}>− {pt}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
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
                        <CardTitle className="text-lg">Recorder &amp; Timer</CardTitle>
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
                        onChange={(e) => {
                          setNotes(e.target.value);
                          setLastAttemptId(null);
                        }}
                        placeholder="Jot down keywords, idioms, and examples..."
                      />
                    </div>

                    <div className="flex flex-wrap items-end gap-2">
                      <div className="w-40 space-y-1.5">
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
                        variant="outline"
                        disabled={saving || evaluating}
                        onClick={() => void handleSaveAttempt(false)}
                        className="gap-1.5"
                      >
                        <Save className="size-4" />
                        <span>{saving ? "Saving..." : "Save Attempt"}</span>
                      </Button>
                      <Button
                        type="button"
                        disabled={saving || evaluating || (!audioBlob && !lastAttemptId && notes.trim().length < 5)}
                        onClick={() => void handleAiEvaluate()}
                        className="gap-1.5"
                      >
                        <Sparkles className="size-4" />
                        <span>
                          {evaluating ? "Analyzing Audio..." : t.portal.monetization.aiEvaluateSpeaking}
                        </span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {activeFeedback && <SpeakingAiFeedbackPanel feedback={activeFeedback} />}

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
                          <div className="flex flex-wrap items-center gap-2">
                            {a.ai_score !== null && (
                              <Badge variant="secondary">
                                AI: {a.ai_score}
                              </Badge>
                            )}
                            {a.self_score !== null && (
                              <Badge variant="outline">Self: {a.self_score}</Badge>
                            )}
                            {a.teacher_score !== null && (
                              <Badge className="bg-success text-white">
                                Teacher: {a.teacher_score}
                              </Badge>
                            )}
                            {a.ai_feedback_json && (
                              <Button
                                type="button"
                                size="xs"
                                variant="ghost"
                                onClick={() =>
                                  setActiveFeedback(a.ai_feedback_json as unknown as AiSpeakingFeedback)
                                }
                              >
                                View AI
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
