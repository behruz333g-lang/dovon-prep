import "server-only";
import type { QotdData } from "@/components/dashboard/qotd-card";
import type { StudyCalendarData } from "@/components/dashboard/study-calendar-card";
import type { ExamTrack } from "@/lib/questions";
import { dayKey } from "@/lib/format-date";
import { createClient } from "@/lib/supabase/server";

export interface DashboardEngagementBundle {
  qotd: QotdData | null;
  calendar: StudyCalendarData;
  hasRoadmap: boolean;
  roadmapProgressPct: number;
}

export async function getDashboardEngagementBundle(
  userId: string,
  examType: ExamTrack,
): Promise<DashboardEngagementBundle> {
  const supabase = await createClient();
  const [year, month] = dayKey().split("-").map(Number);

  const [{ data: qotdData }, { data: calData }, { data: roadmap }] = await Promise.all([
    supabase.rpc("get_question_of_the_day", { p_exam_type: examType }),
    supabase.rpc("get_study_calendar", {
      p_year: year,
      p_month: month,
      p_exam_type: examType,
    }),
    supabase
      .from("adaptive_study_roadmaps")
      .select("roadmap_json,completed_item_ids")
      .eq("user_id", userId)
      .eq("exam_type", examType)
      .maybeSingle(),
  ]);

  const calendar: StudyCalendarData =
    calData && typeof calData === "object"
      ? (calData as unknown as StudyCalendarData)
      : { today_seconds: 0, month_seconds: 0, active_dates: [], daily_breakdown: [] };

  let hasRoadmap = false;
  let roadmapProgressPct = 0;
  if (roadmap) {
    hasRoadmap = true;
    const raw = roadmap.roadmap_json as { total_tasks?: number } | null;
    const totalTasks = Number(raw?.total_tasks ?? 0);
    const doneCount = roadmap.completed_item_ids?.length ?? 0;
    roadmapProgressPct = totalTasks > 0 ? Math.min(100, Math.round((doneCount / totalTasks) * 100)) : 0;
  }

  return {
    qotd: (qotdData as unknown as QotdData | null) ?? null,
    calendar,
    hasRoadmap,
    roadmapProgressPct,
  };
}
