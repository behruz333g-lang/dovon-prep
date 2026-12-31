export const WHY_LABEL = "Ask Orbis AI Why";

/** Opening question of the tutor drawer on an answered question. */
export function whyPrompt(answer: string | null | undefined, isCorrect: boolean): string {
  if (!answer?.trim()) {
    return "I left this blank. Which exact words or steps lead to the right answer?";
  }
  return isCorrect
    ? `I answered "${answer}" and it was right. Which exact words or steps prove it, and what trap did the other choices set?`
    : `I answered "${answer}" and it was wrong. Why did that look right, and which exact words or steps prove the correct answer?`;
}
