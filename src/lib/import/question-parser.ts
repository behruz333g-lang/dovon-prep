import { z } from "zod";

export const RW_DOMAINS = [
  "Information and Ideas",
  "Craft and Structure",
  "Expression of Ideas",
  "Standard English Conventions",
] as const;

export const MATH_DOMAINS = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
] as const;

export type QuestionSection = "reading_writing" | "math";
export type QuestionDifficulty = "easy" | "medium" | "hard";
export type CorrectOption = "A" | "B" | "C" | "D";

export interface ImportedQuestionInput {
  section: QuestionSection;
  domain: string;
  skill: string | null;
  difficulty: QuestionDifficulty;
  passage: string | null;
  question_text: string;
  options_json: Record<CorrectOption, string>;
  correct_option: CorrectOption;
  explanation: string;
  is_math: boolean;
}

export interface ImportedQuestionDraft extends ImportedQuestionInput {
  tempId: string;
}

export const importedQuestionSchema = z
  .object({
    section: z.enum(["reading_writing", "math"]),
    domain: z.string().trim().min(1),
    skill: z.string().trim().nullable(),
    difficulty: z.enum(["easy", "medium", "hard"]),
    passage: z.string().trim().nullable(),
    question_text: z.string().trim().min(3, "Question text is required"),
    options_json: z.object({
      A: z.string().trim().min(1, "Option A is required"),
      B: z.string().trim().min(1, "Option B is required"),
      C: z.string().trim().min(1, "Option C is required"),
      D: z.string().trim().min(1, "Option D is required"),
    }),
    correct_option: z.enum(["A", "B", "C", "D"]),
    explanation: z.string().trim().min(1, "Explanation is required"),
    is_math: z.boolean(),
  })
  .superRefine((val, ctx) => {
    const allowedDomains: readonly string[] =
      val.section === "math" ? MATH_DOMAINS : RW_DOMAINS;
    if (!allowedDomains.includes(val.domain)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["domain"],
        message: `Invalid domain for ${val.section}`,
      });
    }
    if (val.is_math !== (val.section === "math")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["is_math"],
        message: "is_math must match section",
      });
    }
  });

export function getDomainsForSection(section: QuestionSection): readonly string[] {
  return section === "math" ? MATH_DOMAINS : RW_DOMAINS;
}

export function normalizeSection(raw: string | undefined | null, fallbackText = ""): QuestionSection {
  const s = (raw ?? "").trim().toLowerCase();
  if (s === "math" || s === "mathematics" || s === "m") return "math";
  if (
    s === "reading_writing" ||
    s === "reading & writing" ||
    s === "reading and writing" ||
    s === "rw" ||
    s === "r&w" ||
    s === "english"
  ) {
    return "reading_writing";
  }
  const combined = fallbackText;
  if (/\$[^$]+\$|\\frac|\\sqrt|equation|slope|triangle|circle|x\^2/i.test(combined)) {
    return "math";
  }
  return "reading_writing";
}

export function normalizeDomain(raw: string | undefined | null, section: QuestionSection): string {
  const allowed = getDomainsForSection(section);
  const val = (raw ?? "").trim().toLowerCase();
  if (!val) return allowed[0];

  const exact = allowed.find((d) => d.toLowerCase() === val);
  if (exact) return exact;

  if (section === "math") {
    if (val.includes("adv") || val.includes("quad") || val.includes("poly") || val.includes("exp")) {
      return "Advanced Math";
    }
    if (val.includes("data") || val.includes("prob") || val.includes("stat") || val.includes("percent") || val.includes("ratio")) {
      return "Problem-Solving and Data Analysis";
    }
    if (val.includes("geo") || val.includes("trig") || val.includes("circle") || val.includes("angle")) {
      return "Geometry and Trigonometry";
    }
    return "Algebra";
  }

  if (val.includes("craft") || val.includes("vocab") || val.includes("word") || val.includes("struct")) {
    return "Craft and Structure";
  }
  if (val.includes("express") || val.includes("trans") || val.includes("synth") || val.includes("rhet")) {
    return "Expression of Ideas";
  }
  if (val.includes("conv") || val.includes("gram") || val.includes("punct") || val.includes("std") || val.includes("standard")) {
    return "Standard English Conventions";
  }
  return "Information and Ideas";
}

export function normalizeDifficulty(raw: string | undefined | null): QuestionDifficulty {
  const s = (raw ?? "").trim().toLowerCase();
  if (s === "easy" || s === "oson") return "easy";
  if (s === "hard" || s === "qiyin" || s === "difficult") return "hard";
  return "medium";
}

