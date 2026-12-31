import type { LessonExam } from "@/lib/lessons/types";

// First match wins, so the narrower patterns come first.
const SAT_RULES: [RegExp, string][] = [
  [/transition/i, "transitions-contrast-and-concession"],
  [/synthesis/i, "rhetorical-synthesis"],
  [/words in context|vocab/i, "words-in-context"],
  [/cross-text|text structure|purpose/i, "cross-text-and-structure"],
  [/quantitative evidence|evidence.*(graph|table|quantitative)/i, "command-of-quantitative-evidence"],
  [/scatter|statistic|probab|percent|ratio|rates?\b|proportion|sample|margin|one-variable data|two-variable data|data (analysis|distribution)|mean|median/i, "statistics-and-probability"],
  [/inference/i, "logical-inferences"],
  [/evidence|central idea|main idea|details/i, "command-of-textual-evidence"],
  [/modifier|parallel/i, "modifiers-and-parallel-structure"],
  [/tense|verb form|mood/i, "verb-tense-aspect-and-mood"],
  [/agreement|pronoun|possessive|form, structure/i, "agreement-pronouns-and-possessives"],
  [/essential|appositive|supplement/i, "commas-and-essential-clauses"],
  [/boundar|semicolon|punctuat|clause/i, "sentence-boundaries"],
  [/exponent/i, "exponentials-and-transformations"],
  [/quadratic|nonlinear|polynomial|equivalent expression|radical|discriminant/i, "quadratics-forms-and-discriminant"],
  [/linear|inequal|system/i, "linear-equations-number-of-solutions"],
  [/geometr|trig|circle|triangle|area|volume|angle/i, "geometry-and-trigonometry"],
  [/desmos/i, "desmos-mastery-handbook"],
  // Whole domains, when the skill name says nothing more specific.
  [/craft and structure/i, "words-in-context"],
  [/information and ideas/i, "command-of-textual-evidence"],
  [/standard english/i, "sentence-boundaries"],
  [/expression of ideas/i, "rhetorical-synthesis"],
  [/problem-solving/i, "statistics-and-probability"],
  [/advanced math/i, "quadratics-forms-and-discriminant"],
  [/algebra/i, "linear-equations-number-of-solutions"],
];

/** Slug of the Orbis lesson that teaches a topic, or null. Pass the most specific text first. */
export function matchLessonSlug(exam: LessonExam, ...topic: (string | null | undefined)[]): string | null {
  for (const text of topic) {
    const hit = text && SAT_RULES.find(([re]) => re.test(text));
    if (hit) return hit[1];
  }
  return null;
}
