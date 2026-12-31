import "@/lib/validation/friendly-messages";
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
  user: { id: string; email: string | null; isAnonymous: boolean; provider: string | null } | null;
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
  const provider =
    (user.app_metadata?.provider as string | undefined) ??
    (Array.isArray(user.identities) ? user.identities[0]?.provider : undefined) ??
    "email";

  if (isAnonymous) {
    return {
      user: { id: user.id, email: user.email ?? null, isAnonymous: true, provider: null },
      profile: null,
    };
  }

  let { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  // Self-healing fallback if an authenticated non-anonymous user lacks a profile row
  if (!profile) {
    const { data: healed } = await supabase.rpc("ensure_my_profile");
    if (healed) {
      profile = healed;
    }
  }

  return {
    user: { id: user.id, email: user.email ?? null, isAnonymous: false, provider },
    profile: profile ?? null,
  };
}

export async function requireOnboardedUser(
  allowedRoles?: UserRole[],
): Promise<{
  user: { id: string; email: string | null; provider: string | null };
  profile: Profile;
}> {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous) {
    redirect("/login");
  }
  if (profile?.is_suspended) {
    redirect("/account-suspended");
  }
  if (!profile || !profile.onboarding_completed_at || !profile.role) {
    redirect("/onboarding");
  }
  if (allowedRoles && !allowedRoles.includes(profile.role as UserRole)) {
    redirect(getHomeForRole(profile.role, profile.active_exam));
  }
  return {
    user: { id: user.id, email: user.email, provider: user.provider },
    profile,
  };
}
