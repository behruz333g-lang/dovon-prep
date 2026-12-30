"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  HelpCircle,
  LogOut,
  Mic,
  Play,
  Settings,
  Sparkles,
  Square,
  Volume2,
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
  CbtWritingVisual,
  formatMmSs,
  type CbtTextHighlight,
} from "@/components/exam/shared-cbt-helpers";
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

type IeltsSection = "listening" | "reading" | "writing" | "speaking";
type ContrastTheme = "standard" | "dark" | "high_contrast";
type FontSizeMode = "standard" | "large" | "xlarge";

interface PassageGroup {
  partNumber: number;
  groupId: string;
  title: string;
  text: string;
  questions: SafeExamQuestion[];
  startIdx: number;
}

interface QuestionBlock {
  type: string;
  label: string;
  instruction: string;
  items: { q: SafeExamQuestion; globalIdx: number }[];
}

function getBlockMeta(type: string, partNumber: number): { label: string; instruction: string } {
  switch (type) {
    case "tfng":
      return {
        label: "TRUE / FALSE / NOT GIVEN",
        instruction:
          "Do the following statements agree with the information given in the passage? Choose TRUE, FALSE, or NOT GIVEN.",
      };
    case "gap_fill":
      return {
        label: "Completion",
        instruction:
          partNumber === 1
            ? "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer."
            : "Complete the summary below. Choose ONE WORD ONLY from the passage/recording for each answer.",
      };
    case "matching":
      return {
        label: "Matching",
        instruction: "Match each item with the correct letter or heading listed.",
      };
    default:
      return {
        label: "Multiple Choice",
        instruction: "Choose the correct letter, A, B, C, or D.",
      };
  }
}

function groupIntoPassages(questions: SafeExamQuestion[]): PassageGroup[] {
  const groups: PassageGroup[] = [];
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const gid = q.passage_group_id ?? `part-${q.part_number}`;
    const last = groups[groups.length - 1];
    if (last && last.groupId === gid && last.partNumber === q.part_number) {
      last.questions.push(q);
    } else {
      groups.push({
        partNumber: q.part_number,
        groupId: gid,
        title: q.passage_title ?? `Part ${q.part_number}`,
        text: q.passage_or_transcript,
        questions: [q],
        startIdx: i,
      });
    }
  }
  return groups;
}

function buildContiguousBlocks(group: PassageGroup): QuestionBlock[] {
  const blocks: QuestionBlock[] = [];
  for (let i = 0; i < group.questions.length; i++) {
    const q = group.questions[i];
    const globalIdx = group.startIdx + i;
    const prev = blocks[blocks.length - 1];
    if (prev && prev.type === q.question_type) {
      prev.items.push({ q, globalIdx });
    } else {
      const meta = getBlockMeta(q.question_type, group.partNumber);
      blocks.push({
        type: q.question_type,
        label: meta.label,
        instruction: meta.instruction,
        items: [{ q, globalIdx }],
      });
    }
  }
  return blocks;
}

