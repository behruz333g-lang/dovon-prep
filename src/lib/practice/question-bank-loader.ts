import "server-only";
import { getStudentAccess } from "@/lib/access/student-access";
import type { QuestionBankItem } from "@/components/focus/question-bank-builder";
import {
  normalizeSafeQuestion,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";

/** Free accounts practice the free preview set (about 200 questions across all 29 skills). */
export async function loadQuestionBankData(userId: string) {
  const [access, { items, freeIds, bookmarkedIds }] = await Promise.all([
    getStudentAccess(userId),
    loadAllQuestions(userId),
  ]);
  const open = access.has_full_access ? items : items.filter((item) => freeIds.has(item.id));
  return {
    items: open,
    bookmarkedIds,
    lockedCount: items.length - open.length,
  };
}

async function loadAllQuestions(userId: string) {
  const supabase = await createClient();

  const [
    { data: questions },
    { data: answers },
    { data: mocks },
    { data: finished },
    { data: bookmarks },
    { data: mistakes },
  ] = await Promise.all([
    fetchAllRows((from, to) =>
      supabase
        .from("questions")
        .select(`${SAFE_QUESTION_COLUMNS},required_plan`)
        .eq("mock_only", false)
        .is("created_by", null)
        .eq("is_active_in_bank", true)
        .order("id")
        .range(from, to),
    ),
    fetchAllRows((from, to) =>
      supabase
        .from("user_answers")
        .select("question_id,is_correct,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(from, to),
    ),
    supabase
      .from("mock_exams")
      .select("id,rw_m1_ids,rw_m2_easy_ids,rw_m2_hard_ids,math_m1_ids,math_m2_easy_ids,math_m2_hard_ids")
      .eq("is_published", true),
    supabase.from("mock_attempts").select("mock_exam_id").eq("user_id", userId).eq("status", "completed"),
    supabase
      .from("question_bookmarks")
      .select("question_id")
      .eq("user_id", userId)
      .eq("exam_type", "sat"),
    supabase
      .from("mistake_bank")
      .select("question_id")
      .eq("user_id", userId)
      .eq("is_mastered", false),
  ]);

  // Questions of mocks the student has not finished yet: hidden by default as spoilers.
  const finishedMocks = new Set((finished ?? []).map((a) => a.mock_exam_id));
  const mockSet = new Set<string>();
  for (const m of mocks ?? []) {
    if (finishedMocks.has(m.id)) continue;
    for (const id of [
      ...m.rw_m1_ids,
      ...m.rw_m2_easy_ids,
      ...m.rw_m2_hard_ids,
      ...m.math_m1_ids,
      ...m.math_m2_easy_ids,
      ...m.math_m2_hard_ids,
    ]) {
      mockSet.add(id);
    }
  }

  const latestMap = new Map<string, "correct" | "missed">();
  const counts = new Map<string, number>();
  for (const a of answers ?? []) {
    counts.set(a.question_id, (counts.get(a.question_id) ?? 0) + 1);
    if (!latestMap.has(a.question_id)) {
      latestMap.set(a.question_id, a.is_correct ? "correct" : "missed");
    }
  }

  const mistakeSet = new Set((mistakes ?? []).map((m) => m.question_id));

  const items: QuestionBankItem[] = (questions ?? []).map((row) => {
    const q = normalizeSafeQuestion(row);
    return {
      id: q.id,
      source: "sat",
      examType: "sat",
      sectionKey: q.section,
      domain: q.domain,
      skill: q.skill,
      subLabel: q.skill ?? q.domain,
      difficulty: q.difficulty,
      isMath: q.is_math,
      passage: q.passage,
      questionText: q.question_text,
      options: Object.entries(q.options_json).map(([key, label]) => ({ key, label })),
      priorAttempts: counts.get(q.id) ?? 0,
      solvedState: latestMap.get(q.id) ?? "unsolved",
      inMock: mockSet.has(q.id),
      inMistakeBank: mistakeSet.has(q.id),
    };
  });

  return {
    items,
    freeIds: new Set((questions ?? []).filter((q) => q.required_plan === "free").map((q) => q.id)),
    bookmarkedIds: (bookmarks ?? []).map((b) => b.question_id),
  };
}
