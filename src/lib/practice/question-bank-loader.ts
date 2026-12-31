import "server-only";
import { getStudentAccess } from "@/lib/access/student-access";
import type { QuestionBankItem } from "@/components/focus/question-bank-builder";
import {
  normalizeSafeExamQuestion,
  normalizeSafeQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
  type ExamTrack,
} from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
import { createClient } from "@/lib/supabase/server";

/** Free accounts get this many questions per skill as a preview of the bank. */
const FREE_QUESTIONS_PER_SKILL = 5;

function limitToPreview(items: QuestionBankItem[]): QuestionBankItem[] {
  const perSkill = new Map<string, number>();
  return items.filter((item) => {
    const key = `${item.sectionKey}|${item.domain}|${item.subLabel}`;
    const used = perSkill.get(key) ?? 0;
    perSkill.set(key, used + 1);
    return used < FREE_QUESTIONS_PER_SKILL;
  });
}

export async function loadQuestionBankData(userId: string, examType: ExamTrack) {
  const [access, { items, bookmarkedIds }] = await Promise.all([
    getStudentAccess(userId),
    loadAllQuestions(userId, examType),
  ]);
  return {
    items: access.has_full_access ? items : limitToPreview(items),
    bookmarkedIds,
    lockedCount: access.has_full_access ? 0 : items.length - limitToPreview(items).length,
  };
}

async function loadAllQuestions(userId: string, examType: ExamTrack) {
  const supabase = await createClient();

  if (examType === "sat") {
    const [
      { data: questions },
      { data: answers },
      { data: mocks },
      { data: bookmarks },
      { data: mistakes },
    ] = await Promise.all([
      fetchAllRows((from, to) =>
        supabase.from("questions").select(SAFE_QUESTION_COLUMNS).eq("mock_only", false).order("id").range(from, to),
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
        .select("rw_m1_ids,rw_m2_easy_ids,rw_m2_hard_ids,math_m1_ids,math_m2_easy_ids,math_m2_hard_ids")
        .eq("is_published", true),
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

    const mockSet = new Set<string>();
    for (const m of mocks ?? []) {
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
      bookmarkedIds: (bookmarks ?? []).map((b) => b.question_id),
    };
  }

  const [{ data: eqs }, { data: answers }, { data: mocks }, { data: bookmarks }] =
    await Promise.all([
      fetchAllRows((from, to) =>
        supabase
          .from("exam_questions")
          .select(SAFE_EXAM_QUESTION_COLUMNS)
          .eq("exam_type", examType)
          .eq("mock_only", false)
          .order("id")
          .range(from, to),
      ),
      fetchAllRows((from, to) =>
        supabase
          .from("exam_user_answers")
          .select("exam_question_id,is_correct,created_at")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .order("id")
          .range(from, to),
      ),
      supabase
        .from("multi_exam_mocks")
        .select("listening_question_ids,reading_question_ids")
        .eq("exam_type", examType),
      supabase
        .from("question_bookmarks")
        .select("question_id")
        .eq("user_id", userId)
        .eq("exam_type", examType),
    ]);

  const mockSet = new Set<string>();
  for (const m of mocks ?? []) {
    for (const id of [...m.listening_question_ids, ...m.reading_question_ids]) {
      mockSet.add(id);
    }
  }

  const latestMap = new Map<string, "correct" | "missed">();
  const counts = new Map<string, number>();
  for (const a of answers ?? []) {
    counts.set(a.exam_question_id, (counts.get(a.exam_question_id) ?? 0) + 1);
    if (!latestMap.has(a.exam_question_id)) {
      latestMap.set(a.exam_question_id, a.is_correct ? "correct" : "missed");
    }
  }

  const items: QuestionBankItem[] = (eqs ?? []).map((row) => {
    const q = normalizeSafeExamQuestion(row);
    const opts = q.options_json
      ? Object.entries(q.options_json).map(([key, label]) => ({ key, label }))
      : [];
    const solved = latestMap.get(q.id) ?? "unsolved";
    return {
      id: q.id,
      source: "exam",
      examType,
      sectionKey: q.skill,
      domain: `${q.skill === "listening" ? "Listening" : "Reading"} Part ${q.part_number}`,
      skill: q.question_type.toUpperCase(),
      subLabel: q.question_type.replace("_", " ").toUpperCase(),
      difficulty: q.difficulty,
      isListening: q.skill === "listening",
      partNumber: q.part_number,
      questionType: q.question_type,
      passage: q.passage_or_transcript,
      audioUrl: q.audio_url,
      questionText: q.question_text,
      options: opts,
      visualMap: q.visual_map_json,
      priorAttempts: counts.get(q.id) ?? 0,
      solvedState: solved,
      inMock: mockSet.has(q.id),
      inMistakeBank: solved === "missed",
    };
  });

  return {
    items,
    bookmarkedIds: (bookmarks ?? []).map((b) => b.question_id),
  };
}