export function IeltsCbtSimulator({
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
  const candidateId = `CAND-${attemptId.slice(0, 6).toUpperCase()}`;

  const [section, setSection] = React.useState<IeltsSection>(
    listeningQuestions.length > 0 ? "listening" : "reading",
  );
  const [answers, setAnswers] = React.useState<Record<string, string>>(initialAnswers);
  const [writingTexts, setWritingTexts] =
    React.useState<Record<string, string>>(initialWritingTexts);
  const [reviewedIds, setReviewedIds] = React.useState<string[]>([]);
  const [highlightsByKey, setHighlightsByKey] = React.useState<
    Record<string, CbtTextHighlight[]>
  >({});

  // Timers (Listening ~30m, Reading 60m, Writing 60m shared)
  const [sectionSeconds, setSectionSeconds] = React.useState<Record<IeltsSection, number>>({
    listening: 1800,
    reading: 3600,
    writing: 3600,
    speaking: 900,
  });

  // Listening state
  const [listeningMode, setListeningMode] = React.useState<"strict" | "practice">("strict");
  const [activeListenPart, setActiveListenPart] = React.useState(1);
  const [activeListenIdx, setActiveListenIdx] = React.useState(0);
  const [strictPlaybackPart, setStrictPlaybackPart] = React.useState<number | null>(null);
  const [strictPlaybackDone, setStrictPlaybackDone] = React.useState(false);
  const [reviewCheckSeconds, setReviewCheckSeconds] = React.useState<number | null>(null);
  const [volume, setVolume] = React.useState(0.95);
  const [speechRate, setSpeechRate] = React.useState(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);

  // Reading state
  const [activeReadPart, setActiveReadPart] = React.useState(1);
  const [activeReadIdx, setActiveReadIdx] = React.useState(0);
  const [splitRatio, setSplitRatio] = React.useState(50);
  const splitContainerRef = React.useRef<HTMLDivElement>(null);
  const resizingRef = React.useRef(false);

  // Writing & Speaking state
  const [activeWritingIdx, setActiveWritingIdx] = React.useState(0);
  const [savingWriting, setSavingWriting] = React.useState(false);
  const [writingEvalText, setWritingEvalText] = React.useState<Record<string, string>>({});

  const [activeSpeakingIdx, setActiveSpeakingIdx] = React.useState(0);
  const [speakingPhase, setSpeakingPhase] = React.useState<"idle" | "prep" | "speak">("idle");
  const [speakingTimer, setSpeakingTimer] = React.useState(0);
  const [recording, setRecording] = React.useState(false);
  const [audioBlob, setAudioBlob] = React.useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = React.useState<string | null>(null);
  const [speakingResultText, setSpeakingResultText] = React.useState<string | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);

  // Accessibility & UI modals
  const [contrast, setContrast] = React.useState<ContrastTheme>("standard");
  const [fontSize, setFontSize] = React.useState<FontSizeMode>("standard");
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [helpOpen, setHelpOpen] = React.useState(false);
  const [submitOpen, setSubmitOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const listeningGroups = React.useMemo(
    () => groupIntoPassages(listeningQuestions),
    [listeningQuestions],
  );
  const readingGroups = React.useMemo(
    () => groupIntoPassages(readingQuestions),
    [readingQuestions],
  );

  // Section clock tick
  React.useEffect(() => {
    const tmr = window.setInterval(() => {
      setSectionSeconds((prev) => ({
        ...prev,
        [section]: Math.max(0, prev[section] - 1),
      }));
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [section]);

  // 2-minute official CD-IELTS Listening Review countdown
  React.useEffect(() => {
    if (reviewCheckSeconds === null || reviewCheckSeconds <= 0) return;
    const tmr = window.setInterval(() => {
      setReviewCheckSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [reviewCheckSeconds]);

  // Debounced autosave
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      void saveMultiExamProgressAction(attemptId, { answers, writingTexts });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [attemptId, answers, writingTexts]);

  // Draggable splitter for Reading
  React.useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!resizingRef.current || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitRatio(Math.min(70, Math.max(30, pct)));
    }
    function onUp() {
      resizingRef.current = false;
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  // Cleanup TTS on unmount
  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speaking cue-card countdown
  React.useEffect(() => {
    if (speakingPhase === "idle" || speakingTimer <= 0) return;
    const tmr = window.setInterval(() => {
      setSpeakingTimer((prev) => {
        if (prev <= 1) {
          const sp = speakingPrompts[activeSpeakingIdx];
          if (speakingPhase === "prep" && sp) {
            setSpeakingPhase("speak");
            return sp.speak_sec;
          }
          setSpeakingPhase("idle");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [speakingPhase, speakingTimer, speakingPrompts, activeSpeakingIdx]);

  function stopTts() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setStrictPlaybackPart(null);
  }

  function speakGroupIndex(groupIdx: number, cascadeStrict: boolean) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const grp = listeningGroups[groupIdx];
    if (!grp) {
      setIsPlayingAudio(false);
      setStrictPlaybackPart(null);
      if (cascadeStrict) {
        setStrictPlaybackDone(true);
        setReviewCheckSeconds(120);
        toast.info("Listening audio complete. 2-minute official answer review started.");
      }
      return;
    }

    window.speechSynthesis.cancel();
    setActiveListenPart(grp.partNumber);
    setActiveListenIdx(grp.startIdx);
    const utter = new SpeechSynthesisUtterance(grp.text);
    const voice = selectPreferredEnglishVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "en-GB";
    }
    utter.volume = volume;
    utter.rate = cascadeStrict ? 1.0 : speechRate;
    setIsPlayingAudio(true);
    setStrictPlaybackPart(grp.partNumber);
    utter.onend = () => {
      if (cascadeStrict) {
        speakGroupIndex(groupIdx + 1, true);
      } else {
        setIsPlayingAudio(false);
        setStrictPlaybackPart(null);
      }
    };
    window.speechSynthesis.speak(utter);
  }

  function toggleReviewed(qid: string) {
    setReviewedIds((prev) =>
      prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid],
    );
  }

  async function handleSaveAndGradeWriting(prompt: Tables<"writing_prompts">) {
    const text = (writingTexts[prompt.id] ?? "").trim();
    if (text.split(/\s+/).filter(Boolean).length < 15) {
      toast.error("Please write at least 15 words before saving/grading.");
      return;
    }
    setSavingWriting(true);
    try {
      const saved = await submitWritingEssayAction({
        promptId: prompt.id,
        examType: "ielts",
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
        feedback?: { overall_band?: number; strengths?: string[] };
        error?: string;
      };
      if (res.ok && data.feedback) {
        setWritingEvalText((prev) => ({
          ...prev,
          [prompt.id]: `Estimated Band ${data.feedback?.overall_band ?? "—"} · ${(data.feedback?.strengths ?? [])[0] ?? "Saved to your Writing history."}`,
        }));
        toast.success(`Writing evaluated: Band ${data.feedback.overall_band ?? "—"}`);
      } else {
        toast.success("Essay saved to your profile.");
      }
    } finally {
      setSavingWriting(false);
    }
  }

  async function toggleMicRecording() {
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }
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
      toast.error("Microphone permission denied or unavailable.");
    }
  }

  async function handleSubmitSpeaking(prompt: Tables<"speaking_prompts">) {
    setSavingWriting(true);
    try {
      let audioPath: string | null = null;
      if (audioBlob && audioBlob.size > 0) {
        const supabase = createClient();
        const filePath = `${userId}/${crypto.randomUUID()}.webm`;
        const { error: upErr } = await supabase.storage
          .from("speaking-audio")
          .upload(filePath, audioBlob, { contentType: "audio/webm" });
        if (!upErr) audioPath = filePath;
      }
      const res = await submitSpeakingAttemptAction({
        promptId: prompt.id,
        examType: "ielts",
        audioUrl: audioPath,
        notes: "",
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
        feedback?: { overall_band?: number; transcript?: string };
      };
      if (evalRes.ok && data.feedback) {
        setSpeakingResultText(
          `Estimated Band ${data.feedback.overall_band ?? "—"} · ${data.feedback.transcript ?? ""}`,
        );
        toast.success(`Speaking graded: Band ${data.feedback.overall_band ?? "—"}`);
      } else {
        toast.success("Speaking recording saved.");
      }
    } finally {
      setSavingWriting(false);
    }
  }

  async function handleSubmitMockExam() {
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
      examType: "ielts",
      answers: payload,
    });
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error || "Could not submit exam");
      return;
    }
    toast.success("IELTS Academic Mock graded!");
    router.refresh();
  }

  // Contrast & Font classes
  const themeClasses =
    contrast === "high_contrast"
      ? "bg-black text-[#FACC15] border-[#FACC15]/40"
      : contrast === "dark"
        ? "bg-[#0F172A] text-[#F8FAFC] border-[#334155]"
        : "bg-[#FFFDF9] text-[#141D2B] border-[#E5DEC9]";

  const chromeClasses =
    contrast === "high_contrast"
      ? "bg-[#111111] text-[#FACC15] border-[#FACC15]/40"
      : contrast === "dark"
        ? "bg-[#1E293B] text-[#F8FAFC] border-[#334155]"
        : "bg-[#F5F1E8] text-[#0F213B] border-[#E5DEC9]";

  const surfaceClasses =
    contrast === "high_contrast"
      ? "bg-[#0A0A0A] text-[#FACC15] border-[#FACC15]/40"
      : contrast === "dark"
        ? "bg-[#1E293B]/60 text-[#F8FAFC] border-[#334155]"
        : "bg-white text-[#141D2B] border-[#E5DEC9]";

  const textSizeClass =
    fontSize === "xlarge" ? "text-lg" : fontSize === "large" ? "text-base" : "text-sm";

  const secsLeft = sectionSeconds[section];
  const minsLeft = Math.ceil(secsLeft / 60);
  const clockUrgent = secsLeft <= 300;
  const clockWarn = secsLeft <= 600 && secsLeft > 300;

  const activeListeningGroup =
    listeningGroups.find((g) => g.partNumber === activeListenPart) ?? listeningGroups[0];
  const activeReadingGroup =
    readingGroups.find((g) => g.partNumber === activeReadPart) ?? readingGroups[0];

  const activeBottomList =
    section === "listening"
      ? listeningQuestions
      : section === "reading"
        ? readingQuestions
        : [];
  const activeBottomIdx = section === "listening" ? activeListenIdx : activeReadIdx;
  const activeBottomQ = activeBottomList[activeBottomIdx] ?? null;

  function jumpToQuestion(sec: "listening" | "reading", idx: number) {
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
      document.getElementById(`cbt-q-${sec}-${idx}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 30);
  }

  return (
    <div className={cn("fixed inset-0 z-40 flex h-dvh w-screen flex-col overflow-hidden", themeClasses)}>
      {/* IDP CD-IELTS Top Header Bar */}
      <header
        className={cn(
          "flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6",
          chromeClasses,
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="orbis-serif text-sm font-bold tracking-wider uppercase">
                Orbis • IELTS Academic
              </span>
              <Badge variant="outline" className="font-mono text-[10px]">
                {candidateId}
              </Badge>
            </div>
            <p className="truncate text-xs opacity-75">
              {title} · {candidateName}
            </p>
          </div>
        </div>

        {/* Center IDP Clock */}
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-1 font-mono text-sm font-bold",
              clockUrgent
                ? "animate-pulse border-[#9E2F36] bg-[#FBECEE] text-[#9E2F36]"
                : clockWarn
                  ? "border-[#A66D1F] bg-[#FBF3E4] text-[#A66D1F]"
                  : "border-current/25",
            )}
          >
            <Clock className="size-4" />
            <span>
              {secsLeft <= 600
                ? `${formatMmSs(secsLeft)} remaining`
                : `${minsLeft} minutes remaining`}
            </span>
          </div>

          {section === "listening" && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Volume2 className="size-4 opacity-80" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Audio Volume"
                className="w-20 accent-[#0F213B]"
              />
            </div>
          )}
        </div>

        {/* Right IDP Controls */}
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => setSettingsOpen(true)}
            className="gap-1 border-current/25"
          >
            <Settings className="size-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => setHelpOpen(true)}
            className="gap-1 border-current/25"
          >
            <HelpCircle className="size-3.5" />
            <span className="hidden sm:inline">Help</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => {
              stopTts();
              router.push("/ielts/mock-tests");
            }}
            className="gap-1"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">Save &amp; Exit</span>
          </Button>
        </div>
      </header>

      {/* Section Tabs Ribbon */}
      <div className={cn("flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-1.5 sm:px-6", chromeClasses)}>
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "listening", label: `1. Listening (${listeningQuestions.length})` },
              { id: "reading", label: `2. Reading (${readingQuestions.length})` },
              { id: "writing", label: `3. Writing (${writingPrompts.length})` },
              { id: "speaking", label: `4. Speaking (${speakingPrompts.length})` },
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
                "rounded-md px-3 py-1 text-xs font-semibold transition",
                section === tab.id
                  ? "bg-[#0F213B] text-[#FAF6EE]"
                  : "opacity-75 hover:bg-black/5 hover:opacity-100",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Button
          type="button"
          size="xs"
          onClick={() => setSubmitOpen(true)}
          className="bg-[#1E6049] text-white hover:bg-[#1E6049]/90"
        >
          Submit Mock Exam
        </Button>
      </div>

      {/* Main Content Area */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {/* LISTENING SECTION */}
        {section === "listening" && activeListeningGroup && (
          <div className="flex h-full flex-col overflow-y-auto px-4 py-5 sm:px-8">
            <div className="mx-auto w-full max-w-4xl space-y-5">
              {/* Strict Official CD-IELTS vs Practice Mode Audio Controller */}
              <div className={cn("flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5", surfaceClasses)}>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      stopTts();
                      setListeningMode("strict");
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-semibold",
                      listeningMode === "strict"
                        ? "bg-[#0F213B] text-[#FAF6EE]"
                        : "border border-current/20 opacity-75",
                    )}
                  >
                    Strict CD-IELTS Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopTts();
                      setListeningMode("practice");
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-semibold",
                      listeningMode === "practice"
                        ? "bg-[#0F213B] text-[#FAF6EE]"
                        : "border border-current/20 opacity-75",
                    )}
                  >
                    Practice Mode
                  </button>

                  {reviewCheckSeconds !== null && (
                    <Badge className="bg-[#B89352] font-mono text-[#0F213B]">
                      2-Min Review Time: {formatMmSs(reviewCheckSeconds)}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {listeningMode === "practice" && (
                    <select
                      aria-label="Audio speed"
                      value={speechRate}
                      onChange={(e) => setSpeechRate(Number(e.target.value))}
                      className="h-8 rounded-md border border-current/25 bg-transparent px-2 font-mono text-xs"
                    >
                      <option value={0.85}>0.85x</option>
                      <option value={1}>1.0x</option>
                      <option value={1.15}>1.15x</option>
                      <option value={1.25}>1.25x</option>
                    </select>
                  )}

                  {isPlayingAudio ? (
                    listeningMode === "practice" ? (
                      <Button type="button" size="sm" variant="destructive" onClick={stopTts}>
                        <Square className="mr-1.5 size-3.5" /> Stop Audio
                      </Button>
                    ) : (
                      <Badge className="gap-1.5 bg-[#0F213B] px-3 py-1.5 text-[#FAF6EE]">
                        <Headphones className="size-3.5 animate-pulse text-[#DFC99B]" />
                        <span>Playing Part {strictPlaybackPart} (No Rewind)</span>
                      </Badge>
                    )
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      disabled={listeningMode === "strict" && strictPlaybackDone}
                      onClick={() => {
                        if (listeningMode === "strict") {
                          speakGroupIndex(0, true);
                        } else {
                          const idx = listeningGroups.findIndex(
                            (g) => g.partNumber === activeListenPart,
                          );
                          speakGroupIndex(Math.max(0, idx), false);
                        }
                      }}
                      className="gap-1.5 bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
                    >
                      <Play className="size-3.5" />
                      <span>
                        {listeningMode === "strict"
                          ? strictPlaybackDone
                            ? "Recording Finished"
                            : "Start Official Listening Audio (Parts 1–4)"
                          : `Play Part ${activeListenPart} Audio`}
                      </span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Part Banner */}
              <div className={cn("rounded-xl border p-4", chromeClasses)}>
                <h2 className="text-base font-bold">
                  Part {activeListeningGroup.partNumber} — Questions {activeListeningGroup.startIdx + 1}–
                  {activeListeningGroup.startIdx + activeListeningGroup.questions.length}
                </h2>
                <p className="mt-0.5 text-xs font-medium opacity-80">
                  {activeListeningGroup.title}
                </p>
              </div>

              {/* Contiguous Question Blocks */}
              {buildContiguousBlocks(activeListeningGroup).map((blk, bIdx) => (
                <div key={bIdx} className={cn("space-y-4 rounded-xl border p-5", surfaceClasses)}>
                  <div className="border-b border-current/15 pb-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Questions {blk.items[0].globalIdx + 1}–
                      {blk.items[blk.items.length - 1].globalIdx + 1} · {blk.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">{blk.instruction}</p>
                  </div>

                  <div className="space-y-4">
                    {blk.items.map(({ q, globalIdx }) => (
                      <div
                        key={q.id}
                        id={`cbt-q-listening-${globalIdx}`}
                        onClick={() => setActiveListenIdx(globalIdx)}
                        className={cn(
                          "space-y-2.5 rounded-lg border p-3.5 transition",
                          activeListenIdx === globalIdx
                            ? "border-[#0F213B] ring-1 ring-[#0F213B]/30"
                            : "border-current/15",
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded bg-[#0F213B] font-mono text-xs font-bold text-[#FAF6EE]">
                            {globalIdx + 1}
                          </span>
                          <div className={cn("flex-1 font-medium leading-relaxed", textSizeClass)}>
                            {q.question_text}
                          </div>
                        </div>

                        {q.question_type === "gap_fill" || !q.options_json ? (
                          <div className="flex items-center gap-2 pl-8">
                            <span className="rounded border border-current/25 px-2 py-1 font-mono text-xs font-semibold">
                              [ {globalIdx + 1} ]
                            </span>
                            <Input
                              value={answers[q.id] ?? ""}
                              onChange={(e) =>
                                setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              placeholder="Type exact answer..."
                              className="max-w-xs border-current/30 bg-transparent font-mono"
                            />
                          </div>
                        ) : (
                          <div className="grid gap-2 pl-8 sm:grid-cols-2">
                            {Object.entries(q.options_json).map(([k, label]) => (
                              <button
                                key={k}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: k }))
                                }
                                className={cn(
                                  "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition",
                                  answers[q.id] === k
                                    ? "border-[#0F213B] bg-[#E8EDF4] font-medium text-[#0F213B]"
                                    : "border-current/20 hover:bg-black/5",
                                )}
                              >
                                {k !== label && (
                                  <span className="font-mono font-bold">{k}.</span>
                                )}
                                <span>{label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* READING SECTION — DRAGGABLE SPLIT SCREEN */}
        {section === "reading" && activeReadingGroup && (
          <div ref={splitContainerRef} className="flex h-full flex-col md:flex-row">
            {/* Left Passage Pane */}
            <section
              style={{ "--pane-width": `${splitRatio}%` } as React.CSSProperties}
              className={cn(
                "min-h-0 overflow-y-auto border-b p-5 md:w-(--pane-width) md:border-r md:border-b-0 md:p-7",
                surfaceClasses,
              )}
            >
              <div className="mb-4 flex items-center justify-between border-b border-current/15 pb-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                    Reading Passage {activeReadingGroup.partNumber}
                  </p>
                  <h2 className="orbis-serif text-xl font-semibold">
                    {activeReadingGroup.title}
                  </h2>
                </div>
                <Badge variant="outline" className="text-[11px]">
                  Select text to Highlight / Note
                </Badge>
              </div>
              <CbtHighlightableText
                text={activeReadingGroup.text}
                highlights={highlightsByKey[activeReadingGroup.groupId] ?? []}
                onAddHighlight={(h) =>
                  setHighlightsByKey((prev) => ({
                    ...prev,
                    [activeReadingGroup.groupId]: [
                      ...(prev[activeReadingGroup.groupId] ?? []),
                      h,
                    ],
                  }))
                }
                onRemoveHighlight={(hid) =>
                  setHighlightsByKey((prev) => ({
                    ...prev,
                    [activeReadingGroup.groupId]: (
                      prev[activeReadingGroup.groupId] ?? []
                    ).filter((x) => x.id !== hid),
                  }))
                }
                onClearAll={() =>
                  setHighlightsByKey((prev) => ({
                    ...prev,
                    [activeReadingGroup.groupId]: [],
                  }))
                }
                className={cn("leading-relaxed", textSizeClass)}
              />
            </section>

            {/* Draggable Splitter */}
            <div
              role="separator"
              aria-orientation="vertical"
              onMouseDown={() => {
                resizingRef.current = true;
              }}
              className="hidden w-1.5 shrink-0 cursor-col-resize bg-[#E5DEC9] hover:bg-[#B89352] md:block"
            />

            {/* Right Contiguous Question Blocks Pane */}
            <section className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 md:p-7">
              {buildContiguousBlocks(activeReadingGroup).map((blk, bIdx) => (
                <div key={bIdx} className={cn("space-y-4 rounded-xl border p-4", surfaceClasses)}>
                  <div className="border-b border-current/15 pb-2">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Questions {blk.items[0].globalIdx + 1}–
                      {blk.items[blk.items.length - 1].globalIdx + 1} · {blk.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold">{blk.instruction}</p>
                  </div>

                  <div className="space-y-4">
                    {blk.items.map(({ q, globalIdx }) => (
                      <div
                        key={q.id}
                        id={`cbt-q-reading-${globalIdx}`}
                        onClick={() => setActiveReadIdx(globalIdx)}
                        className={cn(
                          "space-y-2.5 rounded-lg border p-3.5 transition",
                          activeReadIdx === globalIdx
                            ? "border-[#0F213B] ring-1 ring-[#0F213B]/30"
                            : "border-current/15",
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded bg-[#0F213B] font-mono text-xs font-bold text-[#FAF6EE]">
                            {globalIdx + 1}
                          </span>
                          <div className={cn("flex-1 font-medium leading-relaxed", textSizeClass)}>
                            <CbtHighlightableText
                              text={q.question_text}
                              highlights={highlightsByKey[q.id] ?? []}
                              onAddHighlight={(h) =>
                                setHighlightsByKey((prev) => ({
                                  ...prev,
                                  [q.id]: [...(prev[q.id] ?? []), h],
                                }))
                              }
                              onRemoveHighlight={(hid) =>
                                setHighlightsByKey((prev) => ({
                                  ...prev,
                                  [q.id]: (prev[q.id] ?? []).filter((x) => x.id !== hid),
                                }))
                              }
                              onClearAll={() =>
                                setHighlightsByKey((prev) => ({ ...prev, [q.id]: [] }))
                              }
                            />
                          </div>
                        </div>

                        {q.question_type === "gap_fill" || !q.options_json ? (
                          <div className="flex items-center gap-2 pl-8">
                            <span className="rounded border border-current/25 px-2 py-1 font-mono text-xs font-semibold">
                              [ {globalIdx + 1} ]
                            </span>
                            <Input
                              value={answers[q.id] ?? ""}
                              onChange={(e) =>
                                setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              placeholder="Type exact word..."
                              className="max-w-xs border-current/30 bg-transparent font-mono"
                            />
                          </div>
                        ) : (
                          <div className="grid gap-2 pl-8 sm:grid-cols-2">
                            {Object.entries(q.options_json).map(([k, label]) => (
                              <button
                                key={k}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: k }))
                                }
                                className={cn(
                                  "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition",
                                  answers[q.id] === k
                                    ? "border-[#0F213B] bg-[#E8EDF4] font-medium text-[#0F213B]"
                                    : "border-current/20 hover:bg-black/5",
                                )}
                              >
                                {k !== label && (
                                  <span className="font-mono font-bold">{k}.</span>
                                )}
                                <span>{label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {/* WRITING SECTION — 60:00 SHARED TIMER, FREE SWITCHING */}
        {section === "writing" && (
          <div className="flex h-full flex-col overflow-hidden">
            <div className={cn("flex items-center justify-between border-b px-4 py-2 sm:px-6", chromeClasses)}>
              <div className="flex items-center gap-2">
                {writingPrompts.map((wp, idx) => (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setActiveWritingIdx(idx)}
                    className={cn(
                      "rounded-md px-3 py-1 text-xs font-semibold",
                      activeWritingIdx === idx
                        ? "bg-[#0F213B] text-[#FAF6EE]"
                        : "border border-current/20 opacity-75",
                    )}
                  >
                    Part {idx + 1} ({wp.min_words}+ words)
                  </button>
                ))}
              </div>
              <span className="text-xs opacity-75">
                60:00 shared Writing timer · Spellcheck disabled
              </span>
            </div>

            {writingPrompts[activeWritingIdx] ? (
              <div className="grid min-h-0 flex-1 md:grid-cols-2">
                <div className={cn("min-h-0 space-y-4 overflow-y-auto border-b p-6 md:border-r md:border-b-0", surfaceClasses)}>
                  <Badge variant="outline" className="uppercase">
                    Writing Part {activeWritingIdx + 1}
                  </Badge>
                  <h2 className="orbis-serif text-xl font-semibold">
                    {writingPrompts[activeWritingIdx].title}
                  </h2>
                  <p className={cn("leading-relaxed whitespace-pre-line", textSizeClass)}>
                    {writingPrompts[activeWritingIdx].prompt_text}
                  </p>
                  <CbtWritingVisual visualJson={writingPrompts[activeWritingIdx].visual_data_json} />
                </div>

                <div className="flex min-h-0 flex-col gap-3 overflow-y-auto p-6">
                  {(() => {
                    const wp = writingPrompts[activeWritingIdx];
                    const essay = writingTexts[wp.id] ?? "";
                    const wc = essay.trim().split(/\s+/).filter(Boolean).length;
                    return (
                      <>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-semibold">
                            Words: {wc} / {wp.min_words}+ recommended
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
                          placeholder="Type your IELTS Academic response here..."
                          className={cn("min-h-[320px] flex-1 resize-none border-current/25 bg-transparent leading-relaxed", textSizeClass)}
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
              <div className="p-8 text-center text-sm opacity-70">
                No writing prompts attached to this mock.
              </div>
            )}
          </div>
        )}

        {/* SPEAKING SECTION */}
        {section === "speaking" && (
          <div className="h-full overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto max-w-3xl space-y-5">
              <div className="flex flex-wrap gap-2">
                {speakingPrompts.map((sp, idx) => (
                  <Button
                    key={sp.id}
                    type="button"
                    size="sm"
                    variant={activeSpeakingIdx === idx ? "default" : "outline"}
                    onClick={() => {
                      setActiveSpeakingIdx(idx);
                      setSpeakingPhase("idle");
                      setSpeakingTimer(0);
                      setAudioBlob(null);
                      setAudioPreviewUrl(null);
                      setSpeakingResultText(null);
                    }}
                  >
                    {sp.part_label}
                  </Button>
                ))}
              </div>

              {speakingPrompts[activeSpeakingIdx] ? (
                (() => {
                  const sp = speakingPrompts[activeSpeakingIdx];
                  const bullets = Array.isArray(sp.cue_card_bullets_json)
                    ? (sp.cue_card_bullets_json as string[])
                    : [];
                  const followUps = Array.isArray(sp.follow_up_questions_json)
                    ? (sp.follow_up_questions_json as string[])
                    : [];
                  return (
                    <div className={cn("space-y-4 rounded-xl border p-6", surfaceClasses)}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="outline">{sp.part_label}</Badge>
                        {speakingPhase !== "idle" && (
                          <Badge className="bg-[#0F213B] font-mono text-[#FAF6EE]">
                            {speakingPhase === "prep" ? "Prep" : "Speak"}: {formatMmSs(speakingTimer)}
                          </Badge>
                        )}
                      </div>
                      <h2 className="orbis-serif text-xl font-semibold">{sp.topic}</h2>
                      {bullets.length > 0 && (
                        <ul className="list-disc space-y-1.5 pl-5 text-sm">
                          {bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {followUps.length > 0 && (
                        <div className="rounded-lg border border-current/15 p-3.5 text-sm">
                          <p className="mb-1 text-xs font-bold uppercase opacity-75">
                            Follow-Up Questions
                          </p>
                          <ul className="list-disc space-y-1 pl-4">
                            {followUps.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            if (sp.prep_sec > 0) {
                              setSpeakingPhase("prep");
                              setSpeakingTimer(sp.prep_sec);
                            } else {
                              setSpeakingPhase("speak");
                              setSpeakingTimer(sp.speak_sec);
                            }
                          }}
                        >
                          <Clock className="mr-1.5 size-4" /> Start Official Timer
                        </Button>
                        <Button
                          type="button"
                          variant={recording ? "destructive" : "default"}
                          onClick={() => void toggleMicRecording()}
                        >
                          {recording ? (
                            <>
                              <Square className="mr-1.5 size-4" /> Stop Mic
                            </>
                          ) : (
                            <>
                              <Mic className="mr-1.5 size-4" /> Record Answer
                            </>
                          )}
                        </Button>
                        {audioBlob && (
                          <Button
                            type="button"
                            disabled={savingWriting}
                            onClick={() => void handleSubmitSpeaking(sp)}
                            className="bg-[#1E6049] text-white"
                          >
                            <Sparkles className="mr-1.5 size-4" /> Evaluate with AI
                          </Button>
                        )}
                      </div>

                      {audioPreviewUrl && (
                        <audio controls src={audioPreviewUrl} className="w-full" />
                      )}
                      {speakingResultText && (
                        <div className="rounded-lg border border-[#1E6049]/40 bg-[#E9F4EF] p-3 text-xs font-medium text-[#1E6049]">
                          {speakingResultText}
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <p className="text-sm opacity-75">No speaking prompts attached to this mock.</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Iconic IDP Bottom Navigation Bar (Listening & Reading) */}
      {(section === "listening" || section === "reading") && (
        <footer
          className={cn(
            "flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 sm:px-6",
            chromeClasses,
          )}
        >
          {/* Left: Review Checkbox (Square -> Circle toggle!) + Part Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            {activeBottomQ && (
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold select-none">
                <input
                  type="checkbox"
                  checked={reviewedIds.includes(activeBottomQ.id)}
                  onChange={() => toggleReviewed(activeBottomQ.id)}
                  className="size-4 accent-[#0F213B]"
                />
                <span>Review</span>
              </label>
            )}

            <div className="flex items-center gap-1">
              {(section === "listening" ? [1, 2, 3, 4] : [1, 2, 3]).map((partNum) => {
                const isActivePart =
                  section === "listening"
                    ? activeListenPart === partNum
                    : activeReadPart === partNum;
                return (
                  <button
                    key={partNum}
                    type="button"
                    onClick={() => {
                      const list = section === "listening" ? listeningQuestions : readingQuestions;
                      const firstIdx = list.findIndex((q) => q.part_number === partNum);
                      if (firstIdx >= 0) jumpToQuestion(section, firstIdx);
                    }}
                    className={cn(
                      "rounded px-2 py-1 text-xs font-semibold",
                      isActivePart ? "bg-[#0F213B] text-[#FAF6EE]" : "opacity-75 hover:bg-black/5",
                    )}
                  >
                    {section === "listening" ? `Part ${partNum}` : `Passage ${partNum}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Inline Question Tiles Strip */}
          <div className="flex max-w-full flex-wrap items-center gap-1 overflow-x-auto py-0.5">
            {activeBottomList.map((q, idx) => {
              const answered = Boolean((answers[q.id] ?? "").trim());
              const flagged = reviewedIds.includes(q.id);
              const active = idx === activeBottomIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpToQuestion(section, idx)}
                  className={cn(
                    "flex size-6 items-center justify-center border font-mono text-[11px] font-semibold transition",
                    flagged ? "rounded-full border-[#B89352]" : "rounded-xs",
                    active && "ring-2 ring-[#B89352]",
                    answered
                      ? "border-[#0F213B] bg-[#0F213B] text-[#FAF6EE]"
                      : "border-current/30 bg-transparent",
                  )}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Right: Arrows */}
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="icon-xs"
              variant="outline"
              disabled={activeBottomIdx <= 0}
              onClick={() => jumpToQuestion(section, activeBottomIdx - 1)}
              aria-label="Previous question"
            >
              <ArrowLeft className="size-3.5" />
            </Button>
            <Button
              type="button"
              size="icon-xs"
              variant="outline"
              disabled={activeBottomIdx >= activeBottomList.length - 1}
              onClick={() => jumpToQuestion(section, activeBottomIdx + 1)}
              aria-label="Next question"
            >
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </footer>
      )}

      {/* IDP Settings Accessibility Modal */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="bg-[#FFFDF9] text-[#141D2B]">
          <DialogHeader>
            <DialogTitle>CD-IELTS Display &amp; Accessibility Settings</DialogTitle>
            <DialogDescription>
              Customize contrast and text size just like the official IDP test computer.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-[#4C5768]">Contrast</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    { id: "standard", label: "Standard (Black on Ivory)" },
                    { id: "dark", label: "White on Black" },
                    { id: "high_contrast", label: "Yellow on Black" },
                  ] as const
                ).map((c) => (
                  <Button
                    key={c.id}
                    type="button"
                    size="sm"
                    variant={contrast === c.id ? "default" : "outline"}
                    onClick={() => setContrast(c.id)}
                    className="h-auto py-2 text-xs whitespace-normal"
                  >
                    {c.label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-[#4C5768]">Text Size</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "standard", label: "Standard" },
                    { id: "large", label: "Large" },
                    { id: "xlarge", label: "Extra Large" },
                  ] as const
                ).map((sz) => (
                  <Button
                    key={sz.id}
                    type="button"
                    size="sm"
                    variant={fontSize === sz.id ? "default" : "outline"}
                    onClick={() => setFontSize(sz.id)}
                  >
                    {sz.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Help Modal */}
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="bg-[#FFFDF9] text-[#141D2B]">
          <DialogHeader>
            <DialogTitle>IDP CD-IELTS Simulator Guide</DialogTitle>
          </DialogHeader>
          <ul className="list-disc space-y-2 pl-5 text-sm text-[#4C5768]">
            <li>
              <strong>Highlight &amp; Notes:</strong> Select any text inside a Reading passage or question to highlight in yellow or attach a sticky note.
            </li>
            <li>
              <strong>Review Checkbox:</strong> Check the <strong>Review</strong> box in the bottom bar to turn any question tile into a circle for quick revisiting.
            </li>
            <li>
              <strong>Listening Modes:</strong> Choose <strong>Strict CD-IELTS Mode</strong> for realistic one-pass playback followed by a 2-minute answer review, or <strong>Practice Mode</strong> for speed/part replay.
            </li>
            <li>
              <strong>Writing:</strong> Switch freely between Part 1 and Part 2 during the shared 60-minute Writing timer.
            </li>
          </ul>
        </DialogContent>
      </Dialog>

      {/* Submit Confirmation Modal */}
      <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
        <DialogContent className="bg-[#FFFDF9] text-[#141D2B]">
          <DialogHeader>
            <DialogTitle>Submit IELTS Academic Mock Exam?</DialogTitle>
            <DialogDescription>
              Your Listening and Reading sections will be graded immediately for your official 0.5-band report.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 rounded-xl border border-[#E5DEC9] bg-[#F5F1E8] p-3.5 text-sm">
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
              Continue Testing
            </Button>
            <Button
              type="button"
              disabled={submitting}
              onClick={() => void handleSubmitMockExam()}
              className="gap-1.5 bg-[#1E6049] text-white hover:bg-[#1E6049]/90"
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
