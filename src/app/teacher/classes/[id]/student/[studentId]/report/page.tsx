import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProgressReportClient } from "@/components/reports/progress-report-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { loadStudentProgressReport } from "@/lib/reports/progress-report-data";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherStudentPdfReportPage({
  params,
}: {
  params: Promise<{ id: string; studentId: string }>;
}) {
  const { id: classId, studentId } = await params;
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data: cls } = await supabase
    .from("classes")
    .select("id, name, exam_type, teacher_id")
    .eq("id", classId)
    .eq("teacher_id", user.id)
    .maybeSingle();

  if (!cls) notFound();

  const { data: member } = await supabase
    .from("class_members")
    .select("student_id")
    .eq("class_id", classId)
    .eq("student_id", studentId)
    .maybeSingle();

  if (!member) notFound();

  const examType: ExamTrack = isExamTrack(cls.exam_type) ? cls.exam_type : "sat";

  const report = await loadStudentProgressReport({
    studentId,
    examType,
    classId: cls.id,
    className: cls.name,
  });

  if (!report) notFound();

  return (
    <PortalShell profile={profile}>
      <ProgressReportClient
        report={report}
        backHref={`/teacher/classes/${cls.id}`}
      />
    </PortalShell>
  );
}
