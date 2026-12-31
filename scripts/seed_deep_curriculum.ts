/**
 * Checks the 26 lessons in content/lessons/*.md and publishes them. Safe to run again.
 *
 *   node scripts/seed_deep_curriculum.ts --check   check only
 *   node scripts/seed_deep_curriculum.ts --sql     check, then write supabase/seeds/deep_curriculum.sql
 *   node scripts/seed_deep_curriculum.ts           check, then write to Supabase
 *
 * Writing to Supabase needs migration 029 and SUPABASE_SERVICE_ROLE_KEY in .env.local.
 * Any problem in any file stops the run before anything is written.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import katex from "katex";
import { headingId, parseInline, parseLesson, type InlineNode, type LessonBlock } from "../src/lib/lessons/markdown.ts";

const LESSON_DIR = resolve("content/lessons");
const SQL_FILE = resolve("supabase/seeds/deep_curriculum.sql");
const LESSON_COUNT = 26;
const MIN_WORDS = 800;
const WORDS_PER_MINUTE = 180;
const FREE_LESSONS = new Set([1, 9, 14, 20]);
const BANNED = /multilevel|cefr|dovon|aziz|8600|\buzs\b|uzbek|lorem ipsum|\bTODO\b/i;

interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface Lesson {
  row: {
    id: string;
    exam_type: string;
    section: string;
    domain: string;
    title: string;
    content_markdown: string;
    order_index: number;
    slug: string;
    track: string;
    summary: string;
    required_plan: string;
    reading_minutes: number;
    outline: string[];
    is_published: boolean;
  };
  quiz: QuizQuestion[];
  words: number;
}

const problems: string[] = [];

function plainText(nodes: InlineNode[]): string {
  return nodes.map((node) => (node.type === "text" ? node.text : node.type === "code" ? " " : plainText(node.children))).join("");
}

/** Fails on math KaTeX cannot draw and on leftover * or $ that would show up as raw symbols. */
function checkInline(where: string, text: string): void {
  if (BANNED.test(text)) problems.push(`${where}: banned text in: ${text.slice(0, 90)}`);
  const rest = plainText(parseInline(text)).replace(
    /\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\\\n])+?)\$/g,
    (_match, block?: string, inline?: string) => {
      const source = block ?? inline ?? "";
      try {
        katex.renderToString(source, { throwOnError: true, strict: "error", displayMode: block !== undefined });
      } catch (error) {
        problems.push(`${where}: bad math "${source}": ${error instanceof Error ? error.message : String(error)}`);
      }
      return " ";
    },
  );
  const stray = /[*$`]/.exec(rest);
  if (stray) problems.push(`${where}: stray "${stray[0]}" in: ${text.slice(0, 90)}`);
}

function checkBlocks(where: string, blocks: LessonBlock[]): void {
  for (const block of blocks) {
    if (block.type === "heading" || block.type === "paragraph") {
      checkInline(where, block.text);
      if (block.type === "paragraph" && /^(:::|\||#)/.test(block.text)) {
        problems.push(`${where}: unparsed markup: ${block.text.slice(0, 60)}`);
      }
    } else if (block.type === "list") {
      block.items.forEach((item) => checkInline(where, item));
    } else if (block.type === "table") {
      for (const row of block.rows) {
        if (row.length !== block.headers.length) problems.push(`${where}: uneven table row: ${row.join(" | ")}`);
        row.forEach((cell) => checkInline(where, cell));
      }
      if (block.headers.some((header) => /[*$`]/.test(header))) problems.push(`${where}: table headers must be plain text`);
    } else {
      checkInline(where, block.title);
      checkBlocks(where, block.blocks);
    }
  }
}

function countWords(blocks: LessonBlock[]): number {
  const count = (text: string) => text.split(/\s+/).filter((word) => /[a-z0-9]/i.test(word)).length;
  return blocks.reduce((total, block) => {
    if (block.type === "list") return total + block.items.reduce((sum, item) => sum + count(item), 0);
    if (block.type === "table") return total + [block.headers, ...block.rows].flat().reduce((sum, cell) => sum + count(cell), 0);
    if (block.type === "callout") return total + count(block.title) + countWords(block.blocks);
    return total + count(block.text);
  }, 0);
}

