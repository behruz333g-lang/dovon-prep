import fs from "node:fs";
import path from "node:path";

const RW_DOMAINS = new Set([
  "Information and Ideas",
  "Craft and Structure",
  "Expression of Ideas",
  "Standard English Conventions",
]);

const MATH_DOMAINS = new Set([
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
]);

const BATCH_FILES = [
  "supabase/seeds/batch_01_rw.sql",
  "supabase/seeds/batch_02_rw.sql",
  "supabase/seeds/batch_03_rw.sql",
  "supabase/seeds/batch_04_math.sql",
  "supabase/seeds/batch_05_math.sql",
  "supabase/seeds/batch_06_math.sql",
];

interface ParsedRow {
  file: string;
  id: string;
  section: string;
  domain: string;
  skill: string | null;
  difficulty: string;
  passage: string | null;
  questionText: string;
  options: Record<string, string>;
  correctOption: string;
  explanation: string;
  isMath: boolean;
}

function unquoteSeed(token: string): string | null {
  const t = token.trim();
  if (t === "NULL") return null;
  const m = t.match(/^\$seed\$([\s\S]*)\$seed\$(?:::jsonb)?$/);
  return m ? m[1] : t;
}

function splitTupleValues(tupleBody: string): string[] {
  const fields: string[] = [];
  let i = 0;
  const n = tupleBody.length;

  while (i < n) {
    while (i < n && /\s/.test(tupleBody[i])) i++;
    if (i >= n) break;

    if (tupleBody.startsWith("$seed$", i)) {
      const endTag = tupleBody.indexOf("$seed$", i + 6);
      if (endTag === -1) throw new Error("Unclosed $seed$ tag");
      let j = endTag + 6;
      if (tupleBody.startsWith("::jsonb", j)) j += 7;
      fields.push(tupleBody.slice(i, j));
      i = j;
      while (i < n && /\s/.test(tupleBody[i])) i++;
      if (tupleBody[i] === ",") i++;
    } else {
      let j = i;
      while (j < n && tupleBody[j] !== ",") j++;
      fields.push(tupleBody.slice(i, j).trim());
      i = j + 1;
    }
  }
  return fields;
}

function extractRows(filePath: string): ParsedRow[] {
  const sql = fs.readFileSync(path.resolve(filePath), "utf8");
  const valuesIdx = sql.indexOf("VALUES");
  const conflictIdx = sql.lastIndexOf("ON CONFLICT");
  if (valuesIdx === -1 || conflictIdx === -1) {
    throw new Error(`${filePath}: missing VALUES or ON CONFLICT`);
  }

  const body = sql.slice(valuesIdx + 6, conflictIdx);
  // Match each `(\n  $seed$...\n)` block cleanly
  const tuples: string[] = [];
  let depth = 0;
  let inSeed = false;
  let start = -1;

  for (let i = 0; i < body.length; i++) {
    if (body.startsWith("$seed$", i)) {
      inSeed = !inSeed;
      i += 5;
      continue;
    }
    if (inSeed) continue;
    if (body.startsWith("--", i)) {
      const nl = body.indexOf("\n", i);
      i = nl === -1 ? body.length : nl;
      continue;
    }
    if (body[i] === "(") {
      if (depth === 0) start = i + 1;
      depth++;
    } else if (body[i] === ")") {
      depth--;
      if (depth === 0 && start !== -1) {
        tuples.push(body.slice(start, i));
        start = -1;
      }
    }
  }

  return tuples.map((t, idx) => {
    const fields = splitTupleValues(t);
    if (fields.length !== 12) {
      throw new Error(`${filePath} row #${idx + 1}: expected 12 columns, got ${fields.length}`);
    }
    const id = unquoteSeed(fields[0]) ?? "";
    const section = unquoteSeed(fields[1]) ?? "";
    const domain = unquoteSeed(fields[2]) ?? "";
    const skill = unquoteSeed(fields[3]);
    const difficulty = unquoteSeed(fields[4]) ?? "";
    const passage = unquoteSeed(fields[5]);
    const questionText = unquoteSeed(fields[6]) ?? "";
    const rawOptions = unquoteSeed(fields[7]) ?? "{}";
    const correctOption = unquoteSeed(fields[8]) ?? "";
    const explanation = unquoteSeed(fields[9]) ?? "";
    const isMath = fields[10].trim() === "true";
    const createdBy = fields[11].trim();

    if (createdBy !== "NULL") {
      throw new Error(`${filePath} row ${id}: expected created_by = NULL, got ${createdBy}`);
    }

    let options: Record<string, string>;
    try {
      options = JSON.parse(rawOptions) as Record<string, string>;
    } catch (err) {
      throw new Error(`${filePath} row ${id}: invalid JSON options: ${(err as Error).message}`);
    }

    return {
      file: filePath,
      id,
      section,
      domain,
      skill,
      difficulty,
      passage,
      questionText,
      options,
      correctOption,
      explanation,
      isMath,
    };
  });
}

