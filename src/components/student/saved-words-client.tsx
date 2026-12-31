"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { BookOpen, Bookmark, CheckCircle2, Layers, Plus, RotateCw, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  deleteSavedWordAction,
  toggleWordMasteredAction,
  upsertSavedWordAction,
} from "@/app/saved-words/actions";
import { SatVocabBankPanel } from "@/components/student/sat-vocab-bank-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

const wordSchema = z.object({
  word: z.string().trim().min(1, "Enter a word.").max(200),
  definition: z.string().trim().max(1000),
  translation: z.string().trim().max(500),
  contextSentence: z.string().trim().max(1000),
});

type WordFormValues = z.infer<typeof wordSchema>;
type MasteryStatus = "new" | "learning" | "mastered";

interface SavedWordsClientProps {
  initialWords: Tables<"saved_words">[];
  initialBankWords?: Tables<"vocabulary_bank">[];
  initialProgress?: Tables<"user_vocab_progress">[];
}

export function SavedWordsClient({
  initialWords,
  initialBankWords = [],
  initialProgress = [],
}: SavedWordsClientProps) {
  const router = useRouter();
  const { t } = useI18n();
  const vh = t.portal.vocabHub;

  const [hubTab, setHubTab] = React.useState<"official" | "personal">(
    initialBankWords.length > 0 ? "official" : "personal",
  );
  const [words, setWords] = React.useState(initialWords);
  const [progressMap, setProgressMap] = React.useState<Record<string, MasteryStatus>>(() => {
    const map: Record<string, MasteryStatus> = {};
    for (const row of initialProgress) {
      if (row.status === "new" || row.status === "learning" || row.status === "mastered") {
        map[row.vocab_id] = row.status;
      }
    }
    return map;
  });

  const [mode, setMode] = React.useState<"list" | "flashcards">("list");
  const [cardIndex, setCardIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [adding, setAdding] = React.useState(false);

  const form = useForm<WordFormValues>({
    resolver: zodResolver(wordSchema),
    defaultValues: { word: "", definition: "", translation: "", contextSentence: "" },
  });

  React.useEffect(() => {
    setWords(initialWords);
  }, [initialWords]);

  React.useEffect(() => {
    const map: Record<string, MasteryStatus> = {};
    for (const row of initialProgress) {
      if (row.status === "new" || row.status === "learning" || row.status === "mastered") {
        map[row.vocab_id] = row.status;
      }
    }
    setProgressMap(map);
  }, [initialProgress]);

  const savedWordsLowerSet = React.useMemo(
    () => new Set(words.map((w) => w.word.toLowerCase())),
    [words],
  );

  async function onAddWord(values: WordFormValues) {
    const res = await upsertSavedWordAction(values);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success(`Saved "${values.word}"`);
    form.reset();
    setAdding(false);
    router.refresh();
  }

  async function handleToggleMastered(w: Tables<"saved_words">) {
    const next = !w.is_mastered;
    const res = await toggleWordMasteredAction(w.id, next);
    if (!res.ok) {
      toast.error(res.error || "Failed");
      return;
    }
    setWords((prev) => prev.map((x) => (x.id === w.id ? { ...x, is_mastered: next } : x)));
  }

  async function handleDelete(id: string) {
    const res = await deleteSavedWordAction(id);
    if (!res.ok) {
      toast.error(res.error || "Failed");
      return;
    }
    setWords((prev) => prev.filter((x) => x.id !== id));
    toast.success("Word removed");
  }

  const activeDeck = words.filter((w) => !w.is_mastered);
  const deck = activeDeck.length > 0 ? activeDeck : words;
  const currentCard = deck[cardIndex % Math.max(1, deck.length)];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{vh.pageTitle}</h1>
          <p className="mt-1 max-w-3xl text-muted-foreground">{vh.pageSubtitle}</p>
        </div>

        {/* Top-level Hub Switcher */}
        <div className="inline-flex rounded-xl border bg-muted/40 p-1">
          <button
            type="button"
            onClick={() => setHubTab("official")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              hubTab === "official"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <BookOpen className="size-4" />
            <span>{vh.tabOfficial.replace("{count}", String(initialBankWords.length))}</span>
          </button>
          <button
            type="button"
            onClick={() => setHubTab("personal")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              hubTab === "personal"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Bookmark className="size-4" />
            <span>{vh.tabPersonal.replace("{count}", String(words.length))}</span>
          </button>
        </div>
      </div>

      {hubTab === "official" ? (
        <SatVocabBankPanel
          bankWords={initialBankWords}
          progressMap={progressMap}
          savedWordsLowerSet={savedWordsLowerSet}
          onProgressChanged={(vocabId, status) => {
            setProgressMap((prev) => ({ ...prev, [vocabId]: status }));
            router.refresh();
          }}
          onWordSavedToPersonal={(_saved, rawWord, entry) => {
            setWords((prev) => {
              if (prev.some((w) => w.word.toLowerCase() === rawWord.toLowerCase())) return prev;
              return [
                {
                  id: `temp-${entry.id}`,
                  user_id: "",
                  word: entry.word,
                  definition: entry.definition,
                  translation: entry.synonyms.join(", ") || entry.definition,
                  context_sentence: entry.context_sentence,
                  is_mastered: false,
                  created_at: new Date().toISOString(),
                },
                ...prev,
              ];
            });
            router.refresh();
          }}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button
              variant={mode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("list")}
            >
              Word List ({words.length})
            </Button>
            <Button
              variant={mode === "flashcards" ? "default" : "outline"}
              size="sm"
              disabled={words.length === 0}
              onClick={() => {
                setMode("flashcards");
                setCardIndex(0);
                setFlipped(false);
              }}
              className="gap-1.5"
            >
              <Layers className="size-4" />
              <span>Flashcard Quiz</span>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setAdding((v) => !v)}
              className="gap-1"
            >
              <Plus className="size-4" />
              <span>Add Word</span>
            </Button>
          </div>

          {adding && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Add Vocabulary Word</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onAddWord)} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="word-input">Word</Label>
                      <Input id="word-input" placeholder="ubiquitous" {...form.register("word")} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="trans-input">Memory Cue / Synonym</Label>
                      <Input
                        id="trans-input"
                        placeholder="omnipresent, pervasive"
                        {...form.register("translation")}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="def-input">Definition</Label>
                    <Input
                      id="def-input"
                      placeholder="Present, appearing, or found everywhere"
                      {...form.register("definition")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="ctx-input">Context sentence</Label>
                    <Textarea id="ctx-input" rows={2} {...form.register("contextSentence")} />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                      Save Word
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => setAdding(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {words.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                No saved words yet. Highlight any word in an Article or Digital Test—or click Save
                Word in the SAT Word Bank—to save it in one click.
              </CardContent>
            </Card>
          ) : mode === "flashcards" && currentCard ? (
            <Card className="mx-auto max-w-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardDescription>
                  Card {(cardIndex % deck.length) + 1} of {deck.length}
                </CardDescription>
                <Badge variant={currentCard.is_mastered ? "secondary" : "outline"}>
                  {currentCard.is_mastered ? "Mastered" : "Learning"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-6">
                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  className="flex min-h-56 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-background p-6 text-center transition-colors hover:border-primary/50"
                >
                  {!flipped ? (
                    <>
                      <p className="font-heading text-3xl font-semibold">{currentCard.word}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <RotateCw className="size-3.5" />
                        Tap card to reveal definition & context
                      </p>
                    </>
                  ) : (
                    <div className="space-y-3">
                      {currentCard.definition && (
                        <p className="text-base font-medium">{currentCard.definition}</p>
                      )}
                      {currentCard.translation && (
                        <p className="text-sm font-medium text-primary">{currentCard.translation}</p>
                      )}
                      {currentCard.context_sentence && (
                        <p className="text-xs italic text-muted-foreground">
                          “{currentCard.context_sentence}”
                        </p>
                      )}
                      {!currentCard.definition &&
                        !currentCard.translation &&
                        !currentCard.context_sentence && (
                          <p className="text-sm text-muted-foreground">
                            No definition added yet. Use the Word List to enrich this card.
                          </p>
                        )}
                    </div>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCardIndex((i) => (i - 1 + deck.length) % deck.length);
                      setFlipped(false);
                    }}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => void handleToggleMastered(currentCard)}
                    className="gap-1.5"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>{currentCard.is_mastered ? "Mark Learning" : "I Know This"}</span>
                  </Button>
                  <Button
                    onClick={() => {
                      setCardIndex((i) => (i + 1) % deck.length);
                      setFlipped(false);
                    }}
                  >
                    Next Card
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {words.map((w) => (
                <Card key={w.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-xl">{w.word}</CardTitle>
                        {w.translation && (
                          <p className="mt-0.5 text-sm font-medium text-primary">{w.translation}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant={w.is_mastered ? "secondary" : "outline"}
                          size="xs"
                          onClick={() => void handleToggleMastered(w)}
                        >
                          {w.is_mastered ? "Mastered" : "Mark Mastered"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => void handleDelete(w.id)}
                          aria-label="Delete word"
                        >
                          <Trash2 className="size-3.5 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    {w.definition && <p>{w.definition}</p>}
                    {w.context_sentence && (
                      <p className="rounded-lg border bg-muted/40 p-2.5 text-xs italic text-muted-foreground">
                        “{w.context_sentence}”
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