export function normalizeCorrectOption(raw: string | undefined | null): CorrectOption {
  const s = (raw ?? "").trim().toUpperCase();
  const match = s.match(/[ABCD]/);
  if (match && (match[0] === "A" || match[0] === "B" || match[0] === "C" || match[0] === "D")) {
    return match[0];
  }
  return "A";
}

function makeDraft(partial: {
  section?: string | null;
  domain?: string | null;
  skill?: string | null;
  difficulty?: string | null;
  passage?: string | null;
  question_text?: string | null;
  optionA?: string | null;
  optionB?: string | null;
  optionC?: string | null;
  optionD?: string | null;
  correct_option?: string | null;
  explanation?: string | null;
  index: number;
}): ImportedQuestionDraft {
  const qText = (partial.question_text ?? "").trim();
  const passage = partial.passage?.trim() || null;
  const combined = `${passage ?? ""} ${qText} ${partial.optionA ?? ""}`;
  const section = normalizeSection(partial.section, combined);
  const domain = normalizeDomain(partial.domain, section);
  const explanation =
    (partial.explanation ?? "").trim() || "Teacher imported question — review explanation before publishing.";

  return {
    tempId: `draft-${Date.now()}-${partial.index}-${Math.random().toString(36).slice(2, 7)}`,
    section,
    domain,
    skill: partial.skill?.trim() || null,
    difficulty: normalizeDifficulty(partial.difficulty),
    passage,
    question_text: qText,
    options_json: {
      A: (partial.optionA ?? "").trim(),
      B: (partial.optionB ?? "").trim(),
      C: (partial.optionC ?? "").trim(),
      D: (partial.optionD ?? "").trim(),
    },
    correct_option: normalizeCorrectOption(partial.correct_option),
    explanation,
    is_math: section === "math",
  };
}

function asString(v: unknown): string | null {
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return null;
}

export function parseJsonQuestions(raw: string): {
  questions: ImportedQuestionDraft[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const parsed: unknown = JSON.parse(raw);
  let items: unknown[] = [];

  if (Array.isArray(parsed)) {
    items = parsed;
  } else if (parsed && typeof parsed === "object" && "questions" in parsed) {
    const qProp = (parsed as { questions?: unknown }).questions;
    if (Array.isArray(qProp)) {
      items = qProp;
    }
  } else if (parsed && typeof parsed === "object") {
    items = [parsed];
  }

  const drafts: ImportedQuestionDraft[] = [];
  items.forEach((entry, idx) => {
    if (!entry || typeof entry !== "object") {
      warnings.push(`Row ${idx + 1}: skipped non-object JSON entry.`);
      return;
    }
    const obj = entry as Record<string, unknown>;
    const optsObj =
      (obj.options_json && typeof obj.options_json === "object"
        ? (obj.options_json as Record<string, unknown>)
        : obj.options && typeof obj.options === "object"
          ? (obj.options as Record<string, unknown>)
          : null) ?? {};

    const draft = makeDraft({
      index: idx,
      section: asString(obj.section) ?? asString(obj.type),
      domain: asString(obj.domain),
      skill: asString(obj.skill),
      difficulty: asString(obj.difficulty),
      passage: asString(obj.passage),
      question_text:
        asString(obj.question_text) ?? asString(obj.question) ?? asString(obj.prompt),
      optionA: asString(optsObj.A ?? optsObj.a ?? obj.A ?? obj.option_a ?? obj.a),
      optionB: asString(optsObj.B ?? optsObj.b ?? obj.B ?? obj.option_b ?? obj.b),
      optionC: asString(optsObj.C ?? optsObj.c ?? obj.C ?? obj.option_c ?? obj.c),
      optionD: asString(optsObj.D ?? optsObj.d ?? obj.D ?? obj.option_d ?? obj.d),
      correct_option:
        asString(obj.correct_option) ?? asString(obj.correct) ?? asString(obj.answer),
      explanation: asString(obj.explanation) ?? asString(obj.rationale),
    });

    if (draft.question_text) {
      drafts.push(draft);
    } else {
      warnings.push(`Row ${idx + 1}: missing question_text.`);
    }
  });

  return { questions: drafts, warnings };
}

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim().length > 0));
}

