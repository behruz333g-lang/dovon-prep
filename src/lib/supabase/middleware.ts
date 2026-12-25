import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { getSupabasePublicEnv } from "@/lib/env";

/**
 * Refreshes the Supabase auth session on every request and writes the
 * refreshed cookies to both the request and the response.
 */
export async function updateSession(request: NextRequest): Promise<{
  response: NextResponse;
  user: User | null;
  supabase: SupabaseClient<Database>;
  applyCookies: (target: NextResponse) => NextResponse;
}> {
  let response = NextResponse.next({ request });
  const pendingCookies: { name: string; value: string; options: CookieOptions }[] = [];
  const { url, anonKey } = getSupabasePublicEnv();

  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
          pendingCookies.push({ name, value, options });
        }
      },
    },
  });

  // Do not put code between client creation and getUser(): it must run first
  // so expired tokens are refreshed before anything reads the session.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  function applyCookies(target: NextResponse): NextResponse {
    for (const { name, value, options } of pendingCookies) {
      target.cookies.set(name, value, options);
    }
    return target;
  }

  return { response, user, supabase, applyCookies };
}
