import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/portal-shell";
import type { ChatParticipant } from "@/components/chat/class-chat-client";
import {
  ClassAnalyticsClient,
  type MatrixSubmissionRow,
  type MissedQuestionStat,
} from "@/components/teacher/class-analytics-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeFullQuestion,
  normalizeSafeQuestion,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherClassDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: classId } = await params;
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data: cls } = await supabase
    .from("classes")
    .select("*")
    .eq("id", classId)
    .eq("teacher_id", user.id)
    .maybeSingle();

  if (!cls) {
    notFound();
  }

  const [{ data: members }, { data: assignments }, { data: messages }, { data: safeQuestions }] =
    await Promise.all([
      supabase
        .from("class_members")
        .select("student_id, profiles(id,full_name,username,avatar_url,xp,streak_days)")
        .eq("class_id", classId),
      supabase
        .from("assignments")
        .select("*")
        .eq("class_id", classId)
        .order("created_at", { ascending: false }),
      supabase
        .from("class_messages")
        .select("*")
        .eq("class_id", classId)
        .order("created_at", { ascending: true }),
      supabase.from("questions").select(SAFE_QUESTION_COLUMNS),
    ]);

  const assignmentIds = (assignments ?? []).map((a) => a.id);
  const [{ data: submissions }, { data: answers }] = await Promise.all([
    assignmentIds.length > 0
      ? supabase
          .from("assignment_submissions")
          .select("*")
          .in("assignment_id", assignmentIds)
      : Promise.resolve({ data: [] }),
    assignmentIds.length > 0
      ? supabase
          .from("user_answers")
          .select("assignment_id,user_id,question_id,is_correct,time_spent_sec")
          .in("assignment_id", assignmentIds)
      : Promise.resolve({ data: [] }),
  ]);

  const roster = (members ?? [])
    .map((m) => {
      const p = m.profiles as {
        id: string;
        full_name: string;
        username: string | null;
        avatar_url: string | null;
        xp: number;
        streak_days: number;
      } | null;
      if (!p) return null;
      return {
        id: p.id,
        fullName: p.full_name || p.username || "Student",
        username: p.username,
        avatarUrl: p.avatar_url,
        xp: p.xp,
        streakDays: p.streak_days,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subMap = new Map(
    (submissions ?? []).map((s) => [`${s.assignment_id}:${s.student_id}`, s]),
  );

  // Build Student Progress Matrix
  const matrixRows: MatrixSubmissionRow[] = [];
  for (const a of assignments ?? []) {
    for (const st of roster) {
      const sub = subMap.get(`${a.id}:${st.id}`);
      const studentAns = (answers ?? []).filter(
        (ans) => ans.assignment_id === a.id && ans.user_id === st.id,
      );
      const totalTime =
        sub?.total_time_sec ?? studentAns.reduce((sum, x) => sum + x.time_spent_sec, 0);
      const qCount = a.question_ids.length;
      matrixRows.push({
        assignmentId: a.id,
        studentId: st.id,
        studentName: st.fullName,
        username: st.username,
        status:
          sub?.status === "completed"
            ? "completed"
            : sub?.status === "in_progress" || studentAns.length > 0
              ? "in_progress"
              : "not_started",
        scorePercent: sub?.score_percent !== null && sub?.score_percent !== undefined ? Number(sub.score_percent) : null,
        correctCount: sub?.correct_count ?? studentAns.filter((x) => x.is_correct).length,
        totalCount: qCount,
        avgTimeSec:
          studentAns.length > 0 ? Math.round(totalTime / studentAns.length) : null,
        completedAt: sub?.completed_at ?? null,
      });
    }
  }

  // Aggregate Top Missed Questions (teacher owns class -> use service role to include explanation & answer key for Board Presenter)
  const missAgg = new Map<
    string,
    { attempts: number; missed: number; assignmentIds: Set<string> }
  >();
  for (const ans of answers ?? []) {
    const prev = missAgg.get(ans.question_id) ?? {
      attempts: 0,
      missed: 0,
      assignmentIds: new Set<string>(),
    };
    prev.attempts += 1;
    if (!ans.is_correct) prev.missed += 1;
    if (ans.assignment_id) prev.assignmentIds.add(ans.assignment_id);
    missAgg.set(ans.question_id, prev);
  }

  const missedQuestionIds = Array.from(missAgg.keys());
  const admin = createAdminClient();
  const { data: fullMissedQuestions } =
    missedQuestionIds.length > 0
      ? await admin.from("questions").select("*").in("id", missedQuestionIds)
      : { data: [] };

  const missedStats: MissedQuestionStat[] = (fullMissedQuestions ?? [])
    .map((q) => {
      const agg = missAgg.get(q.id);
      if (!agg || agg.attempts === 0 || agg.missed === 0) return null;
      return {
        question: normalizeFullQuestion(q),
        assignmentIds: Array.from(agg.assignmentIds),
        attempts: agg.attempts,
        missed: agg.missed,
        missRate: Math.round((agg.missed / agg.attempts) * 100),
      };
    })
    .filter((x): x is MissedQuestionStat => Boolean(x));

  const participants: ChatParticipant[] = [
    {
      id: profile.id,
      full_name: profile.full_name,
      username: profile.username,
      avatar_url: profile.avatar_url,
      role: "teacher",
    },
    ...roster.map((st) => ({
      id: st.id,
      full_name: st.fullName,
      username: st.username,
      avatar_url: st.avatarUrl,
      role: "student" as const,
    })),
  ];

  return (
    <PortalShell profile={profile}>
      <ClassAnalyticsClient
        classInfo={{
          id: cls.id,
          name: cls.name,
          description: cls.description,
          joinCode: cls.join_code,
        }}
        teacherId={user.id}
        assignments={(assignments ?? []).map((a) => ({
          id: a.id,
          title: a.title,
          questionCount: a.question_ids.length,
        }))}
        matrixRows={matrixRows}
        missedStats={missedStats}
        roster={roster.map((r) => ({
          id: r.id,
          fullName: r.fullName,
          username: r.username,
          xp: r.xp,
          streakDays: r.streakDays,
        }))}
        participants={participants}
        questions={(safeQuestions ?? []).map(normalizeSafeQuestion)}
        initialMessages={messages ?? []}
      />
    </PortalShell>
  );
}