function parseQuiz(where: string, source: string): QuizQuestion[] {
  const questions = source
    .split(/^Q:/m)
    .slice(1)
    .map((chunk, index) => {
      const label = `${where} quiz ${index + 1}`;
      const match = /^([\s\S]+?)\nA\) (.+)\nB\) (.+)\nC\) (.+)\nD\) (.+)\nANSWER: ([ABCD])\nWHY: ([\s\S]+)$/.exec(chunk.trim());
      if (!match) {
        problems.push(`${label}: not in Q / A-D / ANSWER / WHY form`);
        return null;
      }
      const question: QuizQuestion = {
        prompt: match[1].trim(),
        options: match.slice(2, 6).map((option) => option.trim()),
        answer: "ABCD".indexOf(match[6]),
        explanation: match[7].trim().replace(/\s*\n\s*/g, " "),
      };
      [question.prompt, question.explanation, ...question.options].forEach((text) => checkInline(label, text));
      if (new Set(question.options).size !== 4) problems.push(`${label}: repeated option`);
      return question;
    })
    .filter((question): question is QuizQuestion => question !== null);
  if (questions.length !== 5) problems.push(`${where}: has ${questions.length} quiz questions, needs 5`);
  return questions;
}

function readLesson(file: string): Lesson {
  const source = readFileSync(resolve(LESSON_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const parts = /^---\n([\s\S]+?)\n---\n([\s\S]+?)\n=== QUIZ\n([\s\S]+)$/.exec(source);
  if (!parts) throw new Error(`${file}: needs front matter, a body and "=== QUIZ"`);
  const meta = new Map(
    parts[1].split("\n").map((line): [string, string] => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  const field = (name: string): string => {
    const value = meta.get(name);
    if (!value) problems.push(`${file}: missing "${name}"`);
    return value ?? "";
  };

  const order = Number(file.slice(0, 2));
  const content = parts[2].trim();
  const blocks = parseLesson(content);
  const words = countWords(blocks);
  const outline = blocks.flatMap((block) => (block.type === "heading" && block.level === 2 ? [block.text] : []));
  const callouts = blocks.flatMap((block) => (block.type === "callout" ? [block.kind] : []));

  checkBlocks(file, blocks);
  if (words < MIN_WORDS) problems.push(`${file}: ${words} words, needs ${MIN_WORDS}`);
  if (!blocks.some((block) => block.type === "table")) problems.push(`${file}: needs a comparison table`);
  for (const kind of ["difference", "trap", "example"] as const) {
    if (!callouts.includes(kind)) problems.push(`${file}: needs a "${kind}" callout`);
  }
  if (outline.length < 3) problems.push(`${file}: needs at least three sections`);
  if (new Set(outline.map(headingId)).size !== outline.length) problems.push(`${file}: repeated section title`);
  if (outline.some((title) => /[*$`]/.test(title))) problems.push(`${file}: section titles must be plain text`);

  const track = field("track");
  const isIelts = track === "ielts";
  return {
    row: {
      id: `7e550000-0000-4000-8000-${String(order).padStart(12, "0")}`,
      exam_type: isIelts ? "ielts" : "sat",
      section: field("section"),
      domain: field("domain"),
      title: field("title"),
      content_markdown: content,
      order_index: order,
      slug: file.slice(3, -3),
      track,
      summary: field("summary"),
      required_plan: FREE_LESSONS.has(order) ? "free" : "pro",
      reading_minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      outline,
      is_published: true,
    },
    quiz: parseQuiz(file, parts[3]),
    words,
  };
}

function toSql(lessons: Lesson[]): string {
  const text = (value: string) => `'${value.replace(/'/g, "''")}'`;
  const columns = Object.keys(lessons[0].row);
  const literal = (value: string | number | boolean | string[]) =>
    Array.isArray(value) ? `ARRAY[${value.map(text).join(", ")}]::text[]` : typeof value === "string" ? text(value) : String(value);
  const rows = lessons.map(({ row }) => `(${Object.values(row).map(literal).join(", ")})`);
  const quizzes = lessons.map(({ row, quiz }) => `(${text(row.id)}, ${text(JSON.stringify(quiz))}::jsonb)`);
  return `-- Generated by scripts/seed_deep_curriculum.ts from content/lessons. Do not edit by hand.
-- Run after migration 029. Safe to run again.
BEGIN;
INSERT INTO public.lessons (${columns.join(", ")}) VALUES
${rows.join(",\n")}
ON CONFLICT (id) DO UPDATE SET
${columns.filter((name) => name !== "id").map((name) => `  ${name} = EXCLUDED.${name}`).join(",\n")};

INSERT INTO public.lesson_quizzes (lesson_id, questions) VALUES
${quizzes.join(",\n")}
ON CONFLICT (lesson_id) DO UPDATE SET questions = EXCLUDED.questions;
COMMIT;
`;
}

async function publish(lessons: Lesson[]): Promise<void> {
  if (existsSync(resolve(".env.local"))) process.loadEnvFile(resolve(".env.local"));
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing in .env.local");

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  // Unpublished first, so a failure in between never shows a lesson without its quiz.
  const drafts = await supabase.from("lessons").upsert(lessons.map(({ row }) => ({ ...row, is_published: false })));
  if (drafts.error) throw new Error(`lessons: ${drafts.error.message}`);
  const quizzes = await supabase
    .from("lesson_quizzes")
    .upsert(lessons.map(({ row, quiz }) => ({ lesson_id: row.id, questions: quiz })));
  if (quizzes.error) throw new Error(`lesson_quizzes: ${quizzes.error.message}`);
  const live = await supabase
    .from("lessons")
    .update({ is_published: true })
    .in("id", lessons.map(({ row }) => row.id))
    .select("id");
  if (live.error) throw new Error(`publishing: ${live.error.message}`);
  console.log(`Published ${live.data.length} lessons.`);
}

async function main(): Promise<void> {
  const mode = process.argv[2] ?? "--publish";
  if (!["--check", "--sql", "--publish"].includes(mode)) throw new Error(`Unknown option ${mode}`);

  const lessons = readdirSync(LESSON_DIR).filter((file) => /^\d\d-.+\.md$/.test(file)).sort().map(readLesson);
  lessons.forEach(({ row }, index) => {
    if (row.order_index !== index + 1) problems.push(`${row.slug}: expected lesson number ${index + 1}`);
  });
  if (lessons.length !== LESSON_COUNT) problems.push(`Found ${lessons.length} lessons, expected ${LESSON_COUNT}`);

  for (const { row, words } of lessons) console.log(`${String(row.order_index).padStart(2)}  ${String(words).padStart(5)} words  ${row.slug}`);
  const keys = [0, 0, 0, 0];
  let longest = 0;
  for (const question of lessons.flatMap((lesson) => lesson.quiz)) {
    keys[question.answer] += 1;
    const lengths = question.options.map((option) => option.length);
    const others = Math.max(...lengths.filter((_length, index) => index !== question.answer));
    if (lengths[question.answer] > others * 1.15 && lengths[question.answer] > others + 6) longest += 1;
  }
  console.log(`Answer key A/B/C/D: ${keys.join("/")}; correct option clearly longest in ${longest}`);

  if (problems.length > 0) {
    console.error(`\n${problems.length} problem(s):\n${problems.join("\n")}`);
    process.exitCode = 1;
    return;
  }
  if (mode === "--sql") {
    writeFileSync(SQL_FILE, toSql(lessons));
    console.log(`Wrote ${SQL_FILE}`);
  } else if (mode === "--publish") {
    await publish(lessons);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
