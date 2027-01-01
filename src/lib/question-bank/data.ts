import "server-only";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { BANK_PAGE_SIZE, bankRpcArgs, type BankFilters } from "@/lib/question-bank/taxonomy";

const skillFacet = z.object({
  section: z.string(),
  domain: z.string(),
  skill: z.string().nullable(),
  n: z.number(),
  free: z.number(),
  done: z.number(),
  correct: z.number(),
});
const valueFacet = z.object({ section: z.string(), value: z.string().nullable(), n: z.number() });
const facetsSchema = z.object({
  full_access: z.boolean(),
  skills: z.array(skillFacet),
  difficulty: z.array(valueFacet),
  format: z.array(valueFacet),
});
export type BankFacets = z.infer<typeof facetsSchema>;
export type SkillFacet = z.infer<typeof skillFacet>;

const itemSchema = z.object({
  id: z.string(),
  section: z.string(),
  domain: z.string(),
  skill: z.string().nullable(),
  difficulty: z.string().nullable(),
  format: z.string(),
  status: z.enum(["unsolved", "correct", "missed"]),
  in_mock: z.boolean(),
  in_book: z.boolean(),
  pool: z.string(),
  free: z.boolean(),
  locked: z.boolean(),
  passage: z.string().nullable().optional(),
  question_text: z.string().optional(),
  options_json: z.record(z.string(), z.unknown()).optional(),
  is_math: z.boolean().optional(),
});
export type BankItem = z.infer<typeof itemSchema>;

const searchSchema = z.object({
  total: z.number(),
  page: z.number(),
  page_size: z.number(),
  full_access: z.boolean(),
  items: z.array(itemSchema),
});
export type BankPage = z.infer<typeof searchSchema>;

export const bankItemsSchema = z.array(itemSchema);

const EMPTY_FACETS: BankFacets = { full_access: false, skills: [], difficulty: [], format: [] };

export async function loadBankFacets(filters: BankFilters): Promise<BankFacets> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("question_bank_facets", {
    p_hide_mock: filters.hideMock,
    p_pool: filters.pool,
  });
  if (error) {
    console.error("[question-bank] facets failed:", error.message);
    return EMPTY_FACETS;
  }
  const parsed = facetsSchema.safeParse(data);
  return parsed.success ? parsed.data : EMPTY_FACETS;
}

export async function searchBank(filters: BankFilters): Promise<BankPage> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("question_bank_search", {
    ...bankRpcArgs(filters),
    p_page: filters.page,
    p_page_size: BANK_PAGE_SIZE,
  });
  const empty: BankPage = { total: 0, page: filters.page, page_size: BANK_PAGE_SIZE, full_access: false, items: [] };
  if (error) {
    console.error("[question-bank] search failed:", error.message);
    return empty;
  }
  const parsed = searchSchema.safeParse(data);
  return parsed.success ? parsed.data : empty;
}
