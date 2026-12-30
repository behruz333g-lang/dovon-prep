"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Clock,
  Crown,
  GraduationCap,
  KeyRound,
  Megaphone,
  MessageSquareText,
  Pin,
  Radio,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { joinClassByCodeAction } from "@/app/classes/actions";
import { JoinClassButton } from "@/components/classroom/classroom-action-buttons";
import type { ClassAnnouncementItem, ClassLeaderboardEntry } from "@/components/teacher/class-analytics-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface StudentAssignmentItem {
  id: string;
  title: string;
  instructions: string;
  examType: string;
  assignmentKind: string;
  deadline: string | null;
  questionCount: number;
  status: "not_started" | "in_progress" | "completed";
  scorePercent: number | null;
  mockExamId: string | null;
  multiMockId: string | null;
}

export interface StudentFeedbackItem {
  id: string;
  kind: "writing" | "speaking" | "mock";
  title: string;
  examType: string;
  scoreLabel: string;
  teacherFeedback: string | null;
  status: string;
  date: string;
}

function getDueBadge(deadline: string | null, status: string) {
  if (status === "completed") {
    return (
      <Badge className="border border-[#C3E4D1] bg-[#EDF7F1] text-[10px] text-[#15623B]">
        Completed
      </Badge>
    );
  }
  if (!deadline) return null;
  const dueMs = new Date(deadline).getTime();
  const diffDays = Math.ceil((dueMs - Date.now()) / 86_400_000);
  if (diffDays < 0) {
    return (
      <Badge className="border border-[#F2C6C7] bg-[#FDF0F0] text-[10px] text-[#9B2226]">
        Overdue
      </Badge>
    );
  }
  if (diffDays === 0) {
    return (
      <Badge className="border border-[#F0D9B5] bg-[#FDF6EA] text-[10px] text-[#92560E]">
        Due Today
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="font-mono text-[10px] text-[#475569]">
      {`Due in ${diffDays}d`}
    </Badge>
  );
}

function getAssignmentLaunchHref(a: StudentAssignmentItem): string {
  if (a.assignmentKind === "writing") {
    return "/ielts/writing";
  }
  if (a.assignmentKind === "speaking") {
    return "/ielts/speaking";
  }
  if (a.assignmentKind === "mock") {
    if (a.examType === "ielts") return "/ielts/mock-tests";
    return "/mock-tests";
  }
  return `/classes/assignment/${a.id}`;
}

export function StudentClassroomEmptyHub({ prefillCode }: { prefillCode?: string }) {
  const router = useRouter();
  const [code, setCode] = React.useState((prefillCode ?? "").toUpperCase());
  const [joining, setJoining] = React.useState(false);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(cleaned) || joining) {
      toast.error("Enter a valid 6-character class code.");
      return;
    }
    setJoining(true);
    try {
      const res = await joinClassByCodeAction(cleaned);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(`Welcome to "${res.className}"! Full Pro Access unlocked.`);
      router.push(`/classroom/${res.classId}`);
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-4">
      <Card className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_2px_10px_rgba(11,27,52,0.05)]">
        <div className="border-b border-[#1E3A5F] bg-[#0B1B34] px-6 py-8 text-white sm:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#8F7448]/50 bg-[#13294B] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#E5CFA3] uppercase">
            <GraduationCap className="size-3.5" />
            <span>Orbis Classroom</span>
          </div>
          <h1 className="orbis-serif mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Join Your Classroom
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#CBD5E1]">
            Enter the 6-character code from your instructor to unlock assigned homework, personal feedback, class rankings, and Full Pro Access.
          </p>
        </div>

        <CardContent className="space-y-8 p-6 sm:p-8">
          <form onSubmit={handleJoin} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8F7448]" />
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
                maxLength={6}
                placeholder="A7K9P2"
                className="orbis-mono h-12 rounded-lg border-[#CBD5E1] bg-[#F7F8FA] pl-10 text-center text-lg font-bold tracking-[0.25em] text-[#0B1B34] uppercase"
              />
            </div>
            <Button
              type="submit"
              disabled={joining || code.trim().length !== 6}
              className="min-h-[48px] gap-2 rounded-lg bg-[#0B1B34] px-6 text-white hover:bg-[#13294B]"
            >
              <span>{joining ? "..." : "Join Class"}</span>
              <ArrowRight className="size-4" />
            </Button>
          </form>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
              <Crown className="size-5 text-[#8F7448]" />
              <h3 className="mt-2.5 text-sm font-semibold text-[#0B1B34]">
                Full Pro Access
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Unlock all 60+ Mock Exams and daily AI evaluations included with your class.
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
              <ClipboardList className="size-5 text-[#0B1B34]" />
              <h3 className="mt-2.5 text-sm font-semibold text-[#0B1B34]">
                Homework &amp; Feedback
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Complete targeted assignments and receive direct instructor grades and notes.
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
              <Trophy className="size-5 text-[#8F7448]" />
              <h3 className="mt-2.5 text-sm font-semibold text-[#0B1B34]">
                Rankings &amp; Live Battle
              </h3>
              <p className="mt-1 text-xs text-[#475569]">
                Compete cleanly on your class leaderboard and join live classroom battles.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function StudentClassroomClient({
  currentUserId,
  classroom,
  otherClasses,
  assignments,
  announcements,
  feedbackItems,
  leaderboard,
  activeLivePin,
}: {
  currentUserId: string;
  classroom: {
    id: string;
    name: string;
    description: string;
    examType: string;
    teacherName: string;
  };
  otherClasses: { id: string; name: string; examType: string }[];
  assignments: StudentAssignmentItem[];
  announcements: ClassAnnouncementItem[];
  feedbackItems: StudentFeedbackItem[];
  leaderboard: ClassLeaderboardEntry[];
  activeLivePin: string | null;
}) {
  const pendingAssignments = assignments.filter((a) => a.status !== "completed");
  const completedAssignments = assignments.filter((a) => a.status === "completed");

  return (
    <div className="space-y-6">
      {/* Deep Oxford Navy Classroom Banner */}
      <div className="overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#0B1B34] text-white">
        <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:flex-row lg:items-center">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-md border border-[#8F7448]/50 bg-[#13294B] font-mono text-[10px] text-[#E5CFA3] uppercase">
                {classroom.examType}
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#15623B] bg-[#15623B]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#A7F3D0]">
                <Crown className="size-3 text-[#D4B982]" />
                <span>Pro Access Unlocked via Classroom</span>
              </span>
            </div>
            <h1 className="orbis-serif truncate text-2xl font-semibold tracking-tight sm:text-3xl">
              {classroom.name}
            </h1>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#CBD5E1] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-3.5 text-[#D4B982]" />
                Instructor: <strong className="text-white">{classroom.teacherName}</strong>
              </span>
              {classroom.description && <span>· {classroom.description}</span>}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {otherClasses.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {otherClasses.map((oc) => (
                  <Button
                    key={oc.id}
                    size="sm"
                    variant="outline"
                    asChild
                    className={cn(
                      "rounded-lg border-[#2B4872]",
                      oc.id === classroom.id
                        ? "bg-white text-[#0B1B34]"
                        : "bg-[#13294B] text-white hover:bg-[#1A3661] hover:text-white",
                    )}
                  >
                    <Link href={`/classroom/${oc.id}`}>{oc.name}</Link>
                  </Button>
                ))}
              </div>
            )}
            <JoinClassButton
              size="sm"
              label="+ Join Another Class"
              className="border-[#3B5985] bg-[#13294B] text-white hover:bg-[#1A3661] hover:text-white"
            />
          </div>
        </div>

        {activeLivePin && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3A5F] bg-[#13294B] px-5 py-3 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[#E5CFA3] sm:text-sm">
              <Radio className="size-4 animate-pulse" />
              <span>
                {`Your instructor started a Live Battle! Game PIN: ${activeLivePin}`}
              </span>
            </div>
            <Button size="sm" asChild className="rounded-lg bg-white text-[#0B1B34] hover:bg-[#F1F4F8]">
              <Link href="/live">Join Live Battle →</Link>
            </Button>
          </div>
        )}
      </div>

      {/* 4 Clean Mobile-Scrollable Tabs */}
      <Tabs defaultValue="assignments">
        <div className="w-full overflow-x-auto pb-1">
          <TabsList className="inline-flex w-max min-w-full justify-start sm:w-auto">
            <TabsTrigger value="assignments" className="gap-1.5">
              <ClipboardList className="size-3.5" />
              <span>Assignments ({pendingAssignments.length})</span>
            </TabsTrigger>
            <TabsTrigger value="announcements" className="gap-1.5">
              <Megaphone className="size-3.5" />
              <span>Announcements ({announcements.length})</span>
            </TabsTrigger>
            <TabsTrigger value="feedback" className="gap-1.5">
              <MessageSquareText className="size-3.5" />
              <span>My Feedback ({feedbackItems.length})</span>
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="gap-1.5">
              <Trophy className="size-3.5" />
              <span>Leaderboard</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* TAB 1: ASSIGNMENTS */}
        <TabsContent value="assignments" className="mt-5 space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wider text-[#475569] uppercase">
              {`Pending Tasks (${pendingAssignments.length})`}
            </h2>
            {pendingAssignments.length === 0 ? (
              <Card className="orbis-card">
                <CardContent className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 className="size-8 text-[#15623B]" />
                  <p className="mt-2 text-sm font-semibold text-[#0A1220]">
                    All assignments completed!
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    New homework or mocks assigned by your instructor will appear here.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {pendingAssignments.map((a) => (
                  <Card key={a.id} className="orbis-card flex flex-col justify-between">
                    <CardHeader className="pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <Badge className="bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                            {a.examType}
                          </Badge>
                          <Badge variant="outline" className="text-[10px] uppercase">
                            {a.assignmentKind}
                          </Badge>
                        </div>
                        {getDueBadge(a.deadline, a.status)}
                      </div>
                      <CardTitle className="mt-2 text-base text-[#0A1220]">{a.title}</CardTitle>
                      {a.instructions && (
                        <CardDescription className="text-xs">{a.instructions}</CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="flex items-center justify-between gap-2 pt-3">
                      <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                        <Clock className="size-3.5" />
                        {a.deadline ? new Date(a.deadline).toLocaleDateString() : "No deadline"}
                      </span>
                      <Button asChild className="min-h-[40px] gap-1.5 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
                        <Link href={getAssignmentLaunchHref(a)}>
                          <span>Start Assignment</span>
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {completedAssignments.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wider text-[#475569] uppercase">
                {`Completed (${completedAssignments.length})`}
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {completedAssignments.map((a) => (
                  <Card key={a.id} className="orbis-card bg-[#F7F8FA]">
                    <CardContent className="flex items-center justify-between gap-3 py-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-[#EDF7F1] text-[10px] text-[#15623B] border border-[#C3E4D1]">
                            Completed
                          </Badge>
                          <span className="truncate text-sm font-semibold text-[#0A1220]">{a.title}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#64748B]">
                          {a.examType.toUpperCase()} · {a.assignmentKind}
                        </p>
                      </div>
                      <span className="orbis-mono shrink-0 text-sm font-bold text-[#0B1B34]">
                        {a.scorePercent !== null ? `${a.scorePercent}%` : "Done"}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* TAB 2: ANNOUNCEMENTS */}
        <TabsContent value="announcements" className="mt-5 space-y-3">
          {announcements.length === 0 ? (
            <Card className="orbis-card">
              <CardContent className="py-12 text-center text-sm text-[#64748B]">
                No classroom announcements yet.
              </CardContent>
            </Card>
          ) : (
            announcements.map((a) => (
              <Card
                key={a.id}
                className={cn(
                  "orbis-card",
                  a.is_pinned && "border-[#D4B982] bg-[#FAF8F3]",
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {a.is_pinned && (
                        <Badge variant="outline" className="gap-1 border-[#D4B982] bg-white text-[10px] text-[#8F7448]">
                          <Pin className="size-3" />
                          Pinned
                        </Badge>
                      )}
                      <CardTitle className="text-base text-[#0A1220]">{a.title}</CardTitle>
                    </div>
                    <span className="orbis-mono text-[11px] text-[#64748B]">
                      {new Date(a.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#0A1220]">
                    {a.content}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* TAB 3: MY FEEDBACK */}
        <TabsContent value="feedback" className="mt-5 space-y-3">
          {feedbackItems.length === 0 ? (
            <Card className="orbis-card">
              <CardContent className="py-12 text-center text-sm text-[#64748B]">
                No graded Writing, Speaking, or Mock attempts yet.
              </CardContent>
            </Card>
          ) : (
            feedbackItems.map((fb) => (
              <Card key={fb.id} className="orbis-card">
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                        {fb.examType} · {fb.kind}
                      </Badge>
                      <CardTitle className="text-base text-[#0A1220]">{fb.title}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="orbis-mono font-semibold text-[#0B1B34]">
                      {fb.scoreLabel}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {fb.teacherFeedback ? (
                    <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3 text-sm text-[#0A1220]">
                      <p className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-[#8F7448] uppercase">
                        <Award className="size-3.5" />
                        Instructor Comment
                      </p>
                      <p>{fb.teacherFeedback}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-[#64748B]">
                      Status: {fb.status.replace("_", " ")} ·{" "}
                      {new Date(fb.date).toLocaleDateString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* TAB 4: CLASS LEADERBOARD */}
        <TabsContent value="leaderboard" className="mt-5 space-y-3">
          <Card className="orbis-card">
            <CardHeader className="border-b border-[#E2E8F0]">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="size-4 text-[#8F7448]" />
                <span>Class Leaderboard</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Live standings across your classroom cohort
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 pt-4">
              {leaderboard.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#64748B]">No rankings available yet.</p>
              ) : (
                leaderboard.map((entry, idx) => {
                  const isMe = entry.student_id === currentUserId;
                  const rank = idx + 1;
                  return (
                    <div
                      key={entry.student_id}
                      className={cn(
                        "flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5",
                        isMe
                          ? "border-[#0B1B34] bg-[#EEF2F7] ring-1 ring-[#0B1B34]"
                          : rank === 1
                            ? "border-[#D4B982] bg-[#FAF8F3]"
                            : "border-[#E2E8F0] bg-white",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "orbis-mono flex size-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold",
                            rank <= 3
                              ? "border-[#D4B982] bg-[#0B1B34] text-[#E5CFA3]"
                              : "border-[#E2E8F0] bg-[#F7F8FA] text-[#475569]",
                          )}
                        >
                          #{rank}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0A1220]">
                            {entry.full_name}{" "}
                            {isMe && (
                              <span className="ml-1 text-xs font-medium text-[#0B1B34]">
                                (You)
                              </span>
                            )}
                          </p>
                          <p className="orbis-mono text-[11px] text-[#64748B]">
                            {entry.mocks_done} mock(s) · {entry.assignments_done}/{entry.total_assignments} tasks
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        {entry.avg_mock_pct > 0 && (
                          <span className="orbis-mono font-semibold text-[#475569]">
                            {entry.avg_mock_pct}% avg
                          </span>
                        )}
                        <span className="orbis-mono font-bold text-[#0B1B34]">{entry.xp} XP</span>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
