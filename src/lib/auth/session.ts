import "server-only";
import { redirect } from "next/navigation";
import { getExamHomeRoute } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export type UserRole = "student" | "teacher" | "admin";
export type Profile = Tables<"profiles">;

export function getHomeForRole(
  role: string | null | undefined,
  activeExam?: string | null,
): string {
  if (role === "teacher") return "/teacher";
  if (role === "admin") return "/admin";
  if (role === "student") return getExamHomeRoute(activeExam);
  return "/onboarding";
}

export async function getSessionContext(): Promise<{
  user: { id: string; email: string | null; isAnonymous: boolean } | null;
  profile: Profile | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null };
  }

  const isAnonymous = Boolean(user.is_anonymous);
  if (isAnonymous) {
    return {
      user: { id: user.id, email: user.email ?? null, isAnonymous: true },
      profile: null,
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return {
    user: { id: user.id, email: user.email ?? null, isAnonymous: false },
    profile: profile ?? null,
  };
}

export async function requireOnboardedUser(
  allowedRoles?: UserRole[],
): Promise<{
  user: { id: string; email: string | null };
  profile: Profile;
}> {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous) {
    redirect("/login");
  }
  if (!profile || !profile.onboarding_completed_at || !profile.role) {
    redirect("/onboarding");
  }
  if (
    allowedRoles &&
    !allowedRoles.includes(profile.role as UserRole)
  ) {
    redirect(getHomeForRole(profile.role, profile.active_exam));
  }
  return {
    user: { id: user.id, email: user.email },
    profile,
  };
}
