import type { Tables } from "@/types/database";

export type ExamTrack = "sat" | "ielts" | "multilevel";

export const ACTIVE_EXAM_COOKIE = "dovon_active_exam";

export const EXAM_TRACKS: readonly ExamTrack[] = ["sat", "ielts", "multilevel"];

export function isExamTrack(value: unknown): value is ExamTrack {
  return typeof value === "string" && (EXAM_TRACKS as readonly string[]).includes(value);
}

export function getExamHomeRoute(exam: ExamTrack | string | null | undefined): string {
  if (exam === "ielts") return "/ielts/dashboard";
  if (exam === "multilevel") return "/multilevel/dashboard";
  return "/dashboard";
}

export function getExamLabel(exam: ExamTrack | string | null | undefined): string {
  if (exam === "ielts") return "IELTS";
  if (exam === "multilevel") return "Multilevel";
  return "SAT";
}

/**
 * Column projection required for browser/user-scoped reads of `public.questions`.
 * Answer keys (`correct_option`, `explanation`) are only readable via server RPCs or `createAdminClient()`.
 */
export const SAFE_QUESTION_COLUMNS =
  "id,section,domain,skill,difficulty,passage,question_text,options_json,is_math" as const;

/**
 * Column projection required for browser/user-scoped reads of `public.exam_questions` (IELTS / Multilevel).
 * Answer keys (`correct_answer`, `explanation`) are hidden from direct SELECTs.
 */
export const SAFE_EXAM_QUESTION_COLUMNS =
  "id,exam_type,skill,part_number,question_type,passage_or_transcript,audio_url,question_text,options_json,difficulty,visual_map_json,passage_group_id,passage_title,created_by,created_at" as const;

export type OptionKey = "A" | "B" | "C" | "D";

export type QuestionOptions = Record<OptionKey, string>;

export interface SafeQuestion {
  id: string;
  section: "reading_writing" | "math";
  domain: string;
  skill: string | null;
  difficulty: "easy" | "medium" | "hard";
  passage: string | null;
  question_text: string;
  options_json: QuestionOptions;
  is_math: boolean;
}

export interface FullQuestion extends SafeQuestion {
  correct_option: OptionKey;
  explanation: string;
}

export interface VisualMapData {
  title: string;
  entrance: string;
  landmarks: string[];
  zones: { label: string; position: string; hint?: string }[];
}

export interface SafeExamQuestion {
  id: string;
  exam_type: "ielts" | "multilevel";
  skill: "listening" | "reading";
  part_number: number;
  question_type: "mcq" | "tfng" | "tfni" | "gap_fill" | "matching";
  passage_or_transcript: string;
  audio_url: string | null;
  question_text: string;
  options_json: Record<string, string> | null;
  difficulty: "easy" | "medium" | "hard";
  visual_map_json: VisualMapData | null;
  passage_group_id?: string | null;
  passage_title?: string | null;
}

export interface FullExamQuestion extends SafeExamQuestion {
  correct_answer: string;
  explanation: string;
}

export function normalizeSafeQuestion(
  row: Pick<
    Tables<"questions">,
    | "id"
    | "section"
    | "domain"
    | "skill"
    | "difficulty"
    | "passage"
    | "question_text"
    | "options_json"
    | "is_math"
  >,
): SafeQuestion {
  const rawOpts = row.options_json as Record<string, unknown>;
  const options: QuestionOptions = {
    A: typeof rawOpts.A === "string" ? rawOpts.A : "",
    B: typeof rawOpts.B === "string" ? rawOpts.B : "",
    C: typeof rawOpts.C === "string" ? rawOpts.C : "",
    D: typeof rawOpts.D === "string" ? rawOpts.D : "",
  };
  return {
    id: row.id,
    section: row.section === "math" ? "math" : "reading_writing",
    domain: row.domain,
    skill: row.skill,
    difficulty:
      row.difficulty === "easy" || row.difficulty === "hard"
        ? row.difficulty
        : "medium",
    passage: row.passage,
    question_text: row.question_text,
    options_json: options,
    is_math: row.is_math,
  };
}

export function normalizeFullQuestion(row: Tables<"questions">): FullQuestion {
  const safe = normalizeSafeQuestion(row);
  const opt = row.correct_option;
  const correct: OptionKey =
    opt === "A" || opt === "B" || opt === "C" || opt === "D" ? opt : "A";
  return {
    ...safe,
    correct_option: correct,
    explanation: row.explanation,
  };
}

export function normalizeSafeExamQuestion(
  row: Pick<
    Tables<"exam_questions">,
    | "id"
    | "exam_type"
    | "skill"
    | "part_number"
    | "question_type"
    | "passage_or_transcript"
    | "audio_url"
    | "question_text"
    | "options_json"
    | "difficulty"
    | "visual_map_json"
    | "passage_group_id"
    | "passage_title"
  >,
): SafeExamQuestion {
  const optsRaw = row.options_json;
  let options: Record<string, string> | null = null;
  if (Array.isArray(optsRaw)) {
    const out: Record<string, string> = {};
    for (const v of optsRaw) {
      if (typeof v === "string" && v.trim()) out[v] = v;
    }
    options = Object.keys(out).length > 0 ? out : null;
  } else if (optsRaw && typeof optsRaw === "object") {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(optsRaw as Record<string, unknown>)) {
      if (typeof v === "string") out[k] = v;
    }
    options = Object.keys(out).length > 0 ? out : null;
  }

  const rawMap = row.visual_map_json as VisualMapData | null;
  const visualMap =
    rawMap && typeof rawMap === "object" && Array.isArray(rawMap.zones) ? rawMap : null;

  return {
    id: row.id,
    exam_type: row.exam_type === "multilevel" ? "multilevel" : "ielts",
    skill: row.skill === "listening" ? "listening" : "reading",
    part_number: row.part_number,
    question_type:
      row.question_type === "tfng" ||
      row.question_type === "tfni" ||
      row.question_type === "gap_fill" ||
      row.question_type === "matching"
        ? row.question_type
        : "mcq",
    passage_or_transcript: row.passage_or_transcript,
    audio_url: row.audio_url,
    question_text: row.question_text,
    options_json: options,
    difficulty:
      row.difficulty === "easy" || row.difficulty === "hard"
        ? row.difficulty
        : "medium",
    visual_map_json: visualMap,
    passage_group_id: row.passage_group_id,
    passage_title: row.passage_title,
  };
}

export function normalizeFullExamQuestion(row: Tables<"exam_questions">): FullExamQuestion {
  const safe = normalizeSafeExamQuestion(row);
  return {
    ...safe,
    correct_answer: row.correct_answer,
    explanation: row.explanation,
  };
}
