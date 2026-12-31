import fs from "node:fs";
import path from "node:path";

const EXISTING_RW_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/2359/output.txt";
const EXISTING_MATH_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/2362/output.txt";
const NEW_VALIDATED_JSON = path.resolve("scripts/validated-sprint2-questions.json");
const OUT_SQL = path.resolve("supabase/seeds/sat_30_full_mocks.sql");

type Difficulty = "easy" | "medium" | "hard";

interface PoolItem {
  id: string;
  section: "reading_writing" | "math";
  domain: string;
  difficulty: Difficulty;
}

const RW_DOMAIN_ORDER = [
  "Craft and Structure",
  "Information and Ideas",
  "Standard English Conventions",
  "Expression of Ideas",
] as const;

const MATH_DOMAINS = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
] as const;

const DIFF_ORDER: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };

function loadMcpDump(filePath: string, section: "reading_writing" | "math"): PoolItem[] {
  const wrapper = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const raw = wrapper.result || "";
  const start = raw.indexOf("<untrusted-data-");
  const jsonStart = raw.indexOf("[", start);
  const jsonEnd = raw.lastIndexOf("]");
  const rows = JSON.parse(raw.slice(jsonStart, jsonEnd + 1)) as Array<{
    id: string;
    domain: string;
    difficulty: Difficulty;
  }>;
  return rows.map((r) => ({
    id: r.id,
    section,
    domain: r.domain,
    difficulty: r.difficulty,
  }));
}

function loadSprint2Questions(): PoolItem[] {
  const rows = JSON.parse(fs.readFileSync(NEW_VALIDATED_JSON, "utf8")) as Array<{
    id: string;
    section: "reading_writing" | "math";
    domain: string;
    difficulty: Difficulty;
  }>;
  return rows.map((r) => ({
    id: r.id,
    section: r.section,
    domain: r.domain,
    difficulty: r.difficulty,
  }));
}

function pickFromPool(
  pool: PoolItem[],
  domainCounts: Record<string, number>,
  diffTargets: Record<Difficulty, number>,
  usedInMock: Set<string>,
  globalUse: Map<string, number>,
  offsetSeed: number,
): PoolItem[] {
  const selected: PoolItem[] = [];
  const takeOne = (domain: string, preferredDiffs: Difficulty[]): PoolItem | null => {
    for (const diff of preferredDiffs) {
      const candidates = pool
        .filter((q) => q.domain === domain && q.difficulty === diff && !usedInMock.has(q.id))
        .sort((a, b) => {
          const ua = globalUse.get(a.id) ?? 0;
          const ub = globalUse.get(b.id) ?? 0;
          if (ua !== ub) return ua - ub;
          return a.id.localeCompare(b.id);
        });
      if (candidates.length > 0) {
        const tieUse = globalUse.get(candidates[0].id) ?? 0;
        const tied = candidates.filter((c) => (globalUse.get(c.id) ?? 0) === tieUse);
        const pick = tied[offsetSeed % tied.length];
        usedInMock.add(pick.id);
        globalUse.set(pick.id, (globalUse.get(pick.id) ?? 0) + 1);
        return pick;
      }
    }
    return null;
  };

  // Interleave domains round-robin so easy/medium/hard quotas spread evenly across ALL domains!
  const remainingByDom = { ...domainCounts };
  const domNames = Object.keys(remainingByDom);
  const domainQueue: string[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const dom of domNames) {
      if ((remainingByDom[dom] ?? 0) > 0) {
        domainQueue.push(dom);
        remainingByDom[dom]!--;
        added = true;
      }
    }
  }

  const slots: Array<{ domain: string; diff: Difficulty }> = [];
  const diffsOrdered: Difficulty[] = ["hard", "medium", "easy"];
  let cursor = 0;
  for (const d of diffsOrdered) {
    for (let k = 0; k < diffTargets[d]; k++) {
      slots.push({ domain: domainQueue[cursor++], diff: d });
    }
  }

  const fallbackOrder = (d: Difficulty): Difficulty[] =>
    d === "easy"
      ? ["easy", "medium", "hard"]
      : d === "hard"
        ? ["hard", "medium", "easy"]
        : ["medium", "easy", "hard"];

  for (const slot of slots) {
    const picked = takeOne(slot.domain, fallbackOrder(slot.diff));
    if (!picked) {
      throw new Error(`Exhausted unique items in domain "${slot.domain}" inside mock!`);
    }
    selected.push(picked);
  }

  return selected;
}

