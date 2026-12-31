"use client";

import * as React from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Highlighter,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  revealExamQuestionAction,
  submitExamPracticeAction,
  type PracticeReveal,
} from "@/app/actions/multi-exam";
import { saveWordQuickAction } from "@/app/mock-tests/actions";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { EvidencePassage } from "@/components/exam/evidence-passage";
import { ExamAudioPlayer } from "@/components/exam/exam-audio-player";
import { VisualMapCard } from "@/components/exam/visual-map-card";
import { FocusQuestionSolver, type FocusQuestion } from "@/components/focus/focus-question-solver";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WHY_LABEL, whyPrompt } from "@/lib/ai/why-prompt";
import { classifyListeningMistake } from "@/lib/exam/listening-mistake";
import {
  highlightTranscriptClues,
  speakEnglish,
} from "@/lib/audio/tts-voice";
import { useI18n } from "@/lib/i18n/provider";
import type { SafeExamQuestion } from "@/lib/questions";
import { cn } from "@/lib/utils";

export function ExamSkillPractice({
  examType,
  skill,
  title,
  subtitle,
  questions,
  answeredIds,
}: {
  examType: "ielts";
  skill: "listening" | "reading";
  title: string;
  subtitle: string;
  questions: SafeExamQuestion[];
  answeredIds: string[];
}) {
  const { t } = useI18n();
  const listeningCopy = t.portal.ecosystem.listening;
  const parts = React.useMemo(
    () => Array.from(new Set(questions.map((q) => q.part_number))).sort((a, b) => a - b),
    [questions],
  );
  const [partFilter, setPartFilter] = React.useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    return questions.filter((q) => {
      if (partFilter !== "all" && String(q.part_number) !== partFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [questions, partFilter, difficultyFilter]);

  const [activeId, setActiveId] = React.useState<string>(filtered[0]?.id ?? "");
  const activeQuestion = filtered.find((q) => q.id === activeId) ?? filtered[0] ?? null;

  const [answerText, setAnswerText] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [resultById, setResultById] = React.useState<Record<string, PracticeReveal>>({});
  /** Wrong first answers that still have their one retry. */
  const [retryById, setRetryById] = React.useState<Record<string, string>>({});
  const [doneSet, setDoneSet] = React.useState<Set<string>>(() => new Set(answeredIds));
  const startTimeRef = React.useRef<number>(Date.now());

  // Audio / TTS fallback state
  const [speaking, setSpeaking] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [speechRate, setSpeechRate] = React.useState(1.0);
  const [showTranscript, setShowTranscript] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);

  const focusQuestions = React.useMemo<FocusQuestion[]>(
    () =>
      filtered.map((q) => ({
        id: q.id,
        source: "exam",
        examType,
        domain: `${skill === "listening" ? "Listening" : "Reading"} Part ${q.part_number}`,
        skill: q.question_type.toUpperCase(),
        difficulty: q.difficulty,
        isListening: skill === "listening",
        partNumber: q.part_number,
        questionType: q.question_type,
        passage: q.passage_or_transcript,
        audioUrl: q.audio_url,
        questionText: q.question_text,
        options: q.options_json
          ? Object.entries(q.options_json).map(([key, label]) => ({ key, label }))
          : [],
        visualMap: q.visual_map_json,
      })),
    [filtered, examType, skill],
  );

  // Reading highlight & Save word state
  const passageRef = React.useRef<HTMLDivElement>(null);
  const [highlights, setHighlights] = React.useState<Record<string, string[]>>({});
  const [selectionPopover, setSelectionPopover] = React.useState<{
    word: string;
    phrase: string;
    x: number;
    y: number;
  } | null>(null);

  React.useEffect(() => {
    if (!filtered.some((q) => q.id === activeId)) {
      setActiveId(filtered[0]?.id ?? "");
    }
  }, [filtered, activeId]);

  React.useEffect(() => {
    setAnswerText("");
    setSelectionPopover(null);
    setShowTranscript(false);
    startTimeRef.current = Date.now();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setPaused(false);
    }
  }, [activeQuestion?.id]);

  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function startUtterance(rateOverride?: number) {
    if (!activeQuestion || typeof window === "undefined" || !("speechSynthesis" in window)) {
      toast.error("Browser text-to-speech is not supported here.");
      return;
    }
    speakEnglish(activeQuestion.passage_or_transcript, {
      rate: rateOverride ?? speechRate,
      onEnd: () => {
        setSpeaking(false);
        setPaused(false);
      },
    });
    setSpeaking(true);
    setPaused(false);
  }

  function handlePlayTts() {
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      setSpeaking(true);
      return;
    }
    startUtterance();
  }

  function handleRestartTts() {
    startUtterance();
  }

  function handlePauseTts() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  function handleStopTts() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setPaused(false);
    }
  }

  function handlePassageMouseUp() {
    if (skill !== "reading" || !passageRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) {
      setSelectionPopover(null);
      return;
    }
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (!passageRef.current.contains(range.commonAncestorContainer)) return;
    const rect = range.getBoundingClientRect();
    const firstWord = text.split(/\s+/)[0]?.replace(/[.,!?;:"'()]/g, "") ?? "";
    setSelectionPopover({
      word: firstWord,
      phrase: text,
      x: Math.min(window.innerWidth - 220, Math.max(16, rect.left)),
      y: Math.max(64, rect.top - 48),
    });
  }

  function handleHighlightPhrase() {
    if (!selectionPopover || !activeQuestion) return;
    setHighlights((prev) => ({
      ...prev,
      [activeQuestion.id]: Array.from(
        new Set([...(prev[activeQuestion.id] ?? []), selectionPopover.phrase]),
      ),
    }));
    window.getSelection()?.removeAllRanges();
    setSelectionPopover(null);
    toast.success("Highlighted in passage.");
  }

  async function handleSaveWord() {
    if (!selectionPopover || !selectionPopover.word) return;
    const res = await saveWordQuickAction({
      word: selectionPopover.word,
      contextSentence: selectionPopover.phrase,
    });
    if (res.ok) {
      toast.success(`Saved "${selectionPopover.word}" to Vocabulary.`);
    } else {
      toast.error(res.error || "Could not save word.");
    }
    window.getSelection()?.removeAllRanges();
    setSelectionPopover(null);
  }

  async function showResult(questionId: string) {
    const res = await revealExamQuestionAction(questionId);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setResultById((prev) => ({ ...prev, [questionId]: res.reveal }));
    setDoneSet((prev) => new Set(prev).add(questionId));
    if (res.reveal.isCorrect) toast.success("Correct! +10 XP");
  }

  async function handleCheckAnswer() {
    if (!activeQuestion || !answerText.trim() || submitting) return;
    const { id } = activeQuestion;
    const firstTry = retryById[id] === undefined;
    setSubmitting(true);
    try {
      const res = await submitExamPracticeAction({
        examQuestionId: id,
        answer: answerText.trim(),
        timeSpentSec: Math.round((Date.now() - startTimeRef.current) / 1000),
        allowRetry: firstTry,
      });
      if (!res.ok) {
        toast.error(res.error);
      } else if (res.retry) {
        setRetryById((prev) => ({ ...prev, [id]: answerText.trim() }));
      } else {
        await showResult(id);
      }
    } finally {
      setSubmitting(false);
    }
  }

  /** The student gives up the retry. */
  async function handleShowAnswer() {
    if (!activeQuestion || submitting) return;
    setAnswerText(retryById[activeQuestion.id] ?? answerText);
    setSubmitting(true);
    try {
      await showResult(activeQuestion.id);
    } finally {
      setSubmitting(false);
    }
  }

  const activeResult = activeQuestion ? resultById[activeQuestion.id] : undefined;
  const firstWrong = activeQuestion ? retryById[activeQuestion.id] : undefined;
  const listeningMistake =
    activeQuestion && activeResult && !activeResult.isCorrect && skill === "listening"
      ? classifyListeningMistake({
          submitted: answerText,
          correct: activeResult.correctAnswer,
          questionType: activeQuestion.question_type,
          questionText: activeQuestion.question_text,
          submittedLabel: activeQuestion.options_json?.[answerText],
          transcript: activeResult.passage,
          evidence: activeResult.evidence,
          trap: activeResult.trap,
        })
      : null;
  const activeHighlights = activeQuestion ? highlights[activeQuestion.id] ?? [] : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            {examType === "ielts" ? "IELTS Academic" : "IELTS"} · {skill}
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-36">
            <Select value={partFilter} onValueChange={setPartFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Part" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Parts</SelectItem>
                {parts.map((p) => (
                  <SelectItem key={p} value={String(p)}>
                    Part {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-36">
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {focusQuestions.length > 0 && (
            <Button
              type="button"
              size="sm"
              onClick={() => setFocusOpen(true)}
              className="gap-1.5 bg-[#0B1B34] text-[#FFFFFF]"
            >
              <Play className="size-3.5" />
              <span>Focus Mode ({focusQuestions.length})</span>
            </Button>
          )}
        </div>
      </div>

      {focusOpen && focusQuestions.length > 0 && (
        <FocusQuestionSolver
          title={title}
          questions={focusQuestions}
          initialIndex={Math.max(0, filtered.findIndex((q) => q.id === activeQuestion?.id))}
          onExit={() => setFocusOpen(false)}
          onQuestionSolved={(qid) => {
            setDoneSet((prev) => new Set(prev).add(qid));
          }}
        />
      )}

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No {examType.toUpperCase()} {skill} questions found for these filters yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Question Navigator List */}
          <div className="space-y-2 lg:col-span-3">
            <p className="text-xs font-medium text-muted-foreground">
              {filtered.length} question(s)
            </p>
            <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
              {filtered.map((q, idx) => {
                const isDone = doneSet.has(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveId(q.id)}
                    className={cn(
                      "w-full rounded-xl border bg-card p-3 text-left transition-colors",
                      activeQuestion?.id === q.id
                        ? "border-primary bg-secondary/60"
                        : "hover:bg-muted/50",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold">
                        Q{idx + 1} · Part {q.part_number}
                      </span>
                      <div className="flex items-center gap-1">
                        <Badge variant="outline" className="text-[10px] uppercase">
                          {q.question_type.replace("_", " ")}
                        </Badge>
                        {isDone && <CheckCircle2 className="size-3.5 text-success" />}
                      </div>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {q.question_text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Split Workspace */}
          {activeQuestion && (
            <div className="grid gap-4 lg:col-span-9 lg:grid-cols-2">
              {/* Left Pane: Audio/Transcript OR Reading Passage */}
              <Card>
                <CardHeader className="border-b pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      {skill === "listening" ? (
                        <>
                          <Headphones className="size-4 text-primary" />
                          <span>Audio Track · Part {activeQuestion.part_number}</span>
                        </>
                      ) : (
                        <span>Reading Passage · Part {activeQuestion.part_number}</span>
                      )}
                    </CardTitle>
                    {skill === "reading" && (
                      <span className="text-[11px] text-muted-foreground">
                        Select text to highlight or save word
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  {skill === "listening" ? (
                    <div className="space-y-4">
                      {activeQuestion.audio_url && (
                        <ExamAudioPlayer
                          src={activeQuestion.audio_url}
                          segments={activeResult?.transcript}
                          evidence={
                            activeResult ? [{ label: "Answer", quote: activeResult.evidence }] : []
                          }
                        />
                      )}

                      {!activeQuestion.audio_url && (
                      <div className="rounded-xl border bg-muted/40 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <Volume2 className="size-4 text-primary" />
                            <span>Smart Exam Audio Player</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] text-muted-foreground">
                              {listeningCopy.speedLabel}:
                            </span>
                            <select
                              aria-label="Playback speed"
                              value={speechRate}
                              onChange={(e) => {
                                const nextRate = Number(e.target.value);
                                setSpeechRate(nextRate);
                                if (speaking && !paused) {
                                  startUtterance(nextRate);
                                }
                              }}
                              className="h-7 rounded border bg-background px-2 text-xs font-mono"
                            >
                              <option value={0.85}>0.85x</option>
                              <option value={1}>1.0x</option>
                              <option value={1.15}>1.15x</option>
                              <option value={1.25}>1.25x</option>
                            </select>
                          </div>
                        </div>

                        {/* Animated Waveform Indicator */}
                        <div className="mt-3 flex h-8 items-center gap-1 rounded-lg border bg-background/80 px-3">
                          {Array.from({ length: 24 }).map((_, idx) => (
                            <span
                              key={idx}
                              style={{
                                height:
                                  speaking && !paused
                                    ? `${8 + ((idx * 17) % 18)}px`
                                    : "6px",
                                animationDelay: `${idx * 60}ms`,
                              }}
                              className={cn(
                                "w-1 flex-1 rounded-full transition-all",
                                speaking && !paused
                                  ? "animate-pulse bg-primary"
                                  : "bg-muted-foreground/30",
                              )}
                            />
                          ))}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {!speaking || paused ? (
                            <Button
                              type="button"
                              size="sm"
                              onClick={handlePlayTts}
                              className="gap-1.5"
                            >
                              <Play className="size-3.5" />
                              <span>{paused ? "Resume" : "Play Audio"}</span>
                            </Button>
                          ) : (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={handlePauseTts}
                              className="gap-1.5"
                            >
                              <Pause className="size-3.5" />
                              <span>Pause</span>
                            </Button>
                          )}
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handleRestartTts}
                            className="gap-1.5"
                          >
                            <RotateCcw className="size-3.5" />
                            <span>{listeningCopy.restartAudio}</span>
                          </Button>
                          {(speaking || paused) && (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={handleStopTts}
                              className="gap-1.5"
                            >
                              <Square className="size-3.5" />
                              <span>Stop</span>
                            </Button>
                          )}
                        </div>
                      </div>
                      )}

                      {activeResult && activeResult.transcript.length === 0 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          onClick={() => setShowTranscript((v) => !v)}
                          className="gap-1.5"
                        >
                          {showTranscript ? (
                            <EyeOff className="size-3.5" />
                          ) : (
                            <Eye className="size-3.5" />
                          )}
                          <span>
                            {showTranscript ? listeningCopy.hideClues : listeningCopy.showClues}
                          </span>
                        </Button>
                      )}

                      {activeQuestion.visual_map_json && (
                        <VisualMapCard map={activeQuestion.visual_map_json} />
                      )}

                      {activeResult && activeResult.transcript.length === 0 && showTranscript && (
                        <div className="max-h-[45vh] space-y-2 overflow-y-auto rounded-xl border bg-background p-4 text-sm leading-relaxed">
                          <Badge variant="outline" className="mb-1 text-[10px] uppercase">
                            {listeningCopy.evidenceBadge}
                          </Badge>
                          <p className="whitespace-pre-line">
                            {highlightTranscriptClues(
                              activeResult.passage || activeQuestion.passage_or_transcript,
                              activeResult.correctAnswer,
                              activeResult.explanation,
                            ).map((seg, idx) =>
                              seg.isClue ? (
                                <mark
                                  key={idx}
                                  className="mr-1 rounded bg-emerald-500/20 px-1 py-0.5 font-medium text-foreground ring-1 ring-emerald-500/30"
                                >
                                  {seg.text}
                                </mark>
                              ) : (
                                <span key={idx} className="mr-1">
                                  {seg.text}
                                </span>
                              ),
                            )}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : activeResult?.evidence || activeResult?.evidenceParagraph ? (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#8F7448]">
                        {activeResult.evidence
                          ? "The words behind the answer are highlighted."
                          : "The paragraph to check is highlighted."}
                      </p>
                      <EvidencePassage
                        text={activeQuestion.passage_or_transcript}
                        quote={activeResult.evidence ?? activeResult.evidenceParagraph}
                        className="max-h-[60vh] pr-2 select-text"
                      />
                    </div>
                  ) : (
                    <div
                      ref={passageRef}
                      onMouseUp={handlePassageMouseUp}
                      className="max-h-[60vh] overflow-y-auto pr-2 text-sm leading-relaxed whitespace-pre-line select-text"
                    >
                      <HighlightedPassage
                        text={activeQuestion.passage_or_transcript}
                        phrases={activeHighlights}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Right Pane: Question & Answer Input */}
              <Card>
                <CardHeader className="border-b pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge>{activeQuestion.question_type.replace("_", " ").toUpperCase()}</Badge>
                      <Badge variant="outline" className="capitalize">
                        {activeQuestion.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>Part {activeQuestion.part_number}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <p className="text-base font-medium leading-relaxed">
                    {activeQuestion.question_text}
                  </p>

                  {activeQuestion.question_type === "gap_fill" || !activeQuestion.options_json ? (
                    <div className="space-y-2">
                      <Input
                        value={answerText}
                        disabled={Boolean(activeResult)}
                        onChange={(e) => setAnswerText(e.target.value)}
                        placeholder="Type your exact answer (e.g. 1998 or museum)..."
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(activeQuestion.options_json).map(([key, label]) => {
                        const selected = answerText === key;
                        const isCorrectKey =
                          activeResult &&
                          activeResult.correctAnswer.trim().toLowerCase() === key.toLowerCase();
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={Boolean(activeResult)}
                            onClick={() => setAnswerText(key)}
                            className={cn(
                              "flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition-colors",
                              !activeResult && selected && "border-primary bg-secondary/70",
                              !activeResult && !selected && "hover:bg-muted/50",
                              activeResult && isCorrectKey && "border-success bg-success/10",
                              activeResult &&
                                selected &&
                                !activeResult.isCorrect &&
                                "border-destructive bg-destructive/10",
                            )}
                          >
                            {key !== label && (
                              <span className="font-mono font-semibold">{key}.</span>
                            )}
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {!activeResult ? (
                    <div className="space-y-3">
                      {firstWrong !== undefined && (
                        <div
                          role="status"
                          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm"
                        >
                          <p className="font-semibold">Not quite. You have one more try.</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {skill === "reading"
                              ? "Find the sentence that matches the key words, then compare every word with the question."
                              : "Play that part again and listen for a change of mind before the final answer."}
                          </p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button
                          onClick={() => void handleCheckAnswer()}
                          disabled={!answerText.trim() || submitting || answerText.trim() === firstWrong}
                          className="flex-1"
                        >
                          {submitting
                            ? "Checking..."
                            : firstWrong === undefined
                              ? "Check Answer"
                              : "Check Second Try"}
                        </Button>
                        {firstWrong !== undefined && (
                          <Button
                            type="button"
                            variant="outline"
                            disabled={submitting}
                            onClick={() => void handleShowAnswer()}
                          >
                            Show Answer
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-semibold">
                          {activeResult.isCorrect ? (
                            <>
                              <CheckCircle2 className="size-4 text-success" />
                              <span className="text-success">Correct!</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="size-4 text-destructive" />
                              <span className="text-destructive">
                                Incorrect — Answer: {activeResult.correctAnswer}
                              </span>
                            </>
                          )}
                        </div>
                        <AskAiDrawer
                          examType={examType}
                          contextType="exam_question"
                          contextId={activeQuestion.id}
                          questionPreview={activeQuestion.question_text}
                          selectedAnswer={answerText}
                          label={WHY_LABEL}
                          openingQuestion={whyPrompt(answerText, activeResult.isCorrect)}
                          buttonSize="xs"
                        />
                      </div>
                      <p className="leading-relaxed text-muted-foreground">
                        {activeResult.explanation}
                      </p>
                      {activeResult.evidence && (
                        <p className="border-l-4 border-[#8F7448] pl-3 text-xs">
                          <span className="font-semibold">Evidence: </span>“{activeResult.evidence}”
                        </p>
                      )}
                      {listeningMistake ? (
                        <p className="text-xs">
                          <span className="font-semibold">
                            Likely mistake: {listeningMistake.name}.
                          </span>{" "}
                          {listeningMistake.advice}
                        </p>
                      ) : (
                        activeResult.trap && (
                          <p className="text-xs">
                            <span className="font-semibold">
                              {activeResult.isCorrect ? "Trap you avoided: " : "Trap: "}
                            </span>
                            {activeResult.trap}
                          </p>
                        )
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}

      {selectionPopover && (
        <div
          style={{ left: `${selectionPopover.x}px`, top: `${selectionPopover.y}px` }}
          className="fixed z-40 flex items-center gap-1 rounded-xl border bg-popover p-1.5 shadow-xl"
        >
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={handleHighlightPhrase}
            className="gap-1"
          >
            <Highlighter className="size-3.5 text-amber-500" />
            <span>Highlight</span>
          </Button>
          {selectionPopover.word && (
            <Button
              type="button"
              size="xs"
              variant="secondary"
              onClick={() => void handleSaveWord()}
              className="gap-1"
            >
              <PlusCircle className="size-3.5" />
              <span>Save Word</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function HighlightedPassage({ text, phrases }: { text: string; phrases: string[] }) {
  if (phrases.length === 0) return <>{text}</>;
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const segments = text.split(regex);
  const set = new Set(phrases);
  return (
    <>
      {segments.map((part, idx) =>
        set.has(part) ? (
          <mark key={idx} className="rounded bg-highlight-yellow px-0.5 text-foreground">
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}
