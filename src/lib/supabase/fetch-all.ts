const PAGE_SIZE = 1000;
const MAX_ROWS = 20_000;

/**
 * Reads every row of a query. Supabase returns at most 1,000 rows per request and
 * drops the rest without an error, so large tables need paging. The query must have a
 * stable order that ends in a unique column, or pages can overlap.
 */
export async function fetchAllRows<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<{ data: T[] }> {
  const rows: T[] = [];
  while (rows.length < MAX_ROWS) {
    const { data, error } = await page(rows.length, rows.length + PAGE_SIZE - 1);
    if (error) {
      console.error("fetchAllRows failed:", error.message);
      break;
    }
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) break;
  }
  return { data: rows };
}
