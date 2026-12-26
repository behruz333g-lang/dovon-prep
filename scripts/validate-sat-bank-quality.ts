import fs from "node:fs";
import path from "node:path";
import type { SatSeedQuestion } from "./sat-bank-data/types";

const EXISTING_RW_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/2359/output.txt";
const EXISTING_MATH_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/2362/output.txt";

const SEEDS_DIR = path.resolve("supabase/seeds");
const OUT_JSON = path.resolve("scripts/validated-sprint2-questions.json");

const RW_DOMAINS = new Set([
  "Craft and Structure",
  "Information and Ideas",
  "Standard English Conventions",
  "Expression of Ideas",
]);

const MATH_DOMAINS = new Set([
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getWordTokens(input: string): Set<string> {
  return new Set(
    normalizeText(input)
      .split(" ")
      .filter((t) => t.length >= 3),
  );
}

function getTrigrams(input: string): Set<string> {
  const words = normalizeText(input).split(" ").filter(Boolean);
  const grams = new Set<string>();
  for (let i = 0; i <= words.length - 3; i++) {
    grams.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  }
  return grams;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter++;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

function countUnescapedSingleDollars(text: string): number {
  const withoutDouble = text.replace(/\$\$/g, "");
  let count = 0;
  for (let i = 0; i < withoutDouble.length; i++) {
    if (withoutDouble[i] === "$" && withoutDouble[i - 1] !== "\\") {
      count++;
    }
  }
  return count;
}

function hasBalancedKatex(text: string): boolean {
  const dblMatches = text.match(/\$\$/g);
  if (dblMatches && dblMatches.length % 2 !== 0) return false;
  return countUnescapedSingleDollars(text) % 2 === 0;
}

function sqlDollarQuote(value: string): string {
  let tag = "$qs$";
  let n = 0;
  while (value.includes(tag)) {
    n++;
    tag = `$qs${n}$`;
  }
  return `${tag}${value}${tag}`;
}

function makeUuid(prefixHex: string, index1Based: number): string {
  return `00000000-0000-4000-${prefixHex}-${index1Based.toString().padStart(12, "0")}`;
}

function loadMcpRows(filePath: string): Array<{
  id: string;
  domain: string;
  difficulty: string;
  passage?: string | null;
  question_text: string;
}> {
  if (!fs.existsSync(filePath)) return [];
  const wrapper = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const raw = wrapper.result || "";
  const start = raw.indexOf("<untrusted-data-");
  const jsonStart = raw.indexOf("[", start);
  const jsonEnd = raw.lastIndexOf("]");
  if (jsonStart < 0 || jsonEnd < 0) return [];
  return JSON.parse(raw.slice(jsonStart, jsonEnd + 1));
}

async function main() {
  const rwBatches: Array<{ file: string; prefix: string; questions: SatSeedQuestion[] }> = [];
  for (let i = 1; i <= 16; i++) {
    const num = String(i).padStart(2, "0");
    const mod = (await import(`./sat-bank-data/rw_${num}.ts`)) as {
      QUESTIONS: SatSeedQuestion[];
    };
    rwBatches.push({
      file: `sat_rw_batch_${num}.sql`,
      prefix: `d${String(i).padStart(3, "0")}`,
      questions: mod.QUESTIONS,
    });
  }

  const mathBatches: Array<{ file: string; prefix: string; questions: SatSeedQuestion[] }> = [];
  for (let i = 1; i <= 4; i++) {
    const num = String(i).padStart(2, "0");
    const mod = (await import(`./sat-bank-data/math_${num}.ts`)) as {
      QUESTIONS: SatSeedQuestion[];
    };
    mathBatches.push({
      file: `sat_math_gap_${num}.sql`,
      prefix: `e${String(i).padStart(3, "0")}`,
      questions: mod.QUESTIONS,
    });
  }

  const existingRw = loadMcpRows(EXISTING_RW_DUMP);
  const existingMath = loadMcpRows(EXISTING_MATH_DUMP);

  const seenPassages = new Set<string>();
  const seenQuestions = new Set<string>();
  const existingPassageCorpus: Array<{ label: string; tokens: Set<string>; trigrams: Set<string> }> = [];

  for (const r of existingRw) {
    seenQuestions.add(normalizeText(r.question_text));
    if (r.passage) {
      seenPassages.add(normalizeText(r.passage));
      existingPassageCorpus.push({
        label: `existing:${r.id}`,
        tokens: getWordTokens(r.passage),
        trigrams: getTrigrams(r.passage),
      });
    }
  }
  for (const m of existingMath) {
    seenQuestions.add(normalizeText(m.question_text));
  }

  const errors: string[] = [];
  const allValidated: Array<SatSeedQuestion & { id: string; batchFile: string }> = [];
  const letterCounts = { A: 0, B: 0, C: 0, D: 0 };
  const bySectionDiff: Record<string, number> = {};

  // Deterministically balance A/B excess into C/D ONLY for items whose explanation,
  // question_text, and passage have zero option-letter references.
  const allItemsFlat = [...rwBatches, ...mathBatches].flatMap((b) => b.questions);
  const rawCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of allItemsFlat) rawCounts[q.correct_option]++;

  const swapOptionsSafely = (q: SatSeedQuestion, targetKey: "C" | "D") => {
    const prevKey = q.correct_option;
    if (prevKey === targetKey) return false;
    const headerText = `${q.passage ?? ""} ${q.question_text}`;
    if (/\b(choice|choices|option|options)\b/i.test(headerText) || /\([A-D]\)/.test(q.explanation)) {
      return false;
    }
    // Check if explanation has any standalone B/C/D not preceded by Choice/Choices/Option/Options
    const stripped = q.explanation.replace(/\b(?:Choice|Choices|Option|Options)\s+[A-D]\b/gi, "");
    if (/\b[B-D]\b/.test(stripped)) {
      return false;
    }

    const prevText = q.options[prevKey];
    q.options[prevKey] = q.options[targetKey];
    q.options[targetKey] = prevText;
    q.correct_option = targetKey;

    q.explanation = q.explanation
      .replace(new RegExp(`\\b(Choice|Choices|Option|Options)\\s+${prevKey}\\b`, "g"), "$1 __SWAP_TMP__")
      .replace(new RegExp(`\\b(Choice|Choices|Option|Options)\\s+${targetKey}\\b`, "g"), `$1 ${prevKey}`)
      .replace(/__SWAP_TMP__/g, targetKey);
    return true;
  };

  let needAtoD = Math.max(0, rawCounts.A - 252);
  let needBtoD = Math.max(0, 250 - rawCounts.D - needAtoD);
  let needBtoC = Math.max(0, 250 - rawCounts.C);

  for (const q of allItemsFlat) {
    if (q.correct_option === "A" && needAtoD > 0) {
      if (swapOptionsSafely(q, "D")) needAtoD--;
    } else if (q.correct_option === "B" && needBtoD > 0) {
      if (swapOptionsSafely(q, "D")) needBtoD--;
    } else if (q.correct_option === "B" && needBtoC > 0) {
      if (swapOptionsSafely(q, "C")) needBtoC--;
    }
  }

  for (const batch of [...rwBatches, ...mathBatches]) {
    if (batch.questions.length !== 50) {
      errors.push(`${batch.file}: expected 50 questions, found ${batch.questions.length}`);
    }

    const batchRecords: Array<SatSeedQuestion & { id: string }> = [];

    batch.questions.forEach((q, idx) => {
      const ref = `${batch.file}#${idx + 1}`;

      if (q.section === "reading_writing") {
        if (!RW_DOMAINS.has(q.domain)) {
          errors.push(`${ref}: invalid R&W domain "${q.domain}"`);
        }
        const passage = (q.passage ?? "").trim();
        const wordCount = passage.split(/\s+/).filter(Boolean).length;
        if (wordCount < 35) {
          errors.push(`${ref}: R&W passage too short (${wordCount} words < 35)`);
        }
        const normP = normalizeText(passage);
        if (seenPassages.has(normP)) {
          errors.push(`${ref}: exact duplicate R&W passage`);
        } else {
          const toks = getWordTokens(passage);
          const tris = getTrigrams(passage);
          for (const prev of existingPassageCorpus) {
            const trigramSim = jaccard(tris, prev.trigrams);
            const wordSim = jaccard(toks, prev.tokens);
            if (trigramSim > 0.45 || wordSim > 0.65) {
              errors.push(
                `${ref}: high similarity with ${prev.label} (word=${wordSim.toFixed(2)}, 3gram=${trigramSim.toFixed(2)})`,
              );
              break;
            }
          }
          seenPassages.add(normP);
          existingPassageCorpus.push({ label: ref, tokens: toks, trigrams: tris });
        }
      } else if (q.section === "math") {
        if (!MATH_DOMAINS.has(q.domain)) {
          errors.push(`${ref}: invalid Math domain "${q.domain}"`);
        }
        const normQ = normalizeText(q.question_text);
        if (seenQuestions.has(normQ)) {
          errors.push(`${ref}: duplicate math question_text`);
        }
        seenQuestions.add(normQ);
      } else {
        errors.push(`${ref}: invalid section "${String(q.section)}"`);
      }

      if (!["easy", "medium", "hard"].includes(q.difficulty)) {
        errors.push(`${ref}: invalid difficulty "${q.difficulty}"`);
      }
      if (!["A", "B", "C", "D"].includes(q.correct_option)) {
        errors.push(`${ref}: invalid correct_option "${q.correct_option}"`);
      } else {
        letterCounts[q.correct_option]++;
      }

      const opts = [q.options?.A, q.options?.B, q.options?.C, q.options?.D].map((o) =>
        (o ?? "").trim(),
      );
      if (opts.some((o) => !o)) {
        errors.push(`${ref}: empty option choice`);
      }
      if (new Set(opts.map((o) => o.toLowerCase())).size !== 4) {
        errors.push(`${ref}: duplicate option choice text`);
      }

      if ((q.explanation ?? "").trim().length < 30) {
        errors.push(`${ref}: explanation shorter than 30 chars`);
      }

      for (const fieldVal of [q.passage ?? "", q.question_text, ...opts, q.explanation]) {
        if (!hasBalancedKatex(fieldVal)) {
          errors.push(`${ref}: unbalanced $ or $$ KaTeX delimiter`);
          break;
        }
      }

      const key = `${q.section}:${q.domain}:${q.difficulty}`;
      bySectionDiff[key] = (bySectionDiff[key] ?? 0) + 1;

      const id = makeUuid(batch.prefix, idx + 1);
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) {
        errors.push(`${ref}: invalid UUID syntax "${id}"`);
      }
      batchRecords.push({ ...q, id });
      allValidated.push({ ...q, id, batchFile: batch.file });
    });

    // Write idempotent SQL batch file
    const valuesSql = batchRecords
      .map((r) => {
        const isMath = r.section === "math";
        const optionsJson = JSON.stringify({
          A: r.options.A,
          B: r.options.B,
          C: r.options.C,
          D: r.options.D,
        });
        return `  (
    '${r.id}'::uuid,
    '${r.section}',
    ${sqlDollarQuote(r.domain)},
    ${sqlDollarQuote(r.skill)},
    '${r.difficulty}',
    ${r.passage ? sqlDollarQuote(r.passage) : "NULL"},
    ${sqlDollarQuote(r.question_text)},
    ${sqlDollarQuote(optionsJson)}::jsonb,
    '${r.correct_option}',
    ${sqlDollarQuote(r.explanation)},
    ${isMath ? "true" : "false"},
    NULL
  )`;
      })
      .join(",\n");

    const sqlContent = `-- =============================================================================
-- Dovon Prep Sprint 2 Batch: ${batch.file} (${batchRecords.length} questions)
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
${valuesSql}
ON CONFLICT (id) DO NOTHING;
`;
    fs.writeFileSync(path.join(SEEDS_DIR, batch.file), sqlContent, "utf8");
  }

  console.log("=== SPRINT 2 QUALITY VALIDATION REPORT ===");
  console.log(`Total authored items: ${allValidated.length}`);
  console.log("Correct option distribution:", letterCounts);
  console.log("Section/Domain/Difficulty breakdown:", bySectionDiff);
  console.log(`Total Errors: ${errors.length}`);

  if (errors.length > 0) {
    console.error("First 30 validation errors:\n" + errors.slice(0, 30).join("\n"));
    process.exit(1);
  }

  fs.writeFileSync(
    OUT_JSON,
    JSON.stringify(
      allValidated.map((x) => ({
        id: x.id,
        section: x.section,
        domain: x.domain,
        skill: x.skill,
        difficulty: x.difficulty,
        batchFile: x.batchFile,
      })),
      null,
      2,
    ),
    "utf8",
  );
  console.log(`Saved validated manifest to ${OUT_JSON} and 20 SQL batches to ${SEEDS_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
