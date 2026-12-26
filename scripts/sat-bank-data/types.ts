export type SatSection = "reading_writing" | "math";
export type SatDifficulty = "easy" | "medium" | "hard";
export type SatOptionKey = "A" | "B" | "C" | "D";

export type SatRwDomain =
  | "Craft and Structure"
  | "Information and Ideas"
  | "Standard English Conventions"
  | "Expression of Ideas";

export type SatMathDomain =
  | "Algebra"
  | "Advanced Math"
  | "Problem-Solving and Data Analysis"
  | "Geometry and Trigonometry";

export interface SatSeedQuestion {
  section: SatSection;
  domain: SatRwDomain | SatMathDomain;
  skill: string;
  difficulty: SatDifficulty;
  passage: string | null;
  question_text: string;
  options: Record<SatOptionKey, string>;
  correct_option: SatOptionKey;
  explanation: string;
}
