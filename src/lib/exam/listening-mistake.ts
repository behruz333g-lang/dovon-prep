export interface MistakeInput {
  submitted: string;
  correct: string;
  accepted?: string[];
  questionType: string;
  questionText: string;
  /** Text of the option the student chose, when there are options. */
  submittedLabel?: string | null;
  transcript: string;
  evidence: string | null;
  /** Trap the question was written around. */
  trap: string | null;
}

export interface ListeningMistake {
  name: "Self-Correction Distractor" | "Lost Place" | "Spelling Slip" | "Word-Limit Slip";
  advice: string;
}

const flat = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}']+/gu, " ").trim();
const words = (s: string) => flat(s).split(" ").filter(Boolean);

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

function wordLimit(text: string): number | null {
  const found = /(?:no more than|write)?\s*\b(one|two|three)\b\s+words?\b(\s+(?:and\/or|and|or)\s+a\s+number)?/i.exec(text);
  if (!found) return null;
  return { one: 1, two: 2, three: 3 }[found[1].toLowerCase() as "one" | "two" | "three"] + (found[2] ? 1 : 0);
}

/** Names the most likely reason a Listening answer was wrong. Rules only, no AI. */
export function classifyListeningMistake(q: MistakeInput): ListeningMistake {
  const lost: ListeningMistake = {
    name: "Lost Place",
    advice: "Read the next two questions ahead and move on at each signpost word (now, next, finally).",
  };
  const given = flat(q.submitted);
  if (!given) return lost;

  if (q.questionType === "gap_fill") {
    const targets = [q.correct, ...(q.accepted ?? [])].map(flat).filter(Boolean);
    const limit = wordLimit(q.questionText);
    const overLimit = limit !== null && words(q.submitted).length > limit;
    if (overLimit || targets.some((t) => given !== t && ` ${given} `.includes(` ${t} `))) {
      return {
        name: "Word-Limit Slip",
        advice: "You heard the right words but wrote too many. Copy only the words that fill the gap.",
      };
    }
    const typo = targets.some(
      // A different number is a different answer, not a typo.
      (t) => t.length >= 4 && !/\d/.test(t + given) && distance(given, t) <= (t.length >= 6 ? 2 : 1),
    );
    if (typo) {
      return {
        name: "Spelling Slip",
        advice: "You heard the right word. IELTS gives no mark for a misspelling, so check endings and plurals.",
      };
    }
  }

  // The recording really says the wrong answer, then moves away from it.
  const said = flat(q.submittedLabel || q.submitted);
  const heard = said.length > 1 && ` ${flat(q.transcript)} `.includes(` ${said} `);
  if (heard || /self-correct|distractor/i.test(q.trap ?? "")) {
    return {
      name: "Self-Correction Distractor",
      advice: "The speaker mentions this option and then changes it. Wait for but, actually or no before you write.",
    };
  }
  return lost;
}
