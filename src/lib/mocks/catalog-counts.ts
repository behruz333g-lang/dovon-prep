import "server-only";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const countsSchema = z.object({
  free: z.number().int(),
  pro: z.number().int(),
  max: z.number().int(),
});
export type MockCounts = z.infer<typeof countsSchema>;

/** Published full mocks per plan, so pages never promise more than a student gets. Null if unknown. */
export async function getMockCounts(): Promise<MockCounts | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.rpc("get_mock_catalog_counts");
    return countsSchema.safeParse(data).data ?? null;
  } catch {
    return null;
  }
}
