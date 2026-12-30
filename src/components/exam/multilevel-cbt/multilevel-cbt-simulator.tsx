"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Headphones,
  LogOut,
  Mic,
  Play,
  SkipForward,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import {
  completeMultiExamAttemptAction,
  saveMultiExamProgressAction,
  submitSpeakingAttemptAction,
  submitWritingEssayAction,
} from "@/app/actions/multi-exam";
import {
  CbtHighlightableText,
  formatMmSs,
  playCbtChime,
  type CbtTextHighlight,
} from "@/components/exam/shared-cbt-helpers";
import { VisualMapCard } from "@/components/exam/visual-map-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { selectPreferredEnglishVoice } from "@/lib/audio/tts-voice";
import type { SafeExamQuestion } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

type MlSection = "listening" | "reading" | "writing" | "speaking";
type FontScale = "standard" | "large" | "xlarge";

interface MlPartDataJson {
  part1_1?: { questions?: string[]; sample_answers?: string[] };
  part1_2?: {
    picture_a?: { title?: string; setting?: string; details?: string[] };
    picture_b?: { title?: string; setting?: string; details?: string[] };
    comparison_prompt?: string;
    follow_ups?: string[];
    sample_answer?: string;
  };
  part2?: {
    topic?: string;
    bullets?: string[];
    prep_sec?: number;
    speak_sec?: number;
    sample_answer?: string;
  };
  part3?: {
    thesis?: string;
    for_points?: string[];
    against_points?: string[];
    prep_sec?: number;
    speak_sec?: number;
    sample_answer?: string;
  };
}

interface SpeakingStage {
  key: string;
  partTitle: string;
  prompt: string;
  prepSec: number;
  speakSec: number;
  stageType: "p1_1" | "p1_2_compare" | "p1_2_followup" | "p2" | "p3";
}

function getWritingRange(taskType: string): { label: string; min: number; max: number } {
  if (taskType === "ml_t1_1") return { label: "Task 1.1 (Informal)", min: 50, max: 70 };
  if (taskType === "ml_t1_2") return { label: "Task 1.2 (Formal)", min: 120, max: 150 };
  return { label: "Task 2 (Forum Opinion)", min: 180, max: 200 };
}

function groupByPart(questions: SafeExamQuestion[]) {
  const map = new Map<number, { partNumber: number; items: { q: SafeExamQuestion; idx: number }[] }>();
  questions.forEach((q, idx) => {
    const existing = map.get(q.part_number);
    if (existing) existing.items.push({ q, idx });
    else map.set(q.part_number, { partNumber: q.part_number, items: [{ q, idx }] });
  });
  return Array.from(map.values()).sort((a, b) => a.partNumber - b.partNumber);
}

