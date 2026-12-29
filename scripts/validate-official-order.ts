import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Missing Supabase URL or Key in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);

function getCanonicalRwRank(q: {
  domain: string;
  skill: string;
  passage: string | null;
  question_text: string;
}): number {
  const p = (q.passage ?? "").toLowerCase();
  const qt = (q.question_text ?? "").toLowerCase();
  if (
    q.skill === "Rhetorical Synthesis" ||
    p.includes("while researching a topic, a student has taken the following notes") ||
    qt.includes("the student wants to")
  ) {
    return 11;
  }
  if (q.skill === "Transitions" || qt.includes("most logical transition")) return 10;
  if (q.skill === "Form, Structure, and Sense") return 9;
  if (q.skill === "Boundaries") return 8;
  if (q.skill === "Inferences" || (q.domain === "Information and Ideas" && qt.includes("most logically completes"))) {
    return 7;
  }
  if (
    q.skill === "Quantitative Evidence" ||
    (q.domain === "Information and Ideas" &&
      (/\|[^|]+\|/.test(q.passage ?? "") ||
        qt.includes("data from the table") ||
        qt.includes("data in the table") ||
        qt.includes("data from the graph") ||
        qt.includes("data in the graph") ||
        qt.includes("data from the chart")))
  ) {
    return 6;
  }
  if (q.skill === "Command of Evidence") return 5;
  if (q.skill === "Central Ideas and Details") return 4;
  if (q.skill === "Cross-Text Connections" || (p.includes("text 1") && p.includes("text 2"))) return 3;
  if (q.skill === "Text Structure and Purpose") return 2;
  if (q.skill === "Words in Context") return 1;
  return 99;
}

