"use client";

import * as React from "react";
import { Clock, FileText, NotebookPen, PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createAnnotationAction, deleteAnnotationAction } from "@/app/articles/actions";
import { saveWordQuickAction } from "@/app/mock-tests/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Tables } from "@/types/database";
import { cn } from "@/lib/utils";

type HighlightColor = "yellow" | "blue" | "pink";

const COLOR_MAP: Record<HighlightColor, string> = {
  yellow: "bg-highlight-yellow text-foreground",
  blue: "bg-highlight-blue text-foreground",
  pink: "bg-highlight-pink text-foreground",
};

export function ArticlesClient({
  articles,
  initialAnnotations,
}: {
  articles: Tables<"articles">[];
  initialAnnotations: Tables<"article_annotations">[];
}) {
  const [activeId, setActiveId] = React.useState(articles[0]?.id ?? "");
  const [annotations, setAnnotations] = React.useState(initialAnnotations);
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

  const activeArticle = articles.find((a) => a.id === activeId) ?? articles[0];
  const articleAnnotations = React.useMemo(
    () =>
      annotations
        .filter((a) => a.article_id === activeArticle?.id)
        .sort((a, b) => a.start_offset - b.start_offset),
    [annotations, activeArticle?.id],
  );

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
      y: Math.max(64, rect.top - 52),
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">SAT Reading Articles</h1>
        <p className="mt-1 text-muted-foreground">
          Select any phrase to highlight persistently, attach study notes, or save vocabulary in 1 click.
        </p>
      </div>

      {articles.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No articles available yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {articles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => {
                  setActiveId(article.id);
                  setSelectionMenu(null);
                }}
                className={cn(
                  "w-full rounded-xl border bg-card p-3.5 text-left transition-colors",
                  activeArticle?.id === article.id
                    ? "border-primary bg-secondary/60"
                    : "hover:bg-muted/50",
                )}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="size-3" />
                    {article.reading_time_min}m
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium">{article.title}</p>
              </button>
            ))}
          </div>

          {activeArticle && (
            <div className="space-y-4 lg:col-span-8">
              <Card>
                <CardHeader className="border-b">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <FileText className="size-4 text-primary" />
                    <Badge variant="secondary">{activeArticle.category}</Badge>
                    <Badge variant="outline" className="capitalize">
                      {activeArticle.difficulty}
                    </Badge>
                    <span>· {activeArticle.reading_time_min} min read</span>
                  </div>
                  <CardTitle className="mt-2 text-2xl">{activeArticle.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div
                    ref={articleRef}
                    onMouseUp={handleMouseUp}
                    className="space-y-4 text-base leading-relaxed whitespace-pre-line select-text"
                  >
                    <AnnotatedBody
                      text={activeArticle.content_markdown}
                      annotations={articleAnnotations}
                      onDelete={handleRemoveAnnotation}
                    />
                  </div>
                </CardContent>
              </Card>

              {articleAnnotations.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Your Highlights & Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {articleAnnotations.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-start justify-between gap-3 rounded-lg border bg-background p-3 text-xs"
                      >
                        <div className="space-y-1">
                          <p className={cn("inline rounded px-1 font-medium", COLOR_MAP[(a.color as HighlightColor) || "yellow"])}>
                            “{a.selected_text}”
                          </p>
                          {a.note && <p className="text-muted-foreground">{a.note}</p>}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => void handleRemoveAnnotation(a.id)}
                          aria-label="Delete highlight"
                        >
                          <Trash2 className="size-3.5 text-muted-foreground" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      )}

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
                onClick={() => void handleAddHighlight(color, false)}
                className={cn("size-6 rounded-full border", COLOR_MAP[color])}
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
                className="h-7 flex-1 rounded-md border bg-background px-2 text-xs"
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

function AnnotatedBody({
  text,
  annotations,
  onDelete,
}: {
  text: string;
  annotations: Tables<"article_annotations">[];
  onDelete: (id: string) => void;
}) {
  if (annotations.length === 0) return <>{text}</>;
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
        <mark key={ann.id} title={ann.note || undefined} className={cn("group rounded px-0.5", colorClass)}>
          {text.slice(start, end)}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(ann.id);
            }}
            className="ml-1 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Trash2 className="size-3 text-destructive" />
          </button>
        </mark>,
      );
    }
    cursor = end;
  }

  if (cursor < text.length) {
    parts.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor)}</React.Fragment>);
  }
  return <>{parts}</>;
}
