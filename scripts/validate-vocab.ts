import fs from "node:fs";
import path from "node:path";
import { ENRICH_01 } from "./vocab-data/enrich_01.mjs";
import { ENRICH_02 } from "./vocab-data/enrich_02.mjs";
import { ENRICH_03 } from "./vocab-data/enrich_03.mjs";
import { ENRICH_04 } from "./vocab-data/enrich_04.mjs";
import { SAT_CORE_HIGH } from "./vocab-data/sat_core_high.mjs";
import { SAT_RARE_ELITE } from "./vocab-data/sat_rare_elite.mjs";

type EnrichmentEntry = [
  "noun" | "verb" | "adjective" | "adverb",
  "high_frequency" | "medium_frequency" | "rare_elite",
  string[],
  string[],
  string,
];

type RawWord = {
  num: number;
  page: number;
  word: string;
  definition: string;
  uzbek_translation: string;
  russian_translation: string;
};

type CuratedEntry = [
  string,
  "noun" | "verb" | "adjective" | "adverb",
  string,
  string,
  string,
  string[],
  string[],
  string,
];

export type ValidatedVocab = {
  id: string;
  exam_type: "sat";
  word: string;
  part_of_speech: "noun" | "verb" | "adjective" | "adverb";
  frequency_tier: "high_frequency" | "medium_frequency" | "rare_elite";
  definition: string;
  uzbek_translation: string;
  russian_translation: string;
  context_sentence: string;
  synonyms: string[];
  antonyms: string[];
  source_tag: "user_650" | "sat_core_high" | "sat_rare_elite";
};

const VALID_POS = new Set(["noun", "verb", "adjective", "adverb"]);
const VALID_TIERS = new Set(["high_frequency", "medium_frequency", "rare_elite"]);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sqlDollar(value: string): string {
  let tag = "seed";
  while (value.includes(`$${tag}$`)) {
    tag += "x";
  }
  return `$${tag}$${value}$${tag}$`;
}

function sqlTextArray(items: string[]): string {
  if (items.length === 0) return "'{}'::text[]";
  return `ARRAY[${items.map((item) => sqlDollar(item)).join(", ")}]::text[]`;
}

