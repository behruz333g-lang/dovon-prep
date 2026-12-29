import fs from "node:fs";
import path from "node:path";

interface GroupEntry {
  groupId: string;
  partNumber: number;
  title: string;
  questionIds: string[];
}

interface ValidatedMlIds {
  readingGroups: GroupEntry[];
  listeningGroups: GroupEntry[];
  writingT1_1Ids: string[];
  writingT1_2Ids: string[];
  writingT2Ids: string[];
  speakingSetIds: string[];
}

const IDS_JSON = path.resolve("scripts/validated-ml-ids.json");
const OUT_SQL = path.resolve("supabase/seeds/ml_30_full_mocks.sql");

function sqlStr(val: string): string {
  return `'${val.replace(/'/g, "''")}'`;
}

function sqlUuidArray(ids: string[]): string {
  return `ARRAY[${ids.map((id) => `${sqlStr(id)}::uuid`).join(", ")}]::uuid[]`;
}

const data = JSON.parse(fs.readFileSync(IDS_JSON, "utf8")) as ValidatedMlIds;

const rP = [1, 2, 3, 4, 5].map((n) => data.readingGroups.filter((g) => g.partNumber === n));
const lP = [1, 2, 3, 4, 5, 6].map((n) => data.listeningGroups.filter((g) => g.partNumber === n));

if (
  rP.some((arr) => arr.length !== 15) ||
  lP.some((arr) => arr.length !== 15) ||
  data.writingT1_1Ids.length !== 30 ||
  data.writingT1_2Ids.length !== 30 ||
  data.writingT2Ids.length !== 30 ||
  data.speakingSetIds.length !== 30
) {
  throw new Error("Invalid group/prompt counts in validated-ml-ids.json");
}

const mockRows: string[] = [];

for (let i = 0; i < 30; i++) {
  const num = i + 1;
  // Preserve existing UUIDs for Mock #1 and Mock #2
  const id =
    num === 1
      ? "d2000000-0000-4000-8000-000000000001"
      : num === 2
        ? "c2000000-0000-4000-8000-000000000002"
        : `c2000000-0000-4000-8000-${num.toString(16).padStart(12, "0")}`;

  const isFree = num <= 10;
  const title = `Multilevel (CEFR) Full Mock #${num}`;

  // #1-#15 use completely disjoint papers; #16-#30 use unique cross-paired part combinations
  const lIds = [
    ...lP[0][i < 15 ? i : (i + 1) % 15].questionIds,
    ...lP[1][i < 15 ? i : (i + 3) % 15].questionIds,
    ...lP[2][i < 15 ? i : (i + 5) % 15].questionIds,
    ...lP[3][i < 15 ? i : (i + 7) % 15].questionIds,
    ...lP[4][i < 15 ? i : (i + 9) % 15].questionIds,
    ...lP[5][i < 15 ? i : (i + 11) % 15].questionIds,
  ];
  const rIds = [
    ...rP[0][i < 15 ? i : (i + 2) % 15].questionIds,
    ...rP[1][i < 15 ? i : (i + 4) % 15].questionIds,
    ...rP[2][i < 15 ? i : (i + 6) % 15].questionIds,
    ...rP[3][i < 15 ? i : (i + 8) % 15].questionIds,
    ...rP[4][i < 15 ? i : (i + 10) % 15].questionIds,
  ];

  if (lIds.length !== 35 || new Set(lIds).size !== 35) {
    throw new Error(`Mock #${num} listening IDs invalid (${lIds.length})`);
  }
  if (rIds.length !== 35 || new Set(rIds).size !== 35) {
    throw new Error(`Mock #${num} reading IDs invalid (${rIds.length})`);
  }

  const wIds = [data.writingT1_1Ids[i], data.writingT1_2Ids[i], data.writingT2Ids[i]];
  const sIds = [data.speakingSetIds[i]];

  const description = `Official Uzbekistan BBA/DTM Multilevel CEFR simulation: Listening (Parts 1–6, 35 Qs), Reading (Parts 1–5, 35 Qs), Writing (Tasks 1.1, 1.2 & 2), and 4-Part Speaking.`;

  mockRows.push(
    `(${sqlStr(id)}::uuid, 'multilevel', ${sqlStr(title)}, ${sqlStr(description)}, ${sqlUuidArray(lIds)}, ${sqlUuidArray(rIds)}, ${sqlUuidArray(wIds)}, ${sqlUuidArray(sIds)}, ${isFree}, ${num})`,
  );
}

const sql = `-- 30 Full-Length Multilevel (CEFR / BBA) Mocks (#1-#10 Free, #11-#30 Pro)
INSERT INTO public.multi_exam_mocks (
  id, exam_type, title, description,
  listening_question_ids, reading_question_ids, writing_prompt_ids, speaking_prompt_ids,
  is_free, sort_order
) VALUES
${mockRows.join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  listening_question_ids = EXCLUDED.listening_question_ids,
  reading_question_ids = EXCLUDED.reading_question_ids,
  writing_prompt_ids = EXCLUDED.writing_prompt_ids,
  speaking_prompt_ids = EXCLUDED.speaking_prompt_ids,
  is_free = EXCLUDED.is_free,
  sort_order = EXCLUDED.sort_order;
`;

fs.writeFileSync(OUT_SQL, sql, "utf8");
console.log(`Generated 30 Multilevel (CEFR) Full Mocks -> ${OUT_SQL}`);
