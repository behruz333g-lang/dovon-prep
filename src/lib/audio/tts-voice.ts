/**
 * Picks the highest-quality natural English voice available in the browser.
 */
export function selectPreferredEnglishVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const preferredPatterns = [
    /google uk english/i,
    /google us english/i,
    /microsoft .*natural/i,
    /microsoft (aria|ryan|libby|sonia|jenny|guy)/i,
    /samantha|daniel|karen|moira|serena/i,
  ];

  for (const pattern of preferredPatterns) {
    const match = voices.find(
      (v) => v.lang.toLowerCase().startsWith("en") && pattern.test(v.name),
    );
    if (match) return match;
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === "en-gb") ??
    voices.find((v) => v.lang.toLowerCase() === "en-us") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
    null
  );
}

/**
 * Extracts key clue tokens from answer + explanation to highlight evidence
 * sentences inside a Listening transcript after submission.
 */
export function highlightTranscriptClues(
  transcript: string,
  correctAnswer: string,
  explanation: string,
): { text: string; isClue: boolean }[] {
  const stopWords = new Set([
    "about", "after", "because", "before", "between", "could", "during", "first",
    "found", "their", "there", "these", "those", "which", "where", "while",
    "would", "should", "correct", "answer", "option", "choice", "speaker",
    "states", "mentions", "explains", "passage", "transcript", "question",
  ]);

  const tokens = Array.from(
    new Set(
      `${correctAnswer} ${explanation}`
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => (w.length >= 4 || /^\d+$/.test(w)) && !stopWords.has(w)),
    ),
  );

  const sentences = transcript.split(/(?<=[.!?\n])\s+/);
  return sentences.map((sentence) => {
    const lower = sentence.toLowerCase();
    const hits = tokens.filter((tok) => lower.includes(tok));
    const exactAnsHit =
      correctAnswer.trim().length > 1 &&
      lower.includes(correctAnswer.trim().toLowerCase());
    return {
      text: sentence,
      isClue: exactAnsHit || hits.length >= 2,
    };
  });
}
