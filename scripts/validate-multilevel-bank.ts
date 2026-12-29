import fs from "node:fs";
import path from "node:path";

import { ML_VOCAB_U01_04 } from "./ml-bank-data/ml_vocab_u01_04.ts";
import { ML_VOCAB_U05_08 } from "./ml-bank-data/ml_vocab_u05_08.ts";
import { ML_VOCAB_U09_12 } from "./ml-bank-data/ml_vocab_u09_12.ts";
import { ML_VOCAB_U13_16 } from "./ml-bank-data/ml_vocab_u13_16.ts";
import { ML_VOCAB_U17_20 } from "./ml-bank-data/ml_vocab_u17_20.ts";

import { ML_READING_01_03 } from "./ml-bank-data/ml_reading_01_03.ts";
import { ML_READING_04_06 } from "./ml-bank-data/ml_reading_04_06.ts";
import { ML_READING_07_09 } from "./ml-bank-data/ml_reading_07_09.ts";
import { ML_READING_10_12 } from "./ml-bank-data/ml_reading_10_12.ts";
import { ML_READING_13_15 } from "./ml-bank-data/ml_reading_13_15.ts";

import { ML_LISTENING_01_03 } from "./ml-bank-data/ml_listening_01_03.ts";
import { ML_LISTENING_04_06 } from "./ml-bank-data/ml_listening_04_06.ts";
import { ML_LISTENING_07_09 } from "./ml-bank-data/ml_listening_07_09.ts";
import { ML_LISTENING_10_12 } from "./ml-bank-data/ml_listening_10_12.ts";
import { ML_LISTENING_13_15 } from "./ml-bank-data/ml_listening_13_15.ts";

import { ML_WRITING_T1 } from "./ml-bank-data/ml_writing_t1.ts";
import { ML_WRITING_T2 } from "./ml-bank-data/ml_writing_t2.ts";
import { ML_SPEAKING_30 } from "./ml-bank-data/ml_speaking_30.ts";
import { ML_LESSONS_8 } from "./ml-bank-data/ml_lessons_8.ts";

const SEEDS_DIR = path.resolve("supabase/seeds");
const OUT_IDS_JSON = path.resolve("scripts/validated-ml-ids.json");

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
  ...ML_VOCAB_U01_04,
  ...ML_VOCAB_U05_08,
  ...ML_VOCAB_U09_12,
  ...ML_VOCAB_U13_16,
  ...ML_VOCAB_U17_20,
];

if (allVocab.length !== 800) {
  errors.push(`Expected 800 Multilevel vocab entries, got ${allVocab.length}`);
}

const seenWords = new Set<string>();
const unitCounts = new Map<number, number>();
for (const v of allVocab) {
  const key = v.word.trim().toLowerCase();
  if (!key) errors.push("Empty vocab word");
  if (seenWords.has(key)) errors.push(`Duplicate vocab word: ${v.word}`);
  seenWords.add(key);

  if (!["B1", "B2", "C1"].includes(v.cefr_level)) {
    errors.push(`Invalid CEFR level for ${v.word}: ${v.cefr_level}`);
  }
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

// 2. Validate Reading (15 papers × 5 parts = 75 parts, 525 Qs)
const allReading = [
  ...ML_READING_01_03,
  ...ML_READING_04_06,
  ...ML_READING_07_09,
  ...ML_READING_10_12,
  ...ML_READING_13_15,
];

if (allReading.length !== 75) {
  errors.push(`Expected 75 Multilevel Reading parts, got ${allReading.length}`);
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
        `Reading similarity > 0.55 (${sim.toFixed(3)}) between ${readingShingles[i].id} and ${readingShingles[j].id}`,
      );
    }
  }
}

