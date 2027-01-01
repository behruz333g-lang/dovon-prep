"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  ListTree,
  Lock,
  Printer,
  Sparkles,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { saveBookProgressAction } from "@/app/books/actions";
import { saveWordQuickAction } from "@/app/mock-tests/actions";
import { FocusQuestionSolver, type FocusQuestion } from "@/components/focus/focus-question-solver";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { BookRow, ChapterProgress, ChapterRow, DrillQuestion, VocabCard } from "@/lib/books/data";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  title: string;
  body: string;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

/** Splits the chapter at its "## " headings and drops the Quick Reference, which is shown as a cheat box. */
function sections(markdown: string): { intro: string; parts: Section[] } {
  const chunks = markdown.split(/^## /m);
  const intro = chunks[0].trim();
  const parts = chunks.slice(1).flatMap((chunk) => {
    const newline = chunk.indexOf("\n");
    const title = (newline < 0 ? chunk : chunk.slice(0, newline)).trim();
    if (title === "Quick Reference") return [];
    const body = (newline < 0 ? "" : chunk.slice(newline + 1))
      .replace(/^(\*\*Desmos 15-second method\.\*\*.*)$/gm, "> $1")
      .trim();
    return [{ id: slugify(title), title, body }];
  });
  return { intro, parts };
}

const SLOT_LABEL: Record<DrillQuestion["slot"], string> = {
  foundation: "Foundation",
  exam_standard: "Exam-Standard",
  hard_750_plus: "Hard 750+",
};

export function ChapterReader({
  book,
  chapters,
  chapter,
  next,
  body,
  hasAccess,
  licenseId,
  progress,
}: {
  book: BookRow;
  chapters: ChapterRow[];
  chapter: ChapterRow;
  next: ChapterRow | null;
  body: { markdown: string; takeaways: string[]; vocab: VocabCard[]; drill: DrillQuestion[] } | null;
  hasAccess: boolean;
  licenseId: string;
  progress: ChapterProgress[];
}) {
  const router = useRouter();
  const [tocOpen, setTocOpen] = React.useState(false);
  const [drilling, setDrilling] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const results = React.useRef(new Map<string, boolean>());
  const mine = progress.find((p) => p.chapterId === chapter.id);
  const [completed, setCompleted] = React.useState(Boolean(mine?.isCompleted));
  const [drillScore, setDrillScore] = React.useState(
    mine && mine.drillTotal > 0 ? { score: mine.drillScore, total: mine.drillTotal } : null,
  );
  const done = new Set(progress.filter((p) => p.isCompleted).map((p) => p.chapterId));
  if (completed) done.add(chapter.id);

  const parsed = React.useMemo(() => (body ? sections(body.markdown) : null), [body]);

  const drillQuestions = React.useMemo<FocusQuestion[]>(
    () =>
      (body?.drill ?? []).map((q) => ({
        id: q.id,
        source: "sat",
        examType: "sat",
        domain: q.domain,
        skill: q.skill,
        difficulty: q.difficulty,
        isMath: q.isMath,
        passage: q.passage,
        questionText: q.questionText,
        options: q.options,
      })),
    [body],
  );

  async function finishDrill() {
    setDrilling(false);
    const answered = results.current.size;
    if (answered === 0) return;
    const score = [...results.current.values()].filter(Boolean).length;
    setDrillScore({ score, total: answered });
    const res = await saveBookProgressAction({
      chapterId: chapter.id,
      completed: false,
      drillScore: score,
      drillTotal: answered,
    });
    if (!res.ok) toast.error(res.error === "PRO_ACCESS_REQUIRED" ? "This chapter needs Orbis Pro." : res.error);
    else toast.success(`Drill saved: ${score} of ${answered} correct.`);
  }

  async function completeAndContinue() {
    if (saving) return;
    setSaving(true);
    const res = await saveBookProgressAction({ chapterId: chapter.id, completed: true });
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error === "PRO_ACCESS_REQUIRED" ? "This chapter needs Orbis Pro." : res.error);
      return;
    }
    setCompleted(true);
    toast.success(res.firstCompletion ? `Chapter complete: +${res.xpAwarded} XP` : "Chapter already complete.");
    router.push(next ? `/books/${book.slug}/${next.slug}` : `/books/${book.slug}`);
  }

  if (drilling && drillQuestions.length > 0) {
    return (
      <FocusQuestionSolver
        title={`${book.volume_label} · Chapter ${chapter.chapter_number} Drill`}
        questions={drillQuestions}
        onExit={finishDrill}
        onQuestionSolved={(id, isCorrect) => {
          if (!results.current.has(id)) results.current.set(id, isCorrect);
        }}
      />
    );
  }

  const toc = (
    <nav aria-label="Book contents" className="space-y-1">
      {chapters.map((c) => {
        const open = c.is_free_preview || hasAccess;
        const current = c.id === chapter.id;
        return (
          <div key={c.id}>
            <Link
              href={`/books/${book.slug}/${c.slug}`}
              onClick={() => setTocOpen(false)}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex items-start gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
                current ? "bg-[#0B1B34] text-white" : "text-[#334155] hover:bg-[#F1F5F9]",
              )}
            >
              <span className={cn("orbis-mono w-5 shrink-0 text-xs leading-5", current ? "text-white/70" : "text-[#94A3B8]")}>
                {String(c.chapter_number).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 leading-5">{c.title}</span>
              {done.has(c.id) ? (
                <CheckCircle2 aria-label="Completed" className="mt-0.5 size-4 shrink-0 text-[#16A34A]" />
              ) : open ? null : (
                <Lock aria-label="Pro chapter" className={cn("mt-0.5 size-3.5 shrink-0", current ? "text-white/70" : "text-[#94A3B8]")} />
              )}
            </Link>
            {current && parsed && (
              <ul className="mb-2 ml-9 mt-1 space-y-1 border-l border-[#E2E8F0] pl-3">
                {parsed.parts.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} onClick={() => setTocOpen(false)} className="text-xs leading-5 text-[#64748B] hover:text-[#0B1B34]">
                      {s.title}
                    </a>
                  </li>
                ))}
                {body && body.vocab.length > 0 && (
                  <li>
                    <a href="#word-cards" onClick={() => setTocOpen(false)} className="text-xs text-[#64748B] hover:text-[#0B1B34]">
                      Word cards
                    </a>
                  </li>
                )}
                <li>
                  <a href="#chapter-drill" onClick={() => setTocOpen(false)} className="text-xs text-[#64748B] hover:text-[#0B1B34]">
                    Chapter drill
                  </a>
                </li>
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className={cn("mx-auto max-w-6xl px-4 py-6 sm:px-6", !hasAccess && "book-print-blocked")}>
      <div className="no-print flex items-center justify-between gap-3">
        <Link href={`/books/${book.slug}`} className="inline-flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#0B1B34]">
          <ArrowLeft aria-hidden className="size-4" /> {book.volume_label}
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setTocOpen(true)}>
            <ListTree aria-hidden className="size-4" /> Contents
          </Button>
          {hasAccess && body && (
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer aria-hidden className="size-4" /> Print / PDF
            </Button>
          )}
        </div>
      </div>

      <Dialog open={tocOpen} onOpenChange={setTocOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{book.title}</DialogTitle>
          </DialogHeader>
          {toc}
        </DialogContent>
      </Dialog>

      <div className="mt-6 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="no-print hidden lg:block">
          <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-1">
            <p className="mb-3 px-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8F7448]">{book.volume_label}</p>
            {toc}
          </div>
        </aside>

        <div className="min-w-0">
          <header className="border-b border-[#E2E8F0] pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F7448]">
              Chapter {chapter.chapter_number} · {chapter.difficulty_level}
            </p>
            <h1 className="orbis-serif mt-2 text-3xl font-semibold leading-tight text-[#0B1B34] sm:text-4xl">{chapter.title}</h1>
            <p className="mt-2 text-lg text-[#475569]">{chapter.subtitle}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="size-4" /> {chapter.estimated_minutes} min
              </span>
              <span>{chapter.word_count.toLocaleString("en-US")} words</span>
              {chapter.is_free_preview && (
                <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-xs font-medium text-[#047857]">Free preview</span>
              )}
              {completed && (
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <CheckCircle2 aria-hidden className="size-4" /> Completed
                </span>
              )}
            </p>
          </header>

          {!body || !parsed ? (
            <UpgradeWall chapter={chapter} />
          ) : (
            <>
              <div className="mt-6 space-y-10">
                {parsed.intro && <StructuredMarkdown content={parsed.intro} className="text-base leading-8" />}
                {parsed.parts.map((s) => {
                  const trap = s.title.startsWith("Why Students Miss This");
                  return (
                    <section
                      key={s.id}
                      id={s.id}
                      className={cn("print-card scroll-mt-6", trap && "rounded-2xl border border-[#FECACA] bg-[#FFF7F7] p-5 sm:p-6")}
                    >
                      <h2 className="orbis-serif flex items-center gap-2 text-2xl font-semibold text-[#0B1B34]">
                        {trap && <AlertTriangle aria-hidden className="size-5 text-[#DC2626]" />}
                        {s.title}
                      </h2>
                      <StructuredMarkdown content={s.body} className="mt-4" />
                    </section>
                  );
                })}
              </div>

              {body.takeaways.length > 0 && (
                <section id="quick-reference" className="print-card mt-10 rounded-2xl border-2 border-[#0B1B34] bg-[#F8FAFC] p-5 sm:p-6">
                  <h2 className="orbis-serif flex items-center gap-2 text-xl font-semibold text-[#0B1B34]">
                    <Sparkles aria-hidden className="size-5 text-[#8F7448]" /> Quick Reference
                  </h2>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {body.takeaways.map((t, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-6 text-[#0A1220]">
                        <CheckCircle2 aria-hidden className="mt-1 size-4 shrink-0 text-[#8F7448]" />
                        <StructuredMarkdown content={t} className="text-sm leading-6" />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {body.vocab.length > 0 && <WordCards cards={body.vocab} />}

              <section id="chapter-drill" className="no-print mt-10 scroll-mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="orbis-serif flex items-center gap-2 text-xl font-semibold text-[#0B1B34]">
                  <Target aria-hidden className="size-5 text-[#8F7448]" /> Chapter Drill
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  {body.drill.length} questions from the Orbis bank, from Foundation to Hard 750+. Each answer is checked
                  on the server, the explanation appears after you answer, and misses go to your Mistake Bank.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {(Object.keys(SLOT_LABEL) as DrillQuestion["slot"][]).map((slot) => {
                    const n = body.drill.filter((q) => q.slot === slot).length;
                    return n ? (
                      <span key={slot} className="rounded-full bg-[#F1F5F9] px-2.5 py-1 font-medium text-[#334155]">
                        {SLOT_LABEL[slot]} · {n}
                      </span>
                    ) : null;
                  })}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button
                    onClick={() => {
                      results.current = new Map();
                      setDrilling(true);
                    }}
                    disabled={body.drill.length === 0}
                  >
                    {drillScore ? "Retake drill" : `Start ${body.drill.length}-question drill`}
                  </Button>
                  {drillScore && (
                    <span className="text-sm text-[#475569]">
                      Last result: <span className="orbis-mono font-semibold text-[#0B1B34]">{drillScore.score}/{drillScore.total}</span>
                    </span>
                  )}
                </div>
              </section>

              <div className="no-print mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#64748B]">
                  {completed ? "You have completed this chapter." : "Finished reading? Mark it complete for +40 XP."}
                </p>
                <Button onClick={completeAndContinue} disabled={saving}>
                  {completed ? (next ? "Next chapter" : "Back to contents") : next ? "Mark Chapter Complete & Next" : "Mark Chapter Complete"}
                  <ArrowRight aria-hidden className="size-4" />
                </Button>
              </div>

              <p className="book-print-footer" aria-hidden>
                Orbis SAT 1500+ Series · Licensed to {licenseId}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function UpgradeWall({ chapter }: { chapter: ChapterRow }) {
  return (
    <div className="mt-8 rounded-2xl border border-[#E8D9B8] bg-[#FBF7EE] p-6 text-center sm:p-10">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#0B1B34] text-white">
        <Lock aria-hidden className="size-5" />
      </span>
      <h2 className="orbis-serif mt-4 text-2xl font-semibold text-[#0B1B34]">This chapter is part of Orbis Pro</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#5B4A2E]">
        Chapter {chapter.chapter_number} holds {chapter.word_count.toLocaleString("en-US")} words of teaching, worked
        examples, the traps the test sets, a Quick Reference box and a drill of bank questions. Pro and Max open every
        chapter of all five books, and students in an Orbis class get them through their teacher.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
        <Button asChild>
          <Link href="/pricing">Upgrade to Pro</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/classroom">Join with Class Code</Link>
        </Button>
      </div>
    </div>
  );
}

function WordCards({ cards }: { cards: VocabCard[] }) {
  const [query, setQuery] = React.useState("");
  const [saved, setSaved] = React.useState<Set<string>>(() => new Set());
  const shown = query.trim()
    ? cards.filter((c) => `${c.word} ${c.definition} ${c.synonyms.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()))
    : cards;

  async function save(card: VocabCard) {
    const res = await saveWordQuickAction({ word: card.word, contextSentence: card.contextSentence });
    if (!res.ok) {
      toast.error(res.error ?? "Could not save the word");
      return;
    }
    setSaved((prev) => new Set(prev).add(card.word));
    toast.success(`Saved "${card.word}" to your word list`);
  }

  return (
    <section id="word-cards" className="mt-10 scroll-mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="orbis-serif text-2xl font-semibold text-[#0B1B34]">Word Cards</h2>
          <p className="mt-1 text-sm text-[#64748B]">{cards.length} words in this chapter</p>
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter words"
          aria-label="Filter word cards"
          className="no-print sm:w-56"
        />
      </div>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {shown.map((c) => (
          <li key={c.word} className="print-card rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <p>
                <span className="orbis-serif text-lg font-semibold text-[#0B1B34]">{c.word}</span>{" "}
                <span className="text-xs italic text-[#64748B]">{c.partOfSpeech}</span>
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="no-print h-8 shrink-0"
                onClick={() => save(c)}
                disabled={saved.has(c.word)}
              >
                {saved.has(c.word) ? <CheckCircle2 aria-hidden className="size-4" /> : <BookmarkPlus aria-hidden className="size-4" />}
                {saved.has(c.word) ? "Saved" : "Save Word"}
              </Button>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#0A1220]">{c.definition}</p>
            <p className="mt-2 border-l-2 border-[#E8D9B8] pl-3 text-sm italic leading-6 text-[#475569]">{c.contextSentence}</p>
            <dl className="mt-3 grid gap-1 text-xs text-[#475569]">
              {c.synonyms.length > 0 && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-[#0B1B34]">Synonyms:</dt>
                  <dd>{c.synonyms.join(", ")}</dd>
                </div>
              )}
              {c.antonyms.length > 0 && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-[#0B1B34]">Antonyms:</dt>
                  <dd>{c.antonyms.join(", ")}</dd>
                </div>
              )}
            </dl>
            <p className="mt-3 rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs leading-5 text-[#334155]">
              <span className="font-semibold text-[#8F7448]">Nuance: </span>
              {c.nuance}
            </p>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-4 text-sm text-[#64748B]">No word matches that filter.</p>}
    </section>
  );
}
