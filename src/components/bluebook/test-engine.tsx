"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Coffee,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Highlighter,
  Info,
  Keyboard,
  LayoutGrid,
  LogOut,
  MoreVertical,
  NotebookPen,
  PlusCircle,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { toast } from "sonner";
import {
  advanceMockModuleAction,
  resumeSatBreakAction,
  saveMockProgressAction,
  saveWordQuickAction,
  submitAssignmentAnswersAction,
  submitModuleAnswersAction,
} from "@/app/mock-tests/actions";
import { DesmosModal } from "@/components/bluebook/desmos-modal";
import { ReferenceSheetModal } from "@/components/bluebook/reference-sheet-modal";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import type { OptionKey, SafeQuestion } from "@/lib/questions";
import {
  useExamStore,
  type HighlightColor,
  type PassageHighlight,
  type PersistedModuleProgress,
} from "@/lib/stores/exam-store";
import { cn } from "@/lib/utils";

interface TestEngineProps {
  mode: "mock" | "assignment";
  attemptOrAssignmentId: string;
  title: string;
  moduleLabel: string;
  studentName: string;
  section: "reading_writing" | "math";
  questions: SafeQuestion[];
  deadlineIso: string | null;
  initialProgress?: Partial<PersistedModuleProgress>;
  exitHref: string;
}

const HIGHLIGHT_CLASSES: Record<HighlightColor, string> = {
  yellow: "bg-[#F9EDC3] text-[#141D2B]",
  blue: "bg-[#DDE8F4] text-[#141D2B]",
  pink: "bg-[#F5DFE4] text-[#141D2B]",
};

