import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { getSupabasePublicEnv } from "@/lib/env";

/**
 * Service-role client that bypasses Row Level Security. Server-only.
 * Use it only after the caller's role and ownership have been checked in code,
 * e.g. to read `questions.correct_option` / `explanation` (contract gap 1).
 */
export function createAdminClient() {
  const { url } = getSupabasePublicEnv();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    const message =
      "[supabase/admin] Missing SUPABASE_SERVICE_ROLE_KEY. Set it in .env.local or Vercel Environment Variables (server only, never NEXT_PUBLIC_).";
    console.error(message);
    throw new Error(message);
  }
  return createClient<Database>(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Optional variant for pages that can gracefully fall back to RLS-scoped reads
 * when `SUPABASE_SERVICE_ROLE_KEY` is omitted locally, while still logging clearly.
 */
export function tryCreateAdminClient() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn(
      "[supabase/admin] SUPABASE_SERVICE_ROLE_KEY is not configured; falling back to user-scoped Supabase client.",
    );
    return null;
  }
  return createAdminClient();
}
