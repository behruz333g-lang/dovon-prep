import { INVITE_COOKIE, INVITE_MAX_AGE_SEC, parseInviteCode } from "@/lib/auth/invite";
import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const STUDENT_PREFIXES = [
  "/dashboard",
  "/practice",
  "/question-bank",
  "/results",
  "/mock-tests",
  "/mistake-bank",
  "/saved-words",
  "/lessons",
  "/articles",
  "/books",
  "/classes",
  "/classroom",
  "/calculator",
  "/ask-ai",
  "/cheat-sheets",
  "/reports",
  "/study-plan",
  "/analytics",
  "/learn-by-teaching",
  "/contests",
  "/leaderboards",
];

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function getHomeForRole(
  role: string | null | undefined,
): string {
  if (role === "teacher") return "/teacher";
  if (role === "admin") return "/admin";
  if (role === "student") return "/dashboard";
  return "/onboarding";
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { response, user, supabase, applyCookies } = await updateSession(request);

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isOnboarding = matchesPrefix(pathname, "/onboarding");
  const isSuspendedPage = matchesPrefix(pathname, "/account-suspended");
  const isStudentArea = STUDENT_PREFIXES.some((p) => matchesPrefix(pathname, p));
  const isTeacherArea = matchesPrefix(pathname, "/teacher");
  const isAdminArea = matchesPrefix(pathname, "/admin");
  const isProfileArea = matchesPrefix(pathname, "/profile");
  const isSettingsArea = matchesPrefix(pathname, "/settings");

  const requiresAccount =
    isOnboarding ||
    isSuspendedPage ||
    isStudentArea ||
    isTeacherArea ||
    isAdminArea ||
    isProfileArea ||
    isSettingsArea;

  const isSignedInAccount = Boolean(user && !user.is_anonymous);

  const invite =
    pathname === "/classroom" ? parseInviteCode(request.nextUrl.searchParams.get("code")) : null;

  const redirectTo = (targetPath: string, next?: string) => {
    const url = request.nextUrl.clone();
    url.pathname = targetPath;
    url.search = "";
    if (next) url.searchParams.set("next", next);
    const redirect = applyCookies(NextResponse.redirect(url));
    if (invite && (targetPath === "/login" || targetPath === "/onboarding")) {
      redirect.cookies.set(INVITE_COOKIE, invite, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: INVITE_MAX_AGE_SEC,
      });
    }
    return redirect;
  };

  if (!isSignedInAccount) {
    if (requiresAccount) {
      return redirectTo("/login", pathname + request.nextUrl.search);
    }
    return response;
  }

  // Only query profile when route depends on role/onboarding/suspension state.
  if (isAuthPage || requiresAccount) {
    let { data: profile } = await supabase
      .from("profiles")
      .select("role,active_exam,onboarding_completed_at,is_suspended")
      .eq("id", user!.id)
      .maybeSingle();

    if (!profile) {
      const { data: healed } = await supabase.rpc("ensure_my_profile");
      if (healed) {
        profile = {
          role: healed.role,
          active_exam: healed.active_exam,
          onboarding_completed_at: healed.onboarding_completed_at,
          is_suspended: healed.is_suspended,
        };
      }
    }

    if (profile?.is_suspended) {
      if (!isSuspendedPage) {
        return redirectTo("/account-suspended");
      }
      return response;
    }

    if (isSuspendedPage && !profile?.is_suspended) {
      const onboarded = Boolean(profile?.onboarding_completed_at && profile?.role);
      return redirectTo(onboarded ? getHomeForRole(profile?.role) : "/onboarding");
    }

    const onboarded = Boolean(profile?.onboarding_completed_at && profile?.role);
    const home = getHomeForRole(profile?.role);

    if (isAuthPage) {
      return redirectTo(onboarded ? home : "/onboarding");
    }

    if (!onboarded) {
      if (!isOnboarding) {
        return redirectTo("/onboarding");
      }
      return response;
    }

    if (isOnboarding) {
      return redirectTo(home);
    }

    const isTeacherImport = matchesPrefix(pathname, "/teacher/import");

    if (isTeacherImport) {
      if (profile?.role !== "teacher" && profile?.role !== "admin") {
        return redirectTo(home);
      }
    } else if (isTeacherArea && profile?.role !== "teacher") {
      return redirectTo(home);
    }
    if (isAdminArea && profile?.role !== "admin") {
      return redirectTo(home);
    }
    if (isStudentArea && profile?.role !== "student") {
      return redirectTo(home);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};