function hasBalancedDollarDelimiters(text: string): boolean {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "$" && text[i - 1] !== "\\") {
      if (text[i + 1] === "$") {
        count += 2;
        i++;
      } else {
        count += 1;
      }
    }
  }
  return count % 2 === 0;
}

function main() {
  const allRows: ParsedRow[] = [];
  for (const file of BATCH_FILES) {
    const rows = extractRows(file);
    if (rows.length !== 50) {
      throw new Error(`${file}: expected 50 questions, got ${rows.length}`);
    }
    allRows.push(...rows);
  }

  if (allRows.length !== 300) {
    throw new Error(`Expected 300 total rows, got ${allRows.length}`);
  }

  const seenIds = new Set<string>();
  const seenKeys = new Set<string>();
  const errors: string[] = [];

  const answerDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  const sectionDist: Record<string, number> = {};
  const diffDist: Record<string, number> = {};
  const domainDist: Record<string, number> = {};

  for (const r of allRows) {
    if (seenIds.has(r.id)) errors.push(`Duplicate ID: ${r.id}`);
    seenIds.add(r.id);

    const uniqueKey = `${(r.passage ?? "").trim()}::${r.questionText.trim()}`;
    if (seenKeys.has(uniqueKey)) errors.push(`Duplicate passage+question in ${r.id}`);
    seenKeys.add(uniqueKey);

    if (r.section === "reading_writing") {
      if (r.isMath) errors.push(`${r.id}: reading_writing must have is_math = false`);
      if (!RW_DOMAINS.has(r.domain)) errors.push(`${r.id}: invalid R&W domain "${r.domain}"`);
      if (!r.passage || r.passage.trim().length < 20) {
        errors.push(`${r.id}: R&W item missing substantial passage`);
      }
    } else if (r.section === "math") {
      if (!r.isMath) errors.push(`${r.id}: math must have is_math = true`);
      if (!MATH_DOMAINS.has(r.domain)) errors.push(`${r.id}: invalid Math domain "${r.domain}"`);
    } else {
      errors.push(`${r.id}: invalid section "${r.section}"`);
    }

    if (!["easy", "medium", "hard"].includes(r.difficulty)) {
      errors.push(`${r.id}: invalid difficulty "${r.difficulty}"`);
    }

    const keys = Object.keys(r.options).sort().join(",");
    if (keys !== "A,B,C,D") {
      errors.push(`${r.id}: options must have exact keys A,B,C,D; got ${keys}`);
    }
    const optValues = ["A", "B", "C", "D"].map((k) => (r.options[k] ?? "").trim());
    if (optValues.some((v) => !v)) {
      errors.push(`${r.id}: empty option detected`);
    }
    if (new Set(optValues).size !== 4) {
      errors.push(`${r.id}: duplicate option text detected`);
    }

    if (!["A", "B", "C", "D"].includes(r.correctOption)) {
      errors.push(`${r.id}: invalid correct_option "${r.correctOption}"`);
    } else {
      answerDist[r.correctOption]++;
      const explStart = r.explanation.match(/^([ABCD]) is correct/);
      if (explStart && explStart[1] !== r.correctOption) {
        errors.push(`${r.id}: explanation starts with "${explStart[1]} is correct" but correct_option is ${r.correctOption}`);
      }
    }

    const textsToCheck = [r.questionText, r.explanation, ...optValues];
    for (const txt of textsToCheck) {
      if (!hasBalancedDollarDelimiters(txt)) {
        errors.push(`${r.id}: unbalanced KaTeX '$' delimiter in: ${txt.slice(0, 60)}`);
      }
      if (/\bWait:\b|Let's fix/i.test(txt)) {
        errors.push(`${r.id}: leftover drafting note found in text`);
      }
    }

    sectionDist[r.section] = (sectionDist[r.section] ?? 0) + 1;
    diffDist[`${r.section}:${r.difficulty}`] = (diffDist[`${r.section}:${r.difficulty}`] ?? 0) + 1;
    domainDist[r.domain] = (domainDist[r.domain] ?? 0) + 1;
  }

  console.log("Total validated:", allRows.length);
  console.log("Sections:", sectionDist);
  console.log("Difficulty:", diffDist);
  console.log("Domains:", domainDist);
  console.log("Answer key balance:", answerDist);

  if (errors.length > 0) {
    console.error("Validation errors:", errors.slice(0, 20));
    process.exit(1);
  }
  console.log("ALL 300 QUESTIONS PASSED VALIDATION WITH 0 ERRORS.");
}

main();
