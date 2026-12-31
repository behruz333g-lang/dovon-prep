import fs from "node:fs";
import path from "node:path";

const EXISTING_MATH_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/1524/output.txt";
const EXISTING_RW_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/1526/output.txt";
const VALIDATED_BOOK_JSON = path.resolve("scripts/validated-book-questions.json");
const OUT_SQL = path.resolve("supabase/seeds/sat_10_free_mocks.sql");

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

function loadBookQuestions(): PoolItem[] {
  const rows = JSON.parse(fs.readFileSync(VALIDATED_BOOK_JSON, "utf8")) as Array<{
    id: string;
    domain: string;
    difficulty: Difficulty;
  }>;
  return rows.map((r) => ({
    id: r.id,
    section: "math",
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
  const remainingDiff: Record<Difficulty, number> = { ...diffTargets };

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

  // Build desired (domain, diff) slots evenly weighted against remainingDiff
  const slots: Array<{ domain: string; diff: Difficulty }> = [];
  const diffsOrdered: Difficulty[] = ["hard", "medium", "easy"];

  // Assign domain slots while respecting exact difficulty totals
  const domainQueue: string[] = [];
  for (const [dom, cnt] of Object.entries(domainCounts)) {
    for (let i = 0; i < cnt; i++) domainQueue.push(dom);
  }

  let cursor = 0;
  for (const d of diffsOrdered) {
    for (let k = 0; k < remainingDiff[d]; k++) {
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

function main() {
  const rwPool = loadMcpDump(EXISTING_RW_DUMP, "reading_writing");
  const existingMathPool = loadMcpDump(EXISTING_MATH_DUMP, "math");
  const bookMathPool = loadBookQuestions();
  const mathPool = [...existingMathPool, ...bookMathPool];

  console.log(`Pools loaded -> R&W: ${rwPool.length}, Math: ${mathPool.length} (${existingMathPool.length} existing + ${bookMathPool.length} books)`);

  const rwGlobalUse = new Map<string, number>();
  const mathGlobalUse = new Map<string, number>();

  interface MockSpec {
    id: string;
    title: string;
    description: string;
    sortOrder: number;
    isFree: boolean;
  }

  // Upgrade existing zero-attempt mocks #2..#5 -> Full Mock #1..#4, add Full Mock #5..#10, and keep #11/#12 Pro!
  // Preserve 30000000-0000-4000-8000-000000000001 (Adaptive Mini Mock 1, has 1 active attempt) untouched at sort_order=0.
  const MOCK_SPECS: MockSpec[] = [
    { id: "30000000-0000-4000-8000-000000000002", title: "Full Mock #1", description: "Full-length adaptive practice test for the Digital SAT #1 (54 R&W + 44 Math administered).", sortOrder: 1, isFree: true },
    { id: "30000000-0000-4000-8000-000000000003", title: "Full Mock #2", description: "Full-length adaptive practice test for the Digital SAT #2 (54 R&W + 44 Math administered).", sortOrder: 2, isFree: true },
    { id: "30000000-0000-4000-8000-000000000004", title: "Full Mock #3", description: "Full-length adaptive practice test for the Digital SAT #3 (54 R&W + 44 Math administered).", sortOrder: 3, isFree: true },
    { id: "30000000-0000-4000-8000-000000000005", title: "Full Mock #4", description: "Full-length adaptive practice test for the Digital SAT #4 (54 R&W + 44 Math administered).", sortOrder: 4, isFree: true },
    { id: "30000000-0000-4000-8000-000000000015", title: "Full Mock #5", description: "Full-length adaptive practice test for the Digital SAT #5 (54 R&W + 44 Math administered).", sortOrder: 5, isFree: true },
    { id: "30000000-0000-4000-8000-000000000016", title: "Full Mock #6", description: "Full-length adaptive practice test for the Digital SAT #6 (54 R&W + 44 Math administered).", sortOrder: 6, isFree: true },
    { id: "30000000-0000-4000-8000-000000000017", title: "Full Mock #7", description: "Full-length adaptive practice test for the Digital SAT #7 (54 R&W + 44 Math administered).", sortOrder: 7, isFree: true },
    { id: "30000000-0000-4000-8000-000000000018", title: "Full Mock #8", description: "Full-length adaptive practice test for the Digital SAT #8 (54 R&W + 44 Math administered).", sortOrder: 8, isFree: true },
    { id: "30000000-0000-4000-8000-000000000019", title: "Full Mock #9", description: "Full-length adaptive practice test for the Digital SAT #9 (54 R&W + 44 Math administered).", sortOrder: 9, isFree: true },
    { id: "30000000-0000-4000-8000-000000000020", title: "Full Mock #10", description: "Full-length adaptive practice test for the Digital SAT #10 (54 R&W + 44 Math administered).", sortOrder: 10, isFree: true },
    { id: "30000000-0000-4000-8000-000000000006", title: "Full Mock #11 (Pro)", description: "High-difficulty Digital SAT Pro Simulation Test #11 (54 R&W + 44 Math administered).", sortOrder: 11, isFree: false },
    { id: "30000000-0000-4000-8000-000000000022", title: "Full Mock #12 (Pro)", description: "High-difficulty Digital SAT Pro Simulation Test #12 (54 R&W + 44 Math administered).", sortOrder: 12, isFree: false },
  ];

  const sqlBlocks: string[] = [];

  for (let idx = 0; idx < MOCK_SPECS.length; idx++) {
    const spec = MOCK_SPECS[idx];
    const usedRw = new Set<string>();
    const usedMath = new Set<string>();

    // Alternate domain counts slightly across modules/mocks to match SAT proportions (~28%, 26%, 26%, 20%)
    const rwDomainQuotas =
      idx % 2 === 0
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
      idx % 2 === 0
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

    const rwM1Items = pickFromPool(rwPool, rwDomainQuotas, { easy: 9, medium: 12, hard: 6 }, usedRw, rwGlobalUse, idx * 3 + 1);
    const rwM2EasyItems = pickFromPool(rwPool, rwDomainQuotas, { easy: 15, medium: 9, hard: 3 }, usedRw, rwGlobalUse, idx * 3 + 2);
    const rwM2HardItems = pickFromPool(rwPool, rwDomainQuotas, { easy: 4, medium: 12, hard: 11 }, usedRw, rwGlobalUse, idx * 3 + 3);

    // Order R&W strictly by official domain sequence
    const sortRw = (items: PoolItem[]) =>
      [...items].sort(
        (a, b) =>
          RW_DOMAIN_ORDER.indexOf(a.domain as (typeof RW_DOMAIN_ORDER)[number]) -
            RW_DOMAIN_ORDER.indexOf(b.domain as (typeof RW_DOMAIN_ORDER)[number]) ||
          DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty],
      );

    const mathM1Items = pickFromPool(mathPool, mathDomainQuotas, { easy: 8, medium: 10, hard: 4 }, usedMath, mathGlobalUse, idx * 3 + 1);
    const mathM2EasyItems = pickFromPool(mathPool, mathDomainQuotas, { easy: 12, medium: 8, hard: 2 }, usedMath, mathGlobalUse, idx * 3 + 2);
    const mathM2HardItems = pickFromPool(mathPool, mathDomainQuotas, { easy: 3, medium: 10, hard: 9 }, usedMath, mathGlobalUse, idx * 3 + 3);

    // Order Math strictly by increasing difficulty (easy -> medium -> hard)
    const sortMath = (items: PoolItem[]) =>
      [...items].sort(
        (a, b) =>
          DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty] ||
          MATH_DOMAINS.indexOf(a.domain as (typeof MATH_DOMAINS)[number]) -
            MATH_DOMAINS.indexOf(b.domain as (typeof MATH_DOMAINS)[number]),
      );

    const rwM1Ids = sortRw(rwM1Items).map((i) => i.id);
    const rwM2EIds = sortRw(rwM2EasyItems).map((i) => i.id);
    const rwM2HIds = sortRw(rwM2HardItems).map((i) => i.id);
    const mathM1Ids = sortMath(mathM1Items).map((i) => i.id);
    const mathM2EIds = sortMath(mathM2EasyItems).map((i) => i.id);
    const mathM2HIds = sortMath(mathM2HardItems).map((i) => i.id);

    // Verify 0 intra-mock duplicates and exact module lengths
    const allRw = [...rwM1Ids, ...rwM2EIds, ...rwM2HIds];
    const allMath = [...mathM1Ids, ...mathM2EIds, ...mathM2HIds];
    if (allRw.length !== 81 || new Set(allRw).size !== 81) {
      throw new Error(`${spec.title}: R&W uniqueness/length check failed!`);
    }
    if (allMath.length !== 66 || new Set(allMath).size !== 66) {
      throw new Error(`${spec.title}: Math uniqueness/length check failed!`);
    }

    const fmtUuidArr = (ids: string[]) => `ARRAY[${ids.map((id) => `'${id}'::uuid`).join(", ")}]`;

    sqlBlocks.push(`(
  '${spec.id}'::uuid,
  $seed$${spec.title}$seed$,
  $seed$${spec.description}$seed$,
  ${fmtUuidArr(rwM1Ids)},
  ${fmtUuidArr(rwM2EIds)},
  ${fmtUuidArr(rwM2HIds)},
  ${fmtUuidArr(mathM1Ids)},
  ${fmtUuidArr(mathM2EIds)},
  ${fmtUuidArr(mathM2HIds)},
  ${spec.sortOrder},
  ${spec.isFree ? "true" : "false"}
)`);
  }

  const fullSql = `-- =============================================================================
-- Dovon Prep — 10 Free Full-Length SAT Adaptive Mock Exams (#1-#10) + #11-#12 Pro
-- Every Mock has exact SAT Blueprint: 27/27/27 R&W + 22/22/22 Math (147 Qs total)
-- Zero intra-mock duplicate UUIDs. Preserves 0001 Adaptive Mini Mock 1 at sort_order 0.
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

  console.log("\n=== POOL COVERAGE ACROSS ALL 12 FULL MOCKS ===");
  console.log(`R&W Unique Questions Used: ${rwGlobalUse.size} / ${rwPool.length} (Max reuse count across 12 mocks: ${Math.max(...rwGlobalUse.values())})`);
  console.log(`Math Unique Questions Used: ${mathGlobalUse.size} / ${mathPool.length} (Max reuse count across 12 mocks: ${Math.max(...mathGlobalUse.values())})`);
  console.log(`Written SQL to ${OUT_SQL} (${fullSql.length} bytes)`);
}

main();
