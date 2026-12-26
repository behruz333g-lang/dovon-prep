"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckSquare, ClipboardList, Radio, Sparkles, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export interface TeacherOverviewProps {
  usedSeats: number;
  maxSeats: number;
  planName: string;
  daysLeft: number;
  pendingGradingCount: number;
  classes: {
    id: string;
    name: string;
    join_code: string;
    is_active: boolean;
    exam_type: string;
    studentCount: number;
  }[];
  assignments: {
    id: string;
    title: string;
    class_id: string;
    className: string;
    exam_type: string;
    itemCount: number;
    deadline: string | null;
  }[];
}

export function TeacherOverviewClient({
  usedSeats,
  maxSeats,
  planName,
  daysLeft,
  pendingGradingCount,
  classes,
  assignments,
}: TeacherOverviewProps) {
  const [examFilter, setExamFilter] = React.useState<"all" | "sat" | "ielts" | "multilevel">("all");

  const filteredClasses = React.useMemo(
    () =>
      examFilter === "all" ? classes : classes.filter((c) => c.exam_type === examFilter),
    [classes, examFilter],
  );
  const filteredAssignments = React.useMemo(
    () =>
      examFilter === "all"
        ? assignments
        : assignments.filter((a) => a.exam_type === examFilter),
    [assignments, examFilter],
  );

  const activeClasses = filteredClasses.filter((c) => c.is_active);
  const seatPct = maxSeats > 0 ? Math.min(100, Math.round((usedSeats / maxSeats) * 100)) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Tutor Workspace</h1>
          <p className="mt-1 text-muted-foreground">
            Manage SAT, IELTS, and Multilevel classes, grade writing/speaking, and host live battles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" asChild className="gap-1.5">
            <Link href="/teacher/grading">
              <CheckSquare className="size-4" />
              <span>Grading ({pendingGradingCount})</span>
            </Link>
          </Button>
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

      {/* Exam Track Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(["all", "sat", "ielts", "multilevel"] as const).map((track) => (
          <Button
            key={track}
            size="sm"
            variant={examFilter === track ? "default" : "outline"}
            onClick={() => setExamFilter(track)}
          >
            {track === "all"
              ? "All Exams"
              : track === "sat"
                ? "SAT"
                : track === "ielts"
                  ? "IELTS"
                  : "Multilevel"}
          </Button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Users className="size-4 text-primary" />
              Unified Seat Usage
            </CardDescription>
            <CardTitle className="font-mono text-2xl">
              {usedSeats} / {maxSeats} seats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            <Progress value={seatPct} />
            <p className="text-xs text-muted-foreground">
              Distinct students across SAT, IELTS & Multilevel
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-summit" />
              Plan Status
            </CardDescription>
            <CardTitle className="text-2xl capitalize">{planName}</CardTitle>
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
              Pending Grading / Tasks
            </CardDescription>
            <CardTitle className="font-mono text-2xl">
              {pendingGradingCount} / {filteredAssignments.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs">
            <Link href="/teacher/grading" className="font-medium text-primary hover:underline">
              Open grading queue →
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
            {filteredClasses.length === 0 ? (
              <p className="py-4 text-sm text-muted-foreground">
                No classes matching this exam filter yet.
              </p>
            ) : (
              filteredClasses.slice(0, 6).map((cls) => (
                <Link
                  key={cls.id}
                  href={`/teacher/classes/${cls.id}`}
                  className="flex items-center justify-between rounded-xl border bg-background p-3.5 transition-colors hover:bg-muted/40"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] uppercase">
                        {cls.exam_type}
                      </Badge>
                      <p className="font-medium">{cls.name}</p>
                      {!cls.is_active && <Badge variant="outline">Archived</Badge>}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Code: <span className="font-mono font-semibold">{cls.join_code}</span> ·{" "}
                      {cls.studentCount} student(s)
                    </p>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Assignments</CardTitle>
              <CardDescription>Latest homework dispatched across exams</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/assignments">Manage</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredAssignments.length === 0 ? (
              <p className="py-4 text-sm text-muted-foreground">No assignments created yet.</p>
            ) : (
              filteredAssignments.slice(0, 6).map((a) => (
                <Link
                  key={a.id}
                  href={`/teacher/classes/${a.class_id}`}
                  className="flex items-center justify-between rounded-xl border bg-background p-3.5 transition-colors hover:bg-muted/40"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase">
                        {a.exam_type}
                      </Badge>
                      <p className="font-medium">{a.title}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {a.className} · {a.itemCount} item(s)
                      {a.deadline ? ` · Due ${new Date(a.deadline).toLocaleDateString()}` : ""}
                    </p>
                  </div>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
