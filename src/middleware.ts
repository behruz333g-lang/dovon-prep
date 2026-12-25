import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const STUDENT_PREFIXES = [
  "/dashboard",
  "/practice",
  "/mock-tests",
  "/mistake-bank",
  "/saved-words",
  "/lessons",
  "/articles",
  "/classes",
];

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function getHomeForRole(role: string | null | undefined): string {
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
  const isStudentArea = STUDENT_PREFIXES.some((p) => matchesPrefix(pathname, p));
  const isTeacherArea = matchesPrefix(pathname, "/teacher");
  const isAdminArea = matchesPrefix(pathname, "/admin");
  const isProfileArea = matchesPrefix(pathname, "/profile");

  const requiresAccount =
    isOnboarding || isStudentArea || isTeacherArea || isAdminArea || isProfileArea;

  const isSignedInAccount = Boolean(user && !user.is_anonymous);

  const redirectTo = (targetPath: string) => {
    const url = request.nextUrl.clone();
    url.pathname = targetPath;
    url.search = "";
    return applyCookies(NextResponse.redirect(url));
  };

  if (!isSignedInAccount) {
    if (requiresAccount) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return applyCookies(NextResponse.redirect(url));
    }
    return response;
  }

  // Only query profile when route depends on role/onboarding state.
  if (isAuthPage || requiresAccount) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role,onboarding_completed_at")
      .eq("id", user!.id)
      .maybeSingle();

    const onboarded = Boolean(profile?.onboarding_completed_at && profile?.role);

    if (isAuthPage) {
      return redirectTo(onboarded ? getHomeForRole(profile?.role) : "/onboarding");
    }

    if (!onboarded) {
      if (!isOnboarding) {
        return redirectTo("/onboarding");
      }
      return response;
    }

    if (isOnboarding) {
      return redirectTo(getHomeForRole(profile?.role));
    }

    const isTeacherImport = matchesPrefix(pathname, "/teacher/import");

    if (isTeacherImport) {
      if (profile?.role !== "teacher" && profile?.role !== "admin") {
        return redirectTo(getHomeForRole(profile?.role));
      }
    } else if (isTeacherArea && profile?.role !== "teacher") {
      return redirectTo(getHomeForRole(profile?.role));
    }
    if (isAdminArea && profile?.role !== "admin") {
      return redirectTo(getHomeForRole(profile?.role));
    }
    if (isStudentArea && profile?.role !== "student") {
      return redirectTo(getHomeForRole(profile?.role));
    }
  }

  return response;
}

export const config = {
  matcher: [
    // Every path except Next.js internals and static files.
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};
