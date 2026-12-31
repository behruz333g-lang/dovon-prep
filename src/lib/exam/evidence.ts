/** Position of a quote in a text, ignoring case, spacing and curly quotes. */
export function findQuote(text: string, quote: string | null): [number, number] | null {
  const words = (quote ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;
  const pattern = words
    .map((w) =>
      w
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/['’‘]/g, "['’‘]")
        .replace(/["“”]/g, '["“”]')
        .replace(/[-–—]/g, "[-–—]"),
    )
    .join("\\s+");
  const found = new RegExp(pattern, "i").exec(text);
  return found ? [found.index, found.index + found[0].length] : null;
}

/**
 * Many questions have no stored evidence, but their explanation quotes the text.
 * Returns the longest quote that really appears in the text, or null: a quote that
 * cannot be found is never shown as evidence.
 */
export function evidenceFromExplanation(explanation: string, text: string): string | null {
  const quotes = [
    ...explanation.matchAll(/(?<![\p{L}\d])['‘"“](.+?)['’"”](?![\p{L}\d])/gu),
  ].map((m) => m[1].trim().replace(/[.,;:…]+$/, ""));
  let best: string | null = null;
  for (const quote of quotes) {
    if (quote.split(/\s+/).length < 3 || quote.length <= (best?.length ?? 0)) continue;
    const at = findQuote(text, quote);
    if (at) best = text.slice(at[0], at[1]);
  }
  return best;
}

/** The paragraph an explanation points to ("Paragraph C states..."), without its label. */
export function namedParagraph(explanation: string, passage: string): string | null {
  const letter = /\bParagraph ([A-Z])\b/.exec(explanation)?.[1];
  if (!letter) return null;
  const body = new RegExp(
    `(?:^|\\n)\\s*Paragraph ${letter}\\s*\\n([\\s\\S]*?)(?=\\n\\s*Paragraph [A-Z]\\s*\\n|$)`,
  ).exec(passage);
  return body?.[1].trim() || null;
}