function normalizeWordDisplay(word: string): string {
  const cleaned = word.trim().replace(/\s+/g, " ");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function makeUuid(batchIndex: number, itemIndex: number): string {
  const batchHex = `d${batchIndex.toString().padStart(3, "0")}`;
  const itemHex = itemIndex.toString().padStart(12, "0");
  return `00000000-0000-4000-${batchHex}-${itemHex}`;
}

function main() {
  const root = process.cwd();
  const rawPath = path.join(root, "scripts", "extracted-650-raw.json");
  const rawWords = JSON.parse(fs.readFileSync(rawPath, "utf8")) as RawWord[];

  const enrichMap: Record<number, EnrichmentEntry> = {
    ...(ENRICH_01 as unknown as Record<number, EnrichmentEntry>),
    ...(ENRICH_02 as unknown as Record<number, EnrichmentEntry>),
    ...(ENRICH_03 as unknown as Record<number, EnrichmentEntry>),
    ...(ENRICH_04 as unknown as Record<number, EnrichmentEntry>),
  };

  const errors: string[] = [];
  const warnings: string[] = [];
  const seenWords = new Set<string>();
  const validated: ValidatedVocab[] = [];

  const pushRecord = (record: Omit<ValidatedVocab, "id">) => {
    const key = record.word.trim().toLowerCase();
    if (!key) {
      errors.push(`Empty word in ${record.source_tag}`);
      return;
    }
    if (seenWords.has(key)) {
      warnings.push(`Duplicate word skipped (${record.source_tag}): "${record.word}"`);
      return;
    }
    if (!VALID_POS.has(record.part_of_speech)) {
      errors.push(`Invalid POS "${record.part_of_speech}" for "${record.word}"`);
    }
    if (!VALID_TIERS.has(record.frequency_tier)) {
      errors.push(`Invalid frequency_tier "${record.frequency_tier}" for "${record.word}"`);
    }
    if (!record.definition.trim() || !record.uzbek_translation.trim() || !record.context_sentence.trim()) {
      errors.push(`Missing definition/uz/context for "${record.word}"`);
    }
    if (record.synonyms.length < 2) {
      errors.push(`Fewer than 2 synonyms for "${record.word}"`);
    }
    if (record.antonyms.length < 1) {
      errors.push(`Missing antonym for "${record.word}"`);
    }
    for (const syn of record.synonyms) {
      if (syn.trim().toLowerCase() === key) {
        errors.push(`Synonym matches target word "${record.word}"`);
      }
    }
    for (const ant of record.antonyms) {
      if (ant.trim().toLowerCase() === key) {
        errors.push(`Antonym matches target word "${record.word}"`);
      }
    }
    const wordRegex = new RegExp(`\\b${escapeRegex(key)}\\b`, "i");
    if (!wordRegex.test(record.context_sentence)) {
      errors.push(`Context sentence does not contain exact word "${record.word}": ${record.context_sentence}`);
    }

    seenWords.add(key);
    validated.push({
      id: "",
      ...record,
    });
  };

  // 1. User 650 (649 unique words)
  for (const raw of rawWords) {
    const enrich = enrichMap[raw.num];
    if (!enrich) {
      errors.push(`Missing enrichment for #${raw.num} (${raw.word})`);
      continue;
    }
    const [pos, tier, synonyms, antonyms, contextSentence] = enrich;
    pushRecord({
      exam_type: "sat",
      word: normalizeWordDisplay(raw.word),
      part_of_speech: pos,
      frequency_tier: tier,
      definition: raw.definition.trim(),
      uzbek_translation: raw.uzbek_translation.trim(),
      russian_translation: raw.russian_translation.trim(),
      context_sentence: contextSentence.trim(),
      synonyms: synonyms.map((s) => s.trim()),
      antonyms: antonyms.map((a) => a.trim()),
      source_tag: "user_650",
    });
  }

  // 2. Curated High-Frequency Core (+200 target)
  for (const item of SAT_CORE_HIGH as CuratedEntry[]) {
    const [word, pos, def, uz, ru, synonyms, antonyms, contextSentence] = item;
    pushRecord({
      exam_type: "sat",
      word: normalizeWordDisplay(word),
      part_of_speech: pos,
      frequency_tier: "high_frequency",
      definition: def.trim(),
      uzbek_translation: uz.trim(),
      russian_translation: ru.trim(),
      context_sentence: contextSentence.trim(),
      synonyms: synonyms.map((s) => s.trim()),
      antonyms: antonyms.map((a) => a.trim()),
      source_tag: "sat_core_high",
    });
  }

  // 3. Curated Rare / Elite (+150 target)
  for (const item of SAT_RARE_ELITE as CuratedEntry[]) {
    const [word, pos, def, uz, ru, synonyms, antonyms, contextSentence] = item;
    pushRecord({
      exam_type: "sat",
      word: normalizeWordDisplay(word),
      part_of_speech: pos,
      frequency_tier: "rare_elite",
      definition: def.trim(),
      uzbek_translation: uz.trim(),
      russian_translation: ru.trim(),
      context_sentence: contextSentence.trim(),
      synonyms: synonyms.map((s) => s.trim()),
      antonyms: antonyms.map((a) => a.trim()),
      source_tag: "sat_rare_elite",
    });
  }

  // Counts
  const bySource: Record<string, number> = {};
  const byTier: Record<string, number> = {};
  for (const row of validated) {
    bySource[row.source_tag] = (bySource[row.source_tag] ?? 0) + 1;
    byTier[row.frequency_tier] = (byTier[row.frequency_tier] ?? 0) + 1;
  }

  console.log("Warnings:", warnings.length);
  for (const w of warnings) console.log("  WARN:", w);
  console.log("Errors:", errors.length);
  for (const e of errors.slice(0, 40)) console.log("  ERR:", e);
  if (errors.length > 40) console.log(`  ... and ${errors.length - 40} more errors`);

  console.log("Summary:", {
    total: validated.length,
    bySource,
    byTier,
  });

  if (errors.length > 0) {
    process.exit(1);
  }
  if ((bySource.sat_core_high ?? 0) < 200) {
    console.error(`sat_core_high is ${bySource.sat_core_high}, expected >= 200`);
    process.exit(1);
  }
  if ((bySource.sat_rare_elite ?? 0) < 150) {
    console.error(`sat_rare_elite is ${bySource.sat_rare_elite}, expected >= 150`);
    process.exit(1);
  }

  // Assign deterministic UUIDs and write batches (~100 per file)
  const batchSize = 100;
  const seedsDir = path.join(root, "supabase", "seeds");
  for (const existing of fs.readdirSync(seedsDir)) {
    if (existing.startsWith("vocab_batch_") && existing.endsWith(".sql")) {
      fs.unlinkSync(path.join(seedsDir, existing));
    }
  }

  let batchCount = 0;
  for (let i = 0; i < validated.length; i += batchSize) {
    batchCount += 1;
    const slice = validated.slice(i, i + batchSize);
    slice.forEach((row, idx) => {
      row.id = makeUuid(batchCount, idx + 1);
    });

    const valuesSql = slice
      .map(
        (row) =>
          `  (${sqlDollar(row.id)}::uuid, 'sat', ${sqlDollar(row.word)}, ${sqlDollar(row.part_of_speech)}, ${sqlDollar(row.frequency_tier)}, ${sqlDollar(row.definition)}, ${sqlDollar(row.uzbek_translation)}, ${sqlDollar(row.russian_translation)}, ${sqlDollar(row.context_sentence)}, ${sqlTextArray(row.synonyms)}, ${sqlTextArray(row.antonyms)}, ${sqlDollar(row.source_tag)})`,
      )
      .join(",\n");

    const sql = `-- Official SAT Vocabulary Batch ${batchCount} (${slice.length} words)
INSERT INTO public.vocabulary_bank (
  id,
  exam_type,
  word,
  part_of_speech,
  frequency_tier,
  definition,
  uzbek_translation,
  russian_translation,
  context_sentence,
  synonyms,
  antonyms,
  source_tag
)
VALUES
${valuesSql}
ON CONFLICT (exam_type, lower(word)) DO NOTHING;
`;

    const fileName = `vocab_batch_${batchCount.toString().padStart(2, "0")}.sql`;
    fs.writeFileSync(path.join(seedsDir, fileName), sql, "utf8");
  }

  fs.writeFileSync(
    path.join(root, "scripts", "validated-vocab.json"),
    JSON.stringify(validated, null, 2),
    "utf8",
  );
  console.log(`Generated ${batchCount} SQL batches in supabase/seeds/ and scripts/validated-vocab.json`);
}

main();
