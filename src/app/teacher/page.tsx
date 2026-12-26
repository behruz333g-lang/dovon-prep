import { PortalShell } from "@/components/portal/portal-shell";
import { TeacherOverviewClient } from "@/components/teacher/teacher-overview-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherOverviewPage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const [{ data: subscription }, { data: classes }, { data: assignments }] = await Promise.all([
    supabase.from("subscriptions").select("*").eq("teacher_id", user.id).maybeSingle(),
    supabase
      .from("classes")
      .select("*, class_members(student_id)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("assignments")
      .select("id,title,class_id,deadline,exam_type,question_ids,exam_question_ids,writing_prompt_id,speaking_prompt_id,classes(name)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const distinctStudents = new Set<string>();
  const classItems = (classes ?? []).map((cls) => {
    const members = (cls.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) distinctStudents.add(m.student_id);
    return {
      id: cls.id,
      name: cls.name,
      join_code: cls.join_code,
      is_active: cls.is_active,
      exam_type: cls.exam_type,
      studentCount: members.length,
    };
  });

  const studentIds = Array.from(distinctStudents);
  const [{ count: pendingWritingCount }, { count: pendingSpeakingCount }] =
    studentIds.length > 0
      ? await Promise.all([
          supabase
            .from("writing_submissions")
            .select("id", { count: "exact", head: true })
            .in("user_id", studentIds)
            .neq("status", "teacher_graded"),
          supabase
            .from("speaking_attempts")
            .select("id", { count: "exact", head: true })
            .in("user_id", studentIds)
            .is("teacher_score", null),
        ])
      : [{ count: 0 }, { count: 0 }];

  const daysLeft = subscription
    ? Math.max(
        0,
        Math.ceil(
          (new Date(subscription.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
        ),
      )
    : 0;

  const assignmentItems = (assignments ?? []).map((a) => {
    const count =
      a.exam_type === "sat"
        ? a.question_ids.length
        : a.exam_question_ids.length > 0
          ? a.exam_question_ids.length
          : 1;
    return {
      id: a.id,
      title: a.title,
      class_id: a.class_id,
      className: (a.classes as { name?: string } | null)?.name ?? "Class",
      exam_type: a.exam_type,
      itemCount: count,
      deadline: a.deadline,
    };
  });

  return (
    <PortalShell profile={profile}>
      <TeacherOverviewClient
        usedSeats={distinctStudents.size}
        maxSeats={subscription?.max_students ?? 10}
        planName={subscription?.plan_name ?? "trial"}
        daysLeft={daysLeft}
        pendingGradingCount={(pendingWritingCount ?? 0) + (pendingSpeakingCount ?? 0)}
        classes={classItems}
        assignments={assignmentItems}
      />
    </PortalShell>
  );
}
