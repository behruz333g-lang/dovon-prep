"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { LessonContent } from "@/components/lessons/lesson-content";
import { MasteryCheck } from "@/components/lessons/mastery-check";
import { parseLesson } from "@/lib/lessons/markdown";
import { lessonHref, type LessonDetail, type LessonListItem } from "@/lib/lessons/types";
import { cn } from "@/lib/utils";

const QUIZ_ID = "mastery-check";

/** Reading position: percent of the article passed, and the section now at the top. */
function useReadingPosition(article: React.RefObject<HTMLElement | null>, ids: string[]) {
  const [percent, setPercent] = React.useState(0);
  const [activeId, setActiveId] = React.useState(ids[0]);

  React.useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const node = article.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      setPercent(distance <= 0 ? 100 : Math.min(100, Math.max(0, (-rect.top / distance) * 100)));
      let current = ids[0];
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 140) current = id;
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [article, ids]);

  return { percent, activeId };
}

export function LessonReader({
  lesson,
  content,
  catalogHref,
  previous,
  next,
}: {
  lesson: LessonDetail;
  content: string;
  catalogHref: string;
  previous: LessonListItem | null;
  next: LessonListItem | null;
}) {
  const articleRef = React.useRef<HTMLElement>(null);
  const [completed, setCompleted] = React.useState(Boolean(lesson.progress?.completed_at));
  const blocks = React.useMemo(() => parseLesson(content), [content]);
  const sections = React.useMemo(
    () => [
      ...blocks.flatMap((block) => (block.type === "heading" && block.level === 2 ? [{ id: block.id, text: block.text }] : [])),
      { id: QUIZ_ID, text: "Mastery Check" },
    ],
    [blocks],
  );
  const ids = React.useMemo(() => sections.map((section) => section.id), [sections]);
  const { percent, activeId } = useReadingPosition(articleRef, ids);

  const contents = (
    <ol className="space-y-1 text-sm">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            aria-current={activeId === section.id ? "location" : undefined}
            className={cn(
              "block border-l-2 py-1 pl-3 leading-5 transition-colors",
              activeId === section.id
                ? "border-[#8F7448] font-semibold text-[#0B1B34]"
                : "border-[#E2E8F0] text-[#64748B] hover:text-[#0B1B34]",
            )}
          >
            {section.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div>
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        className="fixed inset-x-0 top-0 z-40 h-1 bg-[#E2E8F0]"
      >
        <div className="h-full bg-[#8F7448]" style={{ width: `${percent}%` }} />
      </div>

      <div className="mx-auto grid max-w-3xl gap-12 xl:max-w-none xl:grid-cols-[minmax(0,48rem)_15rem] xl:justify-center">
        <article ref={articleRef} className="min-w-0">
          <Link
            href={catalogHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B1B34]"
          >
            <ArrowLeft className="size-4" />
            All lessons
          </Link>

          <header className="mt-6 border-b-2 border-[#0B1B34] pb-6">
            <p className="text-xs font-semibold tracking-wider text-[#735C36] uppercase">
              {lesson.exam_type === "ielts" ? "IELTS Academic" : "Digital SAT"} · {lesson.domain}
            </p>
            <h1 className="orbis-serif mt-2 text-3xl leading-tight font-semibold text-[#0B1B34] sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-3 text-lg leading-8 text-[#475569]">{lesson.summary}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {lesson.reading_minutes} min read
              </span>
              {completed && (
                <span className="flex items-center gap-1.5 font-medium text-[#15623B]">
                  <CheckCircle2 className="size-4" />
                  Completed
                </span>
              )}
            </p>
          </header>

          <details className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-4 xl:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-[#0B1B34]">Contents</summary>
            <nav aria-label="Lesson contents" className="mt-3">
              {contents}
            </nav>
          </details>

          <div className="mt-8 space-y-5 text-base leading-8 text-[#0A1220]">
            <LessonContent blocks={blocks} />
          </div>

          <MasteryCheck
            id={QUIZ_ID}
            lessonId={lesson.id}
            questions={lesson.quiz}
            bestScore={lesson.progress?.best_score ?? null}
            completed={completed}
            onCompleted={() => setCompleted(true)}
          />

          <nav aria-label="More lessons" className="mt-10 grid gap-3 sm:grid-cols-2">
            {previous ? <LessonLink lesson={previous} exam={lesson.exam_type} direction="previous" /> : <span />}
            {next && <LessonLink lesson={next} exam={lesson.exam_type} direction="next" />}
          </nav>
        </article>

        <aside className="hidden xl:block">
          <nav aria-label="Lesson contents" className="sticky top-10 max-h-[calc(100dvh-5rem)] overflow-y-auto">
            <p className="mb-3 text-xs font-semibold tracking-wider text-[#64748B] uppercase">Contents</p>
            {contents}
          </nav>
        </aside>
      </div>
    </div>
  );
}

function LessonLink({
  lesson,
  exam,
  direction,
}: {
  lesson: LessonListItem;
  exam: string;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={lessonHref(exam, lesson.slug)}
      className={cn(
        "rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#8F7448]",
        isNext && "sm:text-right",
      )}
    >
      <span className={cn("flex items-center gap-1.5 text-xs text-[#64748B]", isNext && "sm:justify-end")}>
        {!isNext && <ArrowLeft className="size-3.5" />}
        {isNext ? "Next lesson" : "Previous lesson"}
        {isNext && <ArrowRight className="size-3.5" />}
      </span>
      <span className="mt-1 block text-sm font-semibold text-[#0B1B34]">{lesson.title}</span>
    </Link>
  );
}
