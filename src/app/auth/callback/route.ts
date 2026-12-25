import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next");
  const safeNext = nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : null;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role,onboarding_completed_at")
          .eq("id", user.id)
          .maybeSingle();

        if (!profile?.onboarding_completed_at || !profile?.role) {
          return NextResponse.redirect(`${origin}/onboarding`);
        }

        const roleHome =
          profile.role === "teacher"
            ? "/teacher"
            : profile.role === "admin"
              ? "/admin"
              : "/dashboard";
        return NextResponse.redirect(`${origin}${safeNext ?? roleHome}`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
