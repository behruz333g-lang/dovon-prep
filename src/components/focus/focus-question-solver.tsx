"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Flag,
  Headphones,
  History,
  LayoutGrid,
  Pause,
  Play,
  Square,
  Strikethrough,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { submitExamPracticeAction } from "@/app/actions/multi-exam";
import {
  submitPracticeAnswerAction,
  submitQuestionReportAction,
  toggleQuestionBookmarkAction,
} from "@/app/practice/actions";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { DesmosModal } from "@/components/bluebook/desmos-modal";
import { ReferenceSheetModal } from "@/components/bluebook/reference-sheet-modal";
import { VisualMapCard } from "@/components/exam/visual-map-card";
import { MathText } from "@/components/math/math-text";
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
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import {
  highlightTranscriptClues,
  selectPreferredEnglishVoice,
} from "@/lib/audio/tts-voice";
import type { ExamTrack, OptionKey, VisualMapData } from "@/lib/questions";
import { cn } from "@/lib/utils";

export interface FocusQuestion {
  id: string;
  source: "sat" | "exam";
  examType: ExamTrack;
  domain: string;
  skill?: string | null;
  difficulty: "easy" | "medium" | "hard";
  isMath?: boolean;
  isListening?: boolean;
  partNumber?: number;
  questionType?: string;
  passage: string | null;
  questionText: string;
  options: { key: string; label: string }[];
  visualMap?: VisualMapData | null;
  priorAttempts?: number;
  lastAttemptCorrect?: boolean | null;
}

