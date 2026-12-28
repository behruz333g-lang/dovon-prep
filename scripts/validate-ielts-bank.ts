import fs from "node:fs";
import path from "node:path";

import { VOCAB_U01_04 } from "./ielts-bank-data/vocab_u01_04.ts";
import { VOCAB_U05_08 } from "./ielts-bank-data/vocab_u05_08.ts";
import { VOCAB_U09_12 } from "./ielts-bank-data/vocab_u09_12.ts";
import { VOCAB_U13_16 } from "./ielts-bank-data/vocab_u13_16.ts";
import { VOCAB_U17_20 } from "./ielts-bank-data/vocab_u17_20.ts";

import { READING_01_03 } from "./ielts-bank-data/reading_01_03.ts";
import { READING_04_06 } from "./ielts-bank-data/reading_04_06.ts";
import { READING_07_09 } from "./ielts-bank-data/reading_07_09.ts";
import { READING_10_12 } from "./ielts-bank-data/reading_10_12.ts";
import { READING_13_15 } from "./ielts-bank-data/reading_13_15.ts";

import { LISTENING_01_03 } from "./ielts-bank-data/listening_01_03.ts";
import { LISTENING_04_06 } from "./ielts-bank-data/listening_04_06.ts";
import { LISTENING_07_09 } from "./ielts-bank-data/listening_07_09.ts";
import { LISTENING_10_12 } from "./ielts-bank-data/listening_10_12.ts";
import { LISTENING_13_15 } from "./ielts-bank-data/listening_13_15.ts";

import { WRITING_T1 } from "./ielts-bank-data/writing_t1.ts";
import { WRITING_T2 } from "./ielts-bank-data/writing_t2.ts";
import { SPEAKING_60 } from "./ielts-bank-data/speaking_60.ts";
import { IELTS_LESSONS } from "./ielts-bank-data/lessons_ielts.ts";

const SEEDS_DIR = path.resolve("supabase/seeds");
const OUT_IDS_JSON = path.resolve("scripts/validated-ielts-ids.json");

function sqlStr(val: string | null | undefined): string {
  if (val === null || val === undefined) return "NULL";
  return `'${val.replace(/'/g, "''")}'`;
}

function sqlTextArray(arr: string[]): string {
  if (arr.length === 0) return "'{}'::text[]";
  return `ARRAY[${arr.map((s) => sqlStr(s)).join(", ")}]::text[]`;
}

function sqlJsonb(val: unknown): string {
  if (val === null || val === undefined) return "NULL";
  return `${sqlStr(JSON.stringify(val))}::jsonb`;
}

