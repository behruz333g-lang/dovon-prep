"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, NotebookPen, PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createAnnotationAction, deleteAnnotationAction } from "@/app/articles/actions";
import { saveWordQuickAction } from "@/app/mock-tests/actions";
import { ArticleRow } from "@/components/articles/article-index";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { ArticleListItem } from "@/lib/articles/categories";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

const COLORS = ["yellow", "blue", "pink"] as const;
type HighlightColor = (typeof COLORS)[number];

const COLOR_MAP: Record<HighlightColor, string> = {
  yellow: "bg-[#FEF3C7]",
  blue: "bg-[#DBEAFE]",
  pink: "bg-[#FCE7F3]",
};
const toColor = (color: string): HighlightColor => COLORS.find((c) => c === color) ?? "yellow";

interface Selected {
  text: string;
  start: number;
  end: number;
  sentence: string;
  x: number;
  y: number;
}

/** A DOM range for characters start..end of the text shown inside `root`. */
function rangeAt(root: HTMLElement, start: number, end: number): Range | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let offset = 0;
  let started = false;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (!started && start < offset + length) {
      range.setStart(node, start - offset);
      started = true;
    }
    if (started && end <= offset + length) {
      range.setEnd(node, end - offset);
      return range;
    }
    offset += length;
  }
  return null;
}

/** Older highlights were stored with offsets into the Markdown source, so check the text and search if needed. */
function locate(root: HTMLElement, a: Tables<"article_annotations">): Range | null {
  const shown = root.textContent ?? "";
  if (shown.slice(a.start_offset, a.end_offset).trim() === a.selected_text) {
    return rangeAt(root, a.start_offset, a.end_offset);
  }
  const found = shown.indexOf(a.selected_text);
  return found >= 0 ? rangeAt(root, found, found + a.selected_text.length) : null;
}

const ArticleBody = React.memo(StructuredMarkdown);

