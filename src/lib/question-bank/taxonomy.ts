/** The official Digital SAT® taxonomy: 2 sections, 8 domains, 29 skills. */
export type BankSection = "reading_writing" | "math";

export const BANK_SECTIONS: { key: BankSection; label: string }[] = [
  { key: "reading_writing", label: "Reading & Writing" },
  { key: "math", label: "Math" },
];

export const BANK_TAXONOMY: Record<BankSection, { domain: string; skills: string[] }[]> = {
  reading_writing: [
    { domain: "Information and Ideas", skills: ["Central Ideas and Details", "Command of Evidence", "Inferences"] },
    { domain: "Craft and Structure", skills: ["Words in Context", "Text Structure and Purpose", "Cross-Text Connections"] },
    { domain: "Expression of Ideas", skills: ["Rhetorical Synthesis", "Transitions"] },
    { domain: "Standard English Conventions", skills: ["Boundaries", "Form, Structure, and Sense"] },
  ],
  math: [
    {
      domain: "Algebra",
      skills: [
        "Linear equations in one variable",
        "Linear equations in two variables",
        "Linear functions",
        "Systems of two linear equations",
        "Linear inequalities",
      ],
    },
    { domain: "Advanced Math", skills: ["Equivalent expressions", "Nonlinear equations", "Nonlinear functions"] },
    {
      domain: "Problem-Solving and Data Analysis",
      skills: [
        "Ratios, rates, proportional relationships, and units",
        "Percentages",
        "One-variable data",
        "Two-variable data: models and scatterplots",
        "Probability",
        "Inference from sample statistics and margin of error",
        "Evaluating statistical claims",
      ],
    },
    {
      domain: "Geometry and Trigonometry",
      skills: ["Area and volume", "Lines, angles, and triangles", "Right triangles and trigonometry", "Circles"],
    },
  ],
};

export const BANK_DIFFICULTIES = ["easy", "medium", "hard", "elite"] as const;
export type BankDifficulty = (typeof BANK_DIFFICULTIES)[number];

export const BANK_POOLS = [
  { key: "all", label: "All sources" },
  { key: "bank", label: "Orbis Bank" },
  { key: "book", label: "Book Drills" },
  { key: "mock", label: "Finished Mocks" },
  { key: "imported", label: "Imported" },
] as const;
export type BankPool = (typeof BANK_POOLS)[number]["key"];

export const BANK_STATUSES = [
  { key: "all", label: "All" },
  { key: "unsolved", label: "Unsolved" },
  { key: "correct", label: "Correct" },
  { key: "missed", label: "Missed" },
] as const;
export type BankStatus = (typeof BANK_STATUSES)[number]["key"];

export const BANK_FORMATS = [
  { key: "all", label: "All formats" },
  { key: "mcq", label: "Multiple choice" },
  { key: "spr", label: "Student-produced (grid-in)" },
] as const;
export type BankFormat = (typeof BANK_FORMATS)[number]["key"];

export const BANK_PAGE_SIZE = 25;

export interface BankFilters {
  section: BankSection;
  domains: string[];
  skills: string[];
  difficulties: BankDifficulty[];
  format: BankFormat;
  status: BankStatus;
  pool: BankPool;
  search: string;
  hideMock: boolean;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

function list(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return (Array.isArray(value) ? value : value.split(",")).map((v) => v.trim()).filter(Boolean);
}

function one(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

/** Reads the filters from the URL, keeping only values that exist in the taxonomy. */
export function parseBankFilters(params: RawParams): BankFilters {
  const section: BankSection = one(params.section) === "math" ? "math" : "reading_writing";
  const groups = BANK_TAXONOMY[section];
  const domains = list(params.domain).filter((d) => groups.some((g) => g.domain === d));
  const allSkills = groups.flatMap((g) => g.skills);
  const skills = list(params.skill).filter((s) => allSkills.includes(s));
  const difficulties = list(params.difficulty).filter((d): d is BankDifficulty =>
    (BANK_DIFFICULTIES as readonly string[]).includes(d),
  );
  const format = BANK_FORMATS.find((f) => f.key === one(params.format))?.key ?? "all";
  const status = BANK_STATUSES.find((s) => s.key === one(params.status))?.key ?? "all";
  const pool = BANK_POOLS.find((p) => p.key === one(params.pool))?.key ?? "all";
  const search = one(params.q).replace(/\s+/g, " ").trim().slice(0, 80);
  const page = Math.min(Math.max(Number.parseInt(one(params.page), 10) || 1, 1), 1000);
  return {
    section,
    domains,
    skills,
    difficulties,
    format,
    status,
    pool,
    search,
    hideMock: one(params.mocks) !== "show",
    page,
  };
}

/** The URL for a set of filters; defaults are left out so links stay short. */
export function bankHref(filters: BankFilters, patch: Partial<BankFilters> = {}): string {
  const f = { ...filters, page: 1, ...patch };
  const p = new URLSearchParams();
  if (f.section !== "reading_writing") p.set("section", f.section);
  if (f.domains.length) p.set("domain", f.domains.join(","));
  if (f.skills.length) p.set("skill", f.skills.join(","));
  if (f.difficulties.length) p.set("difficulty", f.difficulties.join(","));
  if (f.format !== "all") p.set("format", f.format);
  if (f.status !== "all") p.set("status", f.status);
  if (f.pool !== "all") p.set("pool", f.pool);
  if (f.search) p.set("q", f.search);
  if (!f.hideMock) p.set("mocks", "show");
  if (f.page > 1) p.set("page", String(f.page));
  const qs = p.toString();
  return qs ? `/question-bank?${qs}` : "/question-bank";
}

/** Arguments shared by the search and pick RPCs. */
export function bankRpcArgs(f: BankFilters) {
  return {
    p_section: f.section,
    p_domains: f.domains,
    p_skills: f.skills,
    p_difficulties: f.difficulties,
    p_format: f.format === "all" ? undefined : f.format,
    p_status: f.status === "all" ? undefined : f.status,
    p_pool: f.pool,
    p_search: f.search || undefined,
    p_hide_mock: f.hideMock,
  };
}