export function parseCsvQuestions(raw: string): {
  questions: ImportedQuestionDraft[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const rows = parseCsvRows(raw);
  if (rows.length < 2) {
    return { questions: [], warnings: ["CSV file must include a header row and at least one question row."] };
  }

  const headers = rows[0].map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  const col = (...names: string[]): number => {
    for (const n of names) {
      const idx = headers.indexOf(n);
      if (idx !== -1) return idx;
    }
    return -1;
  };

  const iSection = col("section", "type");
  const iDomain = col("domain");
  const iSkill = col("skill", "topic");
  const iDiff = col("difficulty", "level");
  const iPassage = col("passage", "text", "stimulus");
  const iQuestion = col("question_text", "question", "prompt", "stem");
  const iA = col("a", "option_a", "choice_a");
  const iB = col("b", "option_b", "choice_b");
  const iC = col("c", "option_c", "choice_c");
  const iD = col("d", "option_d", "choice_d");
  const iCorrect = col("correct_option", "correct", "answer", "key");
  const iExplanation = col("explanation", "rationale", "solution");

  if (iQuestion === -1) {
    return {
      questions: [],
      warnings: ["CSV header must include a 'question_text' or 'question' column."],
    };
  }

  const drafts: ImportedQuestionDraft[] = [];
  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    const get = (idx: number) => (idx >= 0 && idx < cells.length ? cells[idx] : null);
    const draft = makeDraft({
      index: r - 1,
      section: get(iSection),
      domain: get(iDomain),
      skill: get(iSkill),
      difficulty: get(iDiff),
      passage: get(iPassage),
      question_text: get(iQuestion),
      optionA: get(iA),
      optionB: get(iB),
      optionC: get(iC),
      optionD: get(iD),
      correct_option: get(iCorrect),
      explanation: get(iExplanation),
    });

    if (draft.question_text) {
      drafts.push(draft);
    } else {
      warnings.push(`CSV row ${r + 1}: empty question text.`);
    }
  }

  return { questions: drafts, warnings };
}

function splitTextBlocks(raw: string): string[] {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  // Split either on explicit `---` dividers or lines starting a new numbered question (`1.`, `Q1.`, `Question 1:`).
  if (/^\s*---+\s*$/m.test(normalized)) {
    return normalized
      .split(/^\s*---+\s*$/m)
      .map((b) => b.trim())
      .filter(Boolean);
  }

  const lines = normalized.split("\n");
  const blocks: string[] = [];
  let current: string[] = [];

  const isQuestionStart = (line: string) =>
    /^(?:question\s+\d+[:.)]|q\s*\d+[:.)]|\d+[.)]\s+)/i.test(line.trim());

  for (const line of lines) {
    if (isQuestionStart(line) && current.some((l) => /^\s*(?:\(?[ABCD][).:]\s+)/i.test(l))) {
      blocks.push(current.join("\n").trim());
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) {
    blocks.push(current.join("\n").trim());
  }
  return blocks.filter(Boolean);
}

