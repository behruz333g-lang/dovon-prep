import fs from "node:fs";
import path from "node:path";
import katex from "katex";

const INPUT_JSON = path.resolve("scripts/extracted-books.json");
const SEEDS_DIR = path.resolve("supabase/seeds");

const ALLOWED_DOMAINS = new Set([
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
]);

const ALLOWED_SKILLS = new Set([
  "Linear equations in one variable",
  "Linear functions",
  "Linear equations in two variables",
  "Systems of two linear equations",
  "Linear inequalities",
  "Nonlinear functions",
  "Nonlinear equations",
  "Equivalent expressions",
  "Ratios, rates, proportional relationships, and units",
  "Percentages",
  "One-variable data",
  "Two-variable data",
  "Probability",
  "Inference from sample statistics",
  "Area and volume",
  "Lines, angles, and triangles",
  "Right triangles and trigonometry",
  "Circles",
]);

const ALLOWED_DIFFICULTIES = new Set(["easy", "medium", "hard"]);

interface ExtractedQuestion {
  source: string;
  section: string;
  domain: string;
  skill: string;
  difficulty: string;
  passage: string | null;
  question_text: string;
  options_json: Record<string, string>;
  correct_option: string;
  explanation: string;
  is_math: boolean;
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

function validateKaTeXSegments(text: string): string | null {
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\\n])+?\$)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    const isBlock = token.startsWith("$$");
    const expr = isBlock ? token.slice(2, -2).trim() : token.slice(1, -1).trim();
    if (!expr) return "Empty KaTeX block";
    try {
      katex.renderToString(expr, { displayMode: isBlock, throwOnError: true, strict: "error" });
    } catch (err) {
      return (err as Error).message;
    }
  }
  return null;
}

function toSeedDollarQuote(value: string): string {
  // Guarantee no $seed$ appears inside text
  const safe = value.replace(/\$seed\$/g, "$ s e e d $");
  return `$seed$${safe}$seed$`;
}

function makeDeterministicUuid(index1Based: number): string {
  const hex = index1Based.toString(16).padStart(12, "0");
  return `00000000-0000-4000-c001-${hex}`;
}