function formatCountdown(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function TestEngine({
  mode,
  attemptOrAssignmentId,
  title,
  moduleLabel,
  studentName,
  section,
  questions,
  deadlineIso,
  initialProgress,
  exitHref,
}: TestEngineProps) {
  const router = useRouter();
  const store = useExamStore();

  const [desmosOpen, setDesmosOpen] = React.useState(false);
  const [refSheetOpen, setRefSheetOpen] = React.useState(false);
  const [notesOpen, setNotesOpen] = React.useState(false);
  const [reviewScreen, setReviewScreen] = React.useState(false);
  const [navPopoverOpen, setNavPopoverOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [resumingBreak, setResumingBreak] = React.useState(false);
  const [splitRatio, setSplitRatio] = React.useState(50);
  const [fontScale, setFontScale] = React.useState<"sm" | "base" | "lg">("base");
  const [sprInput, setSprInput] = React.useState("");

  const [onBreak, setOnBreak] = React.useState(() => Boolean(initialProgress?.onBreak));
  const [breakSecondsLeft, setBreakSecondsLeft] = React.useState<number>(() => {
    if (!initialProgress?.onBreak || !initialProgress?.breakDeadline) return 600;
    return Math.max(
      0,
      Math.floor((new Date(initialProgress.breakDeadline).getTime() - Date.now()) / 1000),
    );
  });

  const [secondsLeft, setSecondsLeft] = React.useState<number>(() => {
    if (!deadlineIso) return 0;
    return Math.max(0, Math.floor((new Date(deadlineIso).getTime() - Date.now()) / 1000));
  });

  const passageRef = React.useRef<HTMLDivElement>(null);
  const [selectionMenu, setSelectionMenu] = React.useState<{
    text: string;
    start: number;
    end: number;
    x: number;
    y: number;
    sentence: string;
  } | null>(null);
  const [pendingNote, setPendingNote] = React.useState("");
  const [noteInputOpen, setNoteInputOpen] = React.useState(false);

  const questionEnterRef = React.useRef<number>(Date.now());
  const timeSpentMapRef = React.useRef<Record<string, number>>({});
  const autoSubmittedRef = React.useRef(false);
  const autoResumedBreakRef = React.useRef(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const resizingRef = React.useRef(false);

  // Hydrate store when module changes
  React.useEffect(() => {
    store.reset();
    if (initialProgress) {
      store.hydrate(initialProgress);
    }
    setOnBreak(Boolean(initialProgress?.onBreak));
    if (initialProgress?.breakDeadline) {
      setBreakSecondsLeft(
        Math.max(
          0,
          Math.floor((new Date(initialProgress.breakDeadline).getTime() - Date.now()) / 1000),
        ),
      );
    } else {
      setBreakSecondsLeft(600);
    }
    setReviewScreen(false);
    setNavPopoverOpen(false);
    setSprInput("");
    questionEnterRef.current = Date.now();
    timeSpentMapRef.current = {};
    autoSubmittedRef.current = false;
    autoResumedBreakRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attemptOrAssignmentId, moduleLabel]);

  // Intermission Break Timer
  React.useEffect(() => {
    if (!onBreak) return;
    const deadlineMs = initialProgress?.breakDeadline
      ? new Date(initialProgress.breakDeadline).getTime()
      : Date.now() + breakSecondsLeft * 1000;
    const timer = window.setInterval(() => {
      const rem = Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000));
      setBreakSecondsLeft(rem);
      if (rem === 0 && !autoResumedBreakRef.current) {
        autoResumedBreakRef.current = true;
        void handleResumeBreak();
      }
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onBreak, initialProgress?.breakDeadline]);

  // Module Countdown timer (auto-unhides at <= 5:00)
  React.useEffect(() => {
    if (!deadlineIso || onBreak) return;
    const update = () => {
      const diff = Math.max(0, Math.floor((new Date(deadlineIso).getTime() - Date.now()) / 1000));
      setSecondsLeft(diff);
      if (diff <= 300 && useExamStore.getState().timerHidden) {
        useExamStore.getState().setTimerHidden(false);
      }
      if (diff === 0 && mode === "mock" && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void handleSubmit(true);
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadlineIso, mode, onBreak]);

  // Resizable split pane drag
  React.useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!resizingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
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

  const currentQuestion = questions[store.currentIndex] ?? questions[0];

  function recordTimeForCurrent() {
    if (!currentQuestion) return;
    const delta = Math.max(0, Math.round((Date.now() - questionEnterRef.current) / 1000));
    timeSpentMapRef.current[currentQuestion.id] =
      (timeSpentMapRef.current[currentQuestion.id] ?? 0) + delta;
    questionEnterRef.current = Date.now();
  }

  function goToIndex(nextIdx: number) {
    if (nextIdx < 0 || nextIdx >= questions.length) return;
    recordTimeForCurrent();
    setSelectionMenu(null);
    setReviewScreen(false);
    setNavPopoverOpen(false);
    store.setCurrentIndex(nextIdx);
  }

  // Keyboard shortcuts (ArrowLeft / ArrowRight / m)
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (onBreak) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft" && store.currentIndex > 0) {
        goToIndex(store.currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        if (store.currentIndex < questions.length - 1) {
          goToIndex(store.currentIndex + 1);
        } else {
          setReviewScreen(true);
        }
      } else if ((e.key === "m" || e.key === "M") && currentQuestion) {
        store.toggleFlagged(currentQuestion.id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onBreak, store.currentIndex, questions.length, currentQuestion?.id]);

  // Persist progress_json in mock mode (debounced)
  React.useEffect(() => {
    if (mode !== "mock" || onBreak) return;
    const timeout = window.setTimeout(() => {
      void saveMockProgressAction(attemptOrAssignmentId, {
        answers: store.answers,
        eliminated: store.eliminated,
        flagged: store.flagged,
        notes: store.notes,
        highlights: store.highlights,
        currentIndex: store.currentIndex,
      });
    }, 800);
    return () => window.clearTimeout(timeout);
  }, [
    mode,
    onBreak,
    attemptOrAssignmentId,
    store.answers,
    store.eliminated,
    store.flagged,
    store.notes,
    store.highlights,
    store.currentIndex,
  ]);

  async function handleResumeBreak() {
    if (resumingBreak) return;
    setResumingBreak(true);
    const res = await resumeSatBreakAction(attemptOrAssignmentId);
    setResumingBreak(false);
    if (!res.ok) {
      toast.error(res.error || "Could not resume section");
      return;
    }
    setOnBreak(false);
    router.refresh();
  }

  function handlePassageMouseUp() {
    if (!store.highlighterEnabled || !currentQuestion?.passage || !passageRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (!passageRef.current.contains(range.commonAncestorContainer)) return;

    const passage = currentQuestion.passage;
    const preRange = document.createRange();
    preRange.selectNodeContents(passageRef.current);
    preRange.setEnd(range.startContainer, range.startOffset);
    const approxStart = preRange.toString().length;
    const exactStart = passage.indexOf(text, Math.max(0, approxStart - 10));
    const start = exactStart >= 0 ? exactStart : Math.max(0, approxStart);
    const end = Math.min(passage.length, start + text.length);

    const rect = range.getBoundingClientRect();
    const sentenceStart = Math.max(0, passage.lastIndexOf(".", start) + 1);
    const nextDot = passage.indexOf(".", end);
    const sentenceEnd = nextDot >= 0 ? nextDot + 1 : passage.length;
    const sentence = passage.slice(sentenceStart, sentenceEnd).trim();

    setNoteInputOpen(false);
    setPendingNote("");
    setSelectionMenu({
      text,
      start,
      end,
      x: Math.min(window.innerWidth - 260, Math.max(16, rect.left)),
      y: Math.max(64, rect.top - 52),
      sentence,
    });
  }

  function applyHighlight(color: HighlightColor, withNote = false) {
    if (!selectionMenu || !currentQuestion) return;
    const h: PassageHighlight = {
      id: crypto.randomUUID(),
      start: selectionMenu.start,
      end: selectionMenu.end,
      color,
      text: selectionMenu.text,
      note: withNote ? pendingNote.trim() : "",
    };
    store.addHighlight(currentQuestion.id, h);
    window.getSelection()?.removeAllRanges();
    setSelectionMenu(null);
    setNoteInputOpen(false);
    setPendingNote("");
  }

  async function handleSaveWord() {
    if (!selectionMenu) return;
    const cleanWord = selectionMenu.text.split(/\s+/)[0]?.replace(/[.,!?;:"'()]/g, "") ?? "";
    if (!cleanWord) return;
    const res = await saveWordQuickAction({
      word: cleanWord,
      contextSentence: selectionMenu.sentence,
    });
    if (res.ok) {
      toast.success(`Saved "${cleanWord}" to your vocabulary list`);
    } else {
      toast.error(res.error || "Could not save word");
    }
    window.getSelection()?.removeAllRanges();
    setSelectionMenu(null);
  }

  async function handleSubmit(forcedByTimer = false) {
    if (submitting) return;
    recordTimeForCurrent();

    const unansweredCount = questions.filter((q) => !store.answers[q.id]).length;
    if (!forcedByTimer && unansweredCount > 0) {
      setReviewScreen(true);
      toast.error(`Review unanswered questions first (${unansweredCount} remaining).`);
      return;
    }

    setSubmitting(true);
    try {
      const payload = questions.map((q) => ({
        questionId: q.id,
        selectedOption: store.answers[q.id] ?? null,
        timeSpentSec: timeSpentMapRef.current[q.id] ?? 0,
        notes: store.notes[q.id] ?? "",
      }));

      if (mode === "mock") {
        const saveRes = await submitModuleAnswersAction(attemptOrAssignmentId, payload);
        if (!saveRes.ok) {
          toast.error(saveRes.error || "Failed to submit module answers.");
          return;
        }
        const advRes = await advanceMockModuleAction(attemptOrAssignmentId);
        if (!advRes.ok) {
          toast.error(advRes.error || "Failed to advance module.");
          return;
        }
        toast.success(
          advRes.completed
            ? "Digital test completed! Calculating your score…"
            : "Module locked. Advancing…",
        );
        router.refresh();
      } else {
        const subRes = await submitAssignmentAnswersAction(attemptOrAssignmentId, payload);
        if (!subRes.ok) {
          toast.error(subRes.error || "Failed to submit assignment.");
          return;
        }
        toast.success("Assignment submitted!");
        router.push(exitHref);
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  }

  // Official 10-Minute Bluebook Intermission Break Screen
  if (onBreak && mode === "mock") {
    return (
      <div className="flex h-dvh flex-col items-center justify-center bg-[#0F213B] px-6 text-[#FAF6EE]">
        <div className="w-full max-w-xl rounded-2xl border border-[#B89352]/40 bg-[#FFFDF9] p-8 text-center text-[#141D2B] shadow-2xl">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
            <Coffee className="size-7 text-[#B89352]" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7C5F2A]">
            Official 10-Minute Intermission
          </p>
          <h1 className="orbis-serif mt-2 text-3xl font-semibold text-[#0F213B]">
            Take a Short Break
          </h1>
          <p className="mt-2 text-sm text-[#4C5768]">
            You have completed Section 1 (Reading and Writing). Section 2 (Math) will begin automatically when the break timer ends.
          </p>

          <div className="mx-auto my-6 w-fit rounded-2xl border border-[#E5DEC9] bg-[#F5F1E8] px-8 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C8492]">
              Break Time Remaining
            </p>
            <p className="mt-1 font-mono text-4xl font-bold text-[#0F213B]">
              {formatCountdown(breakSecondsLeft)}
            </p>
          </div>

          <div className="mb-6 rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/50 p-4 text-left text-xs leading-relaxed text-[#4C5768]">
            <p className="font-semibold text-[#0F213B]">During this break:</p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              <li>You may step away from your screen, drink water, or rest your eyes.</li>
              <li>Do not navigate away or close this browser tab.</li>
              <li>When you resume, you will have 35 full minutes for Math Module 1.</li>
            </ul>
          </div>

          <Button
            type="button"
            size="lg"
            disabled={resumingBreak}
            onClick={() => void handleResumeBreak()}
            className="w-full gap-2 bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
          >
            <span>{resumingBreak ? "Starting Math Section..." : "Resume Testing Early -> Section 2: Math"}</span>
          </Button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const currentHighlights = store.highlights[currentQuestion.id] ?? [];
  const currentEliminated = store.eliminated[currentQuestion.id] ?? [];
  const currentAnswer = store.answers[currentQuestion.id];
  const isFlagged = store.flagged.includes(currentQuestion.id);
  const isMathSection = section === "math" || currentQuestion.is_math;
  const answeredCount = questions.filter((q) => Boolean(store.answers[q.id])).length;

  const timerUrgency =
    secondsLeft <= 60
      ? "text-[#9E2F36] animate-pulse"
      : secondsLeft <= 300
        ? "text-[#A66D1F]"
        : "text-[#0F213B]";

  const fontClass =
    fontScale === "lg" ? "text-lg" : fontScale === "sm" ? "text-sm" : "text-base";

  const hasOptions = Boolean(
    currentQuestion.options_json &&
      Object.values(currentQuestion.options_json).some((v) => Boolean(v)),
  );

  return (
    <div className="fixed inset-0 z-40 flex h-dvh w-screen flex-col overflow-hidden bg-[#FFFDF9] text-[#141D2B]">
      {/* Authentic Bluebook Top Chrome Bar */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E5DEC9] bg-[#F5F1E8] px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#4C5768]">{title}</p>
            <h1 className="truncate text-sm font-semibold text-[#0F213B] sm:text-base">
              {moduleLabel}
            </h1>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                className="hidden gap-1 text-[#0F213B] hover:bg-[#EBE4D6] sm:inline-flex"
              >
                <Info className="size-3.5" />
                <span>Directions</span>
                <ChevronDown className="size-3" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-88 border-[#E5DEC9] bg-[#FFFDF9] text-xs leading-relaxed text-[#141D2B]">
              <p className="mb-1.5 font-semibold text-[#0F213B]">
                {isMathSection ? "Math Section Directions" : "Reading and Writing Directions"}
              </p>
              {isMathSection
                ? "The questions in this section address a number of important math skills. Use of a calculator is permitted for all questions. Unless otherwise indicated, all variables and expressions represent real numbers, and figures are drawn to scale."
                : "The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer based on the passage(s)."}
            </PopoverContent>
          </Popover>
        </div>

        {/* Center Countdown Timer */}
        {deadlineIso ? (
          <div className="flex flex-col items-center">
            {!store.timerHidden ? (
              <div className={cn("flex items-center gap-1.5 font-mono text-base font-bold sm:text-lg", timerUrgency)}>
                <Clock className="size-4" />
                <span>{formatCountdown(secondsLeft)}</span>
              </div>
            ) : (
              <span className="text-xs font-medium text-[#7C8492]">Timer Hidden</span>
            )}
            <button
              type="button"
              onClick={() => {
                if (secondsLeft <= 300) {
                  toast.info("Timer stays visible during the final 5 minutes.");
                  return;
                }
                store.toggleTimerHidden();
              }}
              className="mt-0.5 inline-flex items-center gap-1 rounded border border-[#D4C9AF] bg-[#FFFDF9] px-2 py-0.5 text-[10px] font-semibold text-[#4C5768] hover:bg-[#EBE4D6]"
            >
              {store.timerHidden ? (
                <>
                  <Eye className="size-2.5" /> Show
                </>
              ) : (
                <>
                  <EyeOff className="size-2.5" /> Hide
                </>
              )}
            </button>
          </div>
        ) : (
          <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
            Assignment Mode
          </Badge>
        )}

        {/* Right Bluebook Tools */}
        <div className="flex items-center gap-1.5">
          {!isMathSection && (
            <Button
              type="button"
              variant={store.highlighterEnabled ? "secondary" : "ghost"}
              size="sm"
              onClick={store.toggleHighlighterEnabled}
              className="gap-1.5 border border-[#E5DEC9]"
            >
              <Highlighter className="size-3.5 text-[#0F213B]" />
              <span className="hidden md:inline">Highlights &amp; Notes</span>
            </Button>
          )}
          {isMathSection && (
            <>
              <Button
                type="button"
                variant={desmosOpen ? "default" : "outline"}
                size="sm"
                onClick={() => setDesmosOpen((v) => !v)}
                className="gap-1.5"
              >
                <Calculator className="size-3.5" />
                <span className="hidden md:inline">Calculator</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setRefSheetOpen(true)}
                className="gap-1.5"
              >
                <FileSpreadsheet className="size-3.5" />
                <span className="hidden md:inline">Reference</span>
              </Button>
            </>
          )}

          <Popover>
            <PopoverTrigger asChild>
              <Button type="button" variant="ghost" size="sm" className="gap-1">
                <MoreVertical className="size-4" />
                <span className="hidden sm:inline">More</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-60 space-y-3 border-[#E5DEC9] bg-[#FFFDF9] p-3 text-xs">
              <div>
                <p className="mb-1.5 font-semibold text-[#0F213B]">Text Zoom</p>
                <div className="grid grid-cols-3 gap-1">
                  <Button
                    type="button"
                    size="xs"
                    variant={fontScale === "sm" ? "default" : "outline"}
                    onClick={() => setFontScale("sm")}
                  >
                    <ZoomOut className="mr-1 size-3" /> A-
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={fontScale === "base" ? "default" : "outline"}
                    onClick={() => setFontScale("base")}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    size="xs"
                    variant={fontScale === "lg" ? "default" : "outline"}
                    onClick={() => setFontScale("lg")}
                  >
                    <ZoomIn className="mr-1 size-3" /> A+
                  </Button>
                </div>
              </div>

              <div className="space-y-1 border-t border-[#E5DEC9] pt-2 text-[#4C5768]">
                <p className="flex items-center gap-1.5 font-semibold text-[#0F213B]">
                  <Keyboard className="size-3.5" /> Keyboard Shortcuts
                </p>
                <p>← / → : Previous / Next question</p>
                <p>M : Toggle Mark for Review</p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => router.push(exitHref)}
                className="w-full justify-start gap-2 border-[#E5DEC9] text-[#9E2F36] hover:bg-[#FBECEE]"
              >
                <LogOut className="size-3.5" />
                <span>Save &amp; Exit</span>
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </header>

      {/* Main Content: Check Your Work Screen OR Split Question Workspace */}
      {reviewScreen ? (
        <div className="min-h-0 flex-1 overflow-y-auto bg-[#F5F1E8]/40 px-4 py-8 sm:px-8">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="text-center">
              <h2 className="orbis-serif text-3xl font-semibold text-[#0F213B]">
                Check Your Work
              </h2>
              <p className="mt-1.5 text-sm text-[#4C5768]">
                On test day, you won&apos;t be able to move on to the next module until time expires. Click any question below to review it before submitting.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFDF9] p-6 shadow-sm">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] pb-4 text-xs">
                <span className="font-semibold text-[#0F213B]">{moduleLabel}</span>
                <div className="flex flex-wrap items-center gap-4 text-[#4C5768]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-3 rounded-xs bg-[#0F213B]" /> Answered ({answeredCount})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-3 rounded-xs border border-dashed border-[#7C8492]" /> Unanswered ({questions.length - answeredCount})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bookmark className="size-3 fill-[#B89352] text-[#B89352]" /> Marked ({store.flagged.length})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3 sm:grid-cols-9">
                {questions.map((q, idx) => {
                  const answered = Boolean(store.answers[q.id]);
                  const flagged = store.flagged.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      className={cn(
                        "relative flex h-11 items-center justify-center rounded-lg border font-mono text-sm font-semibold transition",
                        answered
                          ? "border-[#0F213B] bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
                          : "border-dashed border-[#7C8492] bg-white text-[#0F213B] hover:bg-[#F5F1E8]",
                      )}
                    >
                      {idx + 1}
                      {flagged && (
                        <Bookmark className="absolute -top-1.5 -right-1.5 size-4 fill-[#B89352] text-[#B89352]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div ref={containerRef} className="relative flex min-h-0 flex-1 flex-col md:flex-row">
          {/* Left Pane: Passage / Student Notes / Paired Texts */}
          {currentQuestion.passage ? (
            <>
              <section
                style={{ "--pane-width": `${splitRatio}%` } as React.CSSProperties}
                className="min-h-0 overflow-y-auto border-b border-[#E5DEC9] bg-[#FFFDF9] p-5 md:w-(--pane-width) md:border-r md:border-b-0 md:p-8"
              >
                <div className="mb-3 flex items-center justify-between text-xs text-[#7C8492]">
                  <span>{currentQuestion.domain}</span>
                  {currentHighlights.length > 0 && (
                    <span>{currentHighlights.length} highlight(s)</span>
                  )}
                </div>
                <div
                  ref={passageRef}
                  onMouseUp={handlePassageMouseUp}
                  className={cn("leading-relaxed text-[#141D2B] select-text", fontClass)}
                >
                  <FormattedBluebookPassage
                    text={currentQuestion.passage}
                    highlights={currentHighlights}
                    onRemoveHighlight={(hid) => store.removeHighlight(currentQuestion.id, hid)}
                  />
                </div>
              </section>

              <div
                role="separator"
                aria-orientation="vertical"
                onMouseDown={() => {
                  resizingRef.current = true;
                }}
                className="hidden w-1.5 shrink-0 cursor-col-resize bg-[#E5DEC9]/80 transition-colors hover:bg-[#B89352] md:block"
              />
            </>
          ) : !hasOptions ? (
            <section
              style={{ "--pane-width": "42%" } as React.CSSProperties}
              className="hidden min-h-0 overflow-y-auto border-r border-[#E5DEC9] bg-[#F5F1E8]/40 p-6 md:block md:w-(--pane-width)"
            >
              <h3 className="text-sm font-semibold text-[#0F213B]">
                Student-Produced Response Directions
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-[#4C5768]">
                <li>If you find more than one correct answer, enter only one answer.</li>
                <li>You can enter up to 5 characters for a positive answer and up to 6 characters (including the negative sign) for a negative answer.</li>
                <li>If your answer is a fraction that doesn&apos;t fit, enter the decimal equivalent.</li>
                <li>Do not enter symbols such as a percent sign, comma, or dollar sign.</li>
              </ul>
            </section>
          ) : null}

          {/* Right / Main Question Pane */}
          <section className="min-h-0 flex-1 overflow-y-auto bg-[#FFFDF9] p-5 md:p-8">
            <div className={cn("mx-auto space-y-5", currentQuestion.passage ? "max-w-2xl" : "max-w-3xl")}>
              {/* Bluebook Question Control Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 items-center justify-center rounded-md bg-[#0F213B] font-mono text-sm font-bold text-[#FAF6EE]">
                    {store.currentIndex + 1}
                  </span>
                  <Button
                    type="button"
                    variant={isFlagged ? "secondary" : "ghost"}
                    size="xs"
                    onClick={() => store.toggleFlagged(currentQuestion.id)}
                    className={cn(
                      "gap-1.5 border border-transparent",
                      isFlagged && "border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]",
                    )}
                  >
                    <Bookmark className={cn("size-3.5", isFlagged && "fill-[#B89352] text-[#B89352]")} />
                    <span>Mark for Review</span>
                  </Button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant={notesOpen ? "secondary" : "ghost"}
                    size="xs"
                    onClick={() => setNotesOpen((v) => !v)}
                    className="gap-1.5"
                  >
                    <NotebookPen className="size-3.5" />
                    <span>Notes</span>
                  </Button>
                  {hasOptions && (
                    <Button
                      type="button"
                      variant={store.abcMode ? "default" : "outline"}
                      size="xs"
                      onClick={store.toggleAbcMode}
                      title="Toggle Option Eliminator"
                      className={cn(
                        "font-mono text-xs font-bold tracking-tight line-through",
                        store.abcMode
                          ? "bg-[#0F213B] text-[#FAF6EE]"
                          : "border-[#D4C9AF] text-[#0F213B]",
                      )}
                    >
                      ABC
                    </Button>
                  )}
                </div>
              </div>

              {notesOpen && (
                <div className="rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/50 p-3">
                  <Textarea
                    rows={3}
                    placeholder="Scratchpad notes for this question..."
                    value={store.notes[currentQuestion.id] ?? ""}
                    onChange={(e) => store.setNote(currentQuestion.id, e.target.value)}
                    className="bg-white"
                  />
                </div>
              )}

              <div className={cn("leading-relaxed font-medium text-[#141D2B]", fontClass)}>
                <MathText text={currentQuestion.question_text} />
              </div>

              {hasOptions ? (
                <div className="space-y-2.5">
                  {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                    const selected = currentAnswer === opt;
                    const eliminated = currentEliminated.includes(opt);
                    return (
                      <div key={opt} className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={eliminated}
                          onClick={() => store.setAnswer(currentQuestion.id, opt)}
                          className={cn(
                            "flex flex-1 items-start gap-3 rounded-xl border bg-white p-3.5 text-left transition-all",
                            selected &&
                              "border-[#0F213B] bg-[#E8EDF4]/70 ring-2 ring-[#0F213B]/20",
                            eliminated && "opacity-45 line-through",
                            !selected &&
                              !eliminated &&
                              "border-[#D4C9AF] hover:border-[#0F213B]/60 hover:bg-[#F5F1E8]/50",
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold",
                              selected
                                ? "border-[#0F213B] bg-[#0F213B] text-[#FAF6EE]"
                                : "border-[#0F213B]/40 bg-[#FFFDF9] text-[#0F213B]",
                            )}
                          >
                            {opt}
                          </span>
                          <span className={cn("flex-1 leading-relaxed text-[#141D2B]", fontClass === "text-lg" ? "text-base" : "text-sm")}>
                            <MathText text={currentQuestion.options_json[opt]} />
                          </span>
                        </button>

                        {store.abcMode && (
                          <Button
                            type="button"
                            variant={eliminated ? "secondary" : "outline"}
                            size="xs"
                            onClick={() => store.toggleEliminated(currentQuestion.id, opt)}
                            className="h-9 min-w-10 border-[#D4C9AF] font-mono text-[11px]"
                            aria-label={`Eliminate option ${opt}`}
                          >
                            {eliminated ? "Undo" : `${opt}̶`}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3 rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/40 p-4">
                  <label className="block text-xs font-semibold text-[#0F213B]">
                    Your Answer (SPR)
                  </label>
                  <input
                    type="text"
                    value={sprInput}
                    maxLength={sprInput.startsWith("-") ? 6 : 5}
                    onChange={(e) => setSprInput(e.target.value)}
                    placeholder="e.g. 3/4 or -12.5"
                    className="h-11 w-48 rounded-lg border border-[#0F213B]/40 bg-white px-3 font-mono text-base font-semibold text-[#0F213B]"
                  />
                  <div className="text-xs text-[#4C5768]">
                    Answer Preview:{" "}
                    <span className="font-mono font-semibold text-[#0F213B]">
                      {sprInput.trim() || "—"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Floating Selection Popover */}
          {selectionMenu && (
            <div
              style={{ left: `${selectionMenu.x}px`, top: `${selectionMenu.y}px` }}
              className="fixed z-40 flex flex-col gap-2 rounded-xl border border-[#E5DEC9] bg-[#FFFDF9] p-2 shadow-xl"
            >
              <div className="flex items-center gap-1">
                {(["yellow", "blue", "pink"] as HighlightColor[]).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => applyHighlight(color, false)}
                    className={cn("size-6 rounded-full border border-[#D4C9AF]", HIGHLIGHT_CLASSES[color])}
                    title={`Highlight ${color}`}
                  />
                ))}
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setNoteInputOpen((v) => !v)}
                  className="gap-1"
                >
                  <NotebookPen className="size-3" />
                  <span>Note</span>
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  onClick={handleSaveWord}
                  className="gap-1"
                >
                  <PlusCircle className="size-3" />
                  <span>Save Word</span>
                </Button>
              </div>
              {noteInputOpen && (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={pendingNote}
                    onChange={(e) => setPendingNote(e.target.value)}
                    placeholder="Add note..."
                    className="h-7 flex-1 rounded-md border border-[#D4C9AF] bg-white px-2 text-xs"
                  />
                  <Button type="button" size="xs" onClick={() => applyHighlight("yellow", true)}>
                    Save
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Authentic Bluebook Bottom Navigation Bar */}
      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E5DEC9] bg-[#F5F1E8] px-4 py-3 sm:px-6">
        <p className="hidden truncate text-sm font-semibold text-[#0F213B] sm:block">{studentName}</p>

        {/* Center Question Navigator Dark Pill */}
        <Popover open={navPopoverOpen} onOpenChange={setNavPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              size="sm"
              className="gap-2 rounded-lg bg-[#0F213B] px-4 font-mono text-xs font-semibold text-[#FAF6EE] hover:bg-[#183052]"
            >
              <LayoutGrid className="size-3.5" />
              <span>
                {reviewScreen
                  ? `Review Page (${answeredCount}/${questions.length})`
                  : `Question ${store.currentIndex + 1} of ${questions.length}`}
              </span>
              {navPopoverOpen ? <ChevronDown className="size-3.5" /> : <ChevronUp className="size-3.5" />}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-88 border-[#E5DEC9] bg-[#FFFDF9] p-4">
            <div className="mb-3 flex items-center justify-between border-b border-[#E5DEC9] pb-2 text-xs font-semibold text-[#0F213B]">
              <span className="truncate">{moduleLabel}</span>
              <span className="text-[#4C5768]">
                {answeredCount}/{questions.length}
              </span>
            </div>
            <div className="mb-3 flex flex-wrap gap-3 text-[10px] text-[#4C5768]">
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-xs bg-[#0F213B]" /> Answered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-xs border border-dashed border-[#7C8492]" /> Unanswered
              </span>
              <span className="inline-flex items-center gap-1">
                <Bookmark className="size-2.5 fill-[#B89352] text-[#B89352]" /> Marked
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {questions.map((q, idx) => {
                const answered = Boolean(store.answers[q.id]);
                const flagged = store.flagged.includes(q.id);
                const active = !reviewScreen && idx === store.currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={cn(
                      "relative flex h-9 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors",
                      active && "ring-2 ring-[#B89352]",
                      answered
                        ? "border-[#0F213B] bg-[#0F213B] text-[#FAF6EE]"
                        : "border-dashed border-[#7C8492] bg-white text-[#0F213B] hover:bg-[#F5F1E8]",
                    )}
                  >
                    {idx + 1}
                    {flagged && (
                      <Bookmark className="absolute -top-1 -right-1 size-3 fill-[#B89352] text-[#B89352]" />
                    )}
                  </button>
                );
              })}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setNavPopoverOpen(false);
                setReviewScreen(true);
              }}
              className="mt-4 w-full border-[#0F213B] text-xs font-semibold text-[#0F213B] hover:bg-[#0F213B] hover:text-[#FAF6EE]"
            >
              Go to Review Page
            </Button>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!reviewScreen && store.currentIndex === 0}
            onClick={() => {
              if (reviewScreen) {
                setReviewScreen(false);
              } else {
                goToIndex(store.currentIndex - 1);
              }
            }}
            className="gap-1 border-[#D4C9AF] bg-white text-[#0F213B]"
          >
            <ChevronLeft className="size-4" />
            <span>Back</span>
          </Button>
          {reviewScreen ? (
            <Button
              type="button"
              size="sm"
              disabled={submitting}
              onClick={() => void handleSubmit(false)}
              className="bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
            >
              {submitting
                ? "Submitting…"
                : mode === "mock"
                  ? "Submit Module"
                  : "Submit Assignment"}
            </Button>
          ) : store.currentIndex < questions.length - 1 ? (
            <Button
              type="button"
              size="sm"
              onClick={() => goToIndex(store.currentIndex + 1)}
              className="gap-1 bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
            >
              <span>Next</span>
              <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              onClick={() => {
                recordTimeForCurrent();
                setReviewScreen(true);
              }}
              className="gap-1 bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
            >
              <span>Review &amp; Submit</span>
              <ChevronRight className="size-4" />
            </Button>
          )}
        </div>
      </footer>

      <DesmosModal open={desmosOpen} onClose={() => setDesmosOpen(false)} />
      <ReferenceSheetModal open={refSheetOpen} onOpenChange={setRefSheetOpen} />
    </div>
  );
}

function FormattedBluebookPassage({
  text,
  highlights,
  onRemoveHighlight,
}: {
  text: string;
  highlights: PassageHighlight[];
  onRemoveHighlight: (id: string) => void;
}) {
  // Format Student Notes (Rhetorical Synthesis) or Paired Texts cleanly when no manual highlights interfere
  if (highlights.length === 0) {
    if (text.includes("Text 1") && text.includes("Text 2")) {
      const idx2 = text.indexOf("Text 2");
      const part1 = text.slice(0, idx2).trim();
      const part2 = text.slice(idx2).trim();
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/35 p-4">
            <MathText text={part1} />
          </div>
          <div className="rounded-xl border border-[#E5DEC9] bg-[#F5F1E8]/35 p-4">
            <MathText text={part2} />
          </div>
        </div>
      );
    }

    if (text.toLowerCase().includes("taken the following notes:")) {
      const lines = text.split("\n").filter((l) => l.trim().length > 0);
      return (
        <div className="space-y-2.5">
          <p className="font-medium italic text-[#0F213B]">{lines[0]}</p>
          <ul className="list-disc space-y-2 pl-5">
            {lines.slice(1).map((line, i) => (
              <li key={i} className="leading-relaxed">
                <MathText text={line.replace(/^[-•*]\s*/, "")} />
              </li>
            ))}
          </ul>
        </div>
      );
    }

    return <div className="whitespace-pre-line"><MathText text={text} /></div>;
  }

  const sorted = [...highlights].sort((a, b) => a.start - b.start);
  const parts: React.ReactNode[] = [];
  let cursor = 0;

  for (const h of sorted) {
    const start = Math.max(cursor, h.start);
    const end = Math.max(start, Math.min(text.length, h.end));
    if (start > cursor) {
      parts.push(<MathText key={`t-${cursor}`} text={text.slice(cursor, start)} />);
    }
    if (end > start) {
      parts.push(
        <mark
          key={h.id}
          title={h.note || undefined}
          className={cn("group relative rounded px-0.5", HIGHLIGHT_CLASSES[h.color])}
        >
          {text.slice(start, end)}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemoveHighlight(h.id);
            }}
            className="ml-1 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100"
            title="Remove highlight"
          >
            <Trash2 className="size-3 text-[#9E2F36]" />
          </button>
        </mark>,
      );
    }
    cursor = end;
  }

  if (cursor < text.length) {
    parts.push(<MathText key={`t-${cursor}`} text={text.slice(cursor)} />);
  }

  return <div className="whitespace-pre-line">{parts}</div>;
}