export function parseRawTextQuestions(raw: string): {
  questions: ImportedQuestionDraft[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const blocks = splitTextBlocks(raw);
  if (blocks.length === 0) {
    return { questions: [], warnings: ["No text content found to parse."] };
  }

  const drafts: ImportedQuestionDraft[] = [];

  blocks.forEach((block, idx) => {
    const lines = block.split("\n");
    let section: string | null = null;
    let domain: string | null = null;
    let skill: string | null = null;
    let difficulty: string | null = null;
    let correct: string | null = null;
    const explanationParts: string[] = [];
    let passageParts: string[] = [];
    let stemParts: string[] = [];
    const options: Partial<Record<CorrectOption, string>> = {};

    let mode: "stem" | "passage" | "explanation" | "option" = "stem";
    let currentOpt: CorrectOption | null = null;

    for (let li = 0; li < lines.length; li++) {
      let line = lines[li].trim();
      if (!line) continue;

      if (li === 0) {
        line = line.replace(/^(?:question\s+\d+[:.)]\s*|q\s*\d+[:.)]\s*|\d+[.)]\s+)/i, "");
        if (!line) continue;
      }

      const metaMatch = line.match(
        /^(section|domain|skill|difficulty|level|passage|text|question|stem|answer|correct(?:\s*option)?|key|explanation|rationale|solution)\s*:\s*(.*)$/i,
      );

      if (metaMatch) {
        const key = metaMatch[1].toLowerCase();
        const val = metaMatch[2].trim();
        currentOpt = null;

        if (key === "section") {
          section = val;
          continue;
        }
        if (key === "domain") {
          domain = val;
          continue;
        }
        if (key === "skill") {
          skill = val;
          continue;
        }
        if (key === "difficulty" || key === "level") {
          difficulty = val;
          continue;
        }
        if (key === "passage" || key === "text") {
          mode = "passage";
          if (val) passageParts.push(val);
          continue;
        }
        if (key === "question" || key === "stem") {
          mode = "stem";
          if (val) stemParts.push(val);
          continue;
        }
        if (key === "answer" || key === "correct" || key === "correct option" || key === "key") {
          correct = val;
          continue;
        }
        if (key === "explanation" || key === "rationale" || key === "solution") {
          mode = "explanation";
          if (val) explanationParts.push(val);
          continue;
        }
      }

      // Check inline multiple options on one line e.g. `A) 1   B) 2   C) 3   D) 4`
      const inlineMatches = [...line.matchAll(/(?:^|\s)\(?([ABCD])[).:]\s+(.+?)(?=(?:\s+\(?[ABCD][).:]\s+)|$)/g)];
      if (inlineMatches.length >= 2) {
        mode = "option";
        for (const m of inlineMatches) {
          const letter = m[1] as CorrectOption;
          let text = m[2].trim();
          if (/\*\s*$|\[correct\]/i.test(text)) {
            correct = letter;
            text = text.replace(/\*\s*$|\[correct\]/gi, "").trim();
          }
          options[letter] = text;
        }
        currentOpt = null;
        continue;
      }

      const optMatch = line.match(/^\(?([ABCD])[).:]\s+(.+)$/);
      if (optMatch) {
        const letter = optMatch[1] as CorrectOption;
        let text = optMatch[2].trim();
        if (/\*\s*$|\[correct\]/i.test(text)) {
          correct = letter;
          text = text.replace(/\*\s*$|\[correct\]/gi, "").trim();
        }
        options[letter] = text;
        mode = "option";
        currentOpt = letter;
        continue;
      }

      if (mode === "explanation") {
        explanationParts.push(line);
      } else if (mode === "passage") {
        passageParts.push(line);
      } else if (mode === "option" && currentOpt) {
        options[currentOpt] = `${options[currentOpt] ?? ""} ${line}`.trim();
      } else {
        stemParts.push(line);
      }
    }

    // If passage wasn't explicitly labeled and stem has 2+ sentences/lines ending in a question mark, split cleanly.
    if (passageParts.length === 0 && stemParts.length >= 2) {
      const last = stemParts[stemParts.length - 1];
      if (/\?\s*$/.test(last) && stemParts.slice(0, -1).join(" ").length > 80) {
        passageParts = stemParts.slice(0, -1);
        stemParts = [last];
      }
    }

    const questionText = stemParts.join(" ").trim();
    if (!questionText && !options.A && !options.B) {
      warnings.push(`Block ${idx + 1}: could not detect a question stem or options.`);
      return;
    }

    const draft = makeDraft({
      index: idx,
      section,
      domain,
      skill,
      difficulty,
      passage: passageParts.join("\n\n").trim() || null,
      question_text: questionText || `Question ${idx + 1}`,
      optionA: options.A ?? "",
      optionB: options.B ?? "",
      optionC: options.C ?? "",
      optionD: options.D ?? "",
      correct_option: correct,
      explanation: explanationParts.join(" "),
    });

    if (!draft.options_json.A || !draft.options_json.B || !draft.options_json.C || !draft.options_json.D) {
      warnings.push(`Question #${idx + 1}: one or more choices (A–D) were missing—please fill them in the table.`);
    }

    drafts.push(draft);
  });

  return { questions: drafts, warnings };
}

export function parseQuestionsByFormat(
  raw: string,
  filename?: string,
): { questions: ImportedQuestionDraft[]; warnings: string[] } {
  const lower = (filename ?? "").toLowerCase();
  const trimmed = raw.trim();

  if (lower.endsWith(".json") || trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      return parseJsonQuestions(trimmed);
    } catch (err) {
      return {
        questions: [],
        warnings: [err instanceof Error ? `Invalid JSON: ${err.message}` : "Invalid JSON payload."],
      };
    }
  }

  if (lower.endsWith(".csv") || (/^section,|^question_text,|^question,/im.test(trimmed) && trimmed.includes(","))) {
    return parseCsvQuestions(trimmed);
  }

  return parseRawTextQuestions(trimmed);
}

export const SAMPLE_TXT_TEMPLATE = `Section: reading_writing
Domain: Craft and Structure
Skill: Words in Context
Difficulty: medium
Passage: Although the archaeologist's initial report was dismissed as overly speculative, subsequent radiocarbon dating of the pottery shards ____ her central timeline, forcing skeptics to revise decades-old chronology.
Question: Which choice completes the text with the most logical and precise word or phrase?
A) undermined
B) corroborated
C) obscured
D) postponed
Answer: B
Explanation: Radiocarbon dating supported ("corroborated") the archaeologist's timeline, compelling skeptics to revise older dates.
---
Section: math
Domain: Algebra
Skill: Linear Systems
Difficulty: medium
Question: If $3x + 2y = 19$ and $x - y = 3$, what is the value of $x + y$?
A) $4$
B) $5$
C) $7$
D) $11$
Answer: C
Explanation: From $x = y + 3$, substitute into $3(y+3) + 2y = 19 \\implies 5y = 10 \\implies y = 2$, so $x = 5$ and $x + y = 7$.`;
