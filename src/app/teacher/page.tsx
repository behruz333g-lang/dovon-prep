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
      .select(
        "id,title,class_id,deadline,exam_type,question_ids,classes(name)",
      )
      .eq("teacher_id", user.id)
      .eq("exam_type", "sat")
      .order("created_at", { ascending: false }),
  ]);

  const distinctStudents = new Set<string>();
  const studentToClasses = new Map<string, string[]>();

  for (const cls of classes ?? []) {
    const members = (cls.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) {
      distinctStudents.add(m.student_id);
      const arr = studentToClasses.get(m.student_id) ?? [];
      arr.push(cls.id);
      studentToClasses.set(m.student_id, arr);
    }
  }

  const { data: completedSubs } = await supabase
    .from("assignment_submissions")
    .select("assignment_id,score_percent")
    .eq("status", "completed");

  const assignClassMap = new Map((assignments ?? []).map((a) => [a.id, a.class_id]));
  const scoreSumByClass = new Map<string, { sum: number; count: number }>();
  for (const sub of completedSubs ?? []) {
    if (sub.score_percent === null) continue;
    const cid = assignClassMap.get(sub.assignment_id);
    if (!cid) continue;
    const cur = scoreSumByClass.get(cid) ?? { sum: 0, count: 0 };
    cur.sum += Number(sub.score_percent);
    cur.count += 1;
    scoreSumByClass.set(cid, cur);
  }

  const classItems = (classes ?? []).map((cls) => {
    const members = (cls.class_members as { student_id: string }[] | null) ?? [];
    const sc = scoreSumByClass.get(cls.id);
    return {
      id: cls.id,
      name: cls.name,
      join_code: cls.join_code,
      is_active: cls.is_active,
      exam_type: cls.exam_type,
      studentCount: members.length,
      avgScorePct: sc && sc.count > 0 ? Math.round(sc.sum / sc.count) : null,
    };
  });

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
      a.question_ids.length;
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
        classes={classItems}
        assignments={assignmentItems}
      />
    </PortalShell>
  );
}
