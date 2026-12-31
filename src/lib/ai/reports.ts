import { z } from "zod";
import { calculateIeltsOverallBand } from "@/lib/scoring/ielts-scoring";

// What the models must return (…Answer) and what we store and show (…Report).
// Reports saved before Orbis AI (migration 032) have only the older fields, so
// every newer field is optional on the stored type.

const band = z.number().min(1).max(9);
const toHalf = (value: number) => Math.min(9, Math.max(1, Math.round(value * 2) / 2));

export const normalizeText = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}']+/gu, " ").trim();

/** True when the model really quoted the student instead of inventing a sentence. */
export function isQuoteFrom(quote: string, source: string): boolean {
  const q = normalizeText(quote);
  return q.length > 0 && ` ${normalizeText(source)} `.includes(` ${q} `);
}

export const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

const countSentences = (text: string) =>
  text.split(/[.!?]+(?:\s|$)/).filter((s) => countWords(s) >= 3).length;

// Writing ---------------------------------------------------------------------

const criterion = z.object({
  band,
  justification: z.string().min(1).describe("Why this band, citing the essay"),
});

const inlineRewrite = z.object({
  original: z.string().min(1).describe("Copied character for character from the essay"),
  upgrade: z.string().min(1).describe("Band 8.5 version with the same meaning"),
  rule: z.string().min(1).describe("The exact grammar, lexical or cohesion rule"),
  type: z.enum(["grammar", "lexical", "cohesion"]),
});

const vocabularyUpgrade = z.object({
  basic: z.string().min(1).describe("Word or phrase the student used"),
  upgrade: z.string().min(1),
  example: z.string().min(1).describe("Short example sentence on the essay topic"),
});

export const writingAnswerSchema = z.object({
  task_achievement: criterion,
  coherence_cohesion: criterion,
  lexical_resource: criterion,
  grammatical_range: criterion,
  next_band_action: z.string().min(1).describe("One concrete action worth +1.0 band"),
  missing_overview: z.boolean().describe("Task 1 only: no overview of the main trends"),
  unaddressed_parts: z.array(z.string()).describe("Parts of the prompt the essay ignores"),
  strengths: z.array(z.string()).min(1),
  inline_rewrites: z.array(inlineRewrite),
  vocabulary_bank: z.array(vocabularyUpgrade).min(1),
  weakest_paragraph: z.object({
    rewrite: z.string().min(1).describe("Band 8.5 rewrite that keeps the student's thesis"),
    why: z.string().min(1).describe("What changed and why it scores higher"),
  }),
});
export type WritingAnswer = z.infer<typeof writingAnswerSchema>;

export interface AiWritingFeedback {
  /** The strong model was busy, so the fast one graded this. Shown to the student. */
  fast_model?: boolean;
  exam_type: "ielts";
  overall_band: number;
  criteria: {
    task_achievement: number;
    coherence_cohesion: number;
    lexical_resource: number;
    grammatical_range: number;
  };
  strengths: string[];
  improved_paragraph: string;
  /** "anthropic" and "rubric" exist only on old results. */
  evaluator_mode: "gemini" | "anthropic" | "rubric";
  weaknesses?: string[];
  grammar_corrections?: { original: string; corrected: string; explanation: string }[];
  justifications?: Record<keyof AiWritingFeedback["criteria"], string>;
  next_band_action?: string;
  compliance?: {
    word_count: number;
    min_words: number;
    under_length: boolean;
    missing_overview: boolean;
    unaddressed_parts: string[];
  };
  inline_rewrites?: z.infer<typeof inlineRewrite>[];
  vocabulary_bank?: z.infer<typeof vocabularyUpgrade>[];
  paragraph_note?: string;
}

const realRewrites = (answer: WritingAnswer, essay: string) =>
  answer.inline_rewrites.filter(
    (r) =>
      isQuoteFrom(r.original, essay) && normalizeText(r.original) !== normalizeText(r.upgrade),
  );

/** First try: at least 5 real quotes (fewer only in a shorter essay). Retry: at least 1. */
export function isUsableWritingAnswer(answer: WritingAnswer, essay: string, lenient: boolean) {
  const wanted = lenient ? 1 : Math.min(5, countSentences(essay));
  return realRewrites(answer, essay).length >= wanted;
}

