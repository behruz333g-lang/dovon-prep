import "server-only";
import { cache } from "react";
import { normalizeSafeQuestion, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Json, Tables } from "@/types/database";

/**
 * Server loaders for the Orbis 1500+ library. Chapter text, word cards and drills are read only for a
 * free preview chapter or a reader with book access, and row level security enforces the same rule,
 * so a Free account never receives the text of a locked chapter.
 */

export type BookRow = Pick<
  Tables<"sat_books">,
  "id" | "slug" | "title" | "subtitle" | "volume_label" | "track" | "edition_badge" | "target_band" | "description" | "cover_accent"
>;

export type ChapterRow = Pick<
  Tables<"sat_book_chapters">,
  | "id"
  | "book_id"
  | "chapter_number"
  | "slug"
  | "title"
  | "subtitle"
  | "is_free_preview"
  | "estimated_minutes"
  | "difficulty_level"
  | "domain_tags"
  | "word_count"
>;

export interface ChapterProgress {
  chapterId: string;
  isCompleted: boolean;
  drillScore: number;
  drillTotal: number;
}

export interface VocabCard {
  word: string;
  partOfSpeech: string;
  definition: string;
  contextSentence: string;
  synonyms: string[];
  antonyms: string[];
  nuance: string;
}

export interface DrillQuestion {
  id: string;
  domain: string;
  skill: string | null;
  difficulty: "easy" | "medium" | "hard";
  isMath: boolean;
  passage: string | null;
  questionText: string;
  options: { key: string; label: string }[];
  slot: "foundation" | "exam_standard" | "hard_750_plus";
}

const BOOK_COLUMNS = "id,slug,title,subtitle,volume_label,track,edition_badge,target_band,description,cover_accent";
const CHAPTER_COLUMNS =
  "id,book_id,chapter_number,slug,title,subtitle,is_free_preview,estimated_minutes,difficulty_level,domain_tags,word_count";

export const loadBooks = cache(async (): Promise<{ books: BookRow[]; chapters: ChapterRow[] }> => {
  const supabase = await createClient();
  const [books, chapters] = await Promise.all([
    supabase.from("sat_books").select(BOOK_COLUMNS).eq("is_published", true).order("sort_order"),
    supabase.from("sat_book_chapters").select(CHAPTER_COLUMNS).order("chapter_number"),
  ]);
  if (books.error) throw new Error(`Could not load the library: ${books.error.message}`);
  if (chapters.error) throw new Error(`Could not load the chapters: ${chapters.error.message}`);
  return { books: books.data, chapters: chapters.data };
});

export async function loadProgress(userId: string): Promise<ChapterProgress[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("user_book_progress")
    .select("chapter_id,is_completed,drill_score,drill_total")
    .eq("user_id", userId);
  if (error) throw new Error(`Could not load reading progress: ${error.message}`);
  return data.map((r) => ({
    chapterId: r.chapter_id,
    isCompleted: r.is_completed,
    drillScore: r.drill_score,
    drillTotal: r.drill_total,
  }));
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function vocabCards(raw: Json): VocabCard[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const word = text(item.word);
    if (!word) return [];
    return [
      {
        word,
        partOfSpeech: text(item.part_of_speech),
        definition: text(item.definition),
        contextSentence: text(item.context_sentence),
        synonyms: strings(item.synonyms),
        antonyms: strings(item.antonyms),
        nuance: text(item.nuance),
      },
    ];
  });
}

const SLOTS = new Set(["foundation", "exam_standard", "hard_750_plus"]);

/** The locked chapter's body is never requested unless the reader may see it. */
export async function loadChapterBody(
  chapter: ChapterRow,
  hasAccess: boolean,
): Promise<{ markdown: string; takeaways: string[]; vocab: VocabCard[]; drill: DrillQuestion[] } | null> {
  if (!chapter.is_free_preview && !hasAccess) return null;
  const supabase = await createClient();
  const [content, links] = await Promise.all([
    supabase
      .from("sat_book_chapter_content")
      .select("content_markdown,key_takeaways,vocab_entries")
      .eq("chapter_id", chapter.id)
      .maybeSingle(),
    supabase
      .from("sat_book_chapter_questions")
      .select("question_id,sort_order,difficulty_slot")
      .eq("chapter_id", chapter.id)
      .order("sort_order"),
  ]);
  if (content.error) throw new Error(`Could not load the chapter: ${content.error.message}`);
  if (links.error) throw new Error(`Could not load the chapter drill: ${links.error.message}`);
  if (!content.data) return null;

  const ids = links.data.map((l) => l.question_id);
  const questions = ids.length
    ? await supabase.from("questions").select(SAFE_QUESTION_COLUMNS).in("id", ids)
    : { data: [], error: null };
  if (questions.error) throw new Error(`Could not load the drill questions: ${questions.error.message}`);

  const byId = new Map(questions.data.map((row) => [row.id, normalizeSafeQuestion(row)]));
  const drill = links.data.flatMap((link): DrillQuestion[] => {
    const q = byId.get(link.question_id);
    if (!q) return [];
    return [
      {
        id: q.id,
        domain: q.domain,
        skill: q.skill,
        difficulty: q.difficulty,
        isMath: q.is_math,
        passage: q.passage,
        questionText: q.question_text,
        options:
          q.question_format === "spr"
            ? []
            : Object.entries(q.options_json)
                .filter(([, label]) => label.trim() !== "")
                .map(([key, label]) => ({ key, label })),
        slot: SLOTS.has(link.difficulty_slot)
          ? (link.difficulty_slot as DrillQuestion["slot"])
          : "exam_standard",
      },
    ];
  });

  return {
    markdown: content.data.content_markdown,
    takeaways: strings(content.data.key_takeaways),
    vocab: vocabCards(content.data.vocab_entries),
    drill,
  };
}
