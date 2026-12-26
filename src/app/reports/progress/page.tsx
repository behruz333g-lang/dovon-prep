import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/portal-shell";
import { ProgressReportClient } from "@/components/reports/progress-report-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { getExamHomeRoute, isExamTrack, type ExamTrack } from "@/lib/questions";
import { loadStudentProgressReport } from "@/lib/reports/progress-report-data";

export default async function StudentProgressReportPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const examType: ExamTrack = isExamTrack(profile.active_exam)
    ? profile.active_exam
    : "sat";

  const report = await loadStudentProgressReport({
    studentId: user.id,
    examType,
  });

  if (!report) notFound();

  return (
    <PortalShell profile={profile}>
      <ProgressReportClient report={report} backHref={getExamHomeRoute(examType)} />
    </PortalShell>
  );
}
