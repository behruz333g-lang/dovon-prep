import { PortalShell } from "@/components/portal/portal-shell";
import {
  TeacherClassesClient,
  type TeacherClassItem,
} from "@/components/teacher/classes-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherClassesPage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [{ data: subscription }, { data: classes }] = await Promise.all([
    supabase.from("subscriptions").select("max_students").eq("teacher_id", user.id).maybeSingle(),
    supabase
      .from("classes")
      .select("*, class_members(student_id)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const distinct = new Set<string>();
  const items: TeacherClassItem[] = (classes ?? []).map((c) => {
    const members = (c.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) distinct.add(m.student_id);
    return {
      id: c.id,
      name: c.name,
      description: c.description,
      exam_type: c.exam_type,
      join_code: c.join_code,
      is_active: c.is_active,
      created_at: c.created_at,
      memberCount: members.length,
    };
  });

  return (
    <PortalShell profile={profile}>
      <TeacherClassesClient
        initialClasses={items}
        usedSeats={distinct.size}
        maxSeats={subscription?.max_students ?? 10}
      />
    </PortalShell>
  );
}
