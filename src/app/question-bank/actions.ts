"use server";

import { z } from "zod";
import type { FocusQuestion } from "@/components/focus/focus-question-solver";
import { requireOnboardedUser } from "@/lib/auth/session";
import { bankItemsSchema } from "@/lib/question-bank/data";
import { toFocusQuestion } from "@/lib/question-bank/rows";
import { bankRpcArgs, parseBankFilters } from "@/lib/question-bank/taxonomy";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createClient } from "@/lib/supabase/server";

const setSchema = z.object({
  params: z.record(z.string().max(40), z.string().max(2000)),
  count: z.union([z.literal(10), z.literal(20), z.literal(30)]),
});

export type StartBankSetResult = { ok: true; questions: FocusQuestion[] } | { ok: false; error: string };

/** A random set from the current filters. Only questions the student may open are returned. */
export async function startBankSetAction(input: {
  params: Record<string, string>;
  count: 10 | 20 | 30;
}): Promise<StartBankSetResult> {
  const { user } = await requireOnboardedUser(["student"]);
  const parsed = setSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid practice set request" };
  const limit = checkRateLimit(`bank:set:${user.id}`, 30, 60_000);
  if (!limit.allowed) return { ok: false, error: "Too many requests. Try again in a minute." };

  const filters = parseBankFilters(parsed.data.params);
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("question_bank_pick", {
    ...bankRpcArgs(filters),
    p_count: parsed.data.count,
  });
  if (error) return { ok: false, error: "Could not build the practice set. Try again." };
  const items = bankItemsSchema.safeParse(data);
  if (!items.success) return { ok: false, error: "Could not build the practice set. Try again." };
  const questions = items.data.flatMap((item) => toFocusQuestion(item) ?? []);
  if (questions.length === 0) {
    return { ok: false, error: "No open questions match these filters yet. Widen the filters and try again." };
  }
  return { ok: true, questions };
}
