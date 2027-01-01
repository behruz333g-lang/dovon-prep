import type { Tables } from "@/types/database";

export type ExamTrack = "sat";

export const EXAM_TRACKS: readonly ExamTrack[] = ["sat"];

export function isExamTrack(value: unknown): value is ExamTrack {
  return typeof value === "string" && (EXAM_TRACKS as readonly string[]).includes(value);
}

/**
 * Column projection required for browser/user-scoped reads of `public.questions`.
 * Answer keys (`correct_option`, `accepted_answers`, `explanation`) are only readable via server RPCs or `createAdminClient()`.
 */
export const SAFE_QUESTION_COLUMNS =
  "id,section,domain,skill,difficulty,passage,question_text,options_json,is_math,question_format" as const;

export type OptionKey = "A" | "B" | "C" | "D";

export type QuestionOptions = Record<OptionKey, string>;

/** "spr" = student-produced response: a typed number, no options. */
export type QuestionFormat = "mcq" | "spr";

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
  question_format: QuestionFormat;
}

export interface FullQuestion extends SafeQuestion {
  /** Null for grid-ins, which use `accepted_answers`. */
  correct_option: OptionKey | null;
  accepted_answers: string[];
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
    | "question_format"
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
    question_format: row.question_format === "spr" ? "spr" : "mcq",
  };
}

export function normalizeFullQuestion(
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
    | "question_format"
    | "correct_option"
    | "accepted_answers"
    | "explanation"
  >,
): FullQuestion {
  const safe = normalizeSafeQuestion(row);
  const opt = row.correct_option;
  return {
    ...safe,
    correct_option: opt === "A" || opt === "B" || opt === "C" || opt === "D" ? opt : null,
    accepted_answers: row.accepted_answers ?? [],
    explanation: row.explanation,
  };
}
