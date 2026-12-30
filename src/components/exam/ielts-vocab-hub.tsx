"use client";

import * as React from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Flame,
  HelpCircle,
  Layers,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  recordVocabQuizAction,
  recordVocabReviewAction,
} from "@/app/saved-words/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

type VocabEntry = Tables<"vocabulary_bank">;
type MasteryStatus = "new" | "learning" | "mastered";
type BandFilter = "all" | "band_6_7" | "band_7_8" | "band_8_9";
type MasteryFilter = "all" | MasteryStatus;
type HubMode = "browse" | "flashcards" | "quiz";

interface QuizQuestion {
  entry: VocabEntry;
  blankedSentence: string;
  choices: string[];
  correctAnswer: string;
}

const BAND_LABELS: Record<string, string> = {
  band_6_7: "Band 6–7",
  band_7_8: "Band 7–8",
  band_8_9: "Band 8–9",
};

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function blankTargetWord(sentence: string, targetWord: string): string {
  const regex = new RegExp(`\\b${escapeRegex(targetWord)}\\b`, "gi");
  if (regex.test(sentence)) return sentence.replace(regex, "______");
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

function buildQuiz(pool: VocabEntry[], fullBank: VocabEntry[]): QuizQuestion[] {
  const sourcePool = pool.length >= 10 ? pool : fullBank;
  if (sourcePool.length === 0) return [];
  const selected = shuffleArray(sourcePool).slice(0, 10);
  return selected.map((entry) => {
    const sameUnit = fullBank.filter(
      (x) =>
        x.id !== entry.id &&
        (x.unit_number === entry.unit_number || x.part_of_speech === entry.part_of_speech),
    );
    const distractors = shuffleArray(sameUnit.length >= 3 ? sameUnit : fullBank.filter((x) => x.id !== entry.id))
      .slice(0, 3)
      .map((d) => d.word);
    return {
      entry,
      blankedSentence: blankTargetWord(entry.context_sentence, entry.word),
      choices: shuffleArray([entry.word, ...distractors]),
      correctAnswer: entry.word,
    };
  });
}

function speakWord(word: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = "en-GB";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

export function IeltsVocabHub({
  entries,
  initialProgress,
}: {
  entries: VocabEntry[];
  initialProgress: Record<string, { status: MasteryStatus; times_reviewed: number }>;
}) {
  const [progressMap, setProgressMap] = React.useState(initialProgress);
  const [selectedUnit, setSelectedUnit] = React.useState<number | "all" | null>(null);
  const [mode, setMode] = React.useState<HubMode>("browse");
  const [search, setSearch] = React.useState("");
  const [bandFilter, setBandFilter] = React.useState<BandFilter>("all");
  const [masteryFilter, setMasteryFilter] = React.useState<MasteryFilter>("all");

  // Flashcards state
  const [cardIndex, setCardIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = React.useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = React.useState(0);
  const [quizChoice, setQuizChoice] = React.useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = React.useState(0);
  const [quizDone, setQuizDone] = React.useState(false);

  const units = React.useMemo(() => {
    const map = new Map<number, { unitNumber: number; title: string; words: VocabEntry[] }>();
    for (const e of entries) {
      const u = e.unit_number ?? 1;
      const existing = map.get(u);
      if (existing) {
        existing.words.push(e);
      } else {
        map.set(u, {
          unitNumber: u,
          title: e.topic_unit ?? `Unit ${u}`,
          words: [e],
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.unitNumber - b.unitNumber);
  }, [entries]);

  const totalMastered = React.useMemo(
    () => entries.filter((e) => progressMap[e.id]?.status === "mastered").length,
    [entries, progressMap],
  );

  const activePool = React.useMemo(() => {
    return entries.filter((e) => {
      if (selectedUnit !== null && selectedUnit !== "all" && e.unit_number !== selectedUnit) {
        return false;
      }
      if (bandFilter !== "all" && e.band_level !== bandFilter) return false;
      const st = progressMap[e.id]?.status ?? "new";
      if (masteryFilter !== "all" && st !== masteryFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = [
          e.word,
          e.definition,
          e.uzbek_translation,
          e.russian_translation ?? "",
          ...(e.collocations ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, selectedUnit, bandFilter, masteryFilter, search, progressMap]);

  async function handleMark(vocabId: string, status: MasteryStatus) {
    setProgressMap((prev) => ({
      ...prev,
      [vocabId]: {
        status,
        times_reviewed: (prev[vocabId]?.times_reviewed ?? 0) + 1,
      },
    }));
    const res = await recordVocabReviewAction(vocabId, status);
    if (!res.ok) {
      toast.error(res.error);
    } else if (res.xpAwarded > 0) {
      toast.success(`+${res.xpAwarded} XP! Word mastered.`);
    }
  }

  function startFlashcards() {
    if (activePool.length === 0) {
      toast.error("No words match your current filter.");
      return;
    }
    setCardIndex(0);
    setFlipped(false);
    setMode("flashcards");
  }

  function startQuiz() {
    const qs = buildQuiz(activePool, entries);
    if (qs.length === 0) return;
    setQuizQuestions(qs);
    setQuizIndex(0);
    setQuizChoice(null);
    setQuizCorrect(0);
    setQuizDone(false);
    setMode("quiz");
  }

  async function handleQuizAnswer(choice: string) {
    if (quizChoice !== null) return;
    const current = quizQuestions[quizIndex];
    if (!current) return;
    setQuizChoice(choice);
    const isCorrect = choice === current.correctAnswer;
    const nextCorrect = isCorrect ? quizCorrect + 1 : quizCorrect;
    if (isCorrect) setQuizCorrect(nextCorrect);

    if (quizIndex + 1 >= quizQuestions.length) {
      setTimeout(async () => {
        setQuizDone(true);
        const res = await recordVocabQuizAction(nextCorrect);
        if (res.ok && res.xpAwarded > 0) {
          toast.success(`Quiz complete! +${res.xpAwarded} XP earned.`);
        }
      }, 650);
    }
  }

  // Unit Grid Overview
  if (selectedUnit === null) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="outline" className="mb-2 uppercase">
              IELTS Band 7–9 Academic Vocabulary
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight">
              20-Unit Thematic IELTS Vocabulary Bank
            </h1>
            <p className="mt-1 max-w-2xl text-muted-foreground">
              {entries.length} high-impact academic words & collocations across 20 Collins-style IELTS units with Uzbek & Russian translations, Band 8–9 context sentences, flashcards, and collocation quizzes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={() => setSelectedUnit("all")}>
              <BookOpen className="mr-1.5 size-4" />
              Browse All {entries.length} Words
            </Button>
            <Button type="button" variant="outline" onClick={() => { setSelectedUnit("all"); startQuiz(); }}>
              <HelpCircle className="mr-1.5 size-4" />
              10-Word Context Quiz
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <Flame className="size-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium">Overall Mastery Progress</p>
                <p className="text-xs text-muted-foreground">
                  {totalMastered} / {entries.length} words mastered
                </p>
              </div>
            </div>
            <div className="w-full max-w-xs">
              <Progress
                value={entries.length > 0 ? Math.round((totalMastered / entries.length) * 100) : 0}
                className="h-2.5"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {units.map((u) => {
            const mastered = u.words.filter(
              (w) => progressMap[w.id]?.status === "mastered",
            ).length;
            const pct = u.words.length > 0 ? Math.round((mastered / u.words.length) * 100) : 0;
            return (
              <Card
                key={u.unitNumber}
                className="cursor-pointer transition hover:border-primary/50 hover:shadow-sm"
                onClick={() => {
                  setSelectedUnit(u.unitNumber);
                  setMode("browse");
                }}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">Unit {u.unitNumber}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {mastered} / {u.words.length}
                    </span>
                  </div>
                  <CardTitle className="mt-2 line-clamp-2 text-base">
                    {u.title.replace(/^Unit \d+:\s*/i, "")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Progress value={pct} className="h-1.5" />
                  <p className="text-xs text-muted-foreground">{pct}% mastered</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const activeUnitObj =
    selectedUnit === "all" ? null : units.find((u) => u.unitNumber === selectedUnit) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedUnit(null);
              setMode("browse");
            }}
          >
            <ArrowLeft className="mr-1.5 size-4" />
            All 20 Units
          </Button>
          <div>
            <h2 className="text-xl font-semibold">
              {activeUnitObj ? activeUnitObj.title : `All ${entries.length} IELTS Academic Words`}
            </h2>
            <p className="text-xs text-muted-foreground">
              Showing {activePool.length} entries
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={mode === "browse" ? "default" : "outline"}
            onClick={() => setMode("browse")}
          >
            <BookOpen className="mr-1.5 size-3.5" />
            Word List
          </Button>
          <Button
            type="button"
            size="sm"
            variant={mode === "flashcards" ? "default" : "outline"}
            onClick={startFlashcards}
          >
            <Layers className="mr-1.5 size-3.5" />
            Flashcards
          </Button>
          <Button
            type="button"
            size="sm"
            variant={mode === "quiz" ? "default" : "outline"}
            onClick={startQuiz}
          >
            <Sparkles className="mr-1.5 size-3.5" />
            Context Quiz
          </Button>
        </div>
      </div>

      {mode === "browse" && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[240px] flex-1">
              <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search EN word, collocation, UZ, or RU..."
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["all", "band_6_7", "band_7_8", "band_8_9"] as BandFilter[]).map((bf) => (
                <Button
                  key={bf}
                  type="button"
                  size="xs"
                  variant={bandFilter === bf ? "default" : "outline"}
                  onClick={() => setBandFilter(bf)}
                >
                  {bf === "all" ? "All Bands" : BAND_LABELS[bf]}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["all", "new", "learning", "mastered"] as MasteryFilter[]).map((mf) => (
                <Button
                  key={mf}
                  type="button"
                  size="xs"
                  variant={masteryFilter === mf ? "secondary" : "outline"}
                  onClick={() => setMasteryFilter(mf)}
                  className="capitalize"
                >
                  {mf}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
            {activePool.map((item) => {
              const st = progressMap[item.id]?.status ?? "new";
              return (
                <Card key={item.id} className="flex h-full flex-col justify-between">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{item.word}</CardTitle>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => speakWord(item.word)}
                            aria-label={`Pronounce ${item.word}`}
                          >
                            <Volume2 className="size-3.5" />
                          </Button>
                        </div>
                        <CardDescription className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="italic">{item.part_of_speech.replace("_", " ")}</span>
                          {item.band_level && (
                            <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
                              {BAND_LABELS[item.band_level] ?? item.band_level}
                            </Badge>
                          )}
                          {item.unit_number && (
                            <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                              Unit {item.unit_number}
                            </Badge>
                          )}
                        </CardDescription>
                      </div>

                      <div className="flex gap-1">
                        <Button
                          type="button"
                          size="xs"
                          variant={st === "learning" ? "secondary" : "outline"}
                          onClick={() => handleMark(item.id, "learning")}
                        >
                          Learning
                        </Button>
                        <Button
                          type="button"
                          size="xs"
                          variant={st === "mastered" ? "default" : "outline"}
                          onClick={() => handleMark(item.id, "mastered")}
                        >
                          <CheckCircle2 className="mr-1 size-3" />
                          Mastered
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-2.5 text-sm">
                    <p>{item.definition}</p>
                    <div className="grid gap-1 rounded-lg bg-muted/50 p-2.5 text-xs">
                      <p>
                        <span className="font-semibold text-muted-foreground">UZ:</span>{" "}
                        {item.uzbek_translation}
                      </p>
                      {item.russian_translation && (
                        <p>
                          <span className="font-semibold text-muted-foreground">RU:</span>{" "}
                          {item.russian_translation}
                        </p>
                      )}
                    </div>
                    <p className="text-xs italic text-muted-foreground">
                      “{item.context_sentence}”
                    </p>
                    {(item.collocations ?? []).length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {item.collocations.map((col) => (
                          <Badge key={col} variant="outline" className="bg-primary/5 text-[11px]">
                            {col}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {mode === "flashcards" && activePool[cardIndex] && (
        <Card className="mx-auto max-w-xl">
          <CardHeader>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Card {cardIndex + 1} of {activePool.length}
              </span>
              <Button
                type="button"
                size="xs"
                variant="ghost"
                onClick={() => speakWord(activePool[cardIndex].word)}
              >
                <Volume2 className="mr-1 size-3.5" />
                Listen
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border bg-muted/30 p-6 text-center transition hover:bg-muted/50"
            >
              {!flipped ? (
                <>
                  <Badge variant="outline" className="mb-3">
                    {activePool[cardIndex].part_of_speech.replace("_", " ")}
                  </Badge>
                  <p className="text-3xl font-bold">{activePool[cardIndex].word}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                    <RotateCw className="size-3" />
                    Click to reveal definition, collocations & translations
                  </p>
                </>
              ) : (
                <div className="space-y-3 text-left">
                  <p className="text-base font-medium">{activePool[cardIndex].definition}</p>
                  <p className="text-xs text-muted-foreground">
                    <strong>UZ:</strong> {activePool[cardIndex].uzbek_translation} ·{" "}
                    <strong>RU:</strong> {activePool[cardIndex].russian_translation}
                  </p>
                  <p className="text-xs italic text-muted-foreground">
                    “{activePool[cardIndex].context_sentence}”
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {(activePool[cardIndex].collocations ?? []).map((c) => (
                      <Badge key={c} variant="secondary" className="text-[11px]">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={cardIndex === 0}
                onClick={() => {
                  setCardIndex((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
              >
                Previous
              </Button>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    handleMark(activePool[cardIndex].id, "learning");
                    if (cardIndex + 1 < activePool.length) {
                      setCardIndex((i) => i + 1);
                      setFlipped(false);
                    }
                  }}
                >
                  Still Learning
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    handleMark(activePool[cardIndex].id, "mastered");
                    if (cardIndex + 1 < activePool.length) {
                      setCardIndex((i) => i + 1);
                      setFlipped(false);
                    }
                  }}
                >
                  Mastered (+5 XP)
                </Button>
              </div>
              <Button
                type="button"
                variant="outline"
                disabled={cardIndex + 1 >= activePool.length}
                onClick={() => {
                  setCardIndex((i) => Math.min(activePool.length - 1, i + 1));
                  setFlipped(false);
                }}
              >
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === "quiz" && (
        <Card className="mx-auto max-w-2xl">
          {quizDone ? (
            <CardContent className="space-y-4 py-10 text-center">
              <Sparkles className="mx-auto size-10 text-amber-500" />
              <h3 className="text-2xl font-semibold">
                Quiz Complete: {quizCorrect} / {quizQuestions.length}
              </h3>
              <p className="text-sm text-muted-foreground">
                You earned {quizCorrect * 5} XP toward your IELTS study streak!
              </p>
              <div className="flex justify-center gap-2">
                <Button type="button" onClick={startQuiz}>
                  Play Again
                </Button>
                <Button type="button" variant="outline" onClick={() => setMode("browse")}>
                  Back to Word List
                </Button>
              </div>
            </CardContent>
          ) : (
            quizQuestions[quizIndex] && (
              <>
                <CardHeader>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Question {quizIndex + 1} of {quizQuestions.length}
                    </span>
                    <span>Score: {quizCorrect}</span>
                  </div>
                  <CardTitle className="mt-2 text-lg leading-relaxed">
                    {quizQuestions[quizIndex].blankedSentence}
                  </CardTitle>
                  <CardDescription>
                    Meaning: {quizQuestions[quizIndex].entry.definition}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {quizQuestions[quizIndex].choices.map((choice) => {
                      const answered = quizChoice !== null;
                      const isCorrectChoice = choice === quizQuestions[quizIndex].correctAnswer;
                      const isPicked = choice === quizChoice;
                      return (
                        <Button
                          key={choice}
                          type="button"
                          variant="outline"
                          disabled={answered}
                          onClick={() => handleQuizAnswer(choice)}
                          className={cn(
                            "h-auto justify-between py-3 text-left",
                            answered && isCorrectChoice && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                            answered && isPicked && !isCorrectChoice && "border-destructive bg-destructive/10 text-destructive",
                          )}
                        >
                          <span>{choice}</span>
                          {answered && isCorrectChoice && <CheckCircle2 className="size-4" />}
                          {answered && isPicked && !isCorrectChoice && <XCircle className="size-4" />}
                        </Button>
                      );
                    })}
                  </div>

                  {quizChoice !== null && quizIndex + 1 < quizQuestions.length && (
                    <div className="flex justify-end pt-2">
                      <Button
                        type="button"
                        onClick={() => {
                          setQuizIndex((i) => i + 1);
                          setQuizChoice(null);
                        }}
                      >
                        Next Question
                      </Button>
                    </div>
                  )}
                </CardContent>
              </>
            )
          )}
        </Card>
      )}
    </div>
  );
}
