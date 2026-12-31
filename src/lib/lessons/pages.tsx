import "server-only";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LessonCatalog } from "@/components/lessons/lesson-catalog";
import { LessonReader } from "@/components/lessons/lesson-reader";
import { PlanGateCard } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { lessonDetailSchema, lessonHref, type LessonExam, type LessonListItem } from "@/lib/lessons/types";
import { createClient } from "@/lib/supabase/server";

async function loadLessonList(exam: LessonExam, userId: string): Promise<LessonListItem[]> {
  const supabase = await createClient();
  const [lessons, progress] = await Promise.all([
    supabase
      .from("lessons")
      .select("id,slug,track,title,summary,order_index,required_plan,reading_minutes")
      .eq("exam_type", exam)
      .eq("is_published", true)
      .order("order_index", { ascending: true }),
    supabase.from("user_lesson_progress").select("lesson_id,best_score,completed_at").eq("user_id", userId),
  ]);
  if (lessons.error) throw new Error(`Could not load lessons: ${lessons.error.message}`);
  if (progress.error) throw new Error(`Could not load lesson progress: ${progress.error.message}`);

  const byLesson = new Map(progress.data.map((row) => [row.lesson_id, row]));
  return lessons.data.flatMap((lesson) => {
    if (!lesson.slug || !lesson.track) return [];
    const row = byLesson.get(lesson.id);
    return [
      {
        id: lesson.id,
        slug: lesson.slug,
        track: lesson.track,
        title: lesson.title,
        summary: lesson.summary,
        orderIndex: lesson.order_index,
        requiredPlan: lesson.required_plan,
        readingMinutes: lesson.reading_minutes,
        bestScore: row?.best_score ?? null,
        completed: Boolean(row?.completed_at),
      },
    ];
  });
}

export async function renderLessonCatalogPage(exam: LessonExam) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const [lessons, access] = await Promise.all([loadLessonList(exam, user.id), getStudentAccess(user.id)]);
  return (
    <PortalShell profile={profile}>
      <LessonCatalog exam={exam} lessons={lessons} tier={access.tier} />
    </PortalShell>
  );
}

export async function renderLessonPage(exam: LessonExam, slug: string) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();
  const [{ data, error }, list] = await Promise.all([
    supabase.rpc("get_lesson", { p_slug: slug }),
    loadLessonList(exam, user.id),
  ]);
  if (error) throw new Error(`Could not load the lesson: ${error.message}`);
  if (!data) notFound();

  const lesson = lessonDetailSchema.parse(data);
  if (lesson.exam_type !== exam) redirect(lessonHref(lesson.exam_type, lesson.slug));

  const catalogHref = exam === "ielts" ? "/ielts/lessons" : "/lessons";

  if (lesson.locked || lesson.content_markdown === null) {
    return (
      <PortalShell profile={profile}>
        <div className="mx-auto max-w-3xl space-y-6">
          <Link
            href={catalogHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B1B34]"
          >
            <ArrowLeft className="size-4" />
            All lessons
          </Link>
          <header className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#8F7448] uppercase">{lesson.domain}</p>
            <h1 className="orbis-serif text-3xl font-semibold text-[#0B1B34]">{lesson.title}</h1>
            <p className="text-[#475569]">{lesson.summary}</p>
          </header>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h2 className="text-sm font-semibold text-[#0B1B34]">In this lesson</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[#475569]">
              {lesson.outline.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>
          <PlanGateCard
            title="Continue with the full lesson"
            description={`A ${lesson.reading_minutes}-minute guide with worked examples and a 5-question mastery check. Included with Pro and Max.`}
            requiredPlan={lesson.required_plan}
            backHref={catalogHref}
            backLabel="Back to all lessons"
          />
        </div>
      </PortalShell>
    );
  }

  const index = list.findIndex((item) => item.id === lesson.id);
  return (
    <PortalShell profile={profile}>
      <LessonReader
        key={lesson.id}
        lesson={lesson}
        content={lesson.content_markdown}
        catalogHref={catalogHref}
        previous={index > 0 ? list[index - 1] : null}
        next={index >= 0 ? (list[index + 1] ?? null) : null}
      />
    </PortalShell>
  );
}
