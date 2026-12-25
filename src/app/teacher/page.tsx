import Link from "next/link";
import { ArrowRight, ClipboardList, Radio, Sparkles, Users } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
      .select("id,title,class_id,deadline,question_ids,classes(name)")
      .eq("teacher_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const distinctStudents = new Set<string>();
  for (const cls of classes ?? []) {
    const members = (cls.class_members as { student_id: string }[] | null) ?? [];
    for (const m of members) {
      distinctStudents.add(m.student_id);
    }
  }

  const activeClasses = (classes ?? []).filter((c) => c.is_active);
  const usedSeats = distinctStudents.size;
  const maxSeats = subscription?.max_students ?? 10;
  const seatPct = maxSeats > 0 ? Math.min(100, Math.round((usedSeats / maxSeats) * 100)) : 0;
  const daysLeft = subscription
    ? Math.max(
        0,
        Math.ceil(
          (new Date(subscription.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
        ),
      )
    : 0;

  return (
    <PortalShell profile={profile}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Tutor Workspace</h1>
            <p className="mt-1 text-muted-foreground">
              Manage classes, assign SAT practice, monitor missed questions, and host live battles.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/teacher/assignments">Create Assignment</Link>
            </Button>
            <Button asChild className="gap-2">
              <Link href="/teacher/live">
                <Radio className="size-4" />
                <span>Launch Live Battle</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                Seat Usage
              </CardDescription>
              <CardTitle className="font-mono text-2xl">
                {usedSeats} / {maxSeats} seats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              <Progress value={seatPct} />
              <p className="text-xs text-muted-foreground">
                Distinct students across all classes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-summit" />
                Plan Status
              </CardDescription>
              <CardTitle className="text-2xl capitalize">
                {subscription?.plan_name ?? "trial"}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{daysLeft} days left</span>
              <Link href="/pricing" className="font-medium text-primary hover:underline">
                Upgrade →
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                Active Classes
              </CardDescription>
              <CardTitle className="font-mono text-2xl">{activeClasses.length}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs">
              <Link href="/teacher/classes" className="font-medium text-primary hover:underline">
                Manage classes →
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <ClipboardList className="size-4 text-primary" />
                Assignments
              </CardDescription>
              <CardTitle className="font-mono text-2xl">{(assignments ?? []).length}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs">
              <Link href="/teacher/assignments" className="font-medium text-primary hover:underline">
                Open builder →
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Your Classes</CardTitle>
                <CardDescription>Click a class for analytics, Top 5 Missed & Chat</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/teacher/classes">View All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {(classes ?? []).length === 0 ? (
                <p className="py-4 text-sm text-muted-foreground">
                  No classes yet. Create your first class to get a 6-character join code.
                </p>
              ) : (
                (classes ?? []).slice(0, 5).map((cls) => {
                  const count = ((cls.class_members as unknown[]) ?? []).length;
                  return (
                    <Link
                      key={cls.id}
                      href={`/teacher/classes/${cls.id}`}
                      className="flex items-center justify-between rounded-xl border bg-background p-3.5 transition-colors hover:bg-muted/40"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{cls.name}</p>
                          {!cls.is_active && <Badge variant="outline">Archived</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Code: <span className="font-mono font-semibold">{cls.join_code}</span> ·{" "}
                          {count} student(s)
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-muted-foreground" />
                    </Link>
                  );
                })
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Assignments</CardTitle>
                <CardDescription>Latest homework dispatched to students</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/teacher/assignments">Manage</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {(assignments ?? []).length === 0 ? (
                <p className="py-4 text-sm text-muted-foreground">
                  No assignments created yet.
                </p>
              ) : (
                (assignments ?? []).slice(0, 5).map((a) => {
                  const clsName = (a.classes as { name?: string } | null)?.name ?? "Class";
                  return (
                    <Link
                      key={a.id}
                      href={`/teacher/classes/${a.class_id}`}
                      className="flex items-center justify-between rounded-xl border bg-background p-3.5 transition-colors hover:bg-muted/40"
                    >
                      <div>
                        <p className="font-medium">{a.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {clsName} · {a.question_ids.length} Qs
                          {a.deadline ? ` · Due ${new Date(a.deadline).toLocaleDateString()}` : ""}
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-muted-foreground" />
                    </Link>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
