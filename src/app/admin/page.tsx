import {
  AdminClient,
  type AdminAccountRow,
  type AdminClassOption,
  type AdminRequestRow,
  type AdminStudentRequestRow,
  type AdminStudentRow,
  type AdminTeacherRow,
} from "@/components/admin/admin-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const { profile } = await requireOnboardedUser(["admin"]);
  const db = await createClient();

  const [
    { data: allProfiles },
    { data: subscriptions },
    { data: requests },
    { data: studentSubscriptions },
    { data: studentRequests },
    { data: classes },
    { count: mockCount },
    { data: paidSubscriptions },
  ] = await Promise.all([
    db.from("profiles").select("*").order("created_at", { ascending: false }),
    db.from("subscriptions").select("*"),
    db.from("subscription_requests").select("*").order("created_at", { ascending: false }),
    db.from("student_subscriptions").select("*"),
    db.from("student_subscription_requests").select("*").order("created_at", { ascending: false }),
    db.from("classes").select("id, name, exam_type, teacher_id, is_active, class_members(student_id)"),
    db.from("mock_attempts").select("id", { count: "exact", head: true }),
    db
      .from("billing_subscriptions")
      .select("user_id, plan")
      .in("plan", ["pro", "max"])
      .gt("access_until", new Date().toISOString())
      .order("plan", { ascending: false }),
  ]);

  const teachers = (allProfiles ?? []).filter((p) => p.role === "teacher");
  const students = (allProfiles ?? []).filter((p) => p.role === "student");

  const subByTeacher = new Map((subscriptions ?? []).map((s) => [s.teacher_id, s]));
  const profileMap = new Map((allProfiles ?? []).map((p) => [p.id, p]));
  // Ordered pro, then max, so Max wins when someone has both.
  const paidPlanByUser = new Map((paidSubscriptions ?? []).map((s) => [s.user_id, s.plan]));
  const subByStudent = new Map((studentSubscriptions ?? []).map((s) => [s.student_id, s]));

  const seatsByTeacher = new Map<string, Set<string>>();
  const studentClassIdsMap = new Map<string, string[]>();
  const activeB2bStudentIds = new Set<string>();

  const allClassOptions: AdminClassOption[] = [];

  for (const c of classes ?? []) {
    const tProf = profileMap.get(c.teacher_id);
    const tSub = subByTeacher.get(c.teacher_id);
    const tSubActive =
      Boolean(tSub) && tSub?.status === "active" && new Date(tSub.expires_at).getTime() > Date.now();

    allClassOptions.push({
      id: c.id,
      name: c.name,
      examType: c.exam_type,
      teacherName: tProf?.full_name || tProf?.username || "Teacher",
      isActive: c.is_active,
    });

    const set = seatsByTeacher.get(c.teacher_id) ?? new Set<string>();
    const members = (c.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) {
      set.add(m.student_id);
      const list = studentClassIdsMap.get(m.student_id) ?? [];
      list.push(c.id);
      studentClassIdsMap.set(m.student_id, list);
      if (c.is_active && tSubActive) {
        activeB2bStudentIds.add(m.student_id);
      }
    }
    seatsByTeacher.set(c.teacher_id, set);
  }

  const teacherRows: AdminTeacherRow[] = teachers.map((t) => {
    const sub = subByTeacher.get(t.id);
    return {
      teacherId: t.id,
      publicId: t.public_id,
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
    const tProf = profileMap.get(r.teacher_id);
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

  const studentRows: AdminStudentRow[] = students.map((s) => {
    const sub = subByStudent.get(s.id);
    return {
      studentId: s.id,
      publicId: s.public_id,
      fullName: s.full_name || s.username || "Student",
      username: s.username,
      activeExam: s.active_exam,
      planName: (sub?.plan_name ?? "free") as AdminStudentRow["planName"],
      status: (sub?.status ?? "active") as AdminStudentRow["status"],
      expiresAt: sub ? sub.expires_at : null,
    };
  });

  const studentRequestRows: AdminStudentRequestRow[] = (studentRequests ?? []).map((r) => {
    const sProf = profileMap.get(r.student_id);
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

  const accounts: AdminAccountRow[] = (allProfiles ?? []).map((p) => {
    const sSub = subByStudent.get(p.id);
    const hasB2cPro =
      Boolean(sSub) &&
      (sSub?.plan_name === "pro" || sSub?.plan_name === "max") &&
      sSub?.status === "active" &&
      (!sSub.expires_at || new Date(sSub.expires_at).getTime() > Date.now());
    const paidPlan = paidPlanByUser.get(p.id) ?? null;
    const hasB2bPro = activeB2bStudentIds.has(p.id);
    const tSub = subByTeacher.get(p.id);

    return {
      id: p.id,
      publicId: p.public_id,
      fullName: p.full_name || p.username || "User",
      username: p.username,
      email: p.email,
      role: (p.role ?? "student") as "student" | "teacher" | "admin",
      isSuspended: p.is_suspended,
      activeExam: p.active_exam,
      enrolledClassIds: studentClassIdsMap.get(p.id) ?? [],
      hasB2cPro: hasB2cPro || paidPlan !== null,
      hasB2bPro,
      planLabel:
        p.role === "teacher"
          ? `${tSub?.plan_name ?? "trial"} (${tSub?.max_students ?? 10} seats)`
          : p.role === "admin"
            ? "admin"
            : paidPlan && !(hasB2cPro && sSub?.plan_name === "max")
              ? `${paidPlan} (paid)`
              : hasB2cPro
              ? (sSub?.plan_name ?? "pro")
              : hasB2bPro
                ? "b2b_class"
                : "free",
    };
  });

  return (
    <PortalShell profile={profile}>
      <AdminClient
        currentAdminId={profile.id}
        accounts={accounts}
        allClasses={allClassOptions}
        teachers={teacherRows}
        requests={requestRows}
        students={studentRows}
        studentRequests={studentRequestRows}
        totals={{
          students: students.length,
          teachers: teachers.length,
          classes: (classes ?? []).length,
          mockAttempts: mockCount ?? 0,
        }}
      />
    </PortalShell>
  );
}
