import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, GraduationCap, Users } from "lucide-react";
import { JoinClassButton } from "@/components/classroom/classroom-action-buttons";
import { StudentClassroomEmptyHub } from "@/components/classroom/student-classroom-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function StudentClassroomHubPage({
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
  const { data: activeClasses } =
    classIds.length > 0
      ? await supabase
          .from("classes")
          .select("id,name,description,exam_type,profiles!classes_teacher_id_fkey(full_name)")
          .in("id", classIds)
          .eq("is_active", true)
          .order("created_at", { ascending: false })
      : { data: [] };

  const classes = activeClasses ?? [];

  if (!code && classes.length === 1) {
    redirect(`/classroom/${classes[0].id}`);
  }

  return (
    <PortalShell profile={profile}>
      {classes.length === 0 || Boolean(code) ? (
        <div className="space-y-6">
          <StudentClassroomEmptyHub prefillCode={code} />
          {classes.length > 0 && (
            <div className="mx-auto max-w-4xl space-y-3">
              <h2 className="text-sm font-semibold text-[#475569] uppercase">Enrolled Classrooms</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {classes.map((cls) => (
                  <Card key={cls.id} className="orbis-card">
                    <CardHeader className="pb-2">
                      <Badge className="w-fit bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                        {cls.exam_type}
                      </Badge>
                      <CardTitle className="mt-1 text-base">{cls.name}</CardTitle>
                      <CardDescription className="text-xs">
                        Teacher: {(cls.profiles as { full_name?: string } | null)?.full_name ?? "Teacher"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button asChild size="sm" className="w-full gap-1.5 bg-[#0B1B34] text-white">
                        <Link href={`/classroom/${cls.id}`}>
                          <span>Enter Classroom</span>
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="orbis-serif text-3xl font-semibold tracking-tight text-[#0A1220]">
                My Classrooms
              </h1>
              <p className="mt-1 text-sm text-[#475569]">
                Select a classroom to view assignments, teacher announcements, feedback, and rankings.
              </p>
            </div>
            <JoinClassButton size="lg" variant="primary" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {classes.map((cls) => (
              <Card key={cls.id} className="orbis-card flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                      {cls.exam_type}
                    </Badge>
                    <GraduationCap className="size-4 text-[#8F7448]" />
                  </div>
                  <CardTitle className="mt-2 text-xl text-[#0A1220]">{cls.name}</CardTitle>
                  {cls.description && (
                    <CardDescription className="text-xs">{cls.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
                    <Users className="size-3.5" />
                    <span>
                      Teacher:{" "}
                      <strong className="text-[#0B1B34]">
                        {(cls.profiles as { full_name?: string } | null)?.full_name ?? "Teacher"}
                      </strong>
                    </span>
                  </p>
                  <Button asChild className="min-h-[42px] w-full gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
                    <Link href={`/classroom/${cls.id}`}>
                      <span>Enter Classroom</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </PortalShell>
  );
}
