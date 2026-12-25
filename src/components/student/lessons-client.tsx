"use client";

import * as React from "react";
import { CheckCircle2, Circle, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { toggleLessonProgressAction } from "@/app/lessons/actions";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Tables } from "@/types/database";
import { cn } from "@/lib/utils";

export function LessonsClient({
  lessons,
  initialCompletedIds,
}: {
  lessons: Tables<"lessons">[];
  initialCompletedIds: string[];
}) {
  const [completedIds, setCompletedIds] = React.useState<Set<string>>(
    () => new Set(initialCompletedIds),
  );
  const [activeId, setActiveId] = React.useState<string>(lessons[0]?.id ?? "");

  const activeLesson = lessons.find((l) => l.id === activeId) ?? lessons[0];
  const progressPct =
    lessons.length > 0 ? Math.round((completedIds.size / lessons.length) * 100) : 0;

  async function handleToggle(lessonId: string) {
    const next = !completedIds.has(lessonId);
    const res = await toggleLessonProgressAction(lessonId, next);
    if (!res.ok) {
      toast.error(res.error || "Could not update progress");
      return;
    }
    setCompletedIds((prev) => {
      const copy = new Set(prev);
      if (next) copy.add(lessonId);
      else copy.delete(lessonId);
      return copy;
    });
    toast.success(next ? "Lesson marked as completed!" : "Lesson marked incomplete.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Strategy Lessons</h1>
          <p className="mt-1 text-muted-foreground">
            Focused Reading & Writing and Math guides with completion tracking.
          </p>
        </div>
        <div className="w-56 space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span>Progress</span>
            <span className="font-mono">
              {completedIds.size}/{lessons.length} ({progressPct}%)
            </span>
          </div>
          <Progress value={progressPct} />
        </div>
      </div>

      {lessons.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No lessons available yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {lessons.map((lesson) => {
              const done = completedIds.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveId(lesson.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border bg-card p-3.5 text-left transition-colors",
                    activeLesson?.id === lesson.id
                      ? "border-primary bg-secondary/60"
                      : "hover:bg-muted/50",
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  ) : (
                    <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px]">
                        {lesson.section === "math" ? "Math" : "R&W"}
                      </Badge>
                      <span className="truncate text-xs text-muted-foreground">{lesson.domain}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium">{lesson.title}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {activeLesson && (
            <Card className="lg:col-span-8">
              <CardHeader className="border-b">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <GraduationCap className="size-4 text-primary" />
                      <span>{activeLesson.domain}</span>
                    </div>
                    <CardTitle className="mt-1 text-2xl">{activeLesson.title}</CardTitle>
                  </div>
                  <Button
                    variant={completedIds.has(activeLesson.id) ? "secondary" : "default"}
                    size="sm"
                    onClick={() => void handleToggle(activeLesson.id)}
                    className="gap-1.5"
                  >
                    <CheckCircle2 className="size-4" />
                    <span>
                      {completedIds.has(activeLesson.id) ? "Completed" : "Mark Complete"}
                    </span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <LessonMarkdown content={activeLesson.content_markdown} />
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          <MathText text={tok.slice(2, -2)} />
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
      return (
        <em key={i} className="italic">
          <MathText text={tok.slice(1, -1)} />
        </em>
      );
    }
    return <MathText key={i} text={tok} />;
  });
}

function LessonMarkdown({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);
  return (
    <article className="space-y-4 text-sm leading-relaxed">
      {blocks.map((rawBlock, idx) => {
        const block = rawBlock.trim();
        if (!block) return null;
        if (block === "---" || block === "***") {
          return <hr key={idx} className="border-border/80" />;
        }
        if (block.startsWith("### ")) {
          return (
            <h3 key={idx} className="pt-2 text-lg font-semibold">
              {renderInlineMarkdown(block.slice(4))}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={idx} className="pt-2 text-xl font-semibold">
              {renderInlineMarkdown(block.slice(3))}
            </h2>
          );
        }
        if (block.startsWith("> ")) {
          const quoteText = block
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join("\n");
          return (
            <blockquote
              key={idx}
              className="rounded-r-lg border-l-4 border-primary/50 bg-muted/50 px-4 py-2.5 text-foreground/90 italic"
            >
              {renderInlineMarkdown(quoteText)}
            </blockquote>
          );
        }
        const lines = block.split("\n");
        if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
          return (
            <ul key={idx} className="list-disc space-y-1.5 pl-5 text-foreground/90">
              {lines.map((l, li) => (
                <li key={li}>{renderInlineMarkdown(l.trim().replace(/^[-*]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={idx} className="list-decimal space-y-1.5 pl-5 text-foreground/90">
              {lines.map((l, li) => (
                <li key={li}>{renderInlineMarkdown(l.trim().replace(/^\d+\.\s+/, ""))}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={idx} className="text-foreground/90">
            {renderInlineMarkdown(block)}
          </p>
        );
      })}
    </article>
  );
}