const expectedReadingCounts: Record<number, number> = { 1: 6, 2: 8, 3: 6, 4: 9, 5: 6 };
let readingQCount = 0;
for (const p of allReading) {
  const exp = expectedReadingCounts[p.part_number];
  if (p.questions.length !== exp) {
    errors.push(`Reading ${p.passage_group_id} has ${p.questions.length} Qs (expected ${exp})`);
  }
  for (const q of p.questions) {
    readingQCount++;
    if (!q.question_text?.trim()) errors.push(`Empty question_text in ${p.passage_group_id}`);
    if (!q.correct_answer?.trim()) errors.push(`Empty correct_answer in ${p.passage_group_id}`);
    if (!q.explanation?.trim() || q.explanation.trim().length < 20) {
      errors.push(`Short/empty explanation in ${p.passage_group_id}`);
    }
    if (q.question_type === "tfni") {
      if (!["True", "False", "No Information"].includes(q.correct_answer)) {
        errors.push(`Invalid TFNI answer "${q.correct_answer}" in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "mcq") {
      if (!Array.isArray(q.options_json) || q.options_json.length !== 4 || new Set(q.options_json).size !== 4) {
        errors.push(`MCQ in ${p.passage_group_id} must have 4 unique options`);
      } else if (!q.options_json.includes(q.correct_answer)) {
        errors.push(`MCQ correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "gap_fill") {
      const ansWc = wordCount(q.correct_answer);
      if (ansWc < 1 || ansWc > 2) {
        errors.push(`Reading gap_fill "${q.correct_answer}" in ${p.passage_group_id} has ${ansWc} words`);
      }
      if (p.part_number === 5 && !p.passage_text.toLowerCase().includes(q.correct_answer.toLowerCase())) {
        errors.push(`Reading P5 gap_fill "${q.correct_answer}" not verbatim in ${p.passage_group_id}`);
      }
    }
  }
}

// 3. Validate Listening (15 papers × 6 parts = 90 parts, 525 Qs)
const allListening = [
  ...ML_LISTENING_01_03,
  ...ML_LISTENING_04_06,
  ...ML_LISTENING_07_09,
  ...ML_LISTENING_10_12,
  ...ML_LISTENING_13_15,
];

if (allListening.length !== 90) {
  errors.push(`Expected 90 Multilevel Listening parts, got ${allListening.length}`);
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
        `Listening similarity > 0.55 (${sim.toFixed(3)}) between ${listeningShingles[i].id} and ${listeningShingles[j].id}`,
      );
    }
  }
}

const expectedListeningCounts: Record<number, number> = { 1: 8, 2: 6, 3: 4, 4: 5, 5: 6, 6: 6 };
let listeningQCount = 0;
for (const p of allListening) {
  const exp = expectedListeningCounts[p.part_number];
  if (p.questions.length !== exp) {
    errors.push(`Listening ${p.passage_group_id} has ${p.questions.length} Qs (expected ${exp})`);
  }
  if (p.part_number === 4) {
    if (!p.visual_map_json || !Array.isArray(p.visual_map_json.zones) || p.visual_map_json.zones.length < 5) {
      errors.push(`Listening P4 ${p.passage_group_id} missing valid visual_map_json`);
    }
  }
  for (const q of p.questions) {
    listeningQCount++;
    if (!q.question_text?.trim()) errors.push(`Empty question_text in ${p.passage_group_id}`);
    if (!q.correct_answer?.trim()) errors.push(`Empty correct_answer in ${p.passage_group_id}`);
    if (!q.explanation?.trim() || q.explanation.trim().length < 20) {
      errors.push(`Short/empty explanation in ${p.passage_group_id}`);
    }
    if (q.question_type === "mcq") {
      if (!Array.isArray(q.options_json) || q.options_json.length !== 4 || new Set(q.options_json).size !== 4) {
        errors.push(`MCQ in ${p.passage_group_id} must have 4 unique options`);
      } else if (!q.options_json.includes(q.correct_answer)) {
        errors.push(`MCQ correct_answer not in options_json in ${p.passage_group_id}`);
      }
    } else if (q.question_type === "gap_fill") {
      const ansWc = wordCount(q.correct_answer);
      if (ansWc < 1 || ansWc > 2) {
        errors.push(`Listening gap_fill "${q.correct_answer}" in ${p.passage_group_id} has ${ansWc} words`);
      }
      if (!p.transcript_text.toLowerCase().includes(q.correct_answer.toLowerCase())) {
        errors.push(`Listening gap_fill "${q.correct_answer}" not verbatim in ${p.passage_group_id}`);
      }
    }
  }
}

