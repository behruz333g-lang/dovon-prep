"use client";

import * as React from "react";
import { ArrowLeft, Clock, FileText, NotebookPen, PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createAnnotationAction, deleteAnnotationAction } from "@/app/articles/actions";
import { saveWordQuickAction } from "@/app/mock-tests/actions";
import { renderInlineRich } from "@/components/shared/structured-markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

type HighlightColor = "yellow" | "blue" | "pink";

const COLOR_MAP: Record<HighlightColor, string> = {
  yellow: "bg-[#F9EDC3] text-[#141D2B]",
  blue: "bg-[#DDE8F4] text-[#141D2B]",
  pink: "bg-[#F5DFE4] text-[#141D2B]",
};

export function ArticlesClient({
  articles,
  initialAnnotations,
}: {
  articles: Tables<"articles">[];
  initialAnnotations: Tables<"article_annotations">[];
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [annotations, setAnnotations] = React.useState(initialAnnotations);
  const [scrollPct, setScrollPct] = React.useState(0);
  const articleRef = React.useRef<HTMLDivElement>(null);

  const [selectionMenu, setSelectionMenu] = React.useState<{
    text: string;
    start: number;
    end: number;
    x: number;
    y: number;
    sentence: string;
  } | null>(null);
  const [noteMode, setNoteMode] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");

  const activeArticle = selectedId ? articles.find((a) => a.id === selectedId) ?? null : null;
  const articleAnnotations = React.useMemo(
    () =>
      annotations
        .filter((a) => a.article_id === activeArticle?.id)
        .sort((a, b) => a.start_offset - b.start_offset),
    [annotations, activeArticle?.id],
  );

  React.useEffect(() => {
    if (!activeArticle) {
      setScrollPct(0);
      return;
    }
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollPct(100);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeArticle]);

  function handleMouseUp() {
    if (!activeArticle || !articleRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const text = sel.toString().trim();
    if (!text) return;
    const range = sel.getRangeAt(0);
    if (!articleRef.current.contains(range.commonAncestorContainer)) return;

    const raw = activeArticle.content_markdown;
    const preRange = document.createRange();
    preRange.selectNodeContents(articleRef.current);
    preRange.setEnd(range.startContainer, range.startOffset);
    const approx = preRange.toString().length;
    const idx = raw.indexOf(text, Math.max(0, approx - 20));
    const start = idx >= 0 ? idx : Math.max(0, approx);
    const end = Math.min(raw.length, start + text.length);

    const sStart = Math.max(0, raw.lastIndexOf(".", start) + 1);
    const dot = raw.indexOf(".", end);
    const sEnd = dot >= 0 ? dot + 1 : raw.length;
    const sentence = raw.slice(sStart, sEnd).trim();

    const rect = range.getBoundingClientRect();
    setNoteMode(false);
    setNoteText("");
    setSelectionMenu({
      text,
      start,
      end,
      x: Math.min(window.innerWidth - 260, Math.max(16, rect.left)),
      y: Math.max(72, rect.top - 52),
      sentence,
    });
  }

  async function handleAddHighlight(color: HighlightColor, withNote = false) {
    if (!selectionMenu || !activeArticle) return;
    const res = await createAnnotationAction({
      articleId: activeArticle.id,
      selectedText: selectionMenu.text,
      startOffset: selectionMenu.start,
      endOffset: selectionMenu.end,
      color,
      note: withNote ? noteText.trim() : "",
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
        article_id: activeArticle.id,
        selected_text: selectionMenu.text,
        start_offset: selectionMenu.start,
        end_offset: selectionMenu.end,
        color,
        note: withNote ? noteText.trim() : "",
        created_at: new Date().toISOString(),
      },
    ]);
    window.getSelection()?.removeAllRanges();
    setSelectionMenu(null);
    toast.success("Highlight saved");
  }

  async function handleSaveWord() {
    if (!selectionMenu) return;
    const word = selectionMenu.text.split(/\s+/)[0]?.replace(/[.,!?;:"'()]/g, "") ?? "";
    if (!word) return;
    const res = await saveWordQuickAction({
      word,
      contextSentence: selectionMenu.sentence,
    });
    if (res.ok) {
      toast.success(`Saved "${word}" to Saved Words`);
    } else {
      toast.error(res.error || "Failed to save word");
    }
    window.getSelection()?.removeAllRanges();
    setSelectionMenu(null);
  }

  async function handleRemoveAnnotation(id: string) {
    const res = await deleteAnnotationAction(id);
    if (!res.ok) {
      toast.error(res.error || "Could not remove highlight");
      return;
    }
    setAnnotations((prev) => prev.filter((a) => a.id !== id));
  }

  // Detail Reading View with sticky header & max-w-[72ch]
  if (activeArticle) {
    return (
      <div className="space-y-6">
        <div className="sticky top-0 z-20 -mx-4 border-b border-[#E5DEC9] bg-[#F5F1E8]/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedId(null);
                setSelectionMenu(null);
              }}
              className="gap-1.5 border-[#D4C9AF] bg-[#FFFDF9]"
            >
              <ArrowLeft className="size-4" />
              <span>All Articles</span>
            </Button>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
                {activeArticle.category}
              </Badge>
              <Badge variant="secondary" className="capitalize">
                {activeArticle.difficulty}
              </Badge>
              <span className="inline-flex items-center gap-1 font-mono text-[#4C5768]">
                <Clock className="size-3.5" />
                {activeArticle.reading_time_min}m
              </span>
            </div>
          </div>
          <Progress value={scrollPct} className="mt-2.5 h-1" />
        </div>

        <Card className="orbis-card mx-auto max-w-[78ch]">
          <CardHeader className="border-b border-[#E5DEC9]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7C5F2A]">
              <FileText className="size-4 text-[#B89352]" />
              <span>SAT Reading Article</span>
            </div>
            <CardTitle className="orbis-serif mt-2 text-2xl font-semibold text-[#0F213B] sm:text-3xl">
              {activeArticle.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div
              ref={articleRef}
              onMouseUp={handleMouseUp}
              className="mx-auto max-w-[72ch] space-y-4 text-[16px] leading-7 text-[#141D2B] select-text"
            >
              <AnnotatedStructuredBody
                text={activeArticle.content_markdown}
                annotations={articleAnnotations}
                onDelete={handleRemoveAnnotation}
              />
            </div>
          </CardContent>
        </Card>

        {articleAnnotations.length > 0 && (
          <Card className="orbis-card mx-auto max-w-[78ch]">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-[#0F213B]">Your Highlights &amp; Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {articleAnnotations.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#E5DEC9] bg-white p-3 text-xs"
                >
                  <div className="space-y-1">
                    <p
                      className={cn(
                        "inline rounded px-1 font-medium",
                        COLOR_MAP[(a.color as HighlightColor) || "yellow"],
                      )}
                    >
                      “{a.selected_text}”
                    </p>
                    {a.note && <p className="text-[#4C5768]">{a.note}</p>}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => void handleRemoveAnnotation(a.id)}
                    aria-label="Delete highlight"
                  >
                    <Trash2 className="size-3.5 text-[#9E2F36]" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {selectionMenu && (
          <div
            style={{ left: `${selectionMenu.x}px`, top: `${selectionMenu.y}px` }}
            className="fixed z-40 flex flex-col gap-2 rounded-xl border border-[#D4C9AF] bg-[#FFFDF9] p-2 shadow-xl"
          >
            <div className="flex items-center gap-1">
              {(["yellow", "blue", "pink"] as HighlightColor[]).map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => void handleAddHighlight(color, false)}
                  className={cn("size-6 rounded-full border border-[#D4C9AF]", COLOR_MAP[color])}
                  title={`Highlight ${color}`}
                />
              ))}
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setNoteMode((v) => !v)}
                className="gap-1"
              >
                <NotebookPen className="size-3" />
                <span>Note</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => void handleSaveWord()}
                className="gap-1"
              >
                <PlusCircle className="size-3" />
                <span>Save Word</span>
              </Button>
            </div>
            {noteMode && (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write a note..."
                  className="h-7 flex-1 rounded-md border border-[#D4C9AF] bg-white px-2 text-xs"
                />
                <Button size="xs" onClick={() => void handleAddHighlight("yellow", true)}>
                  Save
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Uniform 3-Column Index Grid
  return (
    <div className="space-y-6">
      <div>
        <h1 className="orbis-serif text-3xl font-semibold tracking-tight text-[#0F213B]">
          SAT Reading Articles
        </h1>
        <p className="mt-1 text-sm text-[#4C5768]">
          Select an article to read with clean typography, persistent highlights, notes, and 1-click vocabulary saving.
        </p>
      </div>

      {articles.length === 0 ? (
        <Card className="orbis-card">
          <CardContent className="py-12 text-center text-sm text-[#7C8492]">
            No articles available yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const plainSummary = article.content_markdown
              .replace(/[#>*_`|-]/g, " ")
              .replace(/\s+/g, " ")
              .trim();
            return (
              <Card
                key={article.id}
                className="orbis-card flex h-full flex-col justify-between transition hover:border-[#B89352]"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <Badge variant="outline" className="border-[#DFC99B] bg-[#F6EFE0] text-[#0F213B]">
                      {article.category}
                    </Badge>
                    <span className="inline-flex items-center gap-1 font-mono text-[#7C8492]">
                      <Clock className="size-3" />
                      {article.reading_time_min}m
                    </span>
                  </div>
                  <CardTitle className="orbis-serif mt-2 line-clamp-2 text-lg font-semibold text-[#0F213B]">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#4C5768]">
                    {plainSummary}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#E5DEC9]/70 pt-3">
                    <Badge variant="secondary" className="text-[11px] capitalize">
                      {article.difficulty}
                    </Badge>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setSelectedId(article.id)}
                      className="bg-[#0F213B] text-[#FAF6EE] hover:bg-[#183052]"
                    >
                      Read Article
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AnnotatedStructuredBody({
  text,
  annotations,
  onDelete,
}: {
  text: string;
  annotations: Tables<"article_annotations">[];
  onDelete: (id: string) => void;
}) {
  if (annotations.length > 0) {
    const parts: React.ReactNode[] = [];
    let cursor = 0;

    for (const ann of annotations) {
      const start = Math.max(cursor, ann.start_offset);
      const end = Math.max(start, Math.min(text.length, ann.end_offset));
      if (start > cursor) {
        parts.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor, start)}</React.Fragment>);
      }
      if (end > start) {
        const colorClass = COLOR_MAP[(ann.color as HighlightColor) || "yellow"];
        parts.push(
          <mark
            key={ann.id}
            title={ann.note || undefined}
            className={cn("group rounded px-0.5", colorClass)}
          >
            {text.slice(start, end)}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(ann.id);
              }}
              className="ml-1 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Trash2 className="size-3 text-[#9E2F36]" />
            </button>
          </mark>,
        );
      }
      cursor = end;
    }
    if (cursor < text.length) {
      parts.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor)}</React.Fragment>);
    }
    return <div className="whitespace-pre-line">{parts}</div>;
  }

  // When no annotations overlap raw indices, render rich structured blocks cleanly
  const paragraphs = text.split(/\n{2,}/);
  return (
    <div className="space-y-4">
      {paragraphs.map((raw, i) => {
        const block = raw.trim();
        if (!block) return null;
        if (block.startsWith("### ")) {
          return (
            <h3 key={i} className="orbis-serif pt-2 text-xl font-semibold text-[#0F213B]">
              {renderInlineRich(block.slice(4))}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="orbis-serif pt-3 text-2xl font-semibold text-[#0F213B]">
              {renderInlineRich(block.slice(3))}
            </h2>
          );
        }
        if (block.startsWith("# ")) {
          return (
            <h1 key={i} className="orbis-serif pt-2 text-2xl font-bold text-[#0F213B]">
              {renderInlineRich(block.slice(2))}
            </h1>
          );
        }
        const lines = block.split("\n");
        if (lines.every((l) => /^[-*•]\s+/.test(l.trim()))) {
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-6">
              {lines.map((l, li) => (
                <li key={li}>{renderInlineRich(l.trim().replace(/^[-*•]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{renderInlineRich(block)}</p>;
      })}
    </div>
  );
}
