"use client";

import * as React from "react";
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Flame,
  Gem,
  HelpCircle,
  Layers,
  ListFilter,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  recordVocabQuizAction,
  recordVocabReviewAction,
  upsertSavedWordAction,
} from "@/app/saved-words/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

type VocabEntry = Tables<"vocabulary_bank">;
type MasteryStatus = "new" | "learning" | "mastered";
type TierFilter = "all" | "high_frequency" | "medium_frequency" | "rare_elite";
type MasteryFilter = "all" | MasteryStatus;
type HubMode = "browse" | "flashcards" | "quiz";

interface QuizQuestion {
  entry: VocabEntry;
  blankedSentence: string;
  choices: string[];
  correctAnswer: string;
}

const ITEMS_PER_PAGE = 50;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderHighlightedSentence(sentence: string, targetWord: string): React.ReactNode {
  const regex = new RegExp(`(\\b${escapeRegex(targetWord)}\\b)`, "gi");
  const parts = sentence.split(regex);
  if (parts.length <= 1) {
    return sentence;
  }
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-foreground underline decoration-primary/40 underline-offset-2">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

function blankTargetWord(sentence: string, targetWord: string): string {
  const regex = new RegExp(`\\b${escapeRegex(targetWord)}\\b`, "gi");
  if (regex.test(sentence)) {
    return sentence.replace(regex, "______");
  }
  return `${sentence} (______)`;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildContextQuiz(pool: VocabEntry[], fullBank: VocabEntry[]): QuizQuestion[] {
  const sourcePool = pool.length >= 10 ? pool : fullBank;
  if (sourcePool.length === 0) return [];
  const selected = shuffleArray(sourcePool).slice(0, Math.min(10, sourcePool.length));

  return selected.map((entry) => {
    const samePos = fullBank.filter(
      (candidate) =>
        candidate.id !== entry.id &&
        candidate.part_of_speech === entry.part_of_speech &&
        candidate.word.toLowerCase() !== entry.word.toLowerCase(),
    );
    const fallbackPool =
      samePos.length >= 3
        ? samePos
        : fullBank.filter(
            (candidate) =>
              candidate.id !== entry.id &&
              candidate.word.toLowerCase() !== entry.word.toLowerCase(),
          );
    const distractors = shuffleArray(fallbackPool)
      .slice(0, 3)
      .map((d) => d.word);
    const choices = shuffleArray([entry.word, ...distractors]);

    return {
      entry,
      blankedSentence: blankTargetWord(entry.context_sentence, entry.word),
      choices,
      correctAnswer: entry.word,
    };
  });
}

function speakWord(word: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    toast.error("Speech synthesis is not supported in this browser.");
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  } catch {
    toast.error("Unable to play audio.");
  }
}

interface SatVocabBankPanelProps {
  bankWords: VocabEntry[];
  progressMap: Record<string, MasteryStatus>;
  savedWordsLowerSet: Set<string>;
  onProgressChanged: (vocabId: string, status: MasteryStatus) => void;
  onWordSavedToPersonal: (word: Tables<"saved_words"> | null, rawWord: string, entry: VocabEntry) => void;
}

export function SatVocabBankPanel({
  bankWords,
  progressMap,
  savedWordsLowerSet,
  onProgressChanged,
  onWordSavedToPersonal,
}: SatVocabBankPanelProps) {
  const { t } = useI18n();
  const vh = t.portal.vocabHub;

  const [mode, setMode] = React.useState<HubMode>("browse");
  const [search, setSearch] = React.useState("");
  const [tierFilter, setTierFilter] = React.useState<TierFilter>("all");
  const [masteryFilter, setMasteryFilter] = React.useState<MasteryFilter>("all");
  const [letterFilter, setLetterFilter] = React.useState<string>("all");
  const [page, setPage] = React.useState(1);

  const [busyReviewId, setBusyReviewId] = React.useState<string | null>(null);
  const [busySaveId, setBusySaveId] = React.useState<string | null>(null);

  // Flashcards state
  const [cardIndex, setCardIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = React.useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = React.useState(0);
  const [selectedChoice, setSelectedChoice] = React.useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = React.useState(0);
  const [quizFinished, setQuizFinished] = React.useState(false);
  const [quizXpAwarded, setQuizXpAwarded] = React.useState<number | null>(null);
  const [savingQuiz, setSavingQuiz] = React.useState(false);

  const tierCounts = React.useMemo(() => {
    let high = 0;
    let medium = 0;
    let rare = 0;
    for (const w of bankWords) {
      if (w.frequency_tier === "high_frequency") high += 1;
      else if (w.frequency_tier === "medium_frequency") medium += 1;
      else if (w.frequency_tier === "rare_elite") rare += 1;
    }
    return { all: bankWords.length, high, medium, rare };
  }, [bankWords]);

  const masteryCounts = React.useMemo(() => {
    let newCount = 0;
    let learning = 0;
    let mastered = 0;
    for (const w of bankWords) {
      const st = progressMap[w.id] ?? "new";
      if (st === "mastered") mastered += 1;
      else if (st === "learning") learning += 1;
      else newCount += 1;
    }
    return { all: bankWords.length, new: newCount, learning, mastered };
  }, [bankWords, progressMap]);

  const filteredWords = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return bankWords.filter((w) => {
      if (tierFilter !== "all" && w.frequency_tier !== tierFilter) return false;
      const status = progressMap[w.id] ?? "new";
      if (masteryFilter !== "all" && status !== masteryFilter) return false;
      if (letterFilter !== "all" && !w.word.toUpperCase().startsWith(letterFilter)) return false;
      if (q) {
        const matchesWord = w.word.toLowerCase().includes(q);
        const matchesUz = w.uzbek_translation.toLowerCase().includes(q);
        const matchesRu = (w.russian_translation ?? "").toLowerCase().includes(q);
        const matchesSyn = w.synonyms.some((s) => s.toLowerCase().includes(q));
        if (!matchesWord && !matchesUz && !matchesRu && !matchesSyn) return false;
      }
      return true;
    });
  }, [bankWords, tierFilter, masteryFilter, letterFilter, search, progressMap]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);

  React.useEffect(() => {
    setPage(1);
    setCardIndex(0);
    setFlipped(false);
  }, [search, tierFilter, masteryFilter, letterFilter]);

  const paginatedWords = React.useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredWords.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWords, safePage]);

  async function handleReviewStatus(vocabId: string, status: MasteryStatus, advanceCard = false) {
    setBusyReviewId(vocabId);
    const res = await recordVocabReviewAction(vocabId, status);
    setBusyReviewId(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    onProgressChanged(vocabId, status);
    if (res.xpAwarded > 0) {
      toast.success(`+${res.xpAwarded} XP`);
    }
    if (advanceCard && filteredWords.length > 0) {
      setCardIndex((prev) => (prev + 1) % filteredWords.length);
      setFlipped(false);
    }
  }

  async function handleSaveToPersonal(entry: VocabEntry) {
    setBusySaveId(entry.id);
    const res = await upsertSavedWordAction({
      word: entry.word,
      definition: entry.definition,
      translation: entry.uzbek_translation,
      contextSentence: entry.context_sentence,
    });
    setBusySaveId(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success(`${vh.savedInPersonal}: "${entry.word}"`);
    onWordSavedToPersonal(null, entry.word, entry);
  }

  function startQuiz(sourcePool: VocabEntry[]) {
    const qs = buildContextQuiz(sourcePool, bankWords);
    setQuizQuestions(qs);
    setQuizIdx(0);
    setSelectedChoice(null);
    setQuizCorrectCount(0);
    setQuizFinished(false);
    setQuizXpAwarded(null);
    setMode("quiz");
  }

  function resetAllFilters() {
    setSearch("");
    setTierFilter("all");
    setMasteryFilter("all");
    setLetterFilter("all");
    setPage(1);
  }

  function renderTierBadge(tier: string) {
    if (tier === "high_frequency") {
      return (
        <Badge className="gap-1 bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300 border-amber-500/30" variant="outline">
          <Flame className="size-3" />
          <span>{vh.tierHigh}</span>
        </Badge>
      );
    }
    if (tier === "rare_elite") {
      return (
        <Badge className="gap-1 bg-violet-500/15 text-violet-700 hover:bg-violet-500/20 dark:text-violet-300 border-violet-500/30" variant="outline">
          <Gem className="size-3" />
          <span>{vh.tierRare}</span>
        </Badge>
      );
    }
    return (
      <Badge className="gap-1 bg-sky-500/15 text-sky-700 hover:bg-sky-500/20 dark:text-sky-300 border-sky-500/30" variant="outline">
        <Zap className="size-3" />
        <span>{vh.tierMedium}</span>
      </Badge>
    );
  }

  const currentFlashcard =
    filteredWords.length > 0 ? filteredWords[cardIndex % filteredWords.length] : null;
  const currentQuizQuestion = quizQuestions[quizIdx] ?? null;

  return (
    <div className="space-y-5">
      {/* Mode bar + Search */}
      <Card>
        <CardContent className="space-y-4 pt-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={vh.searchPlaceholder}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant={mode === "browse" ? "default" : "outline"}
                onClick={() => setMode("browse")}
                className="gap-1.5"
              >
                <ListFilter className="size-4" />
                <span>{vh.modeBrowse}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "flashcards" ? "default" : "outline"}
                onClick={() => {
                  setMode("flashcards");
                  setCardIndex(0);
                  setFlipped(false);
                }}
                disabled={filteredWords.length === 0}
                className="gap-1.5"
              >
                <Layers className="size-4" />
                <span>{vh.modeFlashcards}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "quiz" ? "default" : "outline"}
                onClick={() => startQuiz(filteredWords)}
                disabled={bankWords.length < 4}
                className="gap-1.5"
              >
                <HelpCircle className="size-4" />
                <span>{vh.modeQuiz}</span>
              </Button>
            </div>
          </div>

          {/* Tier Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTierFilter("all")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tierFilter === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted",
              )}
            >
              <span>{vh.allWords}</span>
              <span className="opacity-80">({tierCounts.all})</span>
            </button>
            <button
              type="button"
              onClick={() => setTierFilter("high_frequency")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tierFilter === "high_frequency"
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "bg-background text-muted-foreground hover:bg-muted",
              )}
            >
              <Flame className="size-3.5" />
              <span>{vh.tierHigh}</span>
              <span className="opacity-80">({tierCounts.high})</span>
            </button>
            <button
              type="button"
              onClick={() => setTierFilter("medium_frequency")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tierFilter === "medium_frequency"
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "bg-background text-muted-foreground hover:bg-muted",
              )}
            >
              <Zap className="size-3.5" />
              <span>{vh.tierMedium}</span>
              <span className="opacity-80">({tierCounts.medium})</span>
            </button>
            <button
              type="button"
              onClick={() => setTierFilter("rare_elite")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                tierFilter === "rare_elite"
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "bg-background text-muted-foreground hover:bg-muted",
              )}
            >
              <Gem className="size-3.5" />
              <span>{vh.tierRare}</span>
              <span className="opacity-80">({tierCounts.rare})</span>
            </button>

            <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />

            {/* Mastery filter pills */}
            {(
              [
                { id: "all", label: vh.masteryAll, count: masteryCounts.all },
                { id: "new", label: vh.masteryNew, count: masteryCounts.new },
                { id: "learning", label: vh.masteryLearning, count: masteryCounts.learning },
                { id: "mastered", label: vh.masteryMastered, count: masteryCounts.mastered },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMasteryFilter(m.id)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                  masteryFilter === m.id
                    ? "border-foreground bg-foreground text-background"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted",
                )}
              >
                <span>{m.label}</span>
                <span className="opacity-75">({m.count})</span>
              </button>
            ))}
          </div>

          {/* A-Z Quick Jump Strip */}
          {mode === "browse" && (
            <div className="flex flex-wrap items-center gap-1 border-t pt-3">
              <button
                type="button"
                onClick={() => setLetterFilter("all")}
                className={cn(
                  "rounded px-2 py-0.5 text-xs font-medium transition-colors",
                  letterFilter === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {vh.allLetters}
              </button>
              {ALPHABET.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setLetterFilter(letter)}
                  className={cn(
                    "min-w-6 rounded px-1.5 py-0.5 text-xs font-medium transition-colors",
                    letterFilter === letter
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {letter}
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Content Mode: Browse List / Flashcards / Quiz */}
      {mode === "quiz" ? (
        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Sparkles className="size-5 text-primary" />
                  <span>{vh.quizTitle}</span>
                </CardTitle>
                <CardDescription className="mt-1">{vh.quizSubtitle}</CardDescription>
              </div>
              {!quizFinished && quizQuestions.length > 0 && (
                <Badge variant="secondary">
                  {vh.quizQuestionLabel
                    .replace("{current}", String(quizIdx + 1))
                    .replace("{total}", String(quizQuestions.length))}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {quizQuestions.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">{vh.noDeckMsg}</p>
            ) : quizFinished ? (
              <div className="space-y-5 rounded-xl border bg-muted/30 p-6 text-center">
                <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
                <div>
                  <h3 className="font-heading text-2xl font-semibold">{vh.quizScoreTitle}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {vh.quizScoreDesc
                      .replace("{correct}", String(quizCorrectCount))
                      .replace("{total}", String(quizQuestions.length))
                      .replace(
                        "{pct}",
                        String(Math.round((quizCorrectCount / quizQuestions.length) * 100)),
                      )}
                  </p>
                  {quizXpAwarded !== null && quizXpAwarded > 0 && (
                    <Badge className="mt-3 bg-emerald-600 text-white">
                      {vh.quizXpAwarded.replace("{xp}", String(quizXpAwarded))}
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button type="button" onClick={() => startQuiz(filteredWords)}>
                    {vh.quizRestart}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setMode("browse")}>
                    {vh.modeBrowse}
                  </Button>
                </div>
              </div>
            ) : (
              currentQuizQuestion && (
                <div className="space-y-4">
                  <div className="rounded-xl border bg-muted/30 p-4 text-sm leading-relaxed sm:text-base">
                    {currentQuizQuestion.blankedSentence}
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">{vh.quizPromptStem}</p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {currentQuizQuestion.choices.map((choice, idx) => {
                      const letter = ["A", "B", "C", "D"][idx] ?? String(idx + 1);
                      const answered = selectedChoice !== null;
                      const isSelected = selectedChoice === choice;
                      const isRight = choice === currentQuizQuestion.correctAnswer;

                      return (
                        <button
                          key={`${choice}-${idx}`}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            setSelectedChoice(choice);
                            if (choice === currentQuizQuestion.correctAnswer) {
                              setQuizCorrectCount((c) => c + 1);
                            }
                          }}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-all",
                            !answered && "hover:border-primary hover:bg-primary/5",
                            answered &&
                              isRight &&
                              "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                            answered &&
                              isSelected &&
                              !isRight &&
                              "border-destructive bg-destructive/10 text-destructive",
                            answered && !isSelected && !isRight && "opacity-60",
                          )}
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold">
                            {letter}
                          </span>
                          <span className="capitalize">{choice}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice !== null && (
                    <div className="space-y-3 rounded-xl border bg-background p-4">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        {selectedChoice === currentQuizQuestion.correctAnswer ? (
                          <>
                            <CheckCircle2 className="size-4 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">
                              {vh.quizCorrectFeedback}
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="size-4 text-destructive" />
                            <span className="text-destructive">
                              {vh.quizWrongFeedback.replace(
                                "{answer}",
                                currentQuizQuestion.correctAnswer,
                              )}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">{currentQuizQuestion.entry.word}</strong>{" "}
                        ({currentQuizQuestion.entry.part_of_speech}):{" "}
                        {currentQuizQuestion.entry.definition} —{" "}
                        <span className="font-medium text-primary">
                          {currentQuizQuestion.entry.uzbek_translation}
                        </span>
                      </p>
                      <div className="flex justify-end">
                        <Button
                          type="button"
                          disabled={savingQuiz}
                          onClick={async () => {
                            if (quizIdx + 1 < quizQuestions.length) {
                              setQuizIdx((i) => i + 1);
                              setSelectedChoice(null);
                            } else {
                              setSavingQuiz(true);
                              const res = await recordVocabQuizAction(quizCorrectCount);
                              setSavingQuiz(false);
                              if (res.ok) {
                                setQuizXpAwarded(res.xpAwarded);
                              } else {
                                toast.error(res.error);
                              }
                              setQuizFinished(true);
                            }
                          }}
                        >
                          {quizIdx + 1 < quizQuestions.length ? vh.quizNext : vh.quizFinish}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </CardContent>
        </Card>
      ) : mode === "flashcards" ? (
        <Card className="mx-auto max-w-2xl">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">{vh.modeFlashcards}</CardTitle>
              <CardDescription>{vh.flashcardSubtitle}</CardDescription>
            </div>
            {currentFlashcard && (
              <Badge variant="outline">
                {(cardIndex % filteredWords.length) + 1} / {filteredWords.length}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="space-y-5">
            {!currentFlashcard ? (
              <p className="py-10 text-center text-sm text-muted-foreground">{vh.noDeckMsg}</p>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {renderTierBadge(currentFlashcard.frequency_tier)}
                    <Badge variant="secondary" className="lowercase">
                      {currentFlashcard.part_of_speech}
                    </Badge>
                    <Badge
                      variant={
                        progressMap[currentFlashcard.id] === "mastered" ? "default" : "outline"
                      }
                    >
                      {progressMap[currentFlashcard.id] === "mastered"
                        ? vh.masteryMastered
                        : progressMap[currentFlashcard.id] === "learning"
                          ? vh.masteryLearning
                          : vh.masteryNew}
                    </Badge>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="gap-1.5"
                    onClick={() => speakWord(currentFlashcard.word)}
                  >
                    <Volume2 className="size-4" />
                    <span>{vh.pronounce}</span>
                  </Button>
                </div>

                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-background p-6 text-center transition-colors hover:border-primary/60"
                >
                  {!flipped ? (
                    <div className="space-y-4">
                      <p className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                        {currentFlashcard.word}
                      </p>
                      <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted-foreground">
                        “{renderHighlightedSentence(currentFlashcard.context_sentence, currentFlashcard.word)}”
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <RotateCw className="size-3.5" />
                        <span>{vh.tapToFlip}</span>
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 text-left sm:text-center">
                      <p className="text-lg font-medium">{currentFlashcard.definition}</p>
                      <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
                        <Badge variant="outline" className="border-primary/30 text-primary">
                          {vh.uzLabel}: {currentFlashcard.uzbek_translation}
                        </Badge>
                        {currentFlashcard.russian_translation && (
                          <Badge variant="outline">
                            {vh.ruLabel}: {currentFlashcard.russian_translation}
                          </Badge>
                        )}
                      </div>
                      {currentFlashcard.synonyms.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold text-foreground">{vh.synonymsLabel}:</span>{" "}
                          {currentFlashcard.synonyms.join(", ")}
                        </p>
                      )}
                      {currentFlashcard.antonyms.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold text-foreground">{vh.antonymsLabel}:</span>{" "}
                          {currentFlashcard.antonyms.join(", ")}
                        </p>
                      )}
                    </div>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setCardIndex((i) => (i - 1 + filteredWords.length) % filteredWords.length);
                      setFlipped(false);
                    }}
                  >
                    {vh.prevCard}
                  </Button>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={busyReviewId === currentFlashcard.id}
                      onClick={() => void handleReviewStatus(currentFlashcard.id, "learning", true)}
                    >
                      {vh.stillLearningBtn}
                    </Button>
                    <Button
                      type="button"
                      disabled={busyReviewId === currentFlashcard.id}
                      onClick={() => void handleReviewStatus(currentFlashcard.id, "mastered", true)}
                      className="gap-1.5"
                    >
                      <CheckCircle2 className="size-4" />
                      <span>{vh.masteredBtn}</span>
                    </Button>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setCardIndex((i) => (i + 1) % filteredWords.length);
                      setFlipped(false);
                    }}
                  >
                    {vh.nextCard}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ) : filteredWords.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <p className="font-medium">{vh.noMatchTitle}</p>
            <p className="text-sm text-muted-foreground">{vh.noMatchHint}</p>
            <Button type="button" variant="outline" size="sm" onClick={resetAllFilters}>
              {vh.clearFilters}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Pagination summary top */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {vh.showingRange
                .replace("{start}", String((safePage - 1) * ITEMS_PER_PAGE + 1))
                .replace("{end}", String(Math.min(safePage * ITEMS_PER_PAGE, filteredWords.length)))
                .replace("{total}", String(filteredWords.length))}
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  {vh.prevPage}
                </Button>
                <span>
                  {safePage} / {totalPages}
                </span>
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  {vh.nextPage}
                </Button>
              </div>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {paginatedWords.map((entry) => {
              const status = progressMap[entry.id] ?? "new";
              const isSavedPersonal = savedWordsLowerSet.has(entry.word.toLowerCase());
              const isBusyReview = busyReviewId === entry.id;
              const isBusySave = busySaveId === entry.id;

              return (
                <Card key={entry.id} className="flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <CardTitle className="text-xl tracking-tight">{entry.word}</CardTitle>
                          <Badge variant="secondary" className="text-[11px] lowercase">
                            {entry.part_of_speech}
                          </Badge>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`${vh.pronounce} ${entry.word}`}
                            onClick={() => speakWord(entry.word)}
                          >
                            <Volume2 className="size-3.5 text-muted-foreground" />
                          </Button>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {renderTierBadge(entry.frequency_tier)}
                          {status === "mastered" && (
                            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                              {vh.markMastered}
                            </Badge>
                          )}
                          {status === "learning" && (
                            <Badge variant="outline" className="border-primary/40 text-primary">
                              {vh.markLearning}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1">
                        <Button
                          type="button"
                          size="xs"
                          variant={isSavedPersonal ? "secondary" : "outline"}
                          disabled={isBusySave}
                          onClick={() => void handleSaveToPersonal(entry)}
                          className="gap-1"
                        >
                          {isSavedPersonal ? (
                            <BookmarkCheck className="size-3.5 text-primary" />
                          ) : (
                            <Bookmark className="size-3.5" />
                          )}
                          <span>{isSavedPersonal ? vh.savedInPersonal : vh.saveToPersonal}</span>
                        </Button>
                        <Button
                          type="button"
                          size="xs"
                          variant={status === "mastered" ? "default" : "outline"}
                          disabled={isBusyReview}
                          onClick={() =>
                            void handleReviewStatus(
                              entry.id,
                              status === "mastered" ? "learning" : "mastered",
                            )
                          }
                          className="gap-1"
                        >
                          <CheckCircle2 className="size-3.5" />
                          <span>{status === "mastered" ? vh.markMastered : vh.markMastered}</span>
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3 text-sm">
                    <p className="leading-relaxed text-foreground">{entry.definition}</p>

                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="rounded-md bg-primary/10 px-2 py-1 font-medium text-primary">
                        {vh.uzLabel}: {entry.uzbek_translation}
                      </span>
                      {entry.russian_translation && (
                        <span className="rounded-md bg-muted px-2 py-1 font-medium text-muted-foreground">
                          {vh.ruLabel}: {entry.russian_translation}
                        </span>
                      )}
                    </div>

                    <p className="rounded-lg border bg-muted/40 p-2.5 text-xs leading-relaxed text-muted-foreground">
                      “{renderHighlightedSentence(entry.context_sentence, entry.word)}”
                    </p>

                    {(entry.synonyms.length > 0 || entry.antonyms.length > 0) && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        {entry.synonyms.length > 0 && (
                          <span>
                            <strong className="text-foreground">{vh.synonymsLabel}:</strong>{" "}
                            {entry.synonyms.join(", ")}
                          </span>
                        )}
                        {entry.antonyms.length > 0 && (
                          <span>
                            <strong className="text-foreground">{vh.antonymsLabel}:</strong>{" "}
                            {entry.antonyms.join(", ")}
                          </span>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {vh.prevPage}
              </Button>
              <span className="text-sm text-muted-foreground">
                {safePage} / {totalPages}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {vh.nextPage}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
