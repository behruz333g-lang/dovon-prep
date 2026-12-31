import { notFound } from "next/navigation";
import type { ChatParticipant } from "@/components/chat/class-chat-client";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  ClassAnalyticsClient,
  type ClassAnnouncementItem,
  type ClassLeaderboardEntry,
  type ClassroomAssignmentCardItem,
  type ClassroomResourceOptions,
  type MatrixSubmissionRow,
  type MissedQuestionStat,
} from "@/components/teacher/class-analytics-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import {
  normalizeFullQuestion,
  normalizeSafeQuestion,
  SAFE_QUESTION_COLUMNS,
} from "@/lib/questions";
import { fetchAllRows } from "@/lib/supabase/fetch-all";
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

  const [
    { data: members },
    { data: assignments },
    { data: messages },
    { data: subscription },
    { data: teacherClasses },
    { data: announcements },
    { data: leaderboardRaw },
    { data: satMockList },
    { data: safeSatQuestions },
  ] = await Promise.all([
    supabase
      .from("class_members")
      .select(
        "student_id, joined_at, profiles(id,public_id,full_name,username,email,avatar_url,xp,streak_days)",
      )
      .eq("class_id", classId),
    supabase
      .from("assignments")
      .select("*")
      .eq("class_id", classId)
      .eq("exam_type", "sat")
      .order("created_at", { ascending: false }),
    supabase
      .from("class_messages")
      .select("*")
      .eq("class_id", classId)
      .order("created_at", { ascending: true }),
    supabase
      .from("subscriptions")
      .select("max_students")
      .eq("teacher_id", user.id)
      .maybeSingle(),
    supabase
      .from("classes")
      .select("id, class_members(student_id)")
      .eq("teacher_id", user.id),
    supabase
      .from("class_announcements")
      .select("id,title,content,is_pinned,created_at")
      .eq("class_id", classId)
      .order("is_pinned", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase.rpc("get_classroom_leaderboard", { p_class_id: classId }),
    supabase
      .from("mock_exams")
      .select("id,title")
      .eq("is_published", true)
      .neq("required_plan", "max") // a class gives Pro, not Max
      .order("sort_order", { ascending: true }),
    supabase.from("questions").select(SAFE_QUESTION_COLUMNS).limit(400),
  ]);

  const distinctSeats = new Set<string>();
  for (const tc of teacherClasses ?? []) {
    const ms = (tc.class_members as { student_id: string }[] | null) ?? [];
    for (const m of ms) distinctSeats.add(m.student_id);
  }

  const assignmentIds = (assignments ?? []).map((a) => a.id);

  const rosterBase = (members ?? [])
    .map((m) => {
      const p = m.profiles as {
        id: string;
        public_id: string;
        full_name: string;
        username: string | null;
        email: string | null;
        avatar_url: string | null;
        xp: number;
        streak_days: number;
      } | null;
      if (!p) return null;
      return {
        id: p.id,
        publicId: p.public_id,
        fullName: p.full_name || p.username || "Student",
        username: p.username,
        email: p.email,
        avatarUrl: p.avatar_url,
        joinedAt: m.joined_at,
        xp: p.xp,
        streakDays: p.streak_days,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const studentIds = rosterBase.map((r) => r.id);

  const [
    { data: submissions },
    { data: satAnswers },
    { data: satMocks },
  ] = await Promise.all([
    assignmentIds.length > 0
      ? supabase.from("assignment_submissions").select("*").in("assignment_id", assignmentIds)
      : Promise.resolve({ data: [] }),
    assignmentIds.length > 0
      ? fetchAllRows((from, to) =>
        supabase
          .from("user_answers")
          .select("assignment_id,user_id,question_id,is_correct,time_spent_sec")
          .in("assignment_id", assignmentIds)
          .order("id")
          .range(from, to),
      )
      : Promise.resolve({ data: [] }),
    studentIds.length > 0
      ? supabase
        .from("mock_attempts")
        .select("user_id, total_score, completed_at")
        .in("user_id", studentIds)
        .eq("status", "completed")
        .order("completed_at", { ascending: false })
      : Promise.resolve({ data: [] }),
  ]);

  const lbRows = Array.isArray(leaderboardRaw)
    ? (leaderboardRaw as unknown as ClassLeaderboardEntry[])
    : [];
  const lbMap = new Map(lbRows.map((l) => [l.student_id, l]));

  const roster = rosterBase.map((st) => {
    const sSat = (satMocks ?? []).filter((m) => m.user_id === st.id);
    const mocksDone = sSat.length;
    const latestScore =
      sSat[0]?.total_score !== null && sSat[0]?.total_score !== undefined
        ? `${sSat[0].total_score} / 1600`
        : "—";
    const lb = lbMap.get(st.id);
    return {
      ...st,
      mocksDone,
      latestScore,
      avgMockPct: lb?.avg_mock_pct ?? 0,
      assignmentsDone: lb?.assignments_done ?? 0,
      totalAssignments: lb?.total_assignments ?? (assignments ?? []).length,
      lastActiveAt: lb?.last_active_at ?? st.joinedAt,
    };
  });

  const subMap = new Map(
    (submissions ?? []).map((s) => [`${s.assignment_id}:${s.student_id}`, s]),
  );

  const matrixRows: MatrixSubmissionRow[] = [];
  for (const a of assignments ?? []) {
    for (const st of roster) {
      const sub = subMap.get(`${a.id}:${st.id}`);
      const studentAns = (satAnswers ?? []).filter(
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
        scorePercent:
          sub?.score_percent !== null && sub?.score_percent !== undefined
            ? Number(sub.score_percent)
            : null,
        correctCount: sub?.correct_count ?? studentAns.filter((x) => x.is_correct).length,
        totalCount: sub?.total_count ?? qCount,
        avgTimeSec:
          studentAns.length > 0 ? Math.round(totalTime / studentAns.length) : null,
        completedAt: sub?.completed_at ?? null,
        isMock: a.assignment_kind === "mock",
      });
    }
  }

  const assignmentCards: ClassroomAssignmentCardItem[] = (assignments ?? []).map((a) => {
    const rows = matrixRows.filter((r) => r.assignmentId === a.id);
    const done = rows.filter((r) => r.status === "completed");
    const scored = done.filter((r) => r.scorePercent !== null);
    const avgScore =
      scored.length > 0
        ? Math.round(scored.reduce((s, r) => s + (r.scorePercent ?? 0), 0) / scored.length)
        : null;
    return {
      id: a.id,
      title: a.title,
      instructions: a.instructions,
      examType: a.exam_type,
      assignmentKind: a.assignment_kind,
      deadline: a.deadline,
      createdAt: a.created_at,
      completedCount: done.length,
      totalStudents: roster.length,
      avgScorePct: avgScore,
      questionCount:
        a.question_ids.length || 1,
    };
  });

  // Aggregate Top Missed Questions
  const missAgg = new Map<
    string,
    { attempts: number; missed: number; assignmentIds: Set<string> }
  >();
  for (const ans of satAnswers ?? []) {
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
  let missedStats: MissedQuestionStat[] = [];

  if (missedQuestionIds.length > 0) {
    const { data: fullSat } = await supabase.rpc("get_class_question_keys", {
      p_class_id: classId,
      p_question_ids: missedQuestionIds,
    });
    missedStats = (fullSat ?? [])
      .map((q) => {
        const agg = missAgg.get(q.id);
        if (!agg || agg.attempts === 0 || agg.missed === 0) return null;
        return {
          kind: "sat" as const,
          question: normalizeFullQuestion(q),
          assignmentIds: Array.from(agg.assignmentIds),
          attempts: agg.attempts,
          missed: agg.missed,
          missRate: Math.round((agg.missed / agg.attempts) * 100),
        };
      })
      .filter((x): x is Extract<MissedQuestionStat, { kind: "sat" }> => Boolean(x));
  }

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

  const resources: ClassroomResourceOptions = {
    satMocks: (satMockList ?? []).map((m) => ({ id: m.id, title: m.title })),
  };

  return (
    <PortalShell profile={profile}>
      <ClassAnalyticsClient
        classInfo={{
          id: cls.id,
          name: cls.name,
          description: cls.description,
          joinCode: cls.join_code,
          examType: cls.exam_type,
          isActive: cls.is_active,
        }}
        teacherId={user.id}
        assignments={assignmentCards}
        matrixRows={matrixRows}
        missedStats={missedStats}
        roster={roster}
        announcements={(announcements ?? []) as ClassAnnouncementItem[]}
        leaderboard={lbRows}
        resources={resources}
        usedSeats={distinctSeats.size}
        maxSeats={subscription?.max_students ?? 10}
        participants={participants}
        questions={(safeSatQuestions ?? []).map(normalizeSafeQuestion)}
        initialMessages={messages ?? []}
      />
    </PortalShell>
  );
}