// 4. Validate Writing (90), Speaking (30), Lessons (8)
const allWriting = [...ML_WRITING_T1, ...ML_WRITING_T2];
if (allWriting.length !== 90) errors.push(`Expected 90 Multilevel writing prompts, got ${allWriting.length}`);
if (ML_SPEAKING_30.length !== 30) errors.push(`Expected 30 Multilevel speaking sets, got ${ML_SPEAKING_30.length}`);
if (ML_LESSONS_8.length !== 8) errors.push(`Expected 8 Multilevel lessons, got ${ML_LESSONS_8.length}`);

for (const w of allWriting) {
  if (wordCount(w.sample_answer) < w.min_words) {
    errors.push(`Writing ${w.id} sample_answer < ${w.min_words} words`);
  }
}
for (const s of ML_SPEAKING_30) {
  if (!s.part_data_json?.part1_2?.picture_a || !s.part_data_json?.part3?.for_points?.length) {
    errors.push(`Speaking ${s.id} missing structured part_data_json`);
  }
}

if (errors.length > 0) {
  console.error(`VALIDATION FAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 50)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: Vocab=${allVocab.length} (Unique=${seenWords.size}), Reading=${readingQCount} Qs (${allReading.length} parts), Listening=${listeningQCount} Qs (${allListening.length} parts), Writing=${allWriting.length}, Speaking=${ML_SPEAKING_30.length}, Lessons=${ML_LESSONS_8.length}`,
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
  const filePath = path.join(SEEDS_DIR, `ml_vocab_units_${pad1}_${pad2}.sql`);
  const values = rows
    .map(
      (v) =>
        `('multilevel', ${sqlStr(v.word)}, ${sqlStr(v.part_of_speech)}, ${v.unit_number}, ${sqlStr(v.topic_unit)}, ${sqlStr(v.cefr_level)}, ${sqlStr(v.frequency_tier)}, ${sqlStr(v.definition)}, ${sqlStr(v.uzbek_translation)}, ${sqlStr(v.russian_translation)}, ${sqlStr(v.context_sentence)}, ${sqlTextArray(v.collocations)}, ${sqlTextArray(v.synonyms)}, ${sqlTextArray(v.antonyms)}, 'multilevel_cefr_20')`,
    )
    .join(",\n");

  const sql = `-- Multilevel Vocabulary Units ${u1} & ${u2} (${rows.length} words)
INSERT INTO public.vocabulary_bank (
  exam_type, word, part_of_speech, unit_number, topic_unit,
  cefr_level, frequency_tier, definition, uzbek_translation, russian_translation,
  context_sentence, collocations, synonyms, antonyms, source_tag
) VALUES
${values}
ON CONFLICT (exam_type, lower(word)) DO UPDATE SET
  part_of_speech = EXCLUDED.part_of_speech,
  unit_number = EXCLUDED.unit_number,
  topic_unit = EXCLUDED.topic_unit,
  cefr_level = EXCLUDED.cefr_level,
  frequency_tier = EXCLUDED.frequency_tier,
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

// 5b. Reading: 15 paper files (5 parts = 35 Qs each)
const readingGroups: { groupId: string; partNumber: number; title: string; questionIds: string[] }[] = [];
let rSeq = 1;
for (let paper = 0; paper < 15; paper++) {
  const parts = allReading.slice(paper * 5, paper * 5 + 5);
  const padP = String(paper + 1).padStart(2, "0");
  const filePath = path.join(SEEDS_DIR, `ml_reading_paper_${padP}.sql`);
  const valueRows: string[] = [];

  for (const p of parts) {
    const qIds: string[] = [];
    for (const q of p.questions) {
      const id = makeUuid("f1100000", rSeq++);
      qIds.push(id);
      const diff = q.difficulty ?? p.difficulty;
      valueRows.push(
        `(${sqlStr(id)}::uuid, 'multilevel', 'reading', ${p.part_number}, ${sqlStr(q.question_type)}, ${sqlStr(p.passage_text)}, NULL, ${sqlStr(q.question_text)}, ${sqlJsonb(q.options_json)}, ${sqlStr(q.correct_answer)}, ${sqlStr(q.explanation)}, ${sqlStr(diff)}, ${sqlStr(p.passage_group_id)}, ${sqlStr(p.passage_title)}, NULL)`,
      );
    }
    readingGroups.push({
      groupId: p.passage_group_id,
      partNumber: p.part_number,
      title: p.passage_title,
      questionIds: qIds,
    });
  }

  const sql = `-- Multilevel Reading Paper ${paper + 1} (${valueRows.length} questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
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
  passage_title = EXCLUDED.passage_title,
  visual_map_json = EXCLUDED.visual_map_json;
`;
  fs.writeFileSync(filePath, sql, "utf8");
}

// 5c. Listening: 15 paper files (6 parts = 35 Qs each)
const listeningGroups: { groupId: string; partNumber: number; title: string; questionIds: string[] }[] = [];
let lSeq = 1;
for (let paper = 0; paper < 15; paper++) {
  const parts = allListening.slice(paper * 6, paper * 6 + 6);
  const padP = String(paper + 1).padStart(2, "0");
  const filePath = path.join(SEEDS_DIR, `ml_listening_paper_${padP}.sql`);
  const valueRows: string[] = [];

  for (const p of parts) {
    const qIds: string[] = [];
    for (const q of p.questions) {
      const id = makeUuid("f1200000", lSeq++);
      qIds.push(id);
      const diff = q.difficulty ?? p.difficulty;
      valueRows.push(
        `(${sqlStr(id)}::uuid, 'multilevel', 'listening', ${p.part_number}, ${sqlStr(q.question_type)}, ${sqlStr(p.transcript_text)}, NULL, ${sqlStr(q.question_text)}, ${sqlJsonb(q.options_json)}, ${sqlStr(q.correct_answer)}, ${sqlStr(q.explanation)}, ${sqlStr(diff)}, ${sqlStr(p.passage_group_id)}, ${sqlStr(p.passage_title)}, ${sqlJsonb(p.visual_map_json ?? null)})`,
      );
    }
    listeningGroups.push({
      groupId: p.passage_group_id,
      partNumber: p.part_number,
      title: p.passage_title,
      questionIds: qIds,
    });
  }

  const sql = `-- Multilevel Listening Paper ${paper + 1} (${valueRows.length} questions)
INSERT INTO public.exam_questions (
  id, exam_type, skill, part_number, question_type,
  passage_or_transcript, audio_url, question_text, options_json,
  correct_answer, explanation, difficulty, passage_group_id, passage_title, visual_map_json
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
  passage_title = EXCLUDED.passage_title,
  visual_map_json = EXCLUDED.visual_map_json;
`;
  fs.writeFileSync(filePath, sql, "utf8");
}

// 5d. Writing (90)
const writingSql = `-- Multilevel Writing Bank (30 Task 1.1 + 30 Task 1.2 + 30 Task 2 = 90 prompts)
INSERT INTO public.writing_prompts (
  id, exam_type, task_type, title, prompt_text,
  visual_data_json, min_words, sample_answer, rubric_json
) VALUES
${allWriting
  .map(
    (w) =>
      `(${sqlStr(w.id)}::uuid, 'multilevel', ${sqlStr(w.task_type)}, ${sqlStr(w.title)}, ${sqlStr(w.prompt_text)}, NULL, ${w.min_words}, ${sqlStr(w.sample_answer)}, ${sqlJsonb(w.rubric_json)})`,
  )
  .join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  task_type = EXCLUDED.task_type,
  title = EXCLUDED.title,
  prompt_text = EXCLUDED.prompt_text,
  min_words = EXCLUDED.min_words,
  sample_answer = EXCLUDED.sample_answer,
  rubric_json = EXCLUDED.rubric_json;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ml_writing_30_sets.sql"), writingSql, "utf8");

// 5e. Speaking (30 complete 4-part sets)
const speakingSql = `-- Multilevel Speaking Bank (30 Complete 4-Part Sets)
INSERT INTO public.speaking_prompts (
  id, exam_type, part_label, topic, cue_card_bullets_json,
  prep_sec, speak_sec, sample_answer, follow_up_questions_json, part_data_json
) VALUES
${ML_SPEAKING_30.map(
  (s) =>
    `(${sqlStr(s.id)}::uuid, 'multilevel', ${sqlStr(s.part_label)}, ${sqlStr(s.topic)}, ${sqlJsonb(s.cue_card_bullets_json)}, ${s.prep_sec}, ${s.speak_sec}, ${sqlStr(s.sample_answer)}, ${sqlJsonb(s.follow_up_questions_json)}, ${sqlJsonb(s.part_data_json)})`,
).join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  part_label = EXCLUDED.part_label,
  topic = EXCLUDED.topic,
  cue_card_bullets_json = EXCLUDED.cue_card_bullets_json,
  prep_sec = EXCLUDED.prep_sec,
  speak_sec = EXCLUDED.speak_sec,
  sample_answer = EXCLUDED.sample_answer,
  follow_up_questions_json = EXCLUDED.follow_up_questions_json,
  part_data_json = EXCLUDED.part_data_json;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ml_speaking_30_sets.sql"), speakingSql, "utf8");

// 5f. Lessons (8)
const lessonsSql = `-- Multilevel Strategy Lessons (+8 new lessons, order_index 5..12)
INSERT INTO public.lessons (
  id, section, domain, title, content_markdown, order_index, exam_type
) VALUES
${ML_LESSONS_8.map(
  (l) =>
    `(${sqlStr(l.id)}::uuid, ${sqlStr(l.section)}, ${sqlStr(l.domain)}, ${sqlStr(l.title)}, ${sqlStr(l.content_markdown)}, ${l.order_index}, 'multilevel')`,
).join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  section = EXCLUDED.section,
  domain = EXCLUDED.domain,
  title = EXCLUDED.title,
  content_markdown = EXCLUDED.content_markdown,
  order_index = EXCLUDED.order_index;
`;
fs.writeFileSync(path.join(SEEDS_DIR, "ml_lessons_8.sql"), lessonsSql, "utf8");

// 5g. Save validated IDs for build-30-multilevel-mocks.ts
const t1_1 = ML_WRITING_T1.filter((w) => w.task_type === "ml_t1_1").map((w) => w.id);
const t1_2 = ML_WRITING_T1.filter((w) => w.task_type === "ml_t1_2").map((w) => w.id);
const t2 = ML_WRITING_T2.map((w) => w.id);

fs.writeFileSync(
  OUT_IDS_JSON,
  JSON.stringify(
    {
      readingGroups,
      listeningGroups,
      writingT1_1Ids: t1_1,
      writingT1_2Ids: t1_2,
      writingT2Ids: t2,
      speakingSetIds: ML_SPEAKING_30.map((s) => s.id),
    },
    null,
    2,
  ),
  "utf8",
);

console.log(`Emitted 43 Multilevel SQL seed files to supabase/seeds/ and IDs to ${OUT_IDS_JSON}`);
