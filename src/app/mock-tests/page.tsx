import Link from "next/link";
import { Award, Clock, FileCheck2 } from "lucide-react";
import { StartMockButton } from "@/components/bluebook/start-mock-button";
import { AccessStatusBanner, MockTierBadge } from "@/components/paywall/upgrade-modal";
import { PortalShell } from "@/components/portal/portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function MockTestsPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const [{ data: exams }, { data: attempts }, access] = await Promise.all([
    supabase
      .from("mock_exams")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("mock_attempts")
      .select("*, mock_exams(title)")
      .eq("user_id", user.id)
      .order("started_at", { ascending: false }),
    getStudentAccess(user.id),
  ]);

  const inProgressByExam = new Map<string, string>();
  for (const a of attempts ?? []) {
    if (a.status === "in_progress" && !inProgressByExam.has(a.mock_exam_id)) {
      inProgressByExam.set(a.mock_exam_id, a.id);
    }
  }

  return (
    <PortalShell profile={profile}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Adaptive Digital Tests</h1>
          <p className="mt-1 text-muted-foreground">
            Timed two-stage adaptive sections scored on the 400–1600 scale. Mocks #1–#5 are free for everyone.
          </p>
        </div>

        <AccessStatusBanner access={access} />

        <div className="grid gap-4 md:grid-cols-2">
          {(exams ?? []).map((exam) => {
            const totalAdministered =
              exam.rw_m1_ids.length +
              exam.rw_m2_easy_ids.length +
              exam.math_m1_ids.length +
              exam.math_m2_easy_ids.length;
            const resumeId = inProgressByExam.get(exam.id);
            return (
              <Card key={exam.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MockTierBadge
                        isFree={exam.is_free}
                        hasFullAccess={access.has_full_access}
                      />
                      <Badge variant="secondary">Adaptive</Badge>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <Clock className="size-3.5" />
                      {totalAdministered} Qs
                    </span>
                  </div>
                  <CardTitle className="mt-2 text-xl">{exam.title}</CardTitle>
                  <CardDescription>{exam.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <StartMockButton
                    mockExamId={exam.id}
                    mockTitle={exam.title}
                    isFree={exam.is_free}
                    hasFullAccess={access.has_full_access}
                    resumeAttemptId={resumeId}
                  />
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Attempt History</h2>
          {(attempts ?? []).length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-sm text-muted-foreground">
                No test attempts yet. Launch a digital test above to establish your baseline score.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3">
              {(attempts ?? []).map((attempt) => {
                const examTitle =
                  (attempt.mock_exams as { title?: string } | null)?.title ?? "Digital Test";
                return (
                  <Card key={attempt.id}>
                    <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3">
                        <FileCheck2 className="size-5 text-primary" />
                        <div>
                          <p className="font-medium">{examTitle}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(attempt.started_at).toLocaleDateString()} ·{" "}
                            <span className="capitalize">{attempt.status.replace("_", " ")}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {attempt.total_score !== null ? (
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">
                              R&W <strong className="font-mono text-foreground">{attempt.rw_score}</strong> · Math{" "}
                              <strong className="font-mono text-foreground">{attempt.math_score}</strong>
                            </span>
                            <Badge className="gap-1 font-mono text-sm">
                              <Award className="size-3.5" />
                              {attempt.total_score}
                            </Badge>
                          </div>
                        ) : null}
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/mock-tests/${attempt.id}`}>
                            {attempt.status === "completed" ? "View Report" : "Resume"}
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </PortalShell>
  );
}
