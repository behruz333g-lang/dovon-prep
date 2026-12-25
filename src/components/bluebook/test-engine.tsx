"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Highlighter,
  Info,
  LayoutGrid,
  LogOut,
  NotebookPen,
  PlusCircle,
  Strikethrough,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  advanceMockModuleAction,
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
  yellow: "bg-highlight-yellow text-foreground",
  blue: "bg-highlight-blue text-foreground",
  pink: "bg-highlight-pink text-foreground",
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
  const [submitting, setSubmitting] = React.useState(false);
  const [splitRatio, setSplitRatio] = React.useState(50);
  const [secondsLeft, setSecondsLeft] = React.useState<number>(() => {
    if (!deadlineIso) return 0;
    return Math.max(0, Math.floor((new Date(deadlineIso).getTime() - Date.now()) / 1000));
  });

  // Floating selection toolbar state inside passage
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

  // Per-question time tracking
  const questionEnterRef = React.useRef<number>(Date.now());
  const timeSpentMapRef = React.useRef<Record<string, number>>({});
  const autoSubmittedRef = React.useRef(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const resizingRef = React.useRef(false);

  // Hydrate store when module / questions change
  React.useEffect(() => {
    store.reset();
    if (initialProgress) {
      store.hydrate(initialProgress);
    }
    questionEnterRef.current = Date.now();
    timeSpentMapRef.current = {};
    autoSubmittedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attemptOrAssignmentId, moduleLabel]);

  // Countdown timer
  React.useEffect(() => {
    if (!deadlineIso) return;
    const update = () => {
      const diff = Math.max(0, Math.floor((new Date(deadlineIso).getTime() - Date.now()) / 1000));
      setSecondsLeft(diff);
      if (diff === 0 && mode === "mock" && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void handleSubmit(true);
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadlineIso, mode]);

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
    store.setCurrentIndex(nextIdx);
  }

  // Persist progress_json in mock mode (debounced)
  React.useEffect(() => {
    if (mode !== "mock") return;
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
    attemptOrAssignmentId,
    store.answers,
    store.eliminated,
    store.flagged,
    store.notes,
    store.highlights,
    store.currentIndex,
  ]);

  function handlePassageMouseUp() {
    if (!store.highlighterEnabled || !currentQuestion?.passage || !passageRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) {
      return;
    }
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (!passageRef.current.contains(range.commonAncestorContainer)) return;

    const passage = currentQuestion.passage;
    // Locate offset safely in raw passage
    const preRange = document.createRange();
    preRange.selectNodeContents(passageRef.current);
    preRange.setEnd(range.startContainer, range.startOffset);
    const approxStart = preRange.toString().length;
    const exactStart = passage.indexOf(text, Math.max(0, approxStart - 10));
    const start = exactStart >= 0 ? exactStart : Math.max(0, approxStart);
    const end = Math.min(passage.length, start + text.length);

    const rect = range.getBoundingClientRect();
    // Extract surrounding sentence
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
      toast.error(`Please answer all questions before submitting (${unansweredCount} remaining).`);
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
          advRes.completed ? "Digital test completed! Calculating your score…" : "Moving to next module…",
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
      ? "text-destructive animate-pulse"
      : secondsLeft <= 300
        ? "text-warning"
        : "text-foreground";

  return (
    <div className="flex h-dvh flex-col bg-background">
      {/* Top Navigation Bar */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b bg-card px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{title}</p>
            <h1 className="truncate text-sm font-semibold sm:text-base">{moduleLabel}</h1>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button type="button" variant="ghost" size="xs" className="hidden gap-1 sm:inline-flex">
                <Info className="size-3.5" />
                <span>Directions</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 text-xs leading-relaxed">
              {isMathSection
                ? "Solve each problem using the available graphing calculator and reference sheet. Choose the best answer for each question."
                : "Read each passage carefully and choose the best answer to the question. You can highlight text, add notes, or save vocabulary words."}
            </PopoverContent>
          </Popover>
        </div>

        {/* Center Timer */}
        {deadlineIso ? (
          <div className="flex items-center gap-2">
            {!store.timerHidden ? (
              <div className={cn("flex items-center gap-1.5 font-mono text-base font-semibold sm:text-lg", timerUrgency)}>
                <Clock className="size-4" />
                <span>{formatCountdown(secondsLeft)}</span>
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">Timer hidden</span>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={store.toggleTimerHidden}
              aria-label={store.timerHidden ? "Show timer" : "Hide timer"}
            >
              {store.timerHidden ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
            </Button>
          </div>
        ) : (
          <Badge variant="secondary">Assignment Mode</Badge>
        )}

        {/* Right Tools */}
        <div className="flex items-center gap-1.5">
          {!isMathSection && (
            <Button
              type="button"
              variant={store.highlighterEnabled ? "secondary" : "ghost"}
              size="sm"
              onClick={store.toggleHighlighterEnabled}
              className="gap-1.5"
            >
              <Highlighter className="size-3.5" />
              <span className="hidden md:inline">Highlight</span>
            </Button>
          )}
          {isMathSection && (
            <>
              <Button
                type="button"
                variant={desmosOpen ? "secondary" : "outline"}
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
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push(exitHref)}
            className="gap-1.5 text-muted-foreground"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">Save & Exit</span>
          </Button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div ref={containerRef} className="relative flex min-h-0 flex-1 flex-col md:flex-row">
        {/* Left Pane: Passage or Math Scratchpad */}
        {currentQuestion.passage ? (
          <>
            <section
              style={{ "--pane-width": `${splitRatio}%` } as React.CSSProperties}
              className="min-h-0 overflow-y-auto border-b p-5 md:w-(--pane-width) md:border-r md:border-b-0 md:p-8"
            >
              <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{currentQuestion.domain}</span>
                {currentHighlights.length > 0 && (
                  <span>{currentHighlights.length} highlight(s)</span>
                )}
              </div>
              <div
                ref={passageRef}
                onMouseUp={handlePassageMouseUp}
                className="text-base leading-relaxed select-text"
              >
                <HighlightedPassage
                  text={currentQuestion.passage}
                  highlights={currentHighlights}
                  onRemoveHighlight={(hid) => store.removeHighlight(currentQuestion.id, hid)}
                />
              </div>
            </section>

            {/* Draggable divider (desktop) */}
            <div
              role="separator"
              aria-orientation="vertical"
              onMouseDown={() => {
                resizingRef.current = true;
              }}
              className="hidden w-1.5 shrink-0 cursor-col-resize bg-border/60 transition-colors hover:bg-primary/40 md:block"
            />
          </>
        ) : null}

        {/* Right / Main Question Pane */}
        <section className="min-h-0 flex-1 overflow-y-auto p-5 md:p-8">
          <div className={cn("mx-auto space-y-5", currentQuestion.passage ? "max-w-2xl" : "max-w-3xl")}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-foreground font-mono text-xs font-semibold text-background">
                  {store.currentIndex + 1}
                </span>
                <Badge variant="outline" className="text-xs">
                  {currentQuestion.domain}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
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
                <Button
                  type="button"
                  variant={isFlagged ? "secondary" : "ghost"}
                  size="xs"
                  onClick={() => store.toggleFlagged(currentQuestion.id)}
                  className={cn("gap-1.5", isFlagged && "text-summit-foreground")}
                >
                  <Bookmark className={cn("size-3.5", isFlagged && "fill-summit text-summit")} />
                  <span>Mark for Review</span>
                </Button>
              </div>
            </div>

            {notesOpen && (
              <div className="rounded-xl border bg-muted/40 p-3">
                <Textarea
                  rows={3}
                  placeholder="Scratchpad notes for this question..."
                  value={store.notes[currentQuestion.id] ?? ""}
                  onChange={(e) => store.setNote(currentQuestion.id, e.target.value)}
                />
              </div>
            )}

            <div className="text-base leading-relaxed font-medium">
              <MathText text={currentQuestion.question_text} />
            </div>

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
                        "flex flex-1 items-start gap-3 rounded-xl border bg-card p-3.5 text-left transition-all",
                        selected && "border-primary bg-secondary/70 ring-2 ring-primary/25",
                        eliminated && "opacity-45 line-through",
                        !selected && !eliminated && "hover:border-primary/40 hover:bg-muted/40",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold",
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background",
                        )}
                      >
                        {opt}
                      </span>
                      <span className="flex-1 text-sm leading-relaxed">
                        <MathText text={currentQuestion.options_json[opt]} />
                      </span>
                    </button>

                    <Button
                      type="button"
                      variant={eliminated ? "secondary" : "ghost"}
                      size="icon-sm"
                      onClick={() => store.toggleEliminated(currentQuestion.id, opt)}
                      title={eliminated ? "Undo eliminate" : "Eliminate option"}
                      aria-label={`Eliminate option ${opt}`}
                    >
                      <Strikethrough className="size-3.5" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Floating Selection Popover */}
        {selectionMenu && (
          <div
            style={{ left: `${selectionMenu.x}px`, top: `${selectionMenu.y}px` }}
            className="fixed z-40 flex flex-col gap-2 rounded-xl border bg-popover p-2 shadow-xl"
          >
            <div className="flex items-center gap-1">
              {(["yellow", "blue", "pink"] as HighlightColor[]).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => applyHighlight(color, false)}
                  className={cn(
                    "size-6 rounded-full border",
                    HIGHLIGHT_CLASSES[color],
                  )}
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
                  className="h-7 flex-1 rounded-md border bg-background px-2 text-xs"
                />
                <Button
                  type="button"
                  size="xs"
                  onClick={() => applyHighlight("yellow", true)}
                >
                  Save
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Footer Bar */}
      <footer className="flex shrink-0 items-center justify-between gap-3 border-t bg-card px-4 py-3 sm:px-6">
        <p className="hidden truncate text-sm font-medium sm:block">{studentName}</p>

        {/* Question Navigator Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" variant="outline" size="sm" className="gap-2 font-mono">
              <LayoutGrid className="size-3.5" />
              <span>
                Question {store.currentIndex + 1} of {questions.length}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="mb-3 flex items-center justify-between text-xs font-medium">
              <span>{moduleLabel}</span>
              <span className="text-muted-foreground">
                {answeredCount}/{questions.length} answered
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {questions.map((q, idx) => {
                const answered = Boolean(store.answers[q.id]);
                const flagged = store.flagged.includes(q.id);
                const active = idx === store.currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={cn(
                      "relative flex h-9 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors",
                      active && "ring-2 ring-primary",
                      answered
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background hover:bg-muted",
                    )}
                  >
                    {idx + 1}
                    {flagged && (
                      <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-summit ring-2 ring-card" />
                    )}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={store.currentIndex === 0}
            onClick={() => goToIndex(store.currentIndex - 1)}
            className="gap-1"
          >
            <ChevronLeft className="size-4" />
            <span>Back</span>
          </Button>
          {store.currentIndex < questions.length - 1 ? (
            <Button
              type="button"
              size="sm"
              onClick={() => goToIndex(store.currentIndex + 1)}
              className="gap-1"
            >
              <span>Next</span>
              <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled={submitting}
              onClick={() => void handleSubmit(false)}
            >
              {submitting
                ? "Submitting…"
                : mode === "mock"
                  ? "Submit Module"
                  : "Submit Assignment"}
            </Button>
          )}
        </div>
      </footer>

      <DesmosModal open={desmosOpen} onClose={() => setDesmosOpen(false)} />
      <ReferenceSheetModal open={refSheetOpen} onOpenChange={setRefSheetOpen} />
    </div>
  );
}

function HighlightedPassage({
  text,
  highlights,
  onRemoveHighlight,
}: {
  text: string;
  highlights: PassageHighlight[];
  onRemoveHighlight: (id: string) => void;
}) {
  if (highlights.length === 0) {
    return <MathText text={text} />;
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
            <Trash2 className="size-3 text-destructive" />
          </button>
        </mark>,
      );
    }
    cursor = end;
  }

  if (cursor < text.length) {
    parts.push(<MathText key={`t-${cursor}`} text={text.slice(cursor)} />);
  }

  return <>{parts}</>;
}
