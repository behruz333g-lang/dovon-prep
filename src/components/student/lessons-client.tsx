"use client";

import * as React from "react";
import { ArrowLeft, CheckCircle2, Circle, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { toggleLessonProgressAction } from "@/app/lessons/actions";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Tables } from "@/types/database";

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
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const activeLesson = selectedId ? lessons.find((l) => l.id === selectedId) ?? null : null;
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

  if (activeLesson) {
    const isDone = completedIds.has(activeLesson.id);
    return (
      <div className="space-y-6">
        <div className="sticky top-0 z-20 -mx-4 border-b border-[#E2E8F0] bg-[#F7F8FA]/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSelectedId(null)}
              className="gap-1.5 border-[#CBD5E1] bg-[#FFFFFF]"
            >
              <ArrowLeft className="size-4" />
              <span>All Lessons</span>
            </Button>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-[#CBD5E1] bg-[#EEF2F7] text-[#0B1B34]">
                {activeLesson.domain}
              </Badge>
              <Button
                variant={isDone ? "secondary" : "default"}
                size="sm"
                onClick={() => void handleToggle(activeLesson.id)}
                className="gap-1.5"
              >
                <CheckCircle2 className="size-4" />
                <span>{isDone ? "Completed" : "Mark Complete"}</span>
              </Button>
            </div>
          </div>
          <Progress value={progressPct} className="mt-2.5 h-1" />
        </div>

        <Card className="orbis-card mx-auto max-w-[78ch]">
          <CardHeader className="border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <GraduationCap className="size-4 text-[#8F7448]" />
              <span>
                {activeLesson.exam_type.toUpperCase()} · {activeLesson.domain}
              </span>
            </div>
            <CardTitle className=" mt-2 text-2xl font-semibold text-[#0B1B34] sm:text-3xl">
              {activeLesson.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="mx-auto max-w-[72ch]">
              <StructuredMarkdown content={activeLesson.content_markdown} />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className=" text-3xl font-semibold tracking-tight text-[#0B1B34]">
            Strategy Lessons
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Structured step-by-step guides with interactive completion tracking.
          </p>
        </div>
        <div className="w-56 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#0B1B34]">
            <span>Course Progress</span>
            <span className="font-mono">
              {completedIds.size}/{lessons.length} ({progressPct}%)
            </span>
          </div>
          <Progress value={progressPct} />
        </div>
      </div>

      {lessons.length === 0 ? (
        <Card className="orbis-card">
          <CardContent className="py-12 text-center text-sm text-[#64748B]">
            No lessons available yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => {
            const done = completedIds.has(lesson.id);
            const summary = lesson.content_markdown
              .replace(/\$\$/g, "")
              .replace(/\$/g, "")
              .replace(/[#>*_`|-]/g, " ")
              .replace(/\s+/g, " ")
              .trim();
            return (
              <Card
                key={lesson.id}
                className="orbis-card flex h-full flex-col justify-between transition hover:border-[#8F7448]"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="border-[#CBD5E1] bg-[#EEF2F7] text-[10px] text-[#0B1B34]">
                      {lesson.section === "math" ? "Math" : lesson.domain}
                    </Badge>
                    {done ? (
                      <CheckCircle2 className="size-4 shrink-0 text-[#15623B]" />
                    ) : (
                      <Circle className="size-4 shrink-0 text-[#64748B]" />
                    )}
                  </div>
                  <CardTitle className=" mt-2 line-clamp-2 text-lg font-semibold text-[#0B1B34]">
                    {lesson.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#475569]">{summary}</p>
                  <Button
                    type="button"
                    size="sm"
                    variant={done ? "outline" : "default"}
                    onClick={() => setSelectedId(lesson.id)}
                    className={done ? "w-full border-[#CBD5E1]" : "w-full bg-[#0B1B34] text-[#FFFFFF] hover:bg-[#13294B]"}
                  >
                    {done ? "Review Lesson" : "Open Lesson"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
