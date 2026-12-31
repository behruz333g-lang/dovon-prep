export interface ChipContext {
  examType: "sat" | "ielts";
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
    return ctx.examType === "sat"
      ? ["Quiz me on this", "Give me a harder example", "What should I study next?"]
      : ["Quiz me on this", "Show a Band 8.5 example", "What should I study next?"];
  }
  if (ctx.socratic) {
    return ["Give me one more hint", "Check my reasoning so far", "Show the full solution"];
  }
  const chips: string[] = [];
  if (ctx.isMath) chips.push("Show Desmos shortcut");
  // The student's own wrong choice is the most useful trap to explain.
  const own = ctx.isCorrect === false && ctx.submitted && ctx.wrongOptions.includes(ctx.submitted);
  const trap = own ? ctx.submitted : ctx.wrongOptions[0];
  if (trap) {
    chips.push(
      trap.length === 1 ? `Explain why Option ${trap} is a trap` : `Explain why ${trap} is a trap`,
    );
  } else if (!ctx.isMath) {
    chips.push("Show me the exact evidence");
  }
  chips.push("Give me a harder similar question");
  return chips.slice(0, 3);
}
