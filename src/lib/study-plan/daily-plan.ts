import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { ExamTrack } from "@/lib/questions";
import type { Json } from "@/types/database";

export interface DailyStudyTask {
  id: string;
  titleEn: string;
  titleUz: string;
  href: string;
  completed: boolean;
}

export interface DailyStudyPlanRecord {
  id: string;
  examType: ExamTrack;
  planDate: string;
  tasks: DailyStudyTask[];
  completedCount: number;
  totalCount: number;
  bonusXpClaimed: boolean;
}

export interface WeaknessTopic {
  section: string;
  domain: string;
  skill: string;
  bank_count: number;
  total_attempts: number;
  correct_count: number;
  accuracy_pct: number | null;
}

export interface WeaknessProfilePayload {
  exam_type: ExamTrack;
  topics: WeaknessTopic[];
  weakest_topics: WeaknessTopic[];
  recommended_question_ids: string[];
}

export function getTashkentDateString(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function parseDailyTasks(raw: Json | null | undefined): DailyStudyTask[] {
  if (!Array.isArray(raw)) return [];
  const tasks: DailyStudyTask[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    if (
      typeof rec.id === "string" &&
      typeof rec.titleEn === "string" &&
      typeof rec.titleUz === "string" &&
      typeof rec.href === "string"
    ) {
      tasks.push({
        id: rec.id,
        titleEn: rec.titleEn,
        titleUz: rec.titleUz,
        href: rec.href,
        completed: Boolean(rec.completed),
      });
    }
  }
  return tasks;
}

export async function fetchWeaknessProfile(
  examType: ExamTrack,
  userId?: string,
): Promise<WeaknessProfilePayload> {
  const supabase = await createClient();
  const { data } = await supabase.rpc("get_student_weakness_profile", {
    p_exam_type: examType,
    ...(userId ? { p_user_id: userId } : {}),
  });

  if (!data || typeof data !== "object") {
    return {
      exam_type: examType,
      topics: [],
      weakest_topics: [],
      recommended_question_ids: [],
    };
  }

  const obj = data as Record<string, unknown>;
  return {
    exam_type: examType,
    topics: Array.isArray(obj.topics) ? (obj.topics as WeaknessTopic[]) : [],
    weakest_topics: Array.isArray(obj.weakest_topics)
      ? (obj.weakest_topics as WeaknessTopic[])
      : [],
    recommended_question_ids: Array.isArray(obj.recommended_question_ids)
      ? (obj.recommended_question_ids.filter(
          (id): id is string => typeof id === "string",
        ))
      : [],
  };
}

export async function ensureTodayStudyPlan(
  userId: string,
  examType: ExamTrack,
  daysUntilExam: number | null,
): Promise<DailyStudyPlanRecord> {
  const supabase = await createClient();
  const today = getTashkentDateString();

  const { data: existing } = await supabase
    .from("daily_study_plans")
    .select("*")
    .eq("user_id", userId)
    .eq("exam_type", examType)
    .eq("plan_date", today)
    .maybeSingle();

  if (existing) {
    const tasks = parseDailyTasks(existing.tasks_json);
    return {
      id: existing.id,
      examType,
      planDate: existing.plan_date,
      tasks,
      completedCount: existing.completed_count,
      totalCount: existing.total_count,
      bonusXpClaimed: existing.bonus_xp_claimed,
    };
  }

  const weakness = await fetchWeaknessProfile(examType, userId);
  const topWeak = weakness.weakest_topics[0];
  const focusLabel = topWeak ? `${topWeak.domain} (${topWeak.skill})` : examType.toUpperCase();
  const urgentSprint = daysUntilExam !== null && daysUntilExam <= 14;

  const tasks: DailyStudyTask[] =
    examType === "sat"
      ? [
          {
            id: "weakness-drill",
            titleEn: urgentSprint
              ? `Sprint Drill: Solve 10–15 questions in ${focusLabel}`
              : `Complete 10 Weakness Drill questions in ${focusLabel}`,
            titleUz: urgentSprint
              ? `Sprint Drill: Solve 10–15 questions in ${focusLabel}`
              : `Complete 10 Weakness Drill questions in ${focusLabel}`,
            href: "/practice/weakness-drill",
            completed: false,
          },
          {
            id: "vocab-flashcards",
            titleEn: "Review 15 High-Frequency / Rare SAT flashcards",
            titleUz: "Review 15 High-Frequency / Rare SAT flashcards",
            href: "/saved-words",
            completed: false,
          },
          {
            id: "mistake-retry",
            titleEn: "Retry 5 questions in your Mistake Bank",
            titleUz: "Retry 5 questions in your Mistake Bank",
            href: "/mistake-bank",
            completed: false,
          },
          {
            id: "cheat-sheet",
            titleEn: "Master 1 Desmos Hack or Golden Grammar Rule",
            titleUz: "Master 1 Desmos Hack or Golden Grammar Rule",
            href: "/cheat-sheets",
            completed: false,
          },
        ]
      : [
          {
            id: "weakness-drill",
            titleEn: `Complete 10 Weakness Drill items in ${focusLabel}`,
            titleUz: `Complete 10 Weakness Drill items in ${focusLabel}`,
            href: "/practice/weakness-drill",
            completed: false,
          },
          {
            id: "vocab-flashcards",
            titleEn: "Review 15 Band 7–9 Academic Vocabulary words",
            titleUz: "Review 15 Band 7–9 Academic Vocabulary words",
            href: "/ielts/vocabulary",
            completed: false,
          },
          {
            id: "ai-writing",
            titleEn: "Complete 1 AI-evaluated IELTS Writing or Speaking task",
            titleUz: "Complete 1 AI-evaluated IELTS Writing or Speaking task",
            href: "/ielts/writing",
            completed: false,
          },
          {
            id: "cheat-sheet",
            titleEn: "Study 1 IELTS Writing & Speaking Template",
            titleUz: "Study 1 IELTS Writing & Speaking Template",
            href: "/cheat-sheets",
            completed: false,
          },
        ];

  const { data: inserted } = await supabase
    .from("daily_study_plans")
    .upsert(
      {
        user_id: userId,
        exam_type: examType,
        plan_date: today,
        tasks_json: tasks as unknown as NonNullable<Json>,
        completed_count: 0,
        total_count: tasks.length,
      },
      { onConflict: "user_id,exam_type,plan_date", ignoreDuplicates: true },
    )
    .select("*")
    .maybeSingle();

  if (inserted) {
    return {
      id: inserted.id,
      examType,
      planDate: inserted.plan_date,
      tasks: parseDailyTasks(inserted.tasks_json),
      completedCount: inserted.completed_count,
      totalCount: inserted.total_count,
      bonusXpClaimed: inserted.bonus_xp_claimed,
    };
  }

  return {
    id: `plan-${today}`,
    examType,
    planDate: today,
    tasks,
    completedCount: 0,
    totalCount: tasks.length,
    bonusXpClaimed: false,
  };
}
