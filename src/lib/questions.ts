import type { Tables } from "@/types/database";

/**
 * Column projection required for browser/user-scoped reads of `public.questions`.
 * Answer keys (`correct_option`, `explanation`) are only readable via `createAdminClient()`.
 */
export const SAFE_QUESTION_COLUMNS =
  "id,section,domain,skill,difficulty,passage,question_text,options_json,is_math" as const;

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
