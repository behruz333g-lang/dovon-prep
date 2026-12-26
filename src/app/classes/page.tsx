import type { ChatParticipant } from "@/components/chat/class-chat-client";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  StudentClassesClient,
  type StudentClassBundle,
} from "@/components/student/classes-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeSafeExamQuestion,
  normalizeSafeQuestion,
  SAFE_EXAM_QUESTION_COLUMNS,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export default async function StudentClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: memberships } = await supabase
    .from("class_members")
    .select("class_id")
    .eq("student_id", user.id);

  const classIds = (memberships ?? []).map((m) => m.class_id);

  const [{ data: classes }, { data: safeQuestions }, { data: safeExamQuestions }] =
    await Promise.all([
      classIds.length > 0
        ? supabase.from("classes").select("*").in("id", classIds).eq("is_active", true)
        : Promise.resolve({ data: [] }),
      supabase.from("questions").select(SAFE_QUESTION_COLUMNS),
      supabase.from("exam_questions").select(SAFE_EXAM_QUESTION_COLUMNS),
    ]);

  const bundles: StudentClassBundle[] = [];

  if (classes && classes.length > 0) {
    const activeIds = classes.map((c) => c.id);
    const teacherIds = Array.from(new Set(classes.map((c) => c.teacher_id)));

    const [
      { data: teachers },
      { data: allMembers },
      { data: assignments },
      { data: submissions },
      { data: messages },
    ] = await Promise.all([
      supabase
        .from("profiles")
        .select("id,full_name,username,avatar_url")
        .in("id", teacherIds),
      supabase
        .from("class_members")
        .select("class_id,profiles(id,full_name,username,avatar_url,xp,streak_days)")
        .in("class_id", activeIds),
      supabase
        .from("assignments")
        .select("*")
        .in("class_id", activeIds)
        .order("created_at", { ascending: false }),
      supabase
        .from("assignment_submissions")
        .select("*")
        .eq("student_id", user.id),
      supabase
        .from("class_messages")
        .select("*")
        .in("class_id", activeIds)
        .order("created_at", { ascending: true }),
    ]);

    const teacherMap = new Map((teachers ?? []).map((t) => [t.id, t]));
    const subMap = new Map((submissions ?? []).map((s) => [s.assignment_id, s]));

    for (const cls of classes) {
      const tProf = teacherMap.get(cls.teacher_id);
      const clsMembers = (allMembers ?? [])
        .filter((m) => m.class_id === cls.id)
        .map((m) => {
          const p = m.profiles as {
            id: string;
            full_name: string;
            username: string | null;
            avatar_url: string | null;
            xp: number;
            streak_days: number;
          } | null;
          return p;
        })
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

      const participants: ChatParticipant[] = [];
      if (tProf) {
        participants.push({
          id: tProf.id,
          full_name: tProf.full_name,
          username: tProf.username,
          avatar_url: tProf.avatar_url,
          role: "teacher",
        });
      }
      for (const st of clsMembers) {
        participants.push({
          id: st.id,
          full_name: st.full_name,
          username: st.username,
          avatar_url: st.avatar_url,
          role: "student",
        });
      }

      const clsAssignments = (assignments ?? [])
        .filter((a) => a.class_id === cls.id)
        .map((a) => {
          const sub = subMap.get(a.id);
          const count =
            a.exam_type === "sat"
              ? a.question_ids.length
              : a.exam_question_ids.length > 0
                ? a.exam_question_ids.length
                : 1;
          return {
            id: a.id,
            examType: a.exam_type,
            title: a.title,
            instructions: a.instructions,
            questionCount: count,
            deadline: a.deadline,
            status:
              sub?.status === "completed"
                ? ("completed" as const)
                : sub?.status === "in_progress"
                  ? ("in_progress" as const)
                  : ("not_started" as const),
            scorePercent:
              sub?.score_percent !== null && sub?.score_percent !== undefined
                ? Number(sub.score_percent)
                : null,
          };
        });

      const leaderboard = [...clsMembers]
        .sort((a, b) => b.xp - a.xp)
        .map((st) => ({
          id: st.id,
          fullName: st.full_name || st.username || "Student",
          username: st.username,
          xp: st.xp,
          streakDays: st.streak_days,
        }));

      bundles.push({
        id: cls.id,
        name: cls.name,
        description: cls.description,
        examType: cls.exam_type,
        teacherId: cls.teacher_id,
        teacherName: tProf?.full_name || tProf?.username || "Tutor",
        assignments: clsAssignments,
        leaderboard,
        participants,
        messages: (messages ?? []).filter((m) => m.class_id === cls.id),
      });
    }
  }

  return (
    <PortalShell profile={profile}>
      <StudentClassesClient
        currentUserId={user.id}
        initialClasses={bundles}
        questions={(safeQuestions ?? []).map(normalizeSafeQuestion)}
        examQuestions={(safeExamQuestions ?? []).map(normalizeSafeExamQuestion)}
        prefillCode={code}
      />
    </PortalShell>
  );
}