interface CheckedState {
  submittedAnswer: string;
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
}

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export function FocusQuestionSolver({
  title,
  questions,
  initialIndex = 0,
  initialBookmarkedIds = [],
  timedSeconds = null,
  onExit,
  onQuestionSolved,
}: {
  title: string;
  questions: FocusQuestion[];
  initialIndex?: number;
  initialBookmarkedIds?: string[];
  timedSeconds?: number | null;
  onExit: () => void;
  onQuestionSolved?: (questionId: string, isCorrect: boolean) => void;
}) {
  const [index, setIndex] = React.useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, questions.length - 1)),
  );
  const [draftAnswers, setDraftAnswers] = React.useState<Record<string, string>>({});
  const [checkedById, setCheckedById] = React.useState<Record<string, CheckedState>>({});
  const [eliminatedById, setEliminatedById] = React.useState<Record<string, string[]>>({});
  const [eliminateMode, setEliminateMode] = React.useState(false);
  const [bookmarkedSet, setBookmarkedSet] = React.useState<Set<string>>(
    () => new Set(initialBookmarkedIds),
  );
  const [attemptCounts, setAttemptCounts] = React.useState<Record<string, number>>(() => {
    const m: Record<string, number> = {};
    for (const q of questions) {
      if (q.priorAttempts && q.priorAttempts > 0) m[q.id] = q.priorAttempts;
    }
    return m;
  });

  // Timing
  const [questionElapsed, setQuestionElapsed] = React.useState(0);
  const [sessionCountdown, setSessionCountdown] = React.useState<number | null>(timedSeconds);
  const [timerPaused, setTimerPaused] = React.useState(false);
  const [timerHidden, setTimerHidden] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  // Modals & Popovers
  const [desmosOpen, setDesmosOpen] = React.useState(false);
  const [refOpen, setRefOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  const [reportReason, setReportReason] = React.useState<
    "wrong_answer" | "typo" | "formatting" | "missing_image" | "other"
  >("wrong_answer");
  const [reportDetails, setReportDetails] = React.useState("");
  const [reporting, setReporting] = React.useState(false);

  // Audio for Listening items
  const [speaking, setSpeaking] = React.useState(false);
  const [showTranscript, setShowTranscript] = React.useState(false);

  const q = questions[index] ?? questions[0] ?? null;

  React.useEffect(() => {
    setQuestionElapsed(0);
    setShowTranscript(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  }, [q?.id]);

  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  React.useEffect(() => {
    if (timerPaused) return;
    const tmr = window.setInterval(() => {
      setQuestionElapsed((s) => s + 1);
      setSessionCountdown((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(tmr);
  }, [timerPaused]);

  const currentDraft = q ? draftAnswers[q.id] ?? "" : "";
  const currentChecked = q ? checkedById[q.id] ?? null : null;
  const currentEliminated = q ? eliminatedById[q.id] ?? [] : [];
  const isBookmarked = q ? bookmarkedSet.has(q.id) : false;

  async function handleToggleBookmark() {
    if (!q) return;
    const next = !bookmarkedSet.has(q.id);
    setBookmarkedSet((prev) => {
      const copy = new Set(prev);
      if (next) copy.add(q.id);
      else copy.delete(q.id);
      return copy;
    });
    const res = await toggleQuestionBookmarkAction({
      examType: q.examType,
      questionId: q.id,
      bookmarked: next,
    });
    if (!res.ok) {
      toast.error(res.error || "Could not update bookmark");
      return;
    }
    toast.success(next ? "Marked for review" : "Bookmark removed");
  }

  function toggleEliminateOption(optKey: string) {
    if (!q || currentChecked) return;
    setEliminatedById((prev) => {
      const list = prev[q.id] ?? [];
      const next = list.includes(optKey)
        ? list.filter((k) => k !== optKey)
        : [...list, optKey];
      return { ...prev, [q.id]: next };
    });
  }

  async function handleCheck() {
    if (!q || submitting || currentChecked) return;
    const ans = currentDraft.trim();
    if (!ans) {
      toast.error("Select or enter an answer first.");
      return;
    }
    setSubmitting(true);
    try {
      if (q.source === "sat") {
        const res = await submitPracticeAnswerAction({
          questionId: q.id,
          selectedOption: ans as OptionKey,
          timeSpentSec: Math.max(1, questionElapsed),
        });
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        setCheckedById((prev) => ({
          ...prev,
          [q.id]: {
            submittedAnswer: ans,
            isCorrect: res.isCorrect,
            correctAnswer: res.correctOption,
            explanation: res.explanation,
          },
        }));
        setAttemptCounts((prev) => ({ ...prev, [q.id]: (prev[q.id] ?? 0) + 1 }));
        onQuestionSolved?.(q.id, res.isCorrect);
        if (res.isCorrect) toast.success("Correct!");
        else toast.error("Incorrect — saved to Mistake Bank.");
      } else {
        const res = await submitExamPracticeAction({
          examQuestionId: q.id,
          answer: ans,
          timeSpentSec: Math.max(1, questionElapsed),
        });
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        setCheckedById((prev) => ({
          ...prev,
          [q.id]: {
            submittedAnswer: ans,
            isCorrect: res.isCorrect,
            correctAnswer: res.correctAnswer,
            explanation: res.explanation,
          },
        }));
        setAttemptCounts((prev) => ({ ...prev, [q.id]: (prev[q.id] ?? 0) + 1 }));
        onQuestionSolved?.(q.id, res.isCorrect);
        if (res.isCorrect) toast.success("Correct!");
        else toast.error("Review the explanation below.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!q || reporting) return;
    setReporting(true);
    const res = await submitQuestionReportAction({
      examType: q.examType,
      questionId: q.id,
      reason: reportReason,
      details: reportDetails,
    });
    setReporting(false);
    if (!res.ok) {
      toast.error(res.error || "Could not submit report");
      return;
    }
    toast.success("Report submitted. Thank you!");
    setReportDetails("");
    setReportOpen(false);
  }

  function handlePlayAudio() {
    if (!q?.passage || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(q.passage);
    const voice = selectPreferredEnglishVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "en-GB";
    }
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  }

  // Keyboard shortcuts
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!q || reportOpen || desmosOpen || refOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        if (e.key === "Enter" && !currentChecked) {
          e.preventDefault();
          void handleCheck();
        }
        return;
      }

      if (e.key === "ArrowLeft" && index > 0) {
        setIndex((i) => i - 1);
      } else if (e.key === "ArrowRight" && index < questions.length - 1) {
        setIndex((i) => i + 1);
      } else if (e.key === "e" || e.key === "E") {
        setEliminateMode((v) => !v);
      } else if (e.key === "m" || e.key === "M") {
        void handleToggleBookmark();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentChecked) {
          if (index < questions.length - 1) setIndex((i) => i + 1);
        } else {
          void handleCheck();
        }
      } else if (!currentChecked && q.options.length > 0) {
        const idxMap: Record<string, number> = {
          "1": 0,
          "2": 1,
          "3": 2,
          "4": 3,
          a: 0,
          A: 0,
          b: 1,
          B: 1,
          c: 2,
          C: 2,
          d: 3,
          D: 3,
        };
        const targetIdx = idxMap[e.key];
        if (targetIdx !== undefined && q.options[targetIdx]) {
          const optKey = q.options[targetIdx].key;
          if (!currentEliminated.includes(optKey)) {
            setDraftAnswers((prev) => ({ ...prev, [q.id]: optKey }));
          }
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, index, questions.length, currentChecked, currentDraft, currentEliminated, reportOpen, desmosOpen, refOpen]);

  if (!q) return null;

  const hasContextCard = Boolean(q.passage || q.visualMap || q.isListening);
  const attemptsTotal = attemptCounts[q.id] ?? 0;

  return (
    <div className="fixed inset-0 z-40 flex h-dvh w-screen flex-col overflow-hidden bg-[#F7F8FA] text-[#0A1220]">
      {/* Zone 1: Compact Floating Top Utility Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#FFFFFF] px-3 sm:px-6">
        {/* Left Group */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onExit}
            title="Exit Session"
            aria-label="Exit Session"
            className="text-[#0B1B34] hover:bg-[#F1F4F8]"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1B34] font-mono text-sm font-bold text-[#FFFFFF]">
            {index + 1}
          </span>
          <span className="hidden max-w-44 truncate text-xs font-medium text-[#475569] md:inline">
            {title} · {q.domain}
          </span>

          <Button
            type="button"
            size="xs"
            variant={isBookmarked ? "secondary" : "outline"}
            onClick={() => void handleToggleBookmark()}
            className={cn(
              "gap-1.5 border-[#CBD5E1]",
              isBookmarked && "border-[#CBD5E1] bg-[#EEF2F7] text-[#0B1B34]",
            )}
          >
            <Bookmark className={cn("size-3.5", isBookmarked && "fill-[#8F7448] text-[#8F7448]")} />
            <span className="hidden sm:inline">Mark for Review</span>
          </Button>

          {q.options.length > 0 && (
            <Button
              type="button"
              size="xs"
              variant={eliminateMode ? "default" : "outline"}
              onClick={() => setEliminateMode((v) => !v)}
              className={cn(
                "gap-1.5 border-[#CBD5E1]",
                eliminateMode && "bg-[#0B1B34] text-[#FFFFFF]",
              )}
            >
              <Strikethrough className="size-3.5" />
              <span className="hidden sm:inline">Eliminate</span>
            </Button>
          )}
        </div>

        {/* Right Group */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {q.isMath && (
            <>
              <Button
                type="button"
                size="xs"
                variant={desmosOpen ? "default" : "outline"}
                onClick={() => setDesmosOpen((v) => !v)}
                className="gap-1 border-[#CBD5E1]"
              >
                <Calculator className="size-3.5" />
                <span className="hidden lg:inline">Desmos</span>
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setRefOpen(true)}
                className="gap-1 border-[#CBD5E1]"
              >
                <FileSpreadsheet className="size-3.5" />
                <span className="hidden lg:inline">Ref</span>
              </Button>
            </>
          )}

          <AskAiDrawer
            examType={q.examType}
            contextType={q.source === "sat" ? "sat_question" : "exam_question"}
            contextId={q.id}
            questionPreview={q.questionText}
            isMathOrDesmos={Boolean(q.isMath)}
            selectedAnswer={currentChecked?.submittedAnswer ?? (currentDraft || null)}
            knownExplanation={currentChecked?.explanation ?? null}
            buttonSize="xs"
            buttonVariant="outline"
          />

          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={() => setReportOpen(true)}
            className="gap-1 text-[#475569] hover:text-[#9B2226]"
          >
            <Flag className="size-3.5" />
            <span className="hidden md:inline">Report</span>
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                size="xs"
                variant="outline"
                className="gap-1.5 border-[#E2E8F0] bg-[#F7F8FA]/60"
              >
                <History className="size-3 text-[#475569]" />
                <span className="hidden sm:inline">Attempts</span>
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#0B1B34] font-mono text-[10px] font-bold text-[#FFFFFF]">
                  {attemptsTotal}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-60 border-[#E2E8F0] bg-[#FFFFFF] p-3 text-xs">
              <p className="font-semibold text-[#0B1B34]">Attempt History</p>
              <p className="mt-1 text-[#475569]">
                Recorded attempts: <strong className="font-mono">{attemptsTotal}</strong>
              </p>
              {currentChecked && (
                <p className="mt-1 text-[#475569]">
                  Latest session check:{" "}
                  <strong className={currentChecked.isCorrect ? "text-[#15623B]" : "text-[#9B2226]"}>
                    {currentChecked.isCorrect ? "Correct" : "Incorrect"}
                  </strong>
                </p>
              )}
            </PopoverContent>
          </Popover>

          <div className="flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA]/70 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#0B1B34]">
            <Clock className="size-3.5 text-[#8F7448]" />
            {!timerHidden ? (
              <span>
                {sessionCountdown !== null
                  ? formatSec(sessionCountdown)
                  : formatSec(questionElapsed)}
              </span>
            ) : (
              <span>--:--</span>
            )}
            {sessionCountdown === null && (
              <button
                type="button"
                onClick={() => setTimerPaused((v) => !v)}
                className="ml-0.5 text-[#475569] hover:text-[#0B1B34]"
                title={timerPaused ? "Resume timer" : "Pause timer"}
              >
                {timerPaused ? <Play className="size-3" /> : <Pause className="size-3" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setTimerHidden((v) => !v)}
              className="ml-0.5 text-[10px] text-[#64748B] underline"
            >
              {timerHidden ? "Show" : "Hide"}
            </button>
          </div>
        </div>
      </header>

      {/* Zone 2: Balanced 2-Column Split Workspace */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <div
          className={cn(
            "mx-auto grid h-full w-full max-w-[1440px] min-w-0 gap-5 p-4 sm:p-6",
            hasContextCard ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1",
          )}
        >
          {/* Left Context Card */}
          {hasContextCard && (
            <div className="h-full min-h-0 min-w-0 overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0]/80 pb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#475569]">
                  {q.isListening
                    ? `LISTENING · PART ${q.partNumber ?? 1}`
                    : "PASSAGE"}
                </span>
                <Badge variant="outline" className="border-[#E2E8F0] text-[10px] capitalize text-[#475569]">
                  {q.difficulty}
                </Badge>
              </div>

              {q.isListening && (
                <div className="mb-4 space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {speaking ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          window.speechSynthesis.cancel();
                          setSpeaking(false);
                        }}
                      >
                        <Square className="mr-1.5 size-3.5" /> Stop Audio
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        size="sm"
                        onClick={handlePlayAudio}
                        className="bg-[#0B1B34] text-[#FFFFFF]"
                      >
                        <Headphones className="mr-1.5 size-3.5" /> Play Listening Audio
                      </Button>
                    )}

                    {currentChecked && q.passage && (
                      <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        onClick={() => setShowTranscript((v) => !v)}
                      >
                        {showTranscript ? "Hide Transcript" : "Show Evidence Transcript"}
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {q.visualMap && (
                <div className="mb-4">
                  <VisualMapCard map={q.visualMap} />
                </div>
              )}

              {q.passage && (!q.isListening || showTranscript) && (
                <FocusPassageBody
                  text={q.passage}
                  evidenceClue={currentChecked?.correctAnswer ?? null}
                  evidenceExplanation={currentChecked?.explanation ?? ""}
                  isListening={Boolean(q.isListening)}
                />
              )}

              {q.isListening && !showTranscript && !q.visualMap && (
                <p className="text-sm leading-relaxed text-[#475569]">
                  Press <strong>Play Listening Audio</strong> above to hear the recording. After checking your answer, you can reveal the highlighted evidence transcript here.
                </p>
              )}
            </div>
          )}

          {/* Right Question & Choices Card */}
          <div
            className={cn(
              "h-full min-h-0 min-w-0 overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs",
              !hasContextCard && "mx-auto w-full max-w-3xl",
            )}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-[#CBD5E1] bg-[#EEF2F7] text-[#0B1B34]">
                  {q.domain}
                </Badge>
                {q.skill && (
                  <span className="text-xs text-[#64748B]">{q.skill}</span>
                )}
              </div>
              {!hasContextCard && (
                <Badge variant="outline" className="text-[10px] capitalize text-[#475569]">
                  {q.difficulty}
                </Badge>
              )}
            </div>

            <div className="text-[16px] leading-[1.7] font-medium text-[#0A1220]">
              <MathText text={q.questionText} />
            </div>

            {/* Answer Choices / Gap Input */}
            <div className="mt-6 space-y-3">
              {q.options.length > 0 ? (
                q.options.map((opt) => {
                  const picked = (currentChecked?.submittedAnswer ?? currentDraft) === opt.key;
                  const eliminated = currentEliminated.includes(opt.key);
                  const isCorrectOpt =
                    currentChecked &&
                    currentChecked.correctAnswer.trim().toLowerCase() ===
                      opt.key.trim().toLowerCase();

                  return (
                    <div key={opt.key} className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={Boolean(currentChecked) || eliminated}
                        onClick={() =>
                          setDraftAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                        }
                        className={cn(
                          "flex flex-1 items-start gap-3.5 rounded-xl border bg-white p-4 text-left transition",
                          !currentChecked &&
                            picked &&
                            "border-[#0B1B34] bg-[#EEF2F7]/75 ring-2 ring-[#0B1B34]/20",
                          !currentChecked &&
                            !picked &&
                            !eliminated &&
                            "border-[#E2E8F0] hover:border-[#0B1B34]/60 hover:bg-[#F7F8FA]/50",
                          eliminated && !currentChecked && "opacity-40 line-through",
                          currentChecked &&
                            isCorrectOpt &&
                            "border-[#15623B] bg-[#EDF7F1] ring-1 ring-[#15623B]/40",
                          currentChecked &&
                            picked &&
                            !currentChecked.isCorrect &&
                            "border-[#9B2226] bg-[#FDF0F0] ring-1 ring-[#9B2226]/40",
                        )}
                      >
                        {opt.key !== opt.label && (
                          <span
                            className={cn(
                              "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold",
                              currentChecked && isCorrectOpt
                                ? "border-[#15623B] bg-[#15623B] text-white"
                                : currentChecked && picked && !currentChecked.isCorrect
                                  ? "border-[#9B2226] bg-[#9B2226] text-white"
                                  : picked
                                    ? "border-[#0B1B34] bg-[#0B1B34] text-[#FFFFFF]"
                                    : "border-[#CBD5E1] bg-[#FFFFFF] text-[#0B1B34]",
                            )}
                          >
                            {opt.key}
                          </span>
                        )}
                        <span className="flex-1 text-sm leading-relaxed text-[#0A1220]">
                          <MathText text={opt.label} />
                        </span>
                      </button>

                      {eliminateMode && !currentChecked && (
                        <Button
                          type="button"
                          size="xs"
                          variant={eliminated ? "secondary" : "outline"}
                          onClick={() => toggleEliminateOption(opt.key)}
                          className="h-10 min-w-10 border-[#CBD5E1] font-mono text-xs"
                        >
                          {eliminated ? "Undo" : "S̶"}
                        </Button>
                      )}
                    </div>
                  );
                })
              ) : (
                <Input
                  value={currentChecked ? currentChecked.submittedAnswer : currentDraft}
                  disabled={Boolean(currentChecked)}
                  onChange={(e) =>
                    setDraftAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Type your exact answer..."
                  className="max-w-md border-[#CBD5E1] bg-white font-mono text-base"
                />
              )}
            </div>

            {/* Smooth Inline Explanation Card After Check */}
            {currentChecked && (
              <div
                className={cn(
                  "mt-6 space-y-2 rounded-2xl border p-4 text-sm",
                  currentChecked.isCorrect
                    ? "border-[#15623B]/35 bg-[#EDF7F1]/70"
                    : "border-[#9B2226]/35 bg-[#FDF0F0]/70",
                )}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {currentChecked.isCorrect ? (
                    <>
                      <CheckCircle2 className="size-4 text-[#15623B]" />
                      <span className="text-[#15623B]">Correct!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-4 text-[#9B2226]" />
                      <span className="text-[#9B2226]">
                        Incorrect — Correct Answer: {currentChecked.correctAnswer}
                      </span>
                    </>
                  )}
                </div>
                <div className="leading-relaxed text-[#0A1220]">
                  <MathText text={currentChecked.explanation} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Zone 3: Fixed Bottom Navigation Bar */}
      <footer className="flex h-16 shrink-0 items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 sm:px-6">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="gap-1.5 rounded-full border-[#CBD5E1] px-4 text-[#0B1B34]"
        >
          <ArrowLeft className="size-4" />
          <span>Previous</span>
        </Button>

        <Popover open={navOpen} onOpenChange={setNavOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2 rounded-full border-[#CBD5E1] bg-[#F7F8FA]/70 px-4 font-mono text-xs font-semibold text-[#0B1B34]"
            >
              <LayoutGrid className="size-3.5" />
              <span>
                Question {index + 1} of {questions.length}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 border-[#E2E8F0] bg-[#FFFFFF] p-4">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#0B1B34]">
              <span>Question Map</span>
              <span className="font-mono text-[#475569]">
                {Object.keys(checkedById).length}/{questions.length} checked
              </span>
            </div>
            <div className="grid max-h-64 grid-cols-6 gap-2 overflow-y-auto">
              {questions.map((item, idx) => {
                const st = checkedById[item.id];
                const bm = bookmarkedSet.has(item.id);
                const act = idx === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIndex(idx);
                      setNavOpen(false);
                    }}
                    className={cn(
                      "relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition",
                      act && "ring-2 ring-[#8F7448]",
                      st?.isCorrect === true
                        ? "border-[#15623B] bg-[#15623B] text-white"
                        : st?.isCorrect === false
                          ? "border-[#9B2226] bg-[#9B2226] text-white"
                          : "border-[#CBD5E1] bg-white text-[#0B1B34] hover:bg-[#F7F8FA]",
                    )}
                  >
                    {idx + 1}
                    {bm && (
                      <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-[#8F7448] ring-2 ring-[#FFFFFF]" />
                    )}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-2">
          {!currentChecked && (
            <Button
              type="button"
              size="sm"
              disabled={submitting || !currentDraft.trim()}
              onClick={() => void handleCheck()}
              className="gap-1.5 rounded-full bg-[#0B1B34] px-4 text-[#FFFFFF] hover:bg-[#13294B]"
            >
              <Check className="size-4" />
              <span>{submitting ? "Checking..." : "Check"}</span>
              <kbd className="hidden rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                Enter
              </kbd>
            </Button>
          )}
          <Button
            type="button"
            variant={currentChecked ? "default" : "outline"}
            size="sm"
            disabled={index >= questions.length - 1}
            onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
            className={cn(
              "gap-1.5 rounded-full px-4",
              currentChecked
                ? "bg-[#0B1B34] text-[#FFFFFF] hover:bg-[#13294B]"
                : "border-[#CBD5E1] text-[#0B1B34]",
            )}
          >
            <span>Next</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </footer>

      {/* Report Question Modal */}
      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent className="z-50 bg-[#FFFFFF] text-[#0A1220]">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">Report Question Issue</DialogTitle>
            <DialogDescription>
              Help us keep every Orbis question exam-accurate. Our curriculum team reviews every report.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitReport} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Issue Type</Label>
              <select
                value={reportReason}
                onChange={(e) =>
                  setReportReason(
                    e.target.value as
                      | "wrong_answer"
                      | "typo"
                      | "formatting"
                      | "missing_image"
                      | "other",
                  )
                }
                className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm"
              >
                <option value="wrong_answer">Wrong answer / explanation</option>
                <option value="typo">Typo or grammar issue</option>
                <option value="formatting">Math / passage formatting</option>
                <option value="missing_image">Missing visual / table</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="report-notes">Details (optional)</Label>
              <Textarea
                id="report-notes"
                rows={3}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Describe what looks incorrect..."
                className="bg-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setReportOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={reporting}
                className="bg-[#0B1B34] text-[#FFFFFF]"
              >
                {reporting ? "Submitting..." : "Submit Report"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <DesmosModal open={desmosOpen} onClose={() => setDesmosOpen(false)} />
      <ReferenceSheetModal open={refOpen} onOpenChange={setRefOpen} />
    </div>
  );
}

function FocusPassageBody({
  text,
  evidenceClue,
  evidenceExplanation,
  isListening,
}: {
  text: string;
  evidenceClue: string | null;
  evidenceExplanation: string;
  isListening: boolean;
}) {
  if (isListening && evidenceClue) {
    const segments = highlightTranscriptClues(text, evidenceClue, evidenceExplanation);
    return (
      <div className="space-y-2 text-[15px] leading-7 whitespace-pre-line text-[#0A1220]">
        {segments.map((seg, i) =>
          seg.isClue ? (
            <mark key={i} className="rounded bg-[#FEF3C7] px-1 font-semibold text-[#0B1B34]">
              {seg.text}{" "}
            </mark>
          ) : (
            <React.Fragment key={i}>{seg.text} </React.Fragment>
          ),
        )}
      </div>
    );
  }

  if (text.includes("Text 1") && text.includes("Text 2")) {
    const idx2 = text.indexOf("Text 2");
    return (
      <div className="space-y-4 text-[16px] leading-[1.75]">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]/35 p-4">
          <MathText text={text.slice(0, idx2).trim()} />
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]/35 p-4">
          <MathText text={text.slice(idx2).trim()} />
        </div>
      </div>
    );
  }

  if (text.toLowerCase().includes("taken the following notes:")) {
    const lines = text.split("\n").filter((l) => l.trim().length > 0);
    return (
      <div className="space-y-3 text-[16px] leading-[1.75]">
        <p className="font-medium italic text-[#0B1B34]">{lines[0]}</p>
        <ul className="list-disc space-y-2 pl-5">
          {lines.slice(1).map((line, i) => (
            <li key={i}>
              <MathText text={line.replace(/^[-•*]\s*/, "")} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="text-[16px] leading-[1.75] whitespace-pre-line text-[#0A1220]">
      <MathText text={text} />
    </div>
  );
}