export function ArticleReader({
  article,
  initialAnnotations,
  related,
}: {
  article: Tables<"articles">;
  initialAnnotations: Tables<"article_annotations">[];
  related: ArticleListItem[];
}) {
  const [annotations, setAnnotations] = React.useState(initialAnnotations);
  const [scrollPct, setScrollPct] = React.useState(0);
  const [selected, setSelected] = React.useState<Selected | null>(null);
  const [noteText, setNoteText] = React.useState<string | null>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Painted by the browser over the text, so formulas and React's own nodes stay untouched.
  React.useEffect(() => {
    const root = bodyRef.current;
    if (!root || typeof Highlight === "undefined") return;
    for (const color of COLORS) {
      const ranges = annotations
        .filter((a) => toColor(a.color) === color)
        .flatMap((a) => locate(root, a) ?? []);
      CSS.highlights.set(`article-${color}`, new Highlight(...ranges));
    }
    return () => {
      for (const color of COLORS) CSS.highlights.delete(`article-${color}`);
    };
  }, [annotations]);

  React.useEffect(() => {
    const onScroll = () => {
      const root = bodyRef.current;
      if (!root) return;
      const { top, height } = root.getBoundingClientRect();
      const read = (window.innerHeight - top) / height;
      setScrollPct(Math.min(100, Math.max(0, Math.round(read * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // selectionchange also fires for touch selection, where there is no mouseup.
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onChange = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const root = bodyRef.current;
        // Typing a note moves the selection into the input; the chosen passage must stay.
        if (!root || menuRef.current?.contains(document.activeElement)) return;
        const sel = window.getSelection();
        const range = sel && !sel.isCollapsed && sel.rangeCount ? sel.getRangeAt(0) : null;
        const raw = range && root.contains(range.commonAncestorContainer) ? range.toString() : "";
        const text = raw.trim();
        if (!range || !text) {
          setSelected(null);
          return;
        }
        const before = document.createRange();
        before.selectNodeContents(root);
        before.setEnd(range.startContainer, range.startOffset);
        const start = before.toString().length + raw.indexOf(text);
        const end = start + text.length;

        const node = range.startContainer;
        const block = (node instanceof Element ? node : node.parentElement)?.closest("p,li,td,th,blockquote,h2,h3,h4,div");
        const sentence =
          (block?.textContent ?? text).split(/(?<=[.!?])\s+/).find((s) => s.includes(text)) ?? text;

        const rect = range.getBoundingClientRect();
        setNoteText(null);
        setSelected({
          text,
          start,
          end,
          sentence: sentence.trim(),
          x: Math.min(window.innerWidth - 316, Math.max(12, rect.left)),
          y: rect.bottom + 120 > window.innerHeight ? Math.max(72, rect.top - 72) : rect.bottom + 12,
        });
      }, 250);
    };
    document.addEventListener("selectionchange", onChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("selectionchange", onChange);
    };
  }, []);

  function closeMenu() {
    window.getSelection()?.removeAllRanges();
    setSelected(null);
    setNoteText(null);
  }

  async function addHighlight(color: HighlightColor) {
    if (!selected) return;
    const note = noteText?.trim() ?? "";
    const res = await createAnnotationAction({
      articleId: article.id,
      selectedText: selected.text,
      startOffset: selected.start,
      endOffset: selected.end,
      color,
      note,
    });
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setAnnotations((prev) => [
      ...prev,
      {
        id: res.id,
        user_id: "",
        article_id: article.id,
        selected_text: selected.text,
        start_offset: selected.start,
        end_offset: selected.end,
        color,
        note,
        created_at: new Date().toISOString(),
      },
    ]);
    closeMenu();
    toast.success(note ? "Note saved" : "Highlight saved");
  }

  async function saveWord() {
    if (!selected) return;
    const word = selected.text.split(/\s+/)[0].replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (!word) {
      toast.error("Select a word first");
      return;
    }
    const res = await saveWordQuickAction({ word, contextSentence: selected.sentence });
    if (!res.ok) {
      toast.error(res.error || "Failed to save word");
      return;
    }
    closeMenu();
    toast.success(`Saved "${word}" to Saved Words`);
  }

  async function removeAnnotation(id: string) {
    const res = await deleteAnnotationAction(id);
    if (!res.ok) {
      toast.error(res.error || "Could not remove highlight");
      return;
    }
    setAnnotations((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="space-y-8">
      <div className="sticky top-[69px] z-20 -mx-4 border-b border-[#E2E8F0] bg-[#F7F8FA]/95 px-4 py-2 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-8 lg:px-8">
        <Link
          href="/articles"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B1B34]"
        >
          <ArrowLeft className="size-4" />
          All articles
        </Link>
        <Progress value={scrollPct} aria-label="Reading progress" className="h-1" />
      </div>

      <div className="mx-auto max-w-[72ch] space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-medium text-[#735C36]">{article.category}</p>
          <h1 className="orbis-serif text-3xl font-semibold text-balance text-[#0B1B34] sm:text-4xl">
            {article.title}
          </h1>
          {article.summary && <p className="text-lg leading-7 text-[#475569]">{article.summary}</p>}
          <p className="flex items-center gap-3 text-sm text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="size-4" />
              {article.reading_time_min} min read
            </span>
            <span className="capitalize">{article.difficulty}</span>
          </p>
        </header>
        <div ref={bodyRef} className="select-text">
          <ArticleBody content={article.content_markdown} className="text-base" />
        </div>
      </div>

      {annotations.length > 0 && (
        <section className="mx-auto max-w-[72ch]">
          <h2 className="orbis-serif text-xl font-semibold text-[#0B1B34]">Your highlights and notes</h2>
          <ul className="mt-3 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white">
            {annotations.map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0 space-y-1">
                  <p className="break-words text-[#0A1220]">
                    <span className={cn("rounded px-1", COLOR_MAP[toColor(a.color)])}>{a.selected_text}</span>
                  </p>
                  {a.note && <p className="break-words text-[#475569]">{a.note}</p>}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 shrink-0"
                  onClick={() => void removeAnnotation(a.id)}
                  aria-label="Delete highlight"
                >
                  <Trash2 className="size-4 text-[#9B2226]" />
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mx-auto max-w-[72ch]">
          <h2 className="orbis-serif text-xl font-semibold text-[#0B1B34]">Related articles</h2>
          <ul className="mt-3 divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            {related.map((item) => (
              <li key={item.id}>
                <ArticleRow article={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {selected && (
        <div
          ref={menuRef}
          style={{ left: selected.x, top: selected.y }}
          className="fixed z-40 w-[304px] space-y-2 rounded-xl border border-[#CBD5E1] bg-white p-2 shadow-lg"
        >
          {/* Keeps the passage selected while a button is pressed. */}
          <div className="flex items-center gap-1" onMouseDown={(e) => e.preventDefault()}>
            {COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => void addHighlight(color)}
                aria-label={`Highlight in ${color}`}
                className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-[#F1F4F8]"
              >
                <span className={cn("size-6 rounded-full border border-[#CBD5E1]", COLOR_MAP[color])} />
              </button>
            ))}
            <Button type="button" variant="ghost" onClick={() => setNoteText((v) => (v === null ? "" : null))} className="h-11 px-2">
              <NotebookPen className="size-4" />
              Note
            </Button>
            <Button type="button" variant="ghost" onClick={() => void saveWord()} className="h-11 px-2">
              <PlusCircle className="size-4" />
              Word
            </Button>
          </div>
          {noteText !== null && (
            <form
              className="flex items-center gap-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                void addHighlight("yellow");
              }}
            >
              <input
                autoFocus
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                aria-label="Note"
                placeholder="Write a note"
                className="h-11 min-w-0 flex-1 rounded-md border border-[#CBD5E1] bg-white px-3 text-base"
              />
              <Button type="submit" className="h-11">
                Save
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
