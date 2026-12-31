export interface ChipContext {
  examType: "sat";
  isMath: boolean;
  /** Letters of the wrong options; empty while the question is unanswered. */
  wrongOptions: string[];
  submitted: string | null;
  isCorrect: boolean | null;
  hasQuestion: boolean;
  socratic: boolean;
}

/** 2-3 next steps shown under an answer. Clicking one sends its text. */
export function followUpChips(ctx: ChipContext): string[] {
  if (!ctx.hasQuestion) {
    if (ctx.isMath) return ["Show Desmos shortcut", "Give me a harder similar question"];
    return ["Quiz me on this", "Give me a harder example", "What should I study next?"];
  }
  if (ctx.socratic) {
    return ["Give me one more hint", "Check my reasoning so far", "Show the full solution"];
  }
  const chips: string[] = [];
  if (ctx.isMath) chips.push("Show Desmos shortcut");
  // The student's own wrong choice is the most useful trap to explain.
  const own = ctx.isCorrect === false ? ctx.submitted : null;
  if (own && ctx.wrongOptions.includes(own)) {
    chips.push(own.length === 1 ? `Explain why Option ${own} is a trap` : `Explain why ${own} is a trap`);
  } else if (ctx.wrongOptions.length > 0) {
    chips.push("Explain why other options are traps");
  } else if (!ctx.isMath) {
    chips.push("Show me the exact evidence");
  }
  chips.push("Give me a harder similar question");
  return chips.slice(0, 3);
}