export function buildWritingReport(
  answer: WritingAnswer,
  essay: string,
  task: { isTask1: boolean; minWords: number },
): AiWritingFeedback {
  const criteria = {
    task_achievement: toHalf(answer.task_achievement.band),
    coherence_cohesion: toHalf(answer.coherence_cohesion.band),
    lexical_resource: toHalf(answer.lexical_resource.band),
    grammatical_range: toHalf(answer.grammatical_range.band),
  };
  const wordCount = countWords(essay);
  return {
    exam_type: "ielts",
    overall_band: calculateIeltsOverallBand(Object.values(criteria)),
    criteria,
    justifications: {
      task_achievement: answer.task_achievement.justification,
      coherence_cohesion: answer.coherence_cohesion.justification,
      lexical_resource: answer.lexical_resource.justification,
      grammatical_range: answer.grammatical_range.justification,
    },
    next_band_action: answer.next_band_action,
    compliance: {
      word_count: wordCount,
      min_words: task.minWords,
      under_length: wordCount < task.minWords,
      missing_overview: task.isTask1 && answer.missing_overview,
      unaddressed_parts: answer.unaddressed_parts,
    },
    strengths: answer.strengths.slice(0, 4),
    inline_rewrites: realRewrites(answer, essay).slice(0, 8),
    vocabulary_bank: answer.vocabulary_bank.slice(0, 10),
    improved_paragraph: answer.weakest_paragraph.rewrite,
    paragraph_note: answer.weakest_paragraph.why,
    evaluator_mode: "gemini",
  };
}

// Idea bank -------------------------------------------------------------------

export const ideaBankSchema = z.object({
  arguments: z
    .array(
      z.object({
        side: z.string().min(1).describe('For example "For", "Against", "Nuanced" or "Key trend"'),
        point: z.string().min(1).describe("The idea in one short note, not an essay sentence"),
        example: z.string().min(1).describe("A real-world example or data point to mention"),
      }),
    )
    .length(3),
  collocations: z
    .array(z.object({ phrase: z.string().min(1), meaning: z.string().min(1) }))
    .min(5)
    .max(10),
});
export type IdeaBank = z.infer<typeof ideaBankSchema>;

// Speaking --------------------------------------------------------------------

export const speakingAnswerSchema = z.object({
  no_speech: z.boolean().describe("True if there is no intelligible English speech"),
  answers: z
    .array(
      z.object({
        transcript: z
          .string()
          .describe("Verbatim words of this recording, keeping um, uh, repeats and false starts"),
      }),
    )
    .describe("One entry per recording, in order"),
  filler_like: z.number().int().min(0).describe('Times "like" is used as a filler'),
  filler_you_know: z.number().int().min(0).describe('Times "you know" is used as a filler'),
  pacing_notes: z.array(z.string()).describe("Pauses, hesitation, speed changes you heard"),
  fluency_coherence: criterion,
  lexical_resource: criterion,
  grammatical_range: criterion,
  pronunciation: criterion,
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  pronunciation_notes: z
    .array(
      z.object({
        word: z.string().min(1).describe("Word or phrase heard in the audio"),
        issue: z.string().min(1).describe("What was heard: sound, word stress or intonation"),
        fix: z.string().min(1),
      }),
    )
    .describe("Only about words that are really in the audio"),
  upgrades: z.array(
    z.object({
      original: z.string().min(1).describe("Exact sentence copied from the transcript"),
      upgrade: z.string().min(1).describe("Natural, idiomatic spoken Band 8.5 version"),
      why: z.string().min(1),
    }),
  ),
});
export type SpeakingAnswer = z.infer<typeof speakingAnswerSchema>;

export interface AiSpeakingFeedback {
  /** The strong model was busy, so the fast one graded this. Shown to the student. */
  fast_model?: boolean;
  exam_type: "ielts";
  overall_band: number;
  criteria: {
    fluency_coherence: number;
    lexical_resource: number;
    grammatical_range: number;
    pronunciation: number;
  };
  transcript: string;
  strengths: string[];
  weaknesses: string[];
  /** "rubric" exists only on old results. */
  evaluator_mode: "gemini" | "rubric";
  pronunciation_tips?: string[];
  improved_response?: string;
  justifications?: Record<keyof AiSpeakingFeedback["criteria"], string>;
  answers?: { label: string; question: string; transcript: string }[];
  fluency?: {
    /** Null when the length of the recording is unknown. */
    wpm: number | null;
    word_count: number;
    fillers: { um: number; uh: number; like: number; you_know: number };
    pacing_notes: string[];
  };
  pronunciation_notes?: SpeakingAnswer["pronunciation_notes"];
  upgrades?: SpeakingAnswer["upgrades"];
}