function hasOcrArtifact(q: ExtractedQuestion, optVals: string[]): string | null {
  const all = [q.question_text, ...optVals];
  for (const txt of all) {
    if (/\(\s*\)/.test(txt)) return "empty parentheses ()";
    if (/expression\^\{80\}/i.test(txt)) return "expression^{80} OCR glitch";
    if (/\+\s*=/.test(txt)) return "broken '+ =' operator";
    if (/=\s*0\s+1(?:\s|$|\$)/.test(txt)) return "stray '= 0 1' artifact";
    if (/\(\([^)]*\)\/\(/.test(txt)) return "scrambled nested fraction OCR";
    if (/\\frac\{0\d+\}/.test(txt)) return "malformed zero-padded fraction";
    if (/2\s*\n\s*\\frac\{20pi\}/i.test(txt)) return "broken multiline pi fraction";
    if (/^\s*\.\.\s*\\frac/.test(txt)) return "truncated leading dots fraction";
  }
  if (/\bgraphs?\b[\s\S]*\bshown\b/i.test(q.question_text)) {
    return "implicit graph reference";
  }
  if (/^[a-z][^?]*\?\s*\n/.test(q.question_text.trim())) {
    return "truncated lowercase opening fragment";
  }
  if (/\bin terms of\b/i.test(q.question_text) && optVals.some((v) => /^\$[a-z]\s*=\s*[a-z]\$$/i.test(v.trim()))) {
    return "truncated 'in terms of' single-letter option";
  }
  if (/\\frac\{3x\}\{2x\}/.test(q.question_text)) {
    return "broken stacked system fraction";
  }
  return null;
}

function main() {
  if (!fs.existsSync(INPUT_JSON)) {
    throw new Error(`Missing extracted file: ${INPUT_JSON}`);
  }

  const rawList = JSON.parse(fs.readFileSync(INPUT_JSON, "utf8")) as ExtractedQuestion[];
  const seenNormalized = new Set<string>();
  const validated: (ExtractedQuestion & { id: string })[] = [];
  const errors: string[] = [];
  const skippedOcr: string[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const q = rawList[i];
    const label = `${q.source} (#${i + 1})`;

    if (q.section !== "math" || q.is_math !== true) {
      errors.push(`${label}: section must be 'math' and is_math = true`);
      continue;
    }
    if (!ALLOWED_DOMAINS.has(q.domain)) {
      errors.push(`${label}: invalid domain "${q.domain}"`);
      continue;
    }
    if (!ALLOWED_SKILLS.has(q.skill)) {
      errors.push(`${label}: invalid skill "${q.skill}"`);
      continue;
    }
    if (!ALLOWED_DIFFICULTIES.has(q.difficulty)) {
      errors.push(`${label}: invalid difficulty "${q.difficulty}"`);
      continue;
    }
    if (!["A", "B", "C", "D"].includes(q.correct_option)) {
      errors.push(`${label}: invalid correct_option "${q.correct_option}"`);
      continue;
    }

    const opts = q.options_json;
    const optKeys = Object.keys(opts ?? {}).sort().join(",");
    if (optKeys !== "A,B,C,D") {
      errors.push(`${label}: options_json keys must be A,B,C,D`);
      continue;
    }
    const optVals = [opts.A, opts.B, opts.C, opts.D].map((v) => String(v ?? "").trim());
    if (optVals.some((v) => v.length === 0) || new Set(optVals).size !== 4) {
      errors.push(`${label}: empty or duplicate option text`);
      continue;
    }

    if (!q.explanation || q.explanation.trim().length < 20) {
      errors.push(`${label}: explanation shorter than 20 chars`);
      continue;
    }

    const norm = q.question_text
      .toLowerCase()
      .replace(/\$+/g, "")
      .replace(/[^a-z0-9]/g, "");
    if (seenNormalized.has(norm)) {
      errors.push(`${label}: duplicate normalized question_text`);
      continue;
    }
    seenNormalized.add(norm);

    const fields = [q.question_text, ...optVals, q.explanation];
    let fieldErr: string | null = null;
    for (const f of fields) {
      if (!hasBalancedDollarDelimiters(f)) {
        fieldErr = "Unbalanced $ delimiter";
        break;
      }
      const kErr = validateKaTeXSegments(f);
      if (kErr) {
        fieldErr = `KaTeX error: ${kErr}`;
        break;
      }
    }
    if (fieldErr) {
      errors.push(`${label}: ${fieldErr}`);
      continue;
    }

    const ocrErr = hasOcrArtifact(q, optVals);
    if (ocrErr) {
      skippedOcr.push(`${label}: ${ocrErr}`);
      continue;
    }

    validated.push({
      ...q,
      id: makeDeterministicUuid(validated.length + 1),
    });
  }

  if (errors.length > 0) {
    console.error("Validation errors detected:\n" + errors.slice(0, 20).join("\n"));
    process.exit(1);
  }
  console.log(`Skipped ${skippedOcr.length} residual OCR-artifact items during sanitization.`);

  // Clean old books_batch_*.sql files before writing fresh deterministic set
  for (const fname of fs.readdirSync(SEEDS_DIR)) {
    if (/^books_batch_\d+\.sql$/.test(fname)) {
      fs.unlinkSync(path.join(SEEDS_DIR, fname));
    }
  }

  const BATCH_SIZE = 35;
  const batchFiles: string[] = [];
  for (let start = 0; start < validated.length; start += BATCH_SIZE) {
    const chunk = validated.slice(start, start + BATCH_SIZE);
    const batchIdx = Math.floor(start / BATCH_SIZE) + 1;
    const fname = `books_batch_${String(batchIdx).padStart(2, "0")}.sql`;
    const fpath = path.join(SEEDS_DIR, fname);

    const header = [
      `-- =============================================================================`,
      `-- Dovon Prep — DSAT Math Turbo Books Batch ${batchIdx} (${chunk.length} questions)`,
      `-- Range: ${chunk[0].id} .. ${chunk[chunk.length - 1].id}`,
      `-- Idempotent: ON CONFLICT (id) DO NOTHING`,
      `-- =============================================================================`,
      ``,
      `INSERT INTO public.questions (`,
      `  id, section, domain, skill, difficulty, passage, question_text,`,
      `  options_json, correct_option, explanation, is_math, created_by`,
      `) VALUES`,
    ];

    const tuples = chunk.map((row) => {
      const optsJson = JSON.stringify({
        A: row.options_json.A,
        B: row.options_json.B,
        C: row.options_json.C,
        D: row.options_json.D,
      });
      return [
        `(`,
        `  ${toSeedDollarQuote(row.id)},`,
        `  $seed$math$seed$, ${toSeedDollarQuote(row.domain)}, ${toSeedDollarQuote(row.skill)}, ${toSeedDollarQuote(row.difficulty)}, NULL,`,
        `  ${toSeedDollarQuote(row.question_text)},`,
        `  ${toSeedDollarQuote(optsJson)}::jsonb,`,
        `  ${toSeedDollarQuote(row.correct_option)},`,
        `  ${toSeedDollarQuote(row.explanation)},`,
        `  true, NULL`,
        `)`,
      ].join("\n");
    });

    const footer = `\nON CONFLICT (id) DO NOTHING;\n`;
    fs.writeFileSync(fpath, header.join("\n") + "\n" + tuples.join(",\n") + footer, "utf8");
    batchFiles.push(fname);
  }

  console.log(`Validated ${validated.length} book questions with 0 errors.`);
  console.log(`Generated ${batchFiles.length} SQL batch files: ${batchFiles.join(", ")}`);

  const byDomain: Record<string, number> = {};
  const byDiff: Record<string, number> = {};
  const byAns: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const r of validated) {
    byDomain[r.domain] = (byDomain[r.domain] || 0) + 1;
    byDiff[r.difficulty] = (byDiff[r.difficulty] || 0) + 1;
    byAns[r.correct_option] = (byAns[r.correct_option] || 0) + 1;
  }
  console.log("Domain breakdown:", byDomain);
  console.log("Difficulty breakdown:", byDiff);
  console.log("Correct option distribution:", byAns);

  // Also emit validated JSON with IDs so mock builder can reference exact IDs cleanly
  fs.writeFileSync("scripts/validated-book-questions.json", JSON.stringify(validated, null, 2), "utf8");
}

main();