async function main() {
  let violations = 0;

  // 1. Validate all SAT mocks
  const { data: satMocks, error: satErr } = await supabase
    .from("mock_exams")
    .select("*")
    .order("sort_order", { ascending: true });
  if (satErr || !satMocks) throw new Error(satErr?.message ?? "Could not load SAT mocks");

  const { data: allSatQs } = await supabase.from("questions").select("id, section, domain, skill, difficulty, passage, question_text, canonical_skill_rank").range(0, 4999);
  const satMap = new Map((allSatQs ?? []).map((q) => [q.id, q]));

  for (const m of satMocks) {
    for (const modName of ["rw_m1_ids", "rw_m2_easy_ids", "rw_m2_hard_ids"] as const) {
      const ids: string[] = m[modName] ?? [];
      let prevRank = -1;
      for (let i = 0; i < ids.length; i++) {
        const q = satMap.get(ids[i]);
        if (!q) {
          console.error(`[SAT] ${m.title} ${modName} missing question ${ids[i]}`);
          violations++;
          continue;
        }
        const rank = q.canonical_skill_rank ?? getCanonicalRwRank(q);
        if (rank < prevRank) {
          console.error(`[SAT R&W ORDER] ${m.title} ${modName} Q${i + 1} (${q.skill}, rank ${rank}) < prev rank ${prevRank}`);
          violations++;
        }
        prevRank = rank;
      }
    }

    for (const modName of ["math_m1_ids", "math_m2_easy_ids", "math_m2_hard_ids"] as const) {
      const ids: string[] = m[modName] ?? [];
      let prevDiff = 0;
      for (let i = 0; i < ids.length; i++) {
        const q = satMap.get(ids[i]);
        if (!q) {
          console.error(`[SAT] ${m.title} ${modName} missing question ${ids[i]}`);
          violations++;
          continue;
        }
        const dRank = q.difficulty === "easy" ? 1 : q.difficulty === "medium" ? 2 : 3;
        if (dRank < prevDiff) {
          console.error(`[SAT MATH ORDER] ${m.title} ${modName} Q${i + 1} (${q.difficulty}) out of order`);
          violations++;
        }
        prevDiff = dRank;
      }
    }
  }

  // 2. Validate all IELTS & Multilevel mocks
  const { data: multiMocks, error: mErr } = await supabase
    .from("multi_exam_mocks")
    .select("*")
    .order("exam_type")
    .order("sort_order", { ascending: true });
  if (mErr || !multiMocks) throw new Error(mErr?.message ?? "Could not load multi mocks");

  const { data: allExamQs } = await supabase.from("exam_questions").select("id, exam_type, skill, part_number, question_type, passage_group_id").range(0, 4999);
  const examMap = new Map((allExamQs ?? []).map((q) => [q.id, q]));

  for (const mk of multiMocks) {
    const lIds: string[] = mk.listening_question_ids ?? [];
    const rIds: string[] = mk.reading_question_ids ?? [];

    let prevPart = 0;
    for (let i = 0; i < lIds.length; i++) {
      const q = examMap.get(lIds[i]);
      if (!q || q.part_number < prevPart) {
        console.error(`[${mk.exam_type.toUpperCase()} L ORDER] ${mk.title} Q${i + 1} part violation`);
        violations++;
      }
      if (q) prevPart = q.part_number;
    }

    prevPart = 0;
    for (let i = 0; i < rIds.length; i++) {
      const q = examMap.get(rIds[i]);
      if (!q || q.part_number < prevPart) {
        console.error(`[${mk.exam_type.toUpperCase()} R ORDER] ${mk.title} Q${i + 1} part violation`);
        violations++;
      }
      if (q) prevPart = q.part_number;
    }

    if (mk.exam_type === "multilevel") {
      const rPartCounts = new Map<number, number>();
      const lPartCounts = new Map<number, number>();
      for (const id of lIds) {
        const p = examMap.get(id)?.part_number ?? 0;
        lPartCounts.set(p, (lPartCounts.get(p) ?? 0) + 1);
      }
      for (let i = 0; i < rIds.length; i++) {
        const q = examMap.get(rIds[i]);
        const p = q?.part_number ?? 0;
        rPartCounts.set(p, (rPartCounts.get(p) ?? 0) + 1);
        if (p === 4 && i >= 20 && i <= 23 && q?.question_type !== "mcq") violations++;
        if (p === 4 && i >= 24 && i <= 28 && q?.question_type !== "tfni") violations++;
        if (p === 5 && i >= 29 && i <= 32 && q?.question_type !== "gap_fill") violations++;
        if (p === 5 && i >= 33 && i <= 34 && q?.question_type !== "mcq") violations++;
      }
      const lSeq = [1, 2, 3, 4, 5, 6].map((p) => lPartCounts.get(p) ?? 0).join("+");
      const rSeq = [1, 2, 3, 4, 5].map((p) => rPartCounts.get(p) ?? 0).join("+");
      if (lSeq !== "8+6+4+5+6+6" || rSeq !== "6+8+6+9+6") {
        console.error(`[MULTILEVEL COUNTS] ${mk.title}: L=${lSeq}, R=${rSeq}`);
        violations++;
      }
    } else if (mk.exam_type === "ielts") {
      const lSeq = [1, 2, 3, 4]
        .map((p) => lIds.filter((id) => examMap.get(id)?.part_number === p).length)
        .join("+");
      const rSeq = [1, 2, 3]
        .map((p) => rIds.filter((id) => examMap.get(id)?.part_number === p).length)
        .join("+");
      if (lSeq !== "10+10+10+10" || rSeq !== "13+13+14") {
        console.error(`[IELTS COUNTS] ${mk.title}: L=${lSeq}, R=${rSeq}`);
        violations++;
      }
    }
  }

  console.log(
    `Validated ${satMocks.length} SAT mocks, ${multiMocks.filter((m) => m.exam_type === "ielts").length} IELTS mocks, ${multiMocks.filter((m) => m.exam_type === "multilevel").length} Multilevel mocks -> ${violations} violations.`,
  );
  if (violations > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
