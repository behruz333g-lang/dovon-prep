"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckSquare,
  ClipboardList,
  Copy,
  GraduationCap,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { OpenClassButton } from "@/components/classroom/classroom-action-buttons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n/provider";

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
    pendingGrading: number;
    avgScorePct: number | null;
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
  const { locale } = useI18n();
  const isUz = locale === "uz";
  const [examFilter, setExamFilter] = React.useState<"all" | "sat" | "ielts" | "multilevel">("all");

  const filteredClasses = React.useMemo(
    () =>
      examFilter === "all" ? classes : classes.filter((c) => c.exam_type === examFilter || c.exam_type === "all"),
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
      {/* Classroom Command Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#0B1B34] p-6 text-white sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#8F7448]/50 bg-[#13294B] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#E5CFA3] uppercase">
            <span>{isUz ? "O‘qituvchi boshqaruv markazi" : "Classroom Command Center"}</span>
          </div>
          <h1 className="orbis-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            {isUz ? "Orbis Sinf Tizimi" : "Tutor Classroom Workspace"}
          </h1>
          <p className="text-xs text-[#CBD5E1] sm:text-sm">
            {isUz
              ? "SAT, IELTS va Multilevel guruhlarini boshqaring, insho/speaking tekshiring va jonli bellashuv o‘tkazing."
              : "Manage SAT, IELTS, and Multilevel cohorts, review Writing/Speaking, and launch Live Battles."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <OpenClassButton
            size="lg"
            variant="outline"
            label={isUz ? "+ Yangi sinf ochish" : "+ Open New Class"}
            className="border-[#D4B982] bg-white text-[#0B1B34] hover:bg-[#F7F8FA]"
          />
          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-h-[44px] gap-2 rounded-lg border-[#334E73] bg-[#13294B] text-white hover:bg-[#1A3661] hover:text-white"
          >
            <Link href="/teacher/live">
              <Radio className="size-4 text-[#D4B982]" />
              <span>{isUz ? "Jonli bellashuv" : "Live Battle"}</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Exam Track Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "sat", "ielts", "multilevel"] as const).map((track) => (
            <Button
              key={track}
              size="sm"
              variant={examFilter === track ? "default" : "outline"}
              onClick={() => setExamFilter(track)}
              className="rounded-lg"
            >
              {track === "all"
                ? isUz
                  ? "Barcha sinflar"
                  : "All Exams"
                : track === "sat"
                  ? "SAT"
                  : track === "ielts"
                    ? "IELTS"
                    : "Multilevel"}
            </Button>
          ))}
        </div>
        <Button variant="outline" size="sm" asChild className="gap-1.5 rounded-lg border-[#CBD5E1] bg-white">
          <Link href="/teacher/grading">
            <CheckSquare className="size-4" />
            <span>
              {isUz ? "Tekshirish navbati" : "Grading Queue"} ({pendingGradingCount})
            </span>
          </Link>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="orbis-card">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Users className="size-4 text-[#0B1B34]" />
              {isUz ? "Faol o‘rinlar" : "Unified Seat Usage"}
            </CardDescription>
            <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">
              {usedSeats} / {maxSeats}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            <Progress value={seatPct} />
            <p className="text-xs text-[#64748B]">
              {isUz ? "SAT, IELTS va Multilevel bo‘yicha" : "Distinct students across tracks"}
            </p>
          </CardContent>
        </Card>

        <Card className="orbis-card">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-[#8F7448]" />
              {isUz ? "Tarif holati" : "Plan Status"}
            </CardDescription>
            <CardTitle className="text-2xl capitalize text-[#0B1B34]">{planName}</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between text-xs">
            <span className="text-[#64748B]">{daysLeft} {isUz ? "kun qoldi" : "days left"}</span>
            <Link href="/pricing" className="font-medium text-[#0B1B34] hover:underline">
              {isUz ? "Kengaytirish →" : "Upgrade →"}
            </Link>
          </CardContent>
        </Card>

        <Card className="orbis-card">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <GraduationCap className="size-4 text-[#0B1B34]" />
              {isUz ? "Faol sinflar" : "Active Classes"}
            </CardDescription>
            <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">{activeClasses.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs">
            <Link href="/teacher/classes" className="font-medium text-[#0B1B34] hover:underline">
              {isUz ? "Sinflarni boshqarish →" : "Manage classes →"}
            </Link>
          </CardContent>
        </Card>

        <Card className="orbis-card">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <ClipboardList className="size-4 text-[#0B1B34]" />
              {isUz ? "Tekshirish / Vazifalar" : "Pending Grading / Tasks"}
            </CardDescription>
            <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">
              {pendingGradingCount} / {filteredAssignments.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs">
            <Link href="/teacher/assignments" className="font-medium text-[#0B1B34] hover:underline">
              {isUz ? "Vazifalarni ko‘rish →" : "View assignments →"}
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Institutional Empty State OR Rich Classroom Cards */}
      {classes.length === 0 ? (
        <Card className="orbis-card border-dashed border-[#CBD5E1] bg-white">
          <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] text-[#0B1B34]">
              <GraduationCap className="size-7 text-[#8F7448]" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-[#0A1220]">
              {isUz ? "Birinchi sinfingizni oching" : "Open your first Orbis classroom"}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#475569]">
              {isUz
                ? "6 xonali sinf kodini yarating, Telegram guruhingizga ulashing va barcha o‘quvchilaringizga Full Pro Mock imtihonlarni bepul ochib bering."
                : "Create a cohort in seconds, share the 6-character code on Telegram, and manage homework, parent reports, and rankings in one place."}
            </p>
            <div className="mt-6">
              <OpenClassButton size="lg" />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#0A1220]">
              {isUz ? "Sinflaringiz" : "Your Classrooms"}
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/classes">{isUz ? "Barchasi →" : "View All →"}</Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredClasses.map((cls) => (
              <Card key={cls.id} className="orbis-card flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge className="rounded-md bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                          {cls.exam_type}
                        </Badge>
                        {!cls.is_active && <Badge variant="outline">Archived</Badge>}
                      </div>
                      <CardTitle className="mt-2 truncate text-lg text-[#0A1220]">
                        {cls.name}
                      </CardTitle>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(cls.join_code);
                        toast.success(isUz ? `Kod nusxalandi: ${cls.join_code}` : `Copied code: ${cls.join_code}`);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F7F8FA] px-2.5 py-1 font-mono text-xs font-semibold text-[#0B1B34] hover:border-[#8F7448]"
                      title="Copy invite code"
                    >
                      <span>{cls.join_code}</span>
                      <Copy className="size-3 text-[#64748B]" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-2.5 text-center text-xs">
                    <div>
                      <p className="text-[10px] text-[#64748B] uppercase">{isUz ? "O‘quvchi" : "Students"}</p>
                      <p className="orbis-mono mt-0.5 font-semibold text-[#0B1B34]">{cls.studentCount}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#64748B] uppercase">{isUz ? "Tekshirish" : "Pending"}</p>
                      <p className="orbis-mono mt-0.5 font-semibold text-[#0B1B34]">{cls.pendingGrading}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#64748B] uppercase">{isUz ? "O‘rtacha" : "Avg"}</p>
                      <p className="orbis-mono mt-0.5 font-semibold text-[#0B1B34]">
                        {cls.avgScorePct !== null ? `${cls.avgScorePct}%` : "—"}
                      </p>
                    </div>
                  </div>
                  <Button asChild className="min-h-[40px] w-full gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
                    <Link href={`/teacher/classes/${cls.id}`}>
                      <span>{isUz ? "Sinfga kirish" : "Open Classroom"}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Recent Assignments Strip */}
      <Card className="orbis-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">{isUz ? "So‘nggi vazifalar" : "Recent Assignments"}</CardTitle>
            <CardDescription>{isUz ? "Sinflarga yuborilgan topshiriqlar" : "Latest homework dispatched across cohorts"}</CardDescription>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/teacher/assignments">{isUz ? "Boshqarish" : "Manage"}</Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {filteredAssignments.length === 0 ? (
            <p className="py-4 text-sm text-[#64748B]">
              {isUz ? "Hali vazifa berilmagan." : "No assignments created yet."}
            </p>
          ) : (
            filteredAssignments.slice(0, 6).map((a) => (
              <Link
                key={a.id}
                href={`/teacher/classes/${a.class_id}`}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3.5 transition-colors hover:border-[#8F7448]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-white text-[10px] uppercase">
                      {a.exam_type}
                    </Badge>
                    <p className="truncate font-medium text-[#0A1220]">{a.title}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {a.className} · {a.itemCount} item(s)
                    {a.deadline ? ` · Due ${new Date(a.deadline).toLocaleDateString()}` : ""}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-[#64748B]" />
              </Link>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
