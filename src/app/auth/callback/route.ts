import { NextResponse, type NextRequest } from "next/server";
import { getSiteUrl } from "@/lib/env";
import { safeRedirectPath } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

function resolveRedirectOrigin(request: NextRequest, fallbackOrigin: string): string {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  const siteUrl = getSiteUrl();
  if (siteUrl && !siteUrl.includes("localhost")) {
    return siteUrl;
  }
  return fallbackOrigin;
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const redirectOrigin = resolveRedirectOrigin(request, origin);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next");
  const safeNext = nextParam ? safeRedirectPath(nextParam, "") || null : null;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        let { data: profile } = await supabase
          .from("profiles")
          .select("role,onboarding_completed_at,is_suspended")
          .eq("id", user.id)
          .maybeSingle();

        if (!profile) {
          const { data: healed } = await supabase.rpc("ensure_my_profile");
          if (healed) {
            profile = {
              role: healed.role,
              onboarding_completed_at: healed.onboarding_completed_at,
              is_suspended: healed.is_suspended,
            };
          }
        }

        if (profile?.is_suspended) {
          return NextResponse.redirect(`${redirectOrigin}/account-suspended`);
        }

        if (!profile?.onboarding_completed_at || !profile?.role) {
          return NextResponse.redirect(`${redirectOrigin}/onboarding`);
        }

        const roleHome =
          profile.role === "teacher"
            ? "/teacher"
            : profile.role === "admin"
              ? "/admin"
              : "/dashboard";
        return NextResponse.redirect(`${redirectOrigin}${safeNext ?? roleHome}`);
      }
    }
  }

  return NextResponse.redirect(`${redirectOrigin}/login?error=oauth`);
}
