import {
  AdminClient,
  type AdminRequestRow,
  type AdminStudentRequestRow,
  type AdminStudentRow,
  type AdminTeacherRow,
} from "@/components/admin/admin-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { tryCreateAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const { profile } = await requireOnboardedUser(["admin"]);
  // Use service role when configured; fall back to admin RLS session client otherwise.
  const db = tryCreateAdminClient() ?? (await createClient());

  const [
    { data: teachers },
    { data: students },
    { data: subscriptions },
    { data: requests },
    { data: studentSubscriptions },
    { data: studentRequests },
    { data: classes },
    { count: mockCount },
  ] = await Promise.all([
    db.from("profiles").select("*").eq("role", "teacher").order("created_at", { ascending: false }),
    db.from("profiles").select("*").eq("role", "student").order("created_at", { ascending: false }),
    db.from("subscriptions").select("*"),
    db
      .from("subscription_requests")
      .select("*")
      .order("created_at", { ascending: false }),
    db.from("student_subscriptions").select("*"),
    db
      .from("student_subscription_requests")
      .select("*")
      .order("created_at", { ascending: false }),
    db.from("classes").select("id,teacher_id,class_members(student_id)"),
    db.from("mock_attempts").select("id", { count: "exact", head: true }),
  ]);

  const subByTeacher = new Map((subscriptions ?? []).map((s) => [s.teacher_id, s]));
  const teacherMap = new Map((teachers ?? []).map((t) => [t.id, t]));
  const subByStudent = new Map((studentSubscriptions ?? []).map((s) => [s.student_id, s]));
  const studentMap = new Map((students ?? []).map((s) => [s.id, s]));

  const seatsByTeacher = new Map<string, Set<string>>();
  for (const c of classes ?? []) {
    const set = seatsByTeacher.get(c.teacher_id) ?? new Set<string>();
    const members = (c.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) set.add(m.student_id);
    seatsByTeacher.set(c.teacher_id, set);
  }

  const teacherRows: AdminTeacherRow[] = (teachers ?? []).map((t) => {
    const sub = subByTeacher.get(t.id);
    return {
      teacherId: t.id,
      fullName: t.full_name || t.username || "Tutor",
      username: t.username,
      planName: (sub?.plan_name ?? "trial") as AdminTeacherRow["planName"],
      maxStudents: sub?.max_students ?? 10,
      status: (sub?.status ?? "expired") as AdminTeacherRow["status"],
      expiresAt: sub?.expires_at ?? new Date().toISOString(),
      usedSeats: seatsByTeacher.get(t.id)?.size ?? 0,
    };
  });

  const requestRows: AdminRequestRow[] = (requests ?? []).map((r) => {
    const tProf = teacherMap.get(r.teacher_id);
    return {
      id: r.id,
      teacherId: r.teacher_id,
      teacherName: tProf?.full_name || tProf?.username || r.teacher_id,
      requestedPlan: r.requested_plan as AdminRequestRow["requestedPlan"],
      telegramUsername: r.telegram_username,
      phone: r.phone,
      notes: r.notes,
      status: r.status,
      createdAt: r.created_at,
    };
  });

  const studentRows: AdminStudentRow[] = (students ?? []).map((s) => {
    const sub = subByStudent.get(s.id);
    return {
      studentId: s.id,
      fullName: s.full_name || s.username || "Student",
      username: s.username,
      activeExam: s.active_exam,
      planName: (sub?.plan_name ?? "free") as AdminStudentRow["planName"],
      status: (sub?.status ?? "active") as AdminStudentRow["status"],
      expiresAt:
        sub?.expires_at ??
        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });

  const studentRequestRows: AdminStudentRequestRow[] = (studentRequests ?? []).map((r) => {
    const sProf = studentMap.get(r.student_id);
    return {
      id: r.id,
      studentId: r.student_id,
      studentName: sProf?.full_name || sProf?.username || r.student_id,
      requestedPlan: r.requested_plan as AdminStudentRequestRow["requestedPlan"],
      telegramUsername: r.telegram_username,
      phone: r.phone,
      notes: r.notes,
      status: r.status,
      createdAt: r.created_at,
    };
  });

  return (
    <PortalShell profile={profile}>
      <AdminClient
        teachers={teacherRows}
        requests={requestRows}
        students={studentRows}
        studentRequests={studentRequestRows}
        totals={{
          students: (students ?? []).length,
          teachers: (teachers ?? []).length,
          classes: (classes ?? []).length,
          mockAttempts: mockCount ?? 0,
        }}
      />
    </PortalShell>
  );
}
