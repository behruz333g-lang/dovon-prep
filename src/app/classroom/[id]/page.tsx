import { notFound } from "next/navigation";
import {
  StudentClassroomClient,
  type StudentAssignmentItem,
  type StudentFeedbackItem,
} from "@/components/classroom/student-classroom-client";
import { PortalShell } from "@/components/portal/portal-shell";
import type {
  ClassAnnouncementItem,
  ClassLeaderboardEntry,
} from "@/components/teacher/class-analytics-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";

export default async function StudentClassroomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: classId } = await params;
  if (!isValidUuid(classId)) notFound();

  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: membership } = await supabase
    .from("class_members")
    .select("class_id")
    .eq("class_id", classId)
    .eq("student_id", user.id)
    .maybeSingle();

  if (!membership) notFound();

  const { data: cls } = await supabase
    .from("classes")
    .select("id,name,description,exam_type,is_active,profiles!classes_teacher_id_fkey(full_name)")
    .eq("id", classId)
    .eq("is_active", true)
    .maybeSingle();

  if (!cls) notFound();

  const [
    { data: allMemberships },
    { data: assignmentsRaw },
    { data: submissionsRaw },
    { data: announcementsRaw },
    { data: leaderboardRaw },
    { data: satMocks },
    { data: activeLive },
  ] = await Promise.all([
    supabase
      .from("class_members")
      .select("classes!inner(id,name,exam_type,is_active)")
      .eq("student_id", user.id),
    supabase
      .from("assignments")
      .select(
        "id,title,instructions,exam_type,assignment_kind,deadline,question_ids,mock_exam_id",
      )
      .eq("class_id", classId)
      .eq("exam_type", "sat")
      .order("created_at", { ascending: false }),
    supabase
      .from("assignment_submissions")
      .select("assignment_id,status,score_percent")
      .eq("student_id", user.id),
    supabase
      .from("class_announcements")
      .select("id,title,content,is_pinned,created_at")
      .eq("class_id", classId)
      .order("is_pinned", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase.rpc("get_classroom_leaderboard", { p_class_id: classId }),
    supabase
      .from("mock_attempts")
      .select("id,total_score,completed_at,mock_exams(title)")
      .eq("user_id", user.id)
      .eq("status", "completed")
      .order("completed_at", { ascending: false })
      .limit(10),
    supabase
      .from("live_sessions")
      .select("pin_code")
      .eq("class_id", classId)
      .neq("status", "finished")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const otherClasses = (allMemberships ?? [])
    .map((m) => m.classes as unknown as { id: string; name: string; exam_type: string; is_active: boolean } | null)
    .filter((c): c is NonNullable<typeof c> => Boolean(c && c.is_active))
    .map((c) => ({ id: c.id, name: c.name, examType: c.exam_type }));

  const subMap = new Map((submissionsRaw ?? []).map((s) => [s.assignment_id, s]));
  const assignments: StudentAssignmentItem[] = (assignmentsRaw ?? []).map((a) => {
    const sub = subMap.get(a.id);
    return {
      id: a.id,
      title: a.title,
      instructions: a.instructions,
      examType: a.exam_type,
      assignmentKind: a.assignment_kind,
      deadline: a.deadline,
      questionCount:
        a.question_ids.length || 1,
      status:
        sub?.status === "completed"
          ? "completed"
          : sub?.status === "in_progress"
            ? "in_progress"
            : "not_started",
      scorePercent:
        sub?.score_percent !== null && sub?.score_percent !== undefined
          ? Number(sub.score_percent)
          : null,
      mockExamId: a.mock_exam_id,
    };
  });

  const feedbackItems: StudentFeedbackItem[] = [
    ...(satMocks ?? []).map((m) => ({
      id: m.id,
      kind: "mock" as const,
      title: (m.mock_exams as { title?: string } | null)?.title ?? "SAT Mock",
      examType: "sat",
      scoreLabel: m.total_score !== null ? `${m.total_score} / 1600` : "Completed",
      teacherFeedback: null,
      status: "completed",
      date: m.completed_at ?? new Date().toISOString(),
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const leaderboard = Array.isArray(leaderboardRaw)
    ? (leaderboardRaw as unknown as ClassLeaderboardEntry[])
    : [];

  return (
    <PortalShell profile={profile}>
      <StudentClassroomClient
        currentUserId={user.id}
        classroom={{
          id: cls.id,
          name: cls.name,
          description: cls.description,
          examType: cls.exam_type,
          teacherName:
            (cls.profiles as { full_name?: string } | null)?.full_name ?? "Teacher",
        }}
        otherClasses={otherClasses}
        assignments={assignments}
        announcements={(announcementsRaw ?? []) as ClassAnnouncementItem[]}
        feedbackItems={feedbackItems}
        leaderboard={leaderboard}
        activeLivePin={activeLive?.pin_code ?? null}
      />
    </PortalShell>
  );
}