export interface SpokenPart {
  label: string;
  question: string;
  seconds: number | null;
}

const occurrences = (text: string, pattern: RegExp) => (text.match(pattern) ?? []).length;

const joined = (answer: SpeakingAnswer) => answer.answers.map((a) => a.transcript).join("\n");

const realUpgrades = (answer: SpeakingAnswer) =>
  answer.upgrades.filter((u) => isQuoteFrom(u.original, joined(answer)));

export function isUsableSpeakingAnswer(answer: SpeakingAnswer, parts: number, lenient: boolean) {
  if (answer.no_speech) return true;
  if (answer.answers.length !== parts || !joined(answer).trim()) return false;
  const wanted = lenient ? 1 : Math.min(3, Math.max(1, countSentences(joined(answer))));
  return realUpgrades(answer).length >= wanted;
}

export function buildSpeakingReport(
  answer: SpeakingAnswer,
  parts: SpokenPart[],
): AiSpeakingFeedback {
  const criteria = {
    fluency_coherence: toHalf(answer.fluency_coherence.band),
    lexical_resource: toHalf(answer.lexical_resource.band),
    grammatical_range: toHalf(answer.grammatical_range.band),
    pronunciation: toHalf(answer.pronunciation.band),
  };
  const text = joined(answer);
  const words = countWords(text);
  const seconds = parts.every((p) => p.seconds)
    ? parts.reduce((sum, p) => sum + (p.seconds ?? 0), 0)
    : 0;
  return {
    exam_type: "ielts",
    overall_band: calculateIeltsOverallBand(Object.values(criteria)),
    criteria,
    justifications: {
      fluency_coherence: answer.fluency_coherence.justification,
      lexical_resource: answer.lexical_resource.justification,
      grammatical_range: answer.grammatical_range.justification,
      pronunciation: answer.pronunciation.justification,
    },
    transcript: text,
    answers: parts.map((p, i) => ({
      label: p.label,
      question: p.question,
      transcript: answer.answers[i]?.transcript ?? "",
    })),
    fluency: {
      wpm: seconds >= 5 ? Math.round((words / seconds) * 60) : null,
      word_count: words,
      // Counted in the transcript. "like" and "you know" are often not fillers, so the
      // model judges those, but never more than the transcript contains.
      fillers: {
        um: occurrences(text, /\b(?:u+m+|e+r+m+)\b/gi),
        uh: occurrences(text, /\b(?:u+h+|e+r+)\b/gi),
        like: Math.min(answer.filler_like, occurrences(text, /\blike\b/gi)),
        you_know: Math.min(answer.filler_you_know, occurrences(text, /\byou know\b/gi)),
      },
      pacing_notes: answer.pacing_notes.slice(0, 4),
    },
    strengths: answer.strengths.slice(0, 4),
    weaknesses: answer.weaknesses.slice(0, 4),
    pronunciation_notes: answer.pronunciation_notes
      .filter((n) => isQuoteFrom(n.word, text))
      .slice(0, 6),
    upgrades: realUpgrades(answer).slice(0, 3),
    evaluator_mode: "gemini",
  };
}

// Feynman ---------------------------------------------------------------------

const percent = z.number().min(0).max(100);

export const feynmanAnswerSchema = z.object({
  mastery_score: percent,
  clarity_score: percent,
  accuracy_score: percent,
  strengths: z.array(z.string()),
  gaps: z.array(z.string()).describe("Missing details or misconceptions"),
  summary: z.string().min(1),
  lesson_slugs: z.array(z.string()).describe("0-2 slugs copied from the lesson list"),
});

export interface FeynmanGradeReport {
  mastery_score: number;
  clarity_score: number;
  accuracy_score: number;
  strengths: string[];
  gaps: string[];
  summary: string;
  lessons: { title: string; href: string }[];
}