function getMockUuid(mockNumber: number): string {
  // Preserve exact existing IDs for #1-#12 so active mock_attempts FKs never break
  const existingMap: Record<number, string> = {
    1: "30000000-0000-4000-8000-000000000002",
    2: "30000000-0000-4000-8000-000000000003",
    3: "30000000-0000-4000-8000-000000000004",
    4: "30000000-0000-4000-8000-000000000005",
    5: "30000000-0000-4000-8000-000000000015",
    6: "30000000-0000-4000-8000-000000000016",
    7: "30000000-0000-4000-8000-000000000017",
    8: "30000000-0000-4000-8000-000000000018",
    9: "30000000-0000-4000-8000-000000000019",
    10: "30000000-0000-4000-8000-000000000020",
    11: "30000000-0000-4000-8000-000000000006",
    12: "30000000-0000-4000-8000-000000000022",
  };
  if (existingMap[mockNumber]) return existingMap[mockNumber];
  // Deterministic UUIDs for Full Mock #13..#30
  return `30000000-0000-4000-8000-${(100 + mockNumber).toString().padStart(12, "0")}`;
}

function main() {
  const existingRw = loadMcpDump(EXISTING_RW_DUMP, "reading_writing");
  const existingMath = loadMcpDump(EXISTING_MATH_DUMP, "math");
  const sprint2 = loadSprint2Questions();

  const rwPool = [...existingRw, ...sprint2.filter((q) => q.section === "reading_writing")];
  const mathPool = [...existingMath, ...sprint2.filter((q) => q.section === "math")];

  console.log(
    `Combined Pools -> R&W: ${rwPool.length} (${existingRw.length} + ${sprint2.filter((q) => q.section === "reading_writing").length}), Math: ${mathPool.length} (${existingMath.length} + ${sprint2.filter((q) => q.section === "math").length})`,
  );

  const rwGlobalUse = new Map<string, number>();
  const mathGlobalUse = new Map<string, number>();

  const sqlBlocks: string[] = [];

  for (let mockNum = 1; mockNum <= 30; mockNum++) {
    const id = getMockUuid(mockNum);
    const isFree = mockNum <= 10;
    const title = isFree ? `Full Mock #${mockNum}` : `Full Mock #${mockNum} (Pro)`;
    const description = isFree
      ? `Full-length adaptive practice test for the Digital SAT #${mockNum} (54 R&W + 44 Math administered).`
      : `High-difficulty Digital SAT Pro Simulation Test #${mockNum} (54 R&W + 44 Math administered).`;

    const usedRw = new Set<string>();
    const usedMath = new Set<string>();

    const rwDomainQuotas =
      mockNum % 2 === 1
        ? {
            "Craft and Structure": 8,
            "Information and Ideas": 7,
            "Standard English Conventions": 7,
            "Expression of Ideas": 5,
          }
        : {
            "Craft and Structure": 7,
            "Information and Ideas": 7,
            "Standard English Conventions": 7,
            "Expression of Ideas": 6,
          };

    const mathDomainQuotas =
      mockNum % 2 === 1
        ? {
            Algebra: 8,
            "Advanced Math": 8,
            "Problem-Solving and Data Analysis": 3,
            "Geometry and Trigonometry": 3,
          }
        : {
            Algebra: 7,
            "Advanced Math": 7,
            "Problem-Solving and Data Analysis": 4,
            "Geometry and Trigonometry": 4,
          };

    const rwM1 = pickFromPool(rwPool, rwDomainQuotas, { easy: 9, medium: 12, hard: 6 }, usedRw, rwGlobalUse, mockNum * 3 + 1);
    const rwM2E = pickFromPool(rwPool, rwDomainQuotas, { easy: 15, medium: 9, hard: 3 }, usedRw, rwGlobalUse, mockNum * 3 + 2);
    const rwM2H = pickFromPool(rwPool, rwDomainQuotas, { easy: 4, medium: 12, hard: 11 }, usedRw, rwGlobalUse, mockNum * 3 + 3);

    const sortRw = (items: PoolItem[]) =>
      [...items].sort(
        (a, b) =>
          RW_DOMAIN_ORDER.indexOf(a.domain as (typeof RW_DOMAIN_ORDER)[number]) -
            RW_DOMAIN_ORDER.indexOf(b.domain as (typeof RW_DOMAIN_ORDER)[number]) ||
          DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty],
      );

    const mathM1 = pickFromPool(mathPool, mathDomainQuotas, { easy: 8, medium: 10, hard: 4 }, usedMath, mathGlobalUse, mockNum * 3 + 1);
    const mathM2E = pickFromPool(mathPool, mathDomainQuotas, { easy: 12, medium: 8, hard: 2 }, usedMath, mathGlobalUse, mockNum * 3 + 2);
    const mathM2H = pickFromPool(mathPool, mathDomainQuotas, { easy: 3, medium: 10, hard: 9 }, usedMath, mathGlobalUse, mockNum * 3 + 3);

    const sortMath = (items: PoolItem[]) =>
      [...items].sort(
        (a, b) =>
          DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty] ||
          MATH_DOMAINS.indexOf(a.domain as (typeof MATH_DOMAINS)[number]) -
            MATH_DOMAINS.indexOf(b.domain as (typeof MATH_DOMAINS)[number]),
      );

    const rwM1Ids = sortRw(rwM1).map((i) => i.id);
    const rwM2EIds = sortRw(rwM2E).map((i) => i.id);
    const rwM2HIds = sortRw(rwM2H).map((i) => i.id);
    const mathM1Ids = sortMath(mathM1).map((i) => i.id);
    const mathM2EIds = sortMath(mathM2E).map((i) => i.id);
    const mathM2HIds = sortMath(mathM2H).map((i) => i.id);

    const allRw = [...rwM1Ids, ...rwM2EIds, ...rwM2HIds];
    const allMath = [...mathM1Ids, ...mathM2EIds, ...mathM2HIds];
    if (allRw.length !== 81 || new Set(allRw).size !== 81) {
      throw new Error(`${title}: R&W uniqueness/length check failed!`);
    }
    if (allMath.length !== 66 || new Set(allMath).size !== 66) {
      throw new Error(`${title}: Math uniqueness/length check failed!`);
    }

    if (mockNum === 10) {
      const freeRwMax = Math.max(...rwGlobalUse.values());
      const freeMathMax = Math.max(...mathGlobalUse.values());
      console.log(`Free Mocks #1-#10 Pool Check -> Max R&W reuse: ${freeRwMax}, Max Math reuse: ${freeMathMax}`);
    }

    const fmtUuidArr = (ids: string[]) => `ARRAY[${ids.map((uid) => `'${uid}'::uuid`).join(", ")}]`;

    sqlBlocks.push(`(
  '${id}'::uuid,
  $seed$${title}$seed$,
  $seed$${description}$seed$,
  ${fmtUuidArr(rwM1Ids)},
  ${fmtUuidArr(rwM2EIds)},
  ${fmtUuidArr(rwM2HIds)},
  ${fmtUuidArr(mathM1Ids)},
  ${fmtUuidArr(mathM2EIds)},
  ${fmtUuidArr(mathM2HIds)},
  ${mockNum},
  ${isFree ? "true" : "false"}
)`);
  }

  const fullSql = `-- =============================================================================
-- Dovon Prep Sprint 2 — 30 Full-Length Adaptive SAT Mock Exams (#1-#10 Free, #11-#30 Pro)
-- Every Mock follows official blueprint: 27/27/27 R&W + 22/22/22 Math (147 distinct Qs)
-- Preserves existing #1-#12 UUIDs & Adaptive Mini Mock 1 at sort_order = 0.
-- =============================================================================

UPDATE public.mock_exams
SET sort_order = 0, is_free = true
WHERE id = '30000000-0000-4000-8000-000000000001'::uuid;

INSERT INTO public.mock_exams (
  id, title, description,
  rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids,
  math_m1_ids, math_m2_easy_ids, math_m2_hard_ids,
  sort_order, is_free
) VALUES
${sqlBlocks.join(",\n")}
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  rw_m1_ids = EXCLUDED.rw_m1_ids,
  rw_m2_easy_ids = EXCLUDED.rw_m2_easy_ids,
  rw_m2_hard_ids = EXCLUDED.rw_m2_hard_ids,
  math_m1_ids = EXCLUDED.math_m1_ids,
  math_m2_easy_ids = EXCLUDED.math_m2_easy_ids,
  math_m2_hard_ids = EXCLUDED.math_m2_hard_ids,
  sort_order = EXCLUDED.sort_order,
  is_free = EXCLUDED.is_free;
`;

  fs.writeFileSync(OUT_SQL, fullSql, "utf8");
  console.log(`\n=== ALL 30 FULL MOCKS POOL COVERAGE ===`);
  console.log(`R&W Unique Questions Used: ${rwGlobalUse.size} / ${rwPool.length} (Max reuse: ${Math.max(...rwGlobalUse.values())})`);
  console.log(`Math Unique Questions Used: ${mathGlobalUse.size} / ${mathPool.length} (Max reuse: ${Math.max(...mathGlobalUse.values())})`);
  console.log(`Written SQL to ${OUT_SQL}`);
}

main();
