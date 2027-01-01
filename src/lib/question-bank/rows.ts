import type { FocusQuestion } from "@/components/focus/focus-question-solver";
import type { BankItem } from "@/lib/question-bank/data";

/** One line of the bank list. `question` is absent when the row is locked for the viewer. */
export interface BankRow {
  id: string;
  domain: string;
  skill: string | null;
  difficulty: string;
  format: "mcq" | "spr";
  status: "unsolved" | "correct" | "missed";
  inMock: boolean;
  inBook: boolean;
  pool: string;
  free: boolean;
  locked: boolean;
  preview: string;
  question: FocusQuestion | null;
}

function plain(text: string): string {
  return text
    .replace(/\$\$?([^$]*)\$\$?/g, "$1")
    .replace(/\\(frac|dfrac)\{([^}]*)\}\{([^}]*)\}/g, "$2/$3")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[{}*_#>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function toFocusQuestion(item: BankItem): FocusQuestion | null {
  if (item.locked || item.question_text === undefined) return null;
  const options =
    item.format === "spr"
      ? []
      : (["A", "B", "C", "D"] as const).flatMap((key) => {
          const label = item.options_json?.[key];
          return typeof label === "string" && label.trim() ? [{ key, label }] : [];
        });
  return {
    id: item.id,
    source: "sat",
    examType: "sat",
    domain: item.domain,
    skill: item.skill,
    difficulty: item.difficulty === "easy" || item.difficulty === "medium" ? item.difficulty : "hard",
    isMath: item.is_math ?? item.section === "math",
    passage: item.passage ?? null,
    questionText: item.question_text,
    options,
    lastAttemptCorrect: item.status === "unsolved" ? null : item.status === "correct",
  };
}

export function toBankRow(item: BankItem): BankRow {
  const question = toFocusQuestion(item);
  const source = question ? `${question.questionText} ${question.passage ?? ""}` : "";
  return {
    id: item.id,
    domain: item.domain,
    skill: item.skill,
    difficulty: item.difficulty ?? "medium",
    format: item.format === "spr" ? "spr" : "mcq",
    status: item.status,
    inMock: item.in_mock,
    inBook: item.in_book,
    pool: item.pool,
    free: item.free,
    locked: item.locked,
    preview: plain(source).slice(0, 220),
    question,
  };
}