export function MultilevelCbtSimulator({
  attemptId,
  userId,
  candidateName,
  title,
  listeningQuestions,
  readingQuestions,
  writingPrompts,
  speakingPrompts,
  initialAnswers,
  initialWritingTexts,
}: {
  attemptId: string;
  userId: string;
  candidateName: string;
  title: string;
  listeningQuestions: SafeExamQuestion[];
  readingQuestions: SafeExamQuestion[];
  writingPrompts: Tables<"writing_prompts">[];
  speakingPrompts: Tables<"speaking_prompts">[];
  initialAnswers: Record<string, string>;
  initialWritingTexts: Record<string, string>;
}) {
  const router = useRouter();
  const candidateId = `BBA-${attemptId.slice(0, 6).toUpperCase()}`;

  const [section, setSection] = React.useState<MlSection>(
    listeningQuestions.length > 0 ? "listening" : "reading",
  );
  const [answers, setAnswers] = React.useState<Record<string, string>>(initialAnswers);
  const [writingTexts, setWritingTexts] =
    React.useState<Record<string, string>>(initialWritingTexts);
  const [flaggedIds, setFlaggedIds] = React.useState<string[]>([]);
  const [highlightsByKey, setHighlightsByKey] = React.useState<
    Record<string, CbtTextHighlight[]>
  >({});
  const [fontScale, setFontScale] = React.useState<FontScale>("standard");

  // Timers (Listening ~35m, Reading 60m, Writing 60m shared)
  const [sectionSeconds, setSectionSeconds] = React.useState<Record<MlSection, number>>({
    listening: 2100,
    reading: 3600,
    writing: 3600,
    speaking: 900,
  });

  // Listening state
  const [activeListenPart, setActiveListenPart] = React.useState(1);
  const [activeListenIdx, setActiveListenIdx] = React.useState(0);
  const [listeningMode, setListeningMode] = React.useState<"strict" | "practice">("practice");
  const [speechRate, setSpeechRate] = React.useState(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);

  // Reading state
  const [activeReadPart, setActiveReadPart] = React.useState(1);
  const [activeReadIdx, setActiveReadIdx] = React.useState(0);

  // Writing state
  const [activeWritingIdx, setActiveWritingIdx] = React.useState(0);
  const [savingWriting, setSavingWriting] = React.useState(false);
  const [writingEvalText, setWritingEvalText] = React.useState<Record<string, string>>({});

  // Speaking 4-Part Auto-Timed State
  const speakingPrompt = speakingPrompts[0] ?? null;
  const partData = React.useMemo(
    () => (speakingPrompt?.part_data_json ?? {}) as MlPartDataJson,
    [speakingPrompt],
  );
  const speakingStages = React.useMemo<SpeakingStage[]>(() => {
    if (!speakingPrompt) return [];
    const stages: SpeakingStage[] = [];
    const p11 = partData.part1_1?.questions ?? [];
    p11.forEach((q, i) => {
      stages.push({
        key: `p1_1_${i}`,
        partTitle: `Part 1.1 · Question ${i + 1}`,
        prompt: q,
        prepSec: 5,
        speakSec: 30,
        stageType: "p1_1",
      });
    });
    if (partData.part1_2) {
      stages.push({
        key: "p1_2_cmp",
        partTitle: "Part 1.2 · Picture Comparison",
        prompt:
          partData.part1_2.comparison_prompt ??
          "Compare and contrast the two scenes shown.",
        prepSec: 5,
        speakSec: 45,
        stageType: "p1_2_compare",
      });
      (partData.part1_2.follow_ups ?? []).forEach((q, i) => {
        stages.push({
          key: `p1_2_f_${i}`,
          partTitle: `Part 1.2 · Follow-Up ${i + 1}`,
          prompt: q,
          prepSec: 5,
          speakSec: 30,
          stageType: "p1_2_followup",
        });
      });
    }
    if (partData.part2) {
      stages.push({
        key: "p2",
        partTitle: "Part 2 · Long Turn Cue Card",
        prompt: partData.part2.topic ?? speakingPrompt.topic,
        prepSec: partData.part2.prep_sec ?? 60,
        speakSec: partData.part2.speak_sec ?? 120,
        stageType: "p2",
      });
    }
    if (partData.part3) {
      stages.push({
        key: "p3",
        partTitle: "Part 3 · Pros & Cons Discussion",
        prompt: partData.part3.thesis ?? "Discuss both sides of the statement.",
        prepSec: partData.part3.prep_sec ?? 60,
        speakSec: partData.part3.speak_sec ?? 120,
        stageType: "p3",
      });
    }
    if (stages.length === 0) {
      stages.push({
        key: "default",
        partTitle: speakingPrompt.part_label,
        prompt: speakingPrompt.topic,
        prepSec: speakingPrompt.prep_sec,
        speakSec: speakingPrompt.speak_sec,
        stageType: "p2",
      });
    }
    return stages;
  }, [speakingPrompt, partData]);

  const [stageIdx, setStageIdx] = React.useState(0);
  const [spPhase, setSpPhase] = React.useState<"idle" | "prep" | "speak" | "done">("idle");
  const [spTimer, setSpTimer] = React.useState(0);
  const [chimeMuted, setChimeMuted] = React.useState(false);
  const [scratchpad, setScratchpad] = React.useState("");
  const [recording, setRecording] = React.useState(false);
  const [audioBlob, setAudioBlob] = React.useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = React.useState<string | null>(null);
  const [speakingEvalText, setSpeakingEvalText] = React.useState<string | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);

  const [submitOpen, setSubmitOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const listeningParts = React.useMemo(() => groupByPart(listeningQuestions), [listeningQuestions]);
  const readingParts = React.useMemo(() => groupByPart(readingQuestions), [readingQuestions]);

  // Countdown tick
  React.useEffect(() => {
    const tmr = window.setInterval(() => {
      setSectionSeconds((prev) => ({
        ...prev,
        [section]: Math.max(0, prev[section] - 1),
      }));
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [section]);

  // Autosave
  React.useEffect(() => {
    const tmr = window.setTimeout(() => {
      void saveMultiExamProgressAction(attemptId, { answers, writingTexts });
    }, 800);
    return () => window.clearTimeout(tmr);
  }, [attemptId, answers, writingTexts]);

  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Auto-timed Speaking loop (prep -> chime -> speak + mic)
  React.useEffect(() => {
    if (spPhase !== "prep" && spPhase !== "speak") return;
    const tmr = window.setInterval(() => {
      setSpTimer((prev) => {
        if (prev <= 1) {
          const curStage = speakingStages[stageIdx];
          if (spPhase === "prep" && curStage) {
            playCbtChime(chimeMuted);
            setSpPhase("speak");
            return curStage.speakSec;
          }
          if (spPhase === "speak") {
            playCbtChime(chimeMuted);
            if (recorderRef.current && recording) {
              recorderRef.current.stop();
              setRecording(false);
            }
            if (stageIdx < speakingStages.length - 1) {
              const next = speakingStages[stageIdx + 1];
              setStageIdx((i) => i + 1);
              setSpPhase("prep");
              return next.prepSec;
            }
            setSpPhase("done");
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [spPhase, stageIdx, speakingStages, chimeMuted, recording]);

  function stopTts() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  }

  function playPartAudio(partNum: number, cascadeStrict = false) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const part = listeningParts.find((p) => p.partNumber === partNum);
    if (!part) {
      setIsPlayingAudio(false);
      return;
    }
    window.speechSynthesis.cancel();
    setActiveListenPart(partNum);
    setActiveListenIdx(part.items[0]?.idx ?? 0);

    // Combine unique transcripts in this part sequentially
    const seen = new Set<string>();
    const combinedTranscript = part.items
      .map((item) => item.q.passage_or_transcript)
      .filter((t) => {
        if (seen.has(t)) return false;
        seen.add(t);
        return true;
      })
      .join("\n\n");

    const utter = new SpeechSynthesisUtterance(combinedTranscript);
    const voice = selectPreferredEnglishVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "en-GB";
    }
    utter.rate = cascadeStrict ? 1.0 : speechRate;
    setIsPlayingAudio(true);
    utter.onend = () => {
      if (cascadeStrict && partNum < 6) {
        playPartAudio(partNum + 1, true);
      } else {
        setIsPlayingAudio(false);
      }
    };
    window.speechSynthesis.speak(utter);
  }

  function toggleFlag(qid: string) {
    setFlaggedIds((prev) =>
      prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid],
    );
  }

  async function startMic() {
    if (recording) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
        setAudioPreviewUrl(URL.createObjectURL(blob));
      };
      recorderRef.current = mr;
      mr.start();
      setRecording(true);
    } catch {
      toast.error("Microphone permission required for Speaking simulation.");
    }
  }

  async function startAutoSpeakingSim() {
    if (speakingStages.length === 0) return;
    await startMic();
    setStageIdx(0);
    setSpPhase("prep");
    setSpTimer(speakingStages[0].prepSec);
  }

  async function handleSaveAndGradeWriting(prompt: Tables<"writing_prompts">) {
    const text = (writingTexts[prompt.id] ?? "").trim();
    if (text.split(/\s+/).filter(Boolean).length < 15) {
      toast.error("Write at least 15 words before saving/grading.");
      return;
    }
    setSavingWriting(true);
    try {
      const saved = await submitWritingEssayAction({
        promptId: prompt.id,
        examType: "multilevel",
        essayText: text,
        timeSpentSec: Math.max(60, 3600 - sectionSeconds.writing),
      });
      if (!saved.ok) {
        toast.error(saved.error);
        return;
      }
      const res = await fetch("/api/ai/evaluate-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: saved.submissionId }),
      });
      const data = (await res.json()) as {
        feedback?: { score_out_of_75?: number; cefr_level?: string };
      };
      if (res.ok && data.feedback) {
        setWritingEvalText((prev) => ({
          ...prev,
          [prompt.id]: `Estimated ${data.feedback?.score_out_of_75 ?? "—"}/75 (${data.feedback?.cefr_level ?? "CEFR"})`,
        }));
        toast.success(`Writing evaluated: ${data.feedback.cefr_level ?? "Saved"}`);
      } else {
        toast.success("Writing task saved.");
      }
    } finally {
      setSavingWriting(false);
    }
  }

  async function handleGradeSpeaking() {
    if (!speakingPrompt) return;
    setSavingWriting(true);
    try {
      let audioPath: string | null = null;
      if (audioBlob && audioBlob.size > 0) {
        const supabase = createClient();
        const fp = `${userId}/${crypto.randomUUID()}.webm`;
        const { error: upErr } = await supabase.storage
          .from("speaking-audio")
          .upload(fp, audioBlob, { contentType: "audio/webm" });
        if (!upErr) audioPath = fp;
      }
      const res = await submitSpeakingAttemptAction({
        promptId: speakingPrompt.id,
        examType: "multilevel",
        audioUrl: audioPath,
        notes: scratchpad,
        selfScore: null,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      const form = new FormData();
      form.append("attemptId", res.attemptId);
      if (audioBlob && audioBlob.size <= 4 * 1024 * 1024) {
        form.append("audio", audioBlob, "speaking.webm");
      }
      const evalRes = await fetch("/api/ai/evaluate-speaking", { method: "POST", body: form });
      const data = (await evalRes.json()) as {
        feedback?: { score_out_of_75?: number; cefr_level?: string; transcript?: string };
      };
      if (evalRes.ok && data.feedback) {
        setSpeakingEvalText(
          `Estimated ${data.feedback.score_out_of_75 ?? "—"}/75 (${data.feedback.cefr_level ?? "CEFR"}) · ${data.feedback.transcript ?? ""}`,
        );
        toast.success(`Speaking graded: ${data.feedback.cefr_level ?? "Done"}`);
      } else {
        toast.success("Speaking attempt saved.");
      }
    } finally {
      setSavingWriting(false);
    }
  }

  async function handleSubmitMock() {
    setSubmitting(true);
    stopTts();
    const allQs = [...listeningQuestions, ...readingQuestions];
    const payload = allQs.map((q) => ({
      examQuestionId: q.id,
      submittedAnswer: answers[q.id] ?? "",
      timeSpentSec: 30,
    }));
    const res = await completeMultiExamAttemptAction({
      attemptId,
      examType: "multilevel",
      answers: payload,
    });
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || "Could not submit exam");
      return;
    }
    toast.success("Multilevel (CEFR) Mock graded!");
    router.refresh();
  }

  const textSizeClass =
    fontScale === "xlarge" ? "text-lg" : fontScale === "large" ? "text-base" : "text-sm";

  const activeListenGroup =
    listeningParts.find((p) => p.partNumber === activeListenPart) ?? listeningParts[0];
  const activeReadGroup =
    readingParts.find((p) => p.partNumber === activeReadPart) ?? readingParts[0];

  const activeBottomList =
    section === "listening"
      ? listeningQuestions
      : section === "reading"
        ? readingQuestions
        : [];
  const activeBottomIdx = section === "listening" ? activeListenIdx : activeReadIdx;
  const activeBottomQ = activeBottomList[activeBottomIdx] ?? null;

  function jumpTo(sec: "listening" | "reading", idx: number) {
    if (sec === "listening") {
      const q = listeningQuestions[idx];
      if (!q) return;
      setActiveListenIdx(idx);
      setActiveListenPart(q.part_number);
    } else {
      const q = readingQuestions[idx];
      if (!q) return;
      setActiveReadIdx(idx);
      setActiveReadPart(q.part_number);
    }
    window.setTimeout(() => {
      document.getElementById(`ml-q-${sec}-${idx}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 30);
  }

  return (
    <div className="fixed inset-0 z-40 flex h-dvh w-screen flex-col overflow-hidden bg-[#FFFDF9] text-[#141D2B]">
      {/* BBA/DTM CBT Header */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] bg-[#F5F1E8] px-4 py-2.5 sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="orbis-serif text-sm font-bold tracking-wider text-[#0F213B] uppercase">
              Orbis • BBA / DTM Multilevel CBT
            </span>
            <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] font-mono text-[10px] text-[#0F213B]">
              {candidateId}
            </Badge>
          </div>
          <p className="truncate text-xs text-[#4C5768]">
            {title} · {candidateName}
          </p>
        </div>

        {/* Section Progress Steps */}
        <div className="hidden flex-wrap items-center gap-1 lg:flex">
          {(
            [
              { id: "listening", label: `1. Listening [${listeningQuestions.length}]` },
              { id: "reading", label: `2. Reading [${readingQuestions.length}]` },
              { id: "writing", label: `3. Writing [${writingPrompts.length}]` },
              { id: "speaking", label: "4. Speaking [4 Parts]" },
            ] as const
          ).map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                if (step.id !== "listening") stopTts();
                setSection(step.id);
              }}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold transition",
                section === step.id
                  ? "bg-[#0F213B] text-[#FAF6EE]"
                  : "text-[#4C5768] hover:bg-[#EBE4D6]",
              )}
            >
              {step.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-sm font-bold",
              sectionSeconds[section] <= 300
                ? "animate-pulse border-[#9E2F36] bg-[#FBECEE] text-[#9E2F36]"
                : "border-[#D4C9AF] bg-white text-[#0F213B]",
            )}
          >
            <Clock className="size-3.5" />
            <span>{formatMmSs(sectionSeconds[section])}</span>
          </div>

          <select
            aria-label="Font size"
            value={fontScale}
            onChange={(e) => setFontScale(e.target.value as FontScale)}
            className="h-8 rounded-md border border-[#D4C9AF] bg-white px-2 text-xs font-medium text-[#0F213B]"
          >
            <option value="standard">A (Std)</option>
            <option value="large">A+ (Lg)</option>
            <option value="xlarge">A++ (XL)</option>
          </select>

          <Button
            type="button"
            size="xs"
            onClick={() => setSubmitOpen(true)}
            className="bg-[#1E6049] text-white hover:bg-[#1E6049]/90"
          >
            Submit Exam
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => {
              stopTts();
              router.push("/multilevel/mock-tests");
            }}
            className="gap-1 text-[#4C5768]"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">Save &amp; Exit</span>
          </Button>
        </div>
      </header>

      {/* Mobile Section Tabs */}
      <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#E5DEC9] bg-[#F5F1E8]/60 px-4 py-1.5 lg:hidden">
        {(
          [
            { id: "listening", label: `1. Listening (${listeningQuestions.length})` },
            { id: "reading", label: `2. Reading (${readingQuestions.length})` },
            { id: "writing", label: `3. Writing (${writingPrompts.length})` },
            { id: "speaking", label: "4. Speaking (4 Parts)" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              if (tab.id !== "listening") stopTts();
              setSection(tab.id);
            }}
            className={cn(
              "shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold",
              section === tab.id ? "bg-[#0F213B] text-[#FAF6EE]" : "text-[#4C5768]",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {/* 1. LISTENING (Parts 1-6) */}
        {section === "listening" && activeListenGroup && (
          <div className="flex h-full flex-col overflow-hidden">
            {/* Listening Audio Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] bg-white px-4 py-2.5 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#0F213B]">
                  Listening Part {activeListenGroup.partNumber} ({activeListenGroup.items.length} Questions)
                </span>
                <div className="flex rounded-md border border-[#E5DEC9] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      stopTts();
                      setListeningMode("strict");
                    }}
                    className={cn(
                      "rounded px-2 py-0.5 font-medium",
                      listeningMode === "strict" ? "bg-[#0F213B] text-[#FAF6EE]" : "text-[#4C5768]",
                    )}
                  >
                    Strict CBT
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopTts();
                      setListeningMode("practice");
                    }}
                    className={cn(
                      "rounded px-2 py-0.5 font-medium",
                      listeningMode === "practice" ? "bg-[#0F213B] text-[#FAF6EE]" : "text-[#4C5768]",
                    )}
                  >
                    Practice
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {listeningMode === "practice" && (
                  <select
                    aria-label="Audio speed"
                    value={speechRate}
                    onChange={(e) => setSpeechRate(Number(e.target.value))}
                    className="h-8 rounded border border-[#D4C9AF] bg-white px-2 font-mono text-xs"
                  >
                    <option value={0.85}>0.85x</option>
                    <option value={1}>1.0x</option>
                    <option value={1.15}>1.15x</option>
                    <option value={1.25}>1.25x</option>
                  </select>
                )}
                {isPlayingAudio ? (
                  <Button type="button" size="sm" variant="destructive" onClick={stopTts}>
                    <Square className="mr-1.5 size-3.5" /> Stop Audio
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() =>
                      playPartAudio(
                        listeningMode === "strict" ? 1 : activeListenGroup.partNumber,
                        listeningMode === "strict",
                      )
                    }
                    className="gap-1.5 bg-[#0F213B] text-[#FAF6EE]"
                  >
                    <Headphones className="size-3.5" />
                    <span>
                      {listeningMode === "strict"
                        ? "Play Full Listening (Parts 1–6)"
                        : `Play Part ${activeListenGroup.partNumber}`}
                    </span>
                  </Button>
                )}
              </div>
            </div>

            {/* Part 4 uses split-screen Map on Left + Q19-Q23 on Right! */}
            {activeListenGroup.partNumber === 4 ? (
              <div className="grid min-h-0 flex-1 md:grid-cols-2">
                <div className="min-h-0 overflow-y-auto border-b border-[#E5DEC9] bg-[#F5F1E8]/35 p-6 md:border-r md:border-b-0">
                  <h3 className="mb-3 text-sm font-bold text-[#0F213B]">
                    Part 4 · Spatial Map / Floorplan Reference
                  </h3>
                  {activeListenGroup.items.find((x) => x.q.visual_map_json)?.q.visual_map_json ? (
                    <VisualMapCard
                      map={
                        activeListenGroup.items.find((x) => x.q.visual_map_json)!.q
                          .visual_map_json!
                      }
                    />
                  ) : (
                    <p className="text-sm text-[#4C5768]">Listen carefully to the spatial directions.</p>
                  )}
                </div>

                <div className="min-h-0 space-y-4 overflow-y-auto p-6">
                  {activeListenGroup.items.map(({ q, idx }) => (
                    <ListeningQuestionCard
                      key={q.id}
                      q={q}
                      idx={idx}
                      active={activeListenIdx === idx}
                      value={answers[q.id] ?? ""}
                      textSizeClass={textSizeClass}
                      onFocus={() => setActiveListenIdx(idx)}
                      onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:px-8">
                <div className="mx-auto max-w-4xl space-y-4">
                  {activeListenGroup.items.map(({ q, idx }) => (
                    <ListeningQuestionCard
                      key={q.id}
                      q={q}
                      idx={idx}
                      active={activeListenIdx === idx}
                      value={answers[q.id] ?? ""}
                      textSizeClass={textSizeClass}
                      onFocus={() => setActiveListenIdx(idx)}
                      onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 2. READING (Parts 1-5 Per-Part Layouts) */}
        {section === "reading" && activeReadGroup && (
          <div className="grid h-full min-h-0 md:grid-cols-2">
            {/* Left Pane: Passage / Ads A-J / Paragraphs I-VI / Article */}
            <section className="min-h-0 overflow-y-auto border-b border-[#E5DEC9] bg-white p-5 md:border-r md:border-b-0 md:p-7">
              <div className="mb-3 flex items-center justify-between border-b border-[#E5DEC9] pb-2.5">
                <div>
                  <Badge variant="outline" className="mb-1 border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
                    Reading Part {activeReadGroup.partNumber}
                  </Badge>
                  <h2 className="orbis-serif text-lg font-semibold text-[#0F213B]">
                    {activeReadGroup.items[0]?.q.passage_title ??
                      (activeReadGroup.partNumber === 1
                        ? "Open Cloze (Questions 1–6)"
                        : activeReadGroup.partNumber === 2
                          ? "Texts & Descriptions A–J (Questions 7–14)"
                          : activeReadGroup.partNumber === 3
                            ? "Paragraphs I–VI (Questions 15–20)"
                            : activeReadGroup.partNumber === 4
                              ? "Extended Article (Questions 21–29)"
                              : "Academic Passage (Questions 30–35)")}
                  </h2>
                </div>
                <span className="text-[11px] text-[#7C8492]">Select text to highlight</span>
              </div>

              {activeReadGroup.partNumber === 1 ? (
                <InlineOpenClozePassage
                  text={activeReadGroup.items[0]?.q.passage_or_transcript ?? ""}
                  items={activeReadGroup.items}
                  answers={answers}
                  onAnswer={(qid, val) => setAnswers((prev) => ({ ...prev, [qid]: val }))}
                  textSizeClass={textSizeClass}
                />
              ) : (
                <CbtHighlightableText
                  text={activeReadGroup.items[0]?.q.passage_or_transcript ?? ""}
                  highlights={highlightsByKey[`ml-r-p-${activeReadGroup.partNumber}`] ?? []}
                  onAddHighlight={(h) =>
                    setHighlightsByKey((prev) => ({
                      ...prev,
                      [`ml-r-p-${activeReadGroup.partNumber}`]: [
                        ...(prev[`ml-r-p-${activeReadGroup.partNumber}`] ?? []),
                        h,
                      ],
                    }))
                  }
                  onRemoveHighlight={(hid) =>
                    setHighlightsByKey((prev) => ({
                      ...prev,
                      [`ml-r-p-${activeReadGroup.partNumber}`]: (
                        prev[`ml-r-p-${activeReadGroup.partNumber}`] ?? []
                      ).filter((x) => x.id !== hid),
                    }))
                  }
                  onClearAll={() =>
                    setHighlightsByKey((prev) => ({
                      ...prev,
                      [`ml-r-p-${activeReadGroup.partNumber}`]: [],
                    }))
                  }
                  className={cn("leading-relaxed text-[#141D2B]", textSizeClass)}
                />
              )}
            </section>

            {/* Right Pane: Sub-Grouped Questions matching exact BBA/DTM Blueprint */}
            <section className="min-h-0 space-y-5 overflow-y-auto bg-[#FFFDF9] p-5 md:p-7">
              {activeReadGroup.partNumber === 4 && (
                <>
                  <div className="rounded-lg border border-[#E5DEC9] bg-[#F5F1E8]/60 px-3.5 py-2 text-xs font-bold text-[#0F213B]">
                    Questions 21–24 · Multiple Choice
                  </div>
                  {activeReadGroup.items
                    .filter((x) => x.q.question_type === "mcq")
                    .map(({ q, idx }) => (
                      <ReadingQuestionCard
                        key={q.id}
                        q={q}
                        idx={idx}
                        active={activeReadIdx === idx}
                        value={answers[q.id] ?? ""}
                        textSizeClass={textSizeClass}
                        onFocus={() => setActiveReadIdx(idx)}
                        onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                      />
                    ))}

                  <div className="rounded-lg border border-[#E5DEC9] bg-[#F5F1E8]/60 px-3.5 py-2 text-xs font-bold text-[#0F213B]">
                    Questions 25–29 · True / False / No Information (TFNI)
                  </div>
                  {activeReadGroup.items
                    .filter((x) => x.q.question_type !== "mcq")
                    .map(({ q, idx }) => (
                      <ReadingQuestionCard
                        key={q.id}
                        q={q}
                        idx={idx}
                        active={activeReadIdx === idx}
                        value={answers[q.id] ?? ""}
                        textSizeClass={textSizeClass}
                        onFocus={() => setActiveReadIdx(idx)}
                        onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                      />
                    ))}
                </>
              )}

              {activeReadGroup.partNumber === 5 && (
                <>
                  <div className="rounded-lg border border-[#E5DEC9] bg-[#F5F1E8]/60 px-3.5 py-2 text-xs font-bold text-[#0F213B]">
                    Questions 30–33 · Summary Completion (ONE WORD ONLY)
                  </div>
                  {activeReadGroup.items
                    .filter((x) => x.q.question_type === "gap_fill")
                    .map(({ q, idx }) => (
                      <ReadingQuestionCard
                        key={q.id}
                        q={q}
                        idx={idx}
                        active={activeReadIdx === idx}
                        value={answers[q.id] ?? ""}
                        textSizeClass={textSizeClass}
                        onFocus={() => setActiveReadIdx(idx)}
                        onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                      />
                    ))}

                  <div className="rounded-lg border border-[#E5DEC9] bg-[#F5F1E8]/60 px-3.5 py-2 text-xs font-bold text-[#0F213B]">
                    Questions 34–35 · Multiple Choice
                  </div>
                  {activeReadGroup.items
                    .filter((x) => x.q.question_type !== "gap_fill")
                    .map(({ q, idx }) => (
                      <ReadingQuestionCard
                        key={q.id}
                        q={q}
                        idx={idx}
                        active={activeReadIdx === idx}
                        value={answers[q.id] ?? ""}
                        textSizeClass={textSizeClass}
                        onFocus={() => setActiveReadIdx(idx)}
                        onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                      />
                    ))}
                </>
              )}

              {activeReadGroup.partNumber !== 4 &&
                activeReadGroup.partNumber !== 5 &&
                activeReadGroup.items.map(({ q, idx }) => (
                  <ReadingQuestionCard
                    key={q.id}
                    q={q}
                    idx={idx}
                    active={activeReadIdx === idx}
                    value={answers[q.id] ?? ""}
                    textSizeClass={textSizeClass}
                    onFocus={() => setActiveReadIdx(idx)}
                    onAnswer={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                  />
                ))}
            </section>
          </div>
        )}

        {/* 3. WRITING (60:00 Shared Timer, Tasks 1.1, 1.2, 2) */}
        {section === "writing" && (
          <div className="flex h-full flex-col overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] bg-[#F5F1E8]/70 px-4 py-2 sm:px-6">
              <div className="flex flex-wrap gap-1.5">
                {writingPrompts.map((wp, idx) => {
                  const meta = getWritingRange(wp.task_type);
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => setActiveWritingIdx(idx)}
                      className={cn(
                        "rounded-md px-3 py-1 text-xs font-semibold",
                        activeWritingIdx === idx
                          ? "bg-[#0F213B] text-[#FAF6EE]"
                          : "border border-[#D4C9AF] bg-white text-[#4C5768]",
                      )}
                    >
                      {meta.label} ({meta.min}–{meta.max}w)
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#4C5768]">Spellcheck disabled</span>
            </div>

            {writingPrompts[activeWritingIdx] ? (
              <div className="grid min-h-0 flex-1 md:grid-cols-2">
                <div className="min-h-0 space-y-4 overflow-y-auto border-b border-[#E5DEC9] bg-white p-6 md:border-r md:border-b-0">
                  <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
                    {getWritingRange(writingPrompts[activeWritingIdx].task_type).label}
                  </Badge>
                  <h2 className="orbis-serif text-xl font-semibold text-[#0F213B]">
                    {writingPrompts[activeWritingIdx].title}
                  </h2>
                  <p className={cn("leading-relaxed whitespace-pre-line text-[#141D2B]", textSizeClass)}>
                    {writingPrompts[activeWritingIdx].prompt_text}
                  </p>
                </div>

                <div className="flex min-h-0 flex-col gap-3 overflow-y-auto p-6">
                  {(() => {
                    const wp = writingPrompts[activeWritingIdx];
                    const range = getWritingRange(wp.task_type);
                    const essay = writingTexts[wp.id] ?? "";
                    const wc = essay.trim().split(/\s+/).filter(Boolean).length;
                    const inRange = wc >= range.min && wc <= range.max + 30;
                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span
                            className={cn(
                              "font-mono font-semibold",
                              inRange ? "text-[#1E6049]" : "text-[#A66D1F]",
                            )}
                          >
                            Words: {wc} (Target: {range.min}–{range.max})
                          </span>
                          <Button
                            type="button"
                            size="xs"
                            disabled={savingWriting}
                            onClick={() => void handleSaveAndGradeWriting(wp)}
                            className="gap-1.5 bg-[#0F213B] text-[#FAF6EE]"
                          >
                            <Sparkles className="size-3" />
                            <span>{savingWriting ? "Evaluating..." : "Save & AI Grade"}</span>
                          </Button>
                        </div>
                        <Textarea
                          value={essay}
                          onChange={(e) =>
                            setWritingTexts((prev) => ({ ...prev, [wp.id]: e.target.value }))
                          }
                          spellCheck={false}
                          autoCorrect="off"
                          autoCapitalize="off"
                          placeholder="Write your official Multilevel response here..."
                          className={cn("min-h-[300px] flex-1 resize-none border-[#D4C9AF] bg-white leading-relaxed", textSizeClass)}
                        />
                        {writingEvalText[wp.id] && (
                          <div className="rounded-lg border border-[#1E6049]/40 bg-[#E9F4EF] p-3 text-xs font-medium text-[#1E6049]">
                            {writingEvalText[wp.id]}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-sm text-[#4C5768]">
                No writing prompts found.
              </div>
            )}
          </div>
        )}

        {/* 4. SPEAKING (4-Part Auto-Timed BBA/DTM Simulation) */}
        {section === "speaking" && (
          <div className="h-full overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto max-w-4xl space-y-5">
              {/* Top Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] bg-white p-4">
                <div>
                  <h2 className="orbis-serif text-lg font-semibold text-[#0F213B]">
                    Official 4-Part Auto-Timed Speaking CBT
                  </h2>
                  <p className="text-xs text-[#4C5768]">
                    Part 1.1 (3×30s) → Part 1.2 Picture Comparison (45s + 2×30s) → Part 2 (60s prep / 120s) → Part 3 Pros &amp; Cons (60s prep / 120s)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() => setChimeMuted((v) => !v)}
                    title="Mute/Unmute chime"
                  >
                    {chimeMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                  </Button>
                  {spPhase === "idle" || spPhase === "done" ? (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => void startAutoSpeakingSim()}
                      className="gap-1.5 bg-[#0F213B] text-[#FAF6EE]"
                    >
                      <Play className="size-3.5" />
                      <span>Start 4-Part Simulation</span>
                    </Button>
                  ) : (
                    <>
                      <Badge
                        className={cn(
                          "gap-1.5 px-3 py-1.5 font-mono text-xs",
                          spPhase === "speak"
                            ? "bg-[#9E2F36] text-white"
                            : "bg-[#B89352] text-[#0F213B]",
                        )}
                      >
                        <Mic className={cn("size-3.5", spPhase === "speak" && "animate-pulse")} />
                        <span>
                          {spPhase === "prep" ? "PREP" : "SPEAKING"}: {formatMmSs(spTimer)}
                        </span>
                      </Badge>
                      {spPhase === "prep" && (
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          onClick={() => {
                            const st = speakingStages[stageIdx];
                            if (!st) return;
                            playCbtChime(chimeMuted);
                            setSpPhase("speak");
                            setSpTimer(st.speakSec);
                          }}
                        >
                          <SkipForward className="mr-1 size-3" /> Skip Prep
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="xs"
                        variant="destructive"
                        onClick={() => {
                          if (recorderRef.current && recording) {
                            recorderRef.current.stop();
                            setRecording(false);
                          }
                          setSpPhase("done");
                          setSpTimer(0);
                        }}
                      >
                        <Square className="mr-1 size-3" /> Finish Early
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Stage Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {speakingStages.map((st, idx) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-semibold",
                      stageIdx === idx
                        ? "bg-[#0F213B] text-[#FAF6EE]"
                        : "border border-[#E5DEC9] bg-white text-[#4C5768]",
                    )}
                  >
                    {st.partTitle}
                  </button>
                ))}
              </div>

              {/* Active Speaking Card */}
              {speakingStages[stageIdx] && (
                <div className="space-y-4 rounded-xl border border-[#E5DEC9] bg-white p-6">
                  <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
                    {speakingStages[stageIdx].partTitle}
                  </Badge>
                  <p className="text-lg font-semibold text-[#0F213B]">
                    {speakingStages[stageIdx].prompt}
                  </p>

                  {/* Part 1.2 Dual Scene Cards */}
                  {(speakingStages[stageIdx].stageType === "p1_2_compare" ||
                    speakingStages[stageIdx].stageType === "p1_2_followup") &&
                    partData.part1_2 && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {[
                          { label: "Picture A", pic: partData.part1_2.picture_a },
                          { label: "Picture B", pic: partData.part1_2.picture_b },
                        ].map(({ label, pic }) =>
                          pic ? (
                            <div
                              key={label}
                              className="rounded-xl border border-[#DFC99B] bg-[#F5F1E8]/50 p-4"
                            >
                              <Badge className="mb-2 bg-[#0F213B] text-[#FAF6EE]">{label}</Badge>
                              <h4 className="font-semibold text-[#0F213B]">{pic.title}</h4>
                              {pic.setting && (
                                <p className="mt-0.5 text-xs italic text-[#4C5768]">{pic.setting}</p>
                              )}
                              {Array.isArray(pic.details) && (
                                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#141D2B]">
                                  {pic.details.map((d, di) => (
                                    <li key={di}>{d}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ) : null,
                        )}
                      </div>
                    )}

                  {/* Part 2 Cue Card Bullets + Scratchpad */}
                  {speakingStages[stageIdx].stageType === "p2" && partData.part2 && (
                    <div className="grid gap-4 md:grid-cols-2">
                      <ul className="list-disc space-y-2 rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/40 p-4 pl-8 text-sm">
                        {(partData.part2.bullets ?? []).map((b, bi) => (
                          <li key={bi}>{b}</li>
                        ))}
                      </ul>
                      <Textarea
                        rows={4}
                        value={scratchpad}
                        onChange={(e) => setScratchpad(e.target.value)}
                        placeholder="Part 2 1-minute prep notes..."
                        className="bg-white"
                      />
                    </div>
                  )}

                  {/* Part 3 FOR vs AGAINST Table */}
                  {speakingStages[stageIdx].stageType === "p3" && partData.part3 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#1E6049]/30 bg-[#E9F4EF]/50 p-4">
                        <p className="mb-2 text-xs font-bold uppercase text-[#1E6049]">
                          FOR Arguments
                        </p>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs text-[#141D2B]">
                          {(partData.part3.for_points ?? []).map((pt, pi) => (
                            <li key={pi}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-[#9E2F36]/30 bg-[#FBECEE]/50 p-4">
                        <p className="mb-2 text-xs font-bold uppercase text-[#9E2F36]">
                          AGAINST Arguments
                        </p>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs text-[#141D2B]">
                          {(partData.part3.against_points ?? []).map((pt, pi) => (
                            <li key={pi}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {audioPreviewUrl && (
                    <div className="space-y-3 border-t border-[#E5DEC9] pt-4">
                      <audio controls src={audioPreviewUrl} className="w-full" />
                      <Button
                        type="button"
                        disabled={savingWriting}
                        onClick={() => void handleGradeSpeaking()}
                        className="gap-1.5 bg-[#1E6049] text-white"
                      >
                        <Sparkles className="size-4" />
                        <span>{savingWriting ? "Evaluating..." : "Save & AI Grade Speaking"}</span>
                      </Button>
                    </div>
                  )}

                  {speakingEvalText && (
                    <div className="rounded-lg border border-[#1E6049]/40 bg-[#E9F4EF] p-3 text-xs font-medium text-[#1E6049]">
                      {speakingEvalText}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Part-Grouped Navigator (Listening & Reading) */}
      {(section === "listening" || section === "reading") && (
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#E5DEC9] bg-[#F5F1E8] px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {activeBottomQ && (
              <Button
                type="button"
                size="xs"
                variant={flaggedIds.includes(activeBottomQ.id) ? "default" : "outline"}
                onClick={() => toggleFlag(activeBottomQ.id)}
                className="gap-1"
              >
                <Flag className="size-3" />
                <span>Flag</span>
              </Button>
            )}
            <div className="flex flex-wrap items-center gap-1">
              {(section === "listening" ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5]).map((pNum) => {
                const isAct =
                  section === "listening" ? activeListenPart === pNum : activeReadPart === pNum;
                return (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => {
                      const list = section === "listening" ? listeningQuestions : readingQuestions;
                      const first = list.findIndex((q) => q.part_number === pNum);
                      if (first >= 0) jumpTo(section, first);
                    }}
                    className={cn(
                      "rounded px-2 py-1 text-xs font-semibold",
                      isAct ? "bg-[#0F213B] text-[#FAF6EE]" : "text-[#4C5768] hover:bg-[#EBE4D6]",
                    )}
                  >
                    Part {pNum}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex max-w-full flex-wrap items-center gap-1 overflow-x-auto">
            {activeBottomList.map((q, idx) => {
              const answered = Boolean((answers[q.id] ?? "").trim());
              const flagged = flaggedIds.includes(q.id);
              const active = idx === activeBottomIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpTo(section, idx)}
                  className={cn(
                    "relative flex size-6 items-center justify-center rounded border font-mono text-[11px] font-semibold transition",
                    active && "ring-2 ring-[#B89352]",
                    answered
                      ? "border-[#0F213B] bg-[#0F213B] text-[#FAF6EE]"
                      : "border-[#D4C9AF] bg-white text-[#0F213B]",
                  )}
                >
                  {idx + 1}
                  {flagged && (
                    <span className="absolute -top-1 -right-1 size-2 rounded-full bg-[#B89352]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="icon-xs"
              variant="outline"
              disabled={activeBottomIdx <= 0}
              onClick={() => jumpTo(section, activeBottomIdx - 1)}
            >
              <ArrowLeft className="size-3.5" />
            </Button>
            <Button
              type="button"
              size="icon-xs"
              variant="outline"
              disabled={activeBottomIdx >= activeBottomList.length - 1}
              onClick={() => jumpTo(section, activeBottomIdx + 1)}
            >
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </footer>
      )}

      {/* Submit Confirmation Modal */}
      <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
        <DialogContent className="bg-[#FFFDF9] text-[#141D2B]">
          <DialogHeader>
            <DialogTitle>Submit Multilevel (CEFR) Mock Exam?</DialogTitle>
            <DialogDescription>
              Your Listening (35 Qs) and Reading (35 Qs) will be scored on the official 0–75 BBA/DTM scale immediately.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5 rounded-xl border border-[#E5DEC9] bg-[#F5F1E8] p-3.5 text-sm">
            <p>
              Listening answered:{" "}
              <strong>
                {listeningQuestions.filter((q) => Boolean(answers[q.id]?.trim())).length} /{" "}
                {listeningQuestions.length}
              </strong>
            </p>
            <p>
              Reading answered:{" "}
              <strong>
                {readingQuestions.filter((q) => Boolean(answers[q.id]?.trim())).length} /{" "}
                {readingQuestions.length}
              </strong>
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setSubmitOpen(false)}>
              Continue Exam
            </Button>
            <Button
              type="button"
              disabled={submitting}
              onClick={() => void handleSubmitMock()}
              className="gap-1.5 bg-[#1E6049] text-white"
            >
              <CheckCircle2 className="size-4" />
              <span>{submitting ? "Grading..." : "Confirm & Grade"}</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ListeningQuestionCard({
  q,
  idx,
  active,
  value,
  textSizeClass,
  onFocus,
  onAnswer,
}: {
  q: SafeExamQuestion;
  idx: number;
  active: boolean;
  value: string;
  textSizeClass: string;
  onFocus: () => void;
  onAnswer: (val: string) => void;
}) {
  return (
    <div
      id={`ml-q-listening-${idx}`}
      onClick={onFocus}
      className={cn(
        "space-y-3 rounded-xl border bg-white p-4 transition",
        active ? "border-[#0F213B] ring-1 ring-[#0F213B]/25" : "border-[#E5DEC9]",
      )}
    >
      <div className="flex items-start gap-2.5">
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded bg-[#0F213B] font-mono text-xs font-bold text-[#FAF6EE]">
          {idx + 1}
        </span>
        <p className={cn("font-medium text-[#141D2B]", textSizeClass)}>{q.question_text}</p>
      </div>

      {q.question_type === "gap_fill" || !q.options_json ? (
        <div className="flex items-center gap-2 pl-8">
          <span className="rounded border border-[#D4C9AF] bg-[#F5F1E8] px-2 py-1 font-mono text-xs font-semibold">
            [ {idx + 1} ]
          </span>
          <Input
            value={value}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder="ONE WORD / NUMBER..."
            className="max-w-xs border-[#D4C9AF] font-mono"
          />
        </div>
      ) : (
        <div className="grid gap-2 pl-8 sm:grid-cols-2">
          {Object.entries(q.options_json).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => onAnswer(k)}
              className={cn(
                "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition",
                value === k
                  ? "border-[#0F213B] bg-[#E8EDF4] font-medium text-[#0F213B]"
                  : "border-[#E5DEC9] hover:bg-[#F5F1E8]/60",
              )}
            >
              {k !== label && <span className="font-mono font-bold">{k}.</span>}
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ReadingQuestionCard({
  q,
  idx,
  active,
  value,
  textSizeClass,
  onFocus,
  onAnswer,
}: {
  q: SafeExamQuestion;
  idx: number;
  active: boolean;
  value: string;
  textSizeClass: string;
  onFocus: () => void;
  onAnswer: (val: string) => void;
}) {
  return (
    <div
      id={`ml-q-reading-${idx}`}
      onClick={onFocus}
      className={cn(
        "space-y-3 rounded-xl border bg-white p-4 transition",
        active ? "border-[#0F213B] ring-1 ring-[#0F213B]/25" : "border-[#E5DEC9]",
      )}
    >
      <div className="flex items-start gap-2.5">
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded bg-[#0F213B] font-mono text-xs font-bold text-[#FAF6EE]">
          {idx + 1}
        </span>
        <p className={cn("font-medium text-[#141D2B]", textSizeClass)}>{q.question_text}</p>
      </div>

      {q.question_type === "gap_fill" || !q.options_json ? (
        <div className="flex items-center gap-2 pl-8">
          <span className="rounded border border-[#D4C9AF] bg-[#F5F1E8] px-2 py-1 font-mono text-xs font-semibold">
            [ {idx + 1} ]
          </span>
          <Input
            value={value}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder="ONE WORD ONLY..."
            className="max-w-xs border-[#D4C9AF] font-mono"
          />
        </div>
      ) : (
        <div className="grid gap-2 pl-8 sm:grid-cols-2">
          {Object.entries(q.options_json).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => onAnswer(k)}
              className={cn(
                "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition",
                value === k
                  ? "border-[#0F213B] bg-[#E8EDF4] font-medium text-[#0F213B]"
                  : "border-[#E5DEC9] hover:bg-[#F5F1E8]/60",
              )}
            >
              {k !== label && <span className="font-mono font-bold">{k}.</span>}
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function InlineOpenClozePassage({
  text,
  items,
  answers,
  onAnswer,
  textSizeClass,
}: {
  text: string;
  items: { q: SafeExamQuestion; idx: number }[];
  answers: Record<string, string>;
  onAnswer: (qid: string, val: string) => void;
  textSizeClass: string;
}) {
  const tokens = text.split(/(\[\d+\]|_{2,}\s*\(\d+\)|\(\d+\)\s*_{2,})/g);
  return (
    <div className={cn("leading-loose text-[#141D2B]", textSizeClass)}>
      {tokens.map((tok, i) => {
        const m = tok.match(/(\d+)/);
        if (m && (tok.includes("[") || tok.includes("_"))) {
          const num = Number(m[1]);
          const matchedItem = items[num - 1] ?? items.find((x) => x.idx + 1 === num);
          if (matchedItem) {
            return (
              <span key={i} className="mx-1 inline-flex items-center gap-1 align-baseline">
                <span className="rounded bg-[#0F213B] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FAF6EE]">
                  {matchedItem.idx + 1}
                </span>
                <input
                  type="text"
                  value={answers[matchedItem.q.id] ?? ""}
                  onChange={(e) => onAnswer(matchedItem.q.id, e.target.value)}
                  className="h-7 w-28 rounded border border-[#0F213B]/40 bg-[#FFFDF9] px-2 font-mono text-xs font-semibold text-[#0F213B]"
                />
              </span>
            );
          }
        }
        return (
          <span key={i} className="whitespace-pre-line">
            {tok}
          </span>
        );
      })}
    </div>
  );
}
