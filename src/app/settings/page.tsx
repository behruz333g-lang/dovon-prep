import { PortalShell } from "@/components/portal/portal-shell";
import {
  SettingsHubClient,
  type EnrolledClassItem,
} from "@/components/settings/settings-hub-client";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; code?: string }>;
}) {
  const { tab, code } = await searchParams;
  const { user, profile } = await requireOnboardedUser();
  const supabase = await createClient();

  const [access, membershipsRes] = await Promise.all([
    getStudentAccess(user.id),
    profile.role === "student"
      ? supabase
          .from("class_members")
          .select("class_id, joined_at")
          .eq("student_id", user.id)
          .order("joined_at", { ascending: false })
      : Promise.resolve({ data: [] as { class_id: string; joined_at: string }[] }),
  ]);

  const classIds = (membershipsRes.data ?? []).map((m) => m.class_id);
  const enrolledClasses: EnrolledClassItem[] = [];

  if (classIds.length > 0) {
    const [{ data: classes }, joinedAtMap] = await Promise.all([
      supabase
        .from("classes")
        .select("id, name, exam_type, teacher_id, is_active")
        .in("id", classIds)
        .eq("is_active", true),
      Promise.resolve(new Map((membershipsRes.data ?? []).map((m) => [m.class_id, m.joined_at]))),
    ]);

    const teacherIds = Array.from(new Set((classes ?? []).map((c) => c.teacher_id)));
    const [{ data: teachers }, { data: subs }] = await Promise.all([
      teacherIds.length > 0
        ? supabase.from("profiles").select("id, full_name, username").in("id", teacherIds)
        : Promise.resolve({ data: [] as { id: string; full_name: string; username: string | null }[] }),
      teacherIds.length > 0
        ? supabase
            .from("subscriptions")
            .select("teacher_id, status, expires_at")
            .in("teacher_id", teacherIds)
        : Promise.resolve({
            data: [] as { teacher_id: string; status: string; expires_at: string }[],
          }),
    ]);

    const teacherMap = new Map((teachers ?? []).map((t) => [t.id, t]));
    const subMap = new Map((subs ?? []).map((s) => [s.teacher_id, s]));

    for (const c of classes ?? []) {
      const tProf = teacherMap.get(c.teacher_id);
      const tSub = subMap.get(c.teacher_id);
      const hasActiveB2b =
        Boolean(tSub) &&
        tSub?.status === "active" &&
        new Date(tSub.expires_at).getTime() > Date.now();

      enrolledClasses.push({
        id: c.id,
        name: c.name,
        examType: c.exam_type,
        teacherName: tProf?.full_name || tProf?.username || "Teacher",
        joinedAt: joinedAtMap.get(c.id) ?? new Date().toISOString(),
        providesB2bPro: hasActiveB2b,
      });
    }
  }

  return (
    <PortalShell profile={profile}>
      <SettingsHubClient
        profile={profile}
        email={user.email ?? profile.email ?? ""}
        authProvider={user.provider ?? "email"}
        access={access}
        enrolledClasses={enrolledClasses}
        initialTab={tab}
        prefillCode={code}
      />
    </PortalShell>
  );
}
