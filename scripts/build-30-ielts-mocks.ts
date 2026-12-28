import fs from "node:fs";
import path from "node:path";

interface GroupEntry {
  groupId: string;
  partNumber: number;
  title: string;
  questionIds: string[];
}

interface ValidatedIeltsIds {
  readingGroups: GroupEntry[];
  listeningGroups: GroupEntry[];
  writingT1Ids: string[];
  writingT2Ids: string[];
  speakingPart23Ids: string[];
  speakingPart1Ids: string[];
}

const IDS_JSON = path.resolve("scripts/validated-ielts-ids.json");
const OUT_SQL = path.resolve("supabase/seeds/ielts_30_full_mocks.sql");

function sqlStr(val: string): string {
  return `'${val.replace(/'/g, "''")}'`;
}

function sqlUuidArray(ids: string[]): string {
  return `ARRAY[${ids.map((id) => `${sqlStr(id)}::uuid`).join(", ")}]::uuid[]`;
}

const data = JSON.parse(fs.readFileSync(IDS_JSON, "utf8")) as ValidatedIeltsIds;

const rP1 = data.readingGroups.filter((g) => g.partNumber === 1);
const rP2 = data.readingGroups.filter((g) => g.partNumber === 2);
const rP3 = data.readingGroups.filter((g) => g.partNumber === 3);

const lP1 = data.listeningGroups.filter((g) => g.partNumber === 1);
const lP2 = data.listeningGroups.filter((g) => g.partNumber === 2);
const lP3 = data.listeningGroups.filter((g) => g.partNumber === 3);
const lP4 = data.listeningGroups.filter((g) => g.partNumber === 4);

if (
  rP1.length !== 15 ||
  rP2.length !== 15 ||
  rP3.length !== 15 ||
  lP1.length !== 15 ||
  lP2.length !== 15 ||
  lP3.length !== 15 ||
  lP4.length !== 15 ||
  data.writingT1Ids.length !== 30 ||
  data.writingT2Ids.length !== 30 ||
  data.speakingPart23Ids.length !== 30 ||
  data.speakingPart1Ids.length !== 30
) {
  throw new Error("Invalid group/prompt counts in validated-ielts-ids.json");
}

const mockRows: string[] = [];
const usedWriting = new Set<string>();
const usedSpeaking = new Set<string>();

for (let i = 0; i < 30; i++) {
  const num = i + 1;
  // Preserve existing UUIDs for Mock #1 and Mock #2
  const id =
    num === 1
      ? "d1000000-0000-4000-8000-000000000001"
      : num === 2
        ? "c1000000-0000-4000-8000-000000000002"
        : `c1000000-0000-4000-8000-${num.toString(16).padStart(12, "0")}`;

  const isFree = num <= 10;
  const title = `IELTS Academic Full Mock #${num}`;

  // Mocks #1-#15 use completely disjoint sets; #16-#30 use unique cross-paired combinations
  const lIdx1 = i < 15 ? i : (i + 1) % 15;
  const lIdx2 = i < 15 ? i : (i + 4) % 15;
  const lIdx3 = i < 15 ? i : (i + 7) % 15;
  const lIdx4 = i < 15 ? i : (i + 11) % 15;

  const rIdx1 = i < 15 ? i : (i + 2) % 15;
  const rIdx2 = i < 15 ? i : (i + 6) % 15;
  const rIdx3 = i < 15 ? i : (i + 10) % 15;

  const listeningIds = [
    ...lP1[lIdx1].questionIds,
    ...lP2[lIdx2].questionIds,
    ...lP3[lIdx3].questionIds,
    ...lP4[lIdx4].questionIds,
  ];
  const readingIds = [
    ...rP1[rIdx1].questionIds,
    ...rP2[rIdx2].questionIds,
    ...rP3[rIdx3].questionIds,
  ];

  if (listeningIds.length !== 40 || new Set(listeningIds).size !== 40) {
    throw new Error(`Mock #${num} listening IDs invalid`);
  }
  if (readingIds.length !== 40 || new Set(readingIds).size !== 40) {
    throw new Error(`Mock #${num} reading IDs invalid`);
  }

  const w1 = data.writingT1Ids[i];
  const w2 = data.writingT2Ids[i];
  const s1 = data.speakingPart1Ids[i];
  const s2 = data.speakingPart23Ids[i];

  if (usedWriting.has(w1) || usedWriting.has(w2)) {
    throw new Error(`Duplicate writing prompt in Mock #${num}`);
  }
  if (usedSpeaking.has(s1) || usedSpeaking.has(s2)) {
    throw new Error(`Duplicate speaking prompt in Mock #${num}`);
  }
  usedWriting.add(w1);
  usedWriting.add(w2);
  usedSpeaking.add(s1);
  usedSpeaking.add(s2);

  const description = `Full computer-delivered IELTS Academic simulation: Listening (${lP1[lIdx1].title}; ${lP4[lIdx4].title}), Reading (${rP1[rIdx1].title}; ${rP2[rIdx2].title}; ${rP3[rIdx3].title}), Writing Task 1 & 2, and Speaking Parts 1–3.`;

  mockRows.push(
    `(${sqlStr(id)}::uuid, 'ielts', ${sqlStr(title)}, ${sqlStr(description)}, ${sqlUuidArray(listeningIds)}, ${sqlUuidArray(readingIds)}, ${sqlUuidArray([w1, w2])}, ${sqlUuidArray([s1, s2])}, ${isFree}, ${num})`,
  );
}

const sql = `-- 30 Full-Length IELTS Academic Mocks (#1-#10 Free, #11-#30 Pro)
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
console.log(`Generated 30 IELTS Academic Full Mocks -> ${OUT_SQL}`);