function makeUuid(prefixHex: string, index: number): string {
  const hex = index.toString(16).padStart(12, "0");
  return `${prefixHex}-0000-4000-8000-${hex}`;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function wordShingles(text: string, k = 4): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set<string>();
  for (let i = 0; i <= words.length - k; i++) {
    set.add(words.slice(i, i + k).join(" "));
  }
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

const errors: string[] = [];

// 1. Validate Vocabulary (800 words)
const allVocab = [
  ...VOCAB_U01_04,
  ...VOCAB_U05_08,
  ...VOCAB_U09_12,
  ...VOCAB_U13_16,
  ...VOCAB_U17_20,
];

if (allVocab.length !== 800) {
  errors.push(`Expected 800 vocab entries, got ${allVocab.length}`);
}

const seenWords = new Set<string>();
const unitCounts = new Map<number, number>();
for (const v of allVocab) {
  const key = v.word.trim().toLowerCase();
  if (!key) errors.push("Empty vocab word");
  if (seenWords.has(key)) errors.push(`Duplicate vocab word: ${v.word}`);
  seenWords.add(key);

  unitCounts.set(v.unit_number, (unitCounts.get(v.unit_number) ?? 0) + 1);
  if (!v.definition?.trim()) errors.push(`Empty definition for ${v.word}`);
  if (!v.uzbek_translation?.trim()) errors.push(`Empty uzbek_translation for ${v.word}`);
  if (!v.russian_translation?.trim()) errors.push(`Empty russian_translation for ${v.word}`);
  if (!v.context_sentence?.trim()) errors.push(`Empty context_sentence for ${v.word}`);
  if (!Array.isArray(v.collocations) || v.collocations.length < 2) {
    errors.push(`Vocab ${v.word} needs >= 2 collocations`);
  }
  if (!Array.isArray(v.synonyms) || v.synonyms.length < 2) {
    errors.push(`Vocab ${v.word} needs >= 2 synonyms`);
  }
  if (!Array.isArray(v.antonyms) || v.antonyms.length < 1) {
    errors.push(`Vocab ${v.word} needs >= 1 antonym`);
  }
}

for (let u = 1; u <= 20; u++) {
  if (unitCounts.get(u) !== 40) {
    errors.push(`Unit ${u} has ${unitCounts.get(u) ?? 0} words (expected 40)`);
  }
}

// 2. Validate Reading (45 passages, 600 questions)
const allReading = [
  ...READING_01_03,
  ...READING_04_06,
  ...READING_07_09,
  ...READING_10_12,
  ...READING_13_15,
];

if (allReading.length !== 45) {
  errors.push(`Expected 45 Reading passages, got ${allReading.length}`);
}

const readingShingles = allReading.map((p) => ({
  id: p.passage_group_id,
  shingles: wordShingles(p.passage_text, 4),
}));

for (let i = 0; i < readingShingles.length; i++) {
  for (let j = i + 1; j < readingShingles.length; j++) {
    const sim = jaccard(readingShingles[i].shingles, readingShingles[j].shingles);
    if (sim > 0.55) {
      errors.push(
        `Reading passage similarity > 0.55 (${sim.toFixed(3)}) between ${readingShingles[i].id} and ${readingShingles[j].id}`,
      );
    }
  }
}

let readingQCount = 0;
for (const p of allReading) {
  const wc = wordCount(p.passage_text);
  if (wc < 300) {
    errors.push(`Reading ${p.passage_group_id} too short: ${wc} words (< 300)`);
  }
  const expectedQs = p.part_number === 3 ? 14 : 13;
  if (p.questions.length !== expectedQs) {
    errors.push(`Reading ${p.passage_group_id} has ${p.questions.length} Qs (expected ${expectedQs})`);
  }
  for (const q of p.questions) {
    readingQCount++;
    if (!q.question_text?.trim()) errors.push(`Empty question_text in ${p.passage_group_id}`);
    if (!q.correct_answer?.trim()) errors.push(`Empty correct_answer in ${p.passage_group_id}`);
    if (!q.explanation?.trim() || q.explanation.trim().length < 25) {
      errors.push(`Short/empty explanation in ${p.passage_group_id}`);
    }
    if (q.question_type === "mcq") {
      if (!Array.isArray(q.options_json) || q.options_json.length !== 4 || new Set(q.options_json).size !== 4) {
        errors.push(`MCQ in ${p.passage_group_id} must have 4 unique options`);
      } else if (!q.options_json.includes(q.correct_answer)) {
        errors.push(`MCQ correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "tfng" || q.question_type === "matching") {
      if (!Array.isArray(q.options_json) || !q.options_json.includes(q.correct_answer)) {
        errors.push(`${q.question_type} correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "gap_fill") {
      const ansWc = wordCount(q.correct_answer);
      if (ansWc < 1 || ansWc > 3) {
        errors.push(`Reading gap_fill answer "${q.correct_answer}" in ${p.passage_group_id} is ${ansWc} words`);
      }
      if (!p.passage_text.toLowerCase().includes(q.correct_answer.toLowerCase())) {
        errors.push(`Reading gap_fill answer "${q.correct_answer}" not found verbatim in ${p.passage_group_id}`);
      }
    }
  }
}

// 3. Validate Listening (60 parts, 600 questions)
const allListening = [
  ...LISTENING_01_03,
  ...LISTENING_04_06,
  ...LISTENING_07_09,
  ...LISTENING_10_12,
  ...LISTENING_13_15,
];

if (allListening.length !== 60) {
  errors.push(`Expected 60 Listening parts, got ${allListening.length}`);
}

const listeningShingles = allListening.map((p) => ({
  id: p.passage_group_id,
  shingles: wordShingles(p.transcript_text, 4),
}));

for (let i = 0; i < listeningShingles.length; i++) {
  for (let j = i + 1; j < listeningShingles.length; j++) {
    const sim = jaccard(listeningShingles[i].shingles, listeningShingles[j].shingles);
    if (sim > 0.55) {
      errors.push(
        `Listening transcript similarity > 0.55 (${sim.toFixed(3)}) between ${listeningShingles[i].id} and ${listeningShingles[j].id}`,
      );
    }
  }
}

let listeningQCount = 0;
for (const p of allListening) {
  const wc = wordCount(p.transcript_text);
  if (wc < 250) {
    errors.push(`Listening ${p.passage_group_id} too short: ${wc} words (< 250)`);
  }
  if (p.questions.length !== 10) {
    errors.push(`Listening ${p.passage_group_id} has ${p.questions.length} Qs (expected 10)`);
  }
  for (const q of p.questions) {
    listeningQCount++;
    if (!q.question_text?.trim()) errors.push(`Empty question_text in ${p.passage_group_id}`);
    if (!q.correct_answer?.trim()) errors.push(`Empty correct_answer in ${p.passage_group_id}`);
    if (!q.explanation?.trim() || q.explanation.trim().length < 25) {
      errors.push(`Short/empty explanation in ${p.passage_group_id}`);
    }
    if (q.question_type === "mcq") {
      if (!Array.isArray(q.options_json) || q.options_json.length !== 4 || new Set(q.options_json).size !== 4) {
        errors.push(`MCQ in ${p.passage_group_id} must have 4 unique options`);
      } else if (!q.options_json.includes(q.correct_answer)) {
        errors.push(`MCQ correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "matching") {
      if (!Array.isArray(q.options_json) || !q.options_json.includes(q.correct_answer)) {
        errors.push(`Matching correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "gap_fill") {
      const ansWc = wordCount(q.correct_answer);
      if (ansWc < 1 || ansWc > 3) {
        errors.push(`Listening gap_fill answer "${q.correct_answer}" in ${p.passage_group_id} is ${ansWc} words`);
      }
      if (!p.transcript_text.toLowerCase().includes(q.correct_answer.toLowerCase())) {
        errors.push(`Listening gap_fill answer "${q.correct_answer}" not found verbatim in ${p.passage_group_id}`);
      }
    }
  }
}

// 4. Validate Writing (60), Speaking (60), Lessons (8)
if (WRITING_T1.length !== 30) errors.push(`Expected 30 Writing T1, got ${WRITING_T1.length}`);
if (WRITING_T2.length !== 30) errors.push(`Expected 30 Writing T2, got ${WRITING_T2.length}`);
if (SPEAKING_60.length !== 60) errors.push(`Expected 60 Speaking prompts, got ${SPEAKING_60.length}`);
if (IELTS_LESSONS.length !== 8) errors.push(`Expected 8 IELTS lessons, got ${IELTS_LESSONS.length}`);

for (const w of WRITING_T1) {
  if (!w.visual_data_json?.data?.length || !w.visual_data_json?.series?.length) {
    errors.push(`Writing T1 ${w.id} missing visual_data_json`);
  }
  if (wordCount(w.sample_answer) < 150) {
    errors.push(`Writing T1 ${w.id} sample_answer < 150 words`);
  }
}
for (const w of WRITING_T2) {
  if (wordCount(w.sample_answer) < 250) {
    errors.push(`Writing T2 ${w.id} sample_answer < 250 words`);
  }
}

if (errors.length > 0) {
  console.error(`VALIDATION FAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 50)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: Vocab=${allVocab.length} (Unique=${seenWords.size}), Reading=${readingQCount} Qs (${allReading.length} passages), Listening=${listeningQCount} Qs (${allListening.length} parts), Writing=${WRITING_T1.length + WRITING_T2.length}, Speaking=${SPEAKING_60.length}, Lessons=${IELTS_LESSONS.length}`,
);

// 5. Emit Idempotent SQL Seed Files
fs.mkdirSync(SEEDS_DIR, { recursive: true });

// 5a. Vocabulary: 10 files (2 units = 80 words each)
for (let batch = 0; batch < 10; batch++) {
  const u1 = batch * 2 + 1;
  const u2 = batch * 2 + 2;
  const rows = allVocab.filter((v) => v.unit_number === u1 || v.unit_number === u2);
  const pad1 = String(u1).padStart(2, "0");
  const pad2 = String(u2).padStart(2, "0");
  const filePath = path.join(SEEDS_DIR, `ielts_vocab_units_${pad1}_${pad2}.sql`);
  const values = rows
    .map(
      (v) =>
        `('ielts', ${sqlStr(v.word)}, ${sqlStr(v.part_of_speech)}, ${v.unit_number}, ${sqlStr(v.topic_unit)}, ${sqlStr(v.frequency_tier)}, ${sqlStr(v.band_level)}, ${sqlStr(v.definition)}, ${sqlStr(v.uzbek_translation)}, ${sqlStr(v.russian_translation)}, ${sqlStr(v.context_sentence)}, ${sqlTextArray(v.collocations)}, ${sqlTextArray(v.synonyms)}, ${sqlTextArray(v.antonyms)}, 'ielts_collins_20')`,
    )
    .join(",\n");

  const sql = `-- IELTS Vocabulary Units ${u1} & ${u2} (${rows.length} words)
INSERT INTO public.vocabulary_bank (
  exam_type, word, part_of_speech, unit_number, topic_unit,
  frequency_tier, band_level, definition, uzbek_translation, russian_translation,
  context_sentence, collocations, synonyms, antonyms, source_tag
) VALUES
${values}
ON CONFLICT (exam_type, lower(word)) DO UPDATE SET
  part_of_speech = EXCLUDED.part_of_speech,
  unit_number = EXCLUDED.unit_number,
  topic_unit = EXCLUDED.topic_unit,
  frequency_tier = EXCLUDED.frequency_tier,
  band_level = EXCLUDED.band_level,
  definition = EXCLUDED.definition,
  uzbek_translation = EXCLUDED.uzbek_translation,
  russian_translation = EXCLUDED.russian_translation,
  context_sentence = EXCLUDED.context_sentence,
  collocations = EXCLUDED.collocations,
  synonyms = EXCLUDED.synonyms,
  antonyms = EXCLUDED.antonyms,
  source_tag = EXCLUDED.source_tag;
`;
  fs.writeFileSync(filePath, sql, "utf8");
}

// 5b. Reading: 15 batches (3 passages = 40 Qs each)
const readingGroups: { groupId: string; partNumber: number; title: string; questionIds: string[] }[] = [];
let rSeq = 1;
for (let b = 0; b < 15; b++) {
  const passages = allReading.slice(b * 3, b * 3 + 3);
  const padB = String(b + 1).padStart(2, "0");
  const filePath = path.join(SEEDS_DIR, `ielts_reading_batch_${padB}.sql`);
  const valueRows: string[] = [];

  for (const p of passages) {
    const qIds: string[] = [];
    for (const q of p.questions) {
      const id = makeUuid("e1100000", rSeq++);
      qIds.push(id);
      const diff = q.difficulty ?? p.difficulty;
      valueRows.push(
        `(${sqlStr(id)}::uuid, 'ielts', 'reading', ${p.part_number}, ${sqlStr(q.question_type)}, ${sqlStr(p.passage_text)}, NULL, ${sqlStr(q.question_text)}, ${sqlJsonb(q.options_json)}, ${sqlStr(q.correct_answer)}, ${sqlStr(q.explanation)}, ${sqlStr(diff)}, ${sqlStr(p.passage_group_id)}, ${sqlStr(p.passage_title)})`,
      );
    }
    readingGroups.push({
      groupId: p.passage_group_id,
      partNumber: p.part_number,
      title: p.passage_title,
      questionIds: qIds,
    });
  }

  const sql = `-- IELTS Academic Reading Batch ${b + 1} (${valueRows.length} questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title
) VALUES
${valueRows.join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  part_number = EXCLUDED.part_number,
  question_type = EXCLUDED.question_type,
  passage_or_transcript = EXCLUDED.passage_or_transcript,
  question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json,
  correct_answer = EXCLUDED.correct_answer,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty,
  passage_group_id = EXCLUDED.passage_group_id,
  passage_title = EXCLUDED.passage_title;
`;
  fs.writeFileSync(filePath, sql, "utf8");
}

// 5c. Listening: 15 batches (4 parts = 40 Qs each)
const listeningGroups: { groupId: string; partNumber: number; title: string; questionIds: string[] }[] = [];
let lSeq = 1;
for (let b = 0; b < 15; b++) {
  const parts = allListening.slice(b * 4, b * 4 + 4);
  const padB = String(b + 1).padStart(2, "0");
  const filePath = path.join(SEEDS_DIR, `ielts_listening_batch_${padB}.sql`);
  const valueRows: string[] = [];

  for (const p of parts) {
    const qIds: string[] = [];
    for (const q of p.questions) {
      const id = makeUuid("e1200000", lSeq++);
      qIds.push(id);
      const diff = q.difficulty ?? p.difficulty;
      valueRows.push(
        `(${sqlStr(id)}::uuid, 'ielts', 'listening', ${p.part_number}, ${sqlStr(q.question_type)}, ${sqlStr(p.transcript_text)}, NULL, ${sqlStr(q.question_text)}, ${sqlJsonb(q.options_json)}, ${sqlStr(q.correct_answer)}, ${sqlStr(q.explanation)}, ${sqlStr(diff)}, ${sqlStr(p.passage_group_id)}, ${sqlStr(p.passage_title)})`,
      );
    }
    listeningGroups.push({
      groupId: p.passage_group_id,
      partNumber: p.part_number,
      title: p.passage_title,
      questionIds: qIds,
    });
  }

  const sql = `-- IELTS Academic Listening Batch ${b + 1} (${valueRows.length} questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title
) VALUES
${valueRows.join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  part_number = EXCLUDED.part_number,
  question_type = EXCLUDED.question_type,
  passage_or_transcript = EXCLUDED.passage_or_transcript,
  question_text = EXCLUDED.question_text,
  options_json = EXCLUDED.options_json,
  correct_answer = EXCLUDED.correct_answer,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty,
  passage_group_id = EXCLUDED.passage_group_id,
  passage_title = EXCLUDED.passage_title;
`;
  fs.writeFileSync(filePath, sql, "utf8");
}

// 5d. Writing (60)
const allWriting = [...WRITING_T1, ...WRITING_T2];
const writingSql = `-- IELTS Academic Writing Bank (30 Task 1 + 30 Task 2 = 60 prompts)
INSERT INTO public.writing_prompts (
  id, exam_type, task_type, title, prompt_text,
  visual_data_json, min_words, sample_answer, rubric_json
) VALUES
${allWriting
  .map(
    (w) =>
      `(${sqlStr(w.id)}::uuid, 'ielts', ${sqlStr(w.task_type)}, ${sqlStr(w.title)}, ${sqlStr(w.prompt_text)}, ${sqlJsonb(w.visual_data_json)}, ${w.min_words}, ${sqlStr(w.sample_answer)}, ${sqlJsonb(w.rubric_json)})`,
  )
  .join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  task_type = EXCLUDED.task_type,
  title = EXCLUDED.title,
  prompt_text = EXCLUDED.prompt_text,
  visual_data_json = EXCLUDED.visual_data_json,
  min_words = EXCLUDED.min_words,
  sample_answer = EXCLUDED.sample_answer,
  rubric_json = EXCLUDED.rubric_json;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ielts_writing_60.sql"), writingSql, "utf8");

// 5e. Speaking (60)
const speakingSql = `-- IELTS Speaking Bank (60 prompts across Parts 1, 2, 3)
INSERT INTO public.speaking_prompts (
  id, exam_type, part_label, topic, cue_card_bullets_json,
  prep_sec, speak_sec, sample_answer, follow_up_questions_json
) VALUES
${SPEAKING_60.map(
  (s) =>
    `(${sqlStr(s.id)}::uuid, 'ielts', ${sqlStr(s.part_label)}, ${sqlStr(s.topic)}, ${sqlJsonb(s.cue_card_bullets_json)}, ${s.prep_sec}, ${s.speak_sec}, ${sqlStr(s.sample_answer)}, ${sqlJsonb(s.follow_up_questions_json)})`,
).join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  part_label = EXCLUDED.part_label,
  topic = EXCLUDED.topic,
  cue_card_bullets_json = EXCLUDED.cue_card_bullets_json,
  prep_sec = EXCLUDED.prep_sec,
  speak_sec = EXCLUDED.speak_sec,
  sample_answer = EXCLUDED.sample_answer,
  follow_up_questions_json = EXCLUDED.follow_up_questions_json;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ielts_speaking_60.sql"), speakingSql, "utf8");

// 5f. Lessons (8)
const lessonsSql = `-- IELTS Strategy Lessons (+8 new lessons, order_index 5..12)
INSERT INTO public.lessons (
  id, section, domain, title, content_markdown, order_index, exam_type
) VALUES
${IELTS_LESSONS.map(
  (l) =>
    `(${sqlStr(l.id)}::uuid, ${sqlStr(l.section)}, ${sqlStr(l.domain)}, ${sqlStr(l.title)}, ${sqlStr(l.content_markdown)}, ${l.order_index}, 'ielts')`,
).join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section,
  domain = EXCLUDED.domain,
  title = EXCLUDED.title,
  content_markdown = EXCLUDED.content_markdown,
  order_index = EXCLUDED.order_index;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ielts_lessons_8.sql"), lessonsSql, "utf8");

// 5g. Write validated IDs for build-30-ielts-mocks.ts
fs.writeFileSync(
  OUT_IDS_JSON,
  JSON.stringify(
    {
      readingGroups,
      listeningGroups,
      writingT1Ids: WRITING_T1.map((w) => w.id),
      writingT2Ids: WRITING_T2.map((w) => w.id),
      speakingPart23Ids: SPEAKING_60.slice(0, 30).map((s) => s.id),
      speakingPart1Ids: SPEAKING_60.slice(30, 60).map((s) => s.id),
    },
    null,
    2,
  ),
  "utf8",
);

console.log(`Emitted 43 SQL seed files to supabase/seeds/ and IDs to ${OUT_IDS_JSON}`);
