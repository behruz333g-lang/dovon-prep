import Link from "next/link";
import { CheckCircle2, ChevronRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { canAccessPlan, type PlanTier } from "@/lib/access/types";
import { LESSON_TRACKS, lessonHref, QUIZ_LENGTH, type LessonExam, type LessonListItem } from "@/lib/lessons/types";

export function LessonCatalog({
  exam,
  lessons,
  tier,
}: {
  exam: LessonExam;
  lessons: LessonListItem[];
  tier: PlanTier;
}) {
  const completed = lessons.filter((lesson) => lesson.completed).length;

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h1 className="orbis-serif text-3xl font-semibold text-[#0B1B34] sm:text-4xl">
            {exam === "ielts" ? "IELTS Academic Lessons" : "Digital SAT Lessons"}
          </h1>
          <p className="mt-2 text-[#475569]">
            Full written guides to the distinctions the exam tests, each with worked examples and a 5-question mastery
            check.
          </p>
        </div>
        {lessons.length > 0 && (
          <div className="w-full space-y-1.5 sm:w-56">
            <p className="text-sm text-[#475569]">
              <strong className="font-semibold text-[#0B1B34]">
                {completed} of {lessons.length}
              </strong>{" "}
              completed
            </p>
            <Progress value={(completed / lessons.length) * 100} aria-label="Lessons completed" />
          </div>
        )}
      </header>

      {lessons.length === 0 && (
        <p className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#64748B]">
          Lessons are being prepared. Please check back soon.
        </p>
      )}

      {LESSON_TRACKS.map((track) => {
        const items = lessons.filter((lesson) => lesson.track === track.id);
        if (items.length === 0) return null;
        return (
          <section key={track.id} aria-labelledby={`track-${track.id}`}>
            <h2 id={`track-${track.id}`} className="orbis-serif text-xl font-semibold text-[#0B1B34]">
              {track.title}
            </h2>
            <p className="text-sm text-[#64748B]">{track.description}</p>
            <ol className="mt-4 divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              {items.map((lesson, index) => {
                const locked = !canAccessPlan(tier, lesson.requiredPlan);
                return (
                  <li key={lesson.id}>
                    <Link
                      href={lessonHref(exam, lesson.slug)}
                      className="flex items-start gap-4 px-4 py-4 transition-colors hover:bg-[#F7F8FA] sm:px-5"
                    >
                      <span className="orbis-mono w-6 shrink-0 pt-0.5 text-sm text-[#735C36]">{index + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-[#0B1B34]">{lesson.title}</span>
                        <span className="mt-1 block text-sm leading-6 text-[#475569]">{lesson.summary}</span>
                        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                          <span>{lesson.readingMinutes} min read</span>
                          {lesson.requiredPlan === "free" && <Badge variant="outline">Free</Badge>}
                          {locked && (
                            <Badge variant="outline" className="gap-1">
                              <Lock className="size-3" />
                              {lesson.requiredPlan === "max" ? "Max" : "Pro"}
                            </Badge>
                          )}
                          {lesson.bestScore !== null && (
                            <span>
                              Best score {lesson.bestScore}/{QUIZ_LENGTH}
                            </span>
                          )}
                        </span>
                      </span>
                      {lesson.completed ? (
                        <CheckCircle2 aria-label="Completed" className="mt-0.5 size-5 shrink-0 text-[#15623B]" />
                      ) : (
                        <ChevronRight aria-hidden className="mt-0.5 size-5 shrink-0 text-[#94A3B8]" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
