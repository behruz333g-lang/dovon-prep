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

const ROLE_LABEL =
  /^(speaker|student|man|woman|male|female|narrator|announcer|examiner|candidate|tutor|lecturer|professor|receptionist|caller|customer|agent|advisor|assistant|staff|guide|interviewer|presenter)\b(\s+([A-Z]|\d+))?(\s*\(.*\))?$/i;
const LINE_LABEL = /^\s*\[?([A-Z][A-Za-z0-9 .'’-]{0,28}(?:\s*\([^)]*\))?)\]?\s*:\s+/;
const STAGE_DIRECTION =
  /\[[^\]]*\]|\((?:laugh|sigh|pause|cough|chuckle|phone|door|music|background|inaudible|clears)[^)]*\)/gi;

/** Removes "Speaker A:", "Tutor:", names used as labels and stage directions, so they are never read aloud. */
export function stripSpeakerLabels(text: string): string {
  const lines = text.split("\n").filter((line) => line.trim());
  const labels = lines.map((line) => LINE_LABEL.exec(line)?.[1].trim() ?? null);
  return lines
    .map((line, i) => {
      const label = labels[i];
      const isLabel =
        label !== null &&
        (i === 0 || ROLE_LABEL.test(label) || labels.indexOf(label) !== labels.lastIndexOf(label));
      return (isLabel ? line.replace(LINE_LABEL, "") : line).replace(STAGE_DIRECTION, " ").trim();
    })
    .filter(Boolean)
    .join("\n");
}

/** Browser voice, used only where no recording exists. Returns false when the browser has none. */
export function speakEnglish(
  text: string,
  options: { rate?: number; volume?: number; onEnd?: () => void } = {},
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(stripSpeakerLabels(text));
  const voice = selectPreferredEnglishVoice(window.speechSynthesis.getVoices());
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang ?? "en-GB";
  utter.rate = options.rate ?? 1;
  utter.volume = options.volume ?? 1;
  utter.onend = () => options.onEnd?.();
  window.speechSynthesis.speak(utter);
  return true;
}
