"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Copy,
  Download,
  Link2,
  MonitorPlay,
  Printer,
  RefreshCw,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import {
  addStudentToClassAction,
  lookupStudentForClassAction,
  regenerateClassInviteCodeAction,
  removeStudentFromClassAction,
} from "@/app/teacher/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  ClassChatClient,
  type ChatMessageItem,
  type ChatParticipant,
} from "@/components/chat/class-chat-client";
import { MathText } from "@/components/math/math-text";
import {
  BoardPresenterModal,
  type BoardPresenterTarget,
} from "@/components/teacher/board-presenter-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  FullExamQuestion,
  FullQuestion,
  SafeExamQuestion,
  SafeQuestion,
} from "@/lib/questions";
import { rawToIeltsBand } from "@/lib/scoring/ielts-scoring";
import {
  multilevelScoreToCefr,
  rawToMultilevelScore,
} from "@/lib/scoring/multilevel-scoring";

export interface MatrixSubmissionRow {
  assignmentId: string;
  studentId: string;
  studentName: string;
  username: string | null;
  status: "not_started" | "in_progress" | "completed";
  scorePercent: number | null;
  correctCount: number;
  totalCount: number;
  avgTimeSec: number | null;
  completedAt: string | null;
}

export type MissedQuestionStat =
  | {
      kind: "sat";
      question: FullQuestion;
      assignmentIds: string[];
      attempts: number;
      missed: number;
      missRate: number;
    }
  | {
      kind: "exam";
      question: FullExamQuestion;
      assignmentIds: string[];
      attempts: number;
      missed: number;
      missRate: number;
    };

function formatExamNativeScore(
  examType: string,
  correctCount: number,
  totalCount: number,
  scorePercent: number | null,
): string {
  if (scorePercent === null) return "—";
  if (examType === "ielts") {
    return `Band ${rawToIeltsBand(correctCount, totalCount).toFixed(1)} (${scorePercent}%)`;
  }
  if (examType === "multilevel") {
    const ml = rawToMultilevelScore(correctCount, totalCount);
    return `${ml}/75 ${multilevelScoreToCefr(ml)} (${scorePercent}%)`;
  }
  return `${scorePercent}%`;
}

export interface ClassRosterMember {
  id: string;
  publicId: string;
  fullName: string;
  username: string | null;
  email: string | null;
  avatarUrl: string | null;
  joinedAt: string;
  mocksDone: number;
  latestScore: string;
  xp: number;
  streakDays: number;
}

export function ClassAnalyticsClient({
  classInfo,
  teacherId,
  assignments,
  matrixRows,
  missedStats,
  roster,
  usedSeats = 0,
  maxSeats = 10,
  participants,
  questions,
  examQuestions = [],
  initialMessages,
}: {
  classInfo: {
    id: string;
    name: string;
    description: string;
    joinCode: string;
    examType?: string;
  };
  teacherId: string;
  assignments: { id: string; title: string; questionCount: number }[];
  matrixRows: MatrixSubmissionRow[];
  missedStats: MissedQuestionStat[];
  roster: ClassRosterMember[];
  usedSeats?: number;
  maxSeats?: number;
  participants: ChatParticipant[];
  questions: SafeQuestion[];
  examQuestions?: SafeExamQuestion[];
  initialMessages: ChatMessageItem[];
}) {
  const router = useRouter();
  const examType = classInfo.examType ?? "sat";
  const [selectedAssignment, setSelectedAssignment] = React.useState<string>(
    assignments[0]?.id ?? "all",
  );
  const [sortBy, setSortBy] = React.useState<"student" | "score">("score");
  const [boardTarget, setBoardTarget] = React.useState<BoardPresenterTarget | null>(null);
  const [joinCode, setJoinCode] = React.useState(classInfo.joinCode);
  const [regenOpen, setRegenOpen] = React.useState(false);
  const [regenBusy, setRegenBusy] = React.useState(false);

  // Add Student Modal
  const [addOpen, setAddOpen] = React.useState(false);
  const [identifier, setIdentifier] = React.useState("");
  const [lookingUp, setLookingUp] = React.useState(false);
  const [addingStudent, setAddingStudent] = React.useState(false);
  const [lookupResult, setLookupResult] = React.useState<{
    checked: boolean;
    found: boolean;
    student?: {
      id: string;
      public_id: string;
      full_name: string;
      username: string | null;
      avatar_url: string | null;
      role: string;
      is_suspended: boolean;
      already_in_class: boolean;
    };
  } | null>(null);

  // Remove Student Confirmation
  const [removeTarget, setRemoveTarget] = React.useState<ClassRosterMember | null>(null);
  const [removing, setRemoving] = React.useState(false);

  const visibleRows = React.useMemo(() => {
    const rows =
      selectedAssignment === "all"
        ? matrixRows
        : matrixRows.filter((r) => r.assignmentId === selectedAssignment);
    return [...rows].sort((a, b) => {
      if (sortBy === "student") return a.studentName.localeCompare(b.studentName);
      return (b.scorePercent ?? -1) - (a.scorePercent ?? -1);
    });
  }, [matrixRows, selectedAssignment, sortBy]);

  const top5Missed = React.useMemo(() => {
    const filtered =
      selectedAssignment === "all"
        ? missedStats
        : missedStats.filter((m) => m.assignmentIds.includes(selectedAssignment));
    return [...filtered].sort((a, b) => b.missRate - a.missRate).slice(0, 5);
  }, [missedStats, selectedAssignment]);

  function handleExportCsv() {
    const header = [
      "Student",
      "Status",
      "Score",
      "Raw",
      "Avg Time/Q (s)",
      "Submitted At",
    ];
    const lines = visibleRows.map((r) => [
      `"${r.studentName.replace(/"/g, '""')}"`,
      r.status,
      `"${formatExamNativeScore(examType, r.correctCount, r.totalCount, r.scorePercent)}"`,
      `${r.correctCount}/${r.totalCount}`,
      r.avgTimeSec !== null ? String(r.avgTimeSec) : "",
      r.completedAt ? new Date(r.completedAt).toISOString() : "",
    ]);
    const csv = [header.join(","), ...lines.map((l) => l.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${classInfo.name.toLowerCase().replace(/\s+/g, "-")}-progress.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleConfirmRemove() {
    if (!removeTarget) return;
    setRemoving(true);
    try {
      const res = await removeStudentFromClassAction(classInfo.id, removeTarget.id);
      if (!res.ok) {
        toast.error(res.error || "Could not remove student");
        return;
      }
      toast.success(`Removed ${removeTarget.fullName} from ${classInfo.name}`);
      setRemoveTarget(null);
      router.refresh();
    } finally {
      setRemoving(false);
    }
  }

  async function handleLookupStudent(e: React.FormEvent) {
    e.preventDefault();
    if (!identifier.trim()) return;
    setLookingUp(true);
    try {
      const res = await lookupStudentForClassAction(classInfo.id, identifier);
      if (!res.ok) {
        toast.error(res.error || "Lookup failed");
        return;
      }
      setLookupResult({ checked: true, found: res.found, student: res.student });
    } finally {
      setLookingUp(false);
    }
  }

  async function handleAddStudent() {
    if (!lookupResult?.student) return;
    setAddingStudent(true);
    try {
      const res = await addStudentToClassAction(classInfo.id, lookupResult.student.public_id);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(`Added ${res.fullName} (${res.publicId}) to class`);
      setAddOpen(false);
      setIdentifier("");
      setLookupResult(null);
      router.refresh();
    } finally {
      setAddingStudent(false);
    }
  }

  async function handleRegenerateCode() {
    setRegenBusy(true);
    try {
      const res = await regenerateClassInviteCodeAction(classInfo.id);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setJoinCode(res.code);
      setRegenOpen(false);
      toast.success(`Invite code regenerated: ${res.code}`);
      router.refresh();
    } finally {
      setRegenBusy(false);
    }
  }

  function copyValue(val: string, label: string) {
    void navigator.clipboard.writeText(val);
    toast.success(`${label} copied`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:flex-row lg:items-center">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge className="rounded-md bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
              {examType}
            </Badge>
            <h1 className="text-2xl font-semibold tracking-tight text-[#0A1220] sm:text-3xl">
              {classInfo.name}
            </h1>
            <Badge variant="outline" className="orbis-mono rounded-md border-[#E2E8F0] bg-[#F7F8FA] text-xs text-[#475569]">
              {usedSeats} / {maxSeats} seats used
            </Badge>
          </div>
          {classInfo.description && (
            <p className="text-sm text-[#475569]">{classInfo.description}</p>
          )}
        </div>

        {/* Invite Code Header Strip */}
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] px-3.5 py-2.5">
          <div className="pr-2">
            <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
              Invite Code
            </p>
            <p className="orbis-mono text-base font-semibold tracking-wider text-[#0B1B34]">
              {joinCode}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => copyValue(joinCode, "Invite code")}
            className="h-8 gap-1 rounded-md border-[#CBD5E1] bg-white"
          >
            <Copy className="size-3.5" />
            <span>Copy</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() =>
              copyValue(`${window.location.origin}/settings?tab=classes&code=${joinCode}`, "Direct join link")
            }
            className="h-8 gap-1 rounded-md border-[#CBD5E1] bg-white"
          >
            <Link2 className="size-3.5" />
            <span>Join Link</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setRegenOpen(true)}
            className="h-8 gap-1 rounded-md text-[#475569] hover:text-[#0B1B34]"
          >
            <RefreshCw className="size-3.5" />
            <span>Regenerate</span>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="analytics">
        <TabsList>
          <TabsTrigger value="analytics">Analytics & Top 5 Missed</TabsTrigger>
          <TabsTrigger value="roster">Roster ({roster.length})</TabsTrigger>
          <TabsTrigger value="chat">Class Chat</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Select value={selectedAssignment} onValueChange={setSelectedAssignment}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Filter assignment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Assignments</SelectItem>
                  {assignments.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortBy((s) => (s === "score" ? "student" : "score"))}
              >
                Sort: {sortBy === "score" ? "Score" : "Name"}
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={handleExportCsv} className="gap-1.5">
              <Download className="size-4" />
              <span>Export CSV</span>
            </Button>
          </div>

          {/* Student Progress Matrix */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Student Progress Matrix</CardTitle>
              <CardDescription>
                Completion status, exam-native scores, and average response time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {visibleRows.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No assignments or enrolled students yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Raw</TableHead>
                      <TableHead>Avg Time/Q</TableHead>
                      <TableHead>Submitted At</TableHead>
                      <TableHead className="text-right">Report</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visibleRows.map((row) => (
                      <TableRow key={`${row.assignmentId}-${row.studentId}`}>
                        <TableCell className="font-medium">{row.studentName}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              row.status === "completed"
                                ? "default"
                                : row.status === "in_progress"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="capitalize"
                          >
                            {row.status.replace("_", " ")}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono">
                          {formatExamNativeScore(
                            examType,
                            row.correctCount,
                            row.totalCount,
                            row.scorePercent,
                          )}
                        </TableCell>
                        <TableCell className="font-mono">
                          {row.correctCount}/{row.totalCount}
                        </TableCell>
                        <TableCell className="font-mono">
                          {row.avgTimeSec !== null ? `${row.avgTimeSec}s` : "—"}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {row.completedAt
                            ? new Date(row.completedAt).toLocaleString()
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="xs" asChild className="gap-1">
                            <Link href={`/teacher/classes/${classInfo.id}/student/${row.studentId}/report`}>
                              <Printer className="size-3.5" />
                              <span>PDF</span>
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Top 5 Most Missed Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top 5 Most Missed Questions</CardTitle>
              <CardDescription>
                Ranked by lowest class accuracy. Project directly onto the classroom board.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {top5Missed.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No missed questions recorded yet.
                </p>
              ) : (
                top5Missed.map((item, idx) => (
                  <div
                    key={item.question.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-background p-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          #{idx + 1}
                        </span>
                        <Badge variant="destructive" className="font-mono">
                          {item.missRate}% Missed ({item.missed}/{item.attempts})
                        </Badge>
                        <Badge variant="outline">
                          {item.kind === "sat"
                            ? item.question.domain
                            : `${item.question.skill.toUpperCase()} Part ${item.question.part_number}`}
                        </Badge>
                      </div>
                      <p className="line-clamp-2 text-sm font-medium">
                        {item.kind === "sat" ? (
                          <MathText text={item.question.question_text} />
                        ) : (
                          item.question.question_text
                        )}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() =>
                        setBoardTarget(
                          item.kind === "sat"
                            ? { kind: "sat", question: item.question, missRate: item.missRate }
                            : { kind: "exam", question: item.question, missRate: item.missRate },
                        )
                      }
                      className="gap-1.5"
                    >
                      <MonitorPlay className="size-4" />
                      <span>Present on Board</span>
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roster" className="mt-6">
          <Card className="orbis-card">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0]">
              <div>
                <CardTitle className="text-base font-semibold text-[#0B1B34]">
                  Enrolled Students ({roster.length})
                </CardTitle>
                <CardDescription className="text-xs text-[#64748B]">
                  {usedSeats} / {maxSeats} distinct teacher seats occupied
                </CardDescription>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setIdentifier("");
                  setLookupResult(null);
                  setAddOpen(true);
                }}
                className="h-9 gap-1.5 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
              >
                <UserPlus className="size-4" />
                <span>Add Student</span>
              </Button>
            </CardHeader>
            <CardContent className="pt-5">
              {roster.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#64748B]">
                  No students enrolled yet. Share code <span className="orbis-mono font-semibold text-[#0B1B34]">{joinCode}</span> or click &ldquo;Add Student&rdquo; using their Orbis ID.
                </p>
              ) : (
                <div className="w-full overflow-x-auto rounded-lg border border-[#E2E8F0]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#F1F4F8]">
                        <TableHead className="whitespace-nowrap">Orbis ID</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead className="whitespace-nowrap">Joined</TableHead>
                        <TableHead className="whitespace-nowrap">Mocks Done</TableHead>
                        <TableHead className="whitespace-nowrap">Latest Score</TableHead>
                        <TableHead className="text-right whitespace-nowrap">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {roster.map((st) => (
                        <TableRow key={st.id}>
                          <TableCell className="orbis-mono font-semibold whitespace-nowrap text-[#0B1B34]">
                            {st.publicId}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2.5">
                              <Avatar className="size-7 border border-[#CBD5E1]">
                                {st.avatarUrl ? <AvatarImage src={st.avatarUrl} alt={st.fullName} /> : null}
                                <AvatarFallback className="bg-[#F1F4F8] text-[10px] font-semibold text-[#0B1B34]">
                                  {st.fullName.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                <p className="truncate font-medium text-[#0A1220]">{st.fullName}</p>
                                <p className="truncate text-xs text-[#64748B]">
                                  {st.email ?? (st.username ? `@${st.username}` : "—")}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="orbis-mono text-xs whitespace-nowrap text-[#475569]">
                            {new Date(st.joinedAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="orbis-mono whitespace-nowrap">{st.mocksDone}</TableCell>
                          <TableCell className="orbis-mono font-medium whitespace-nowrap text-[#0B1B34]">
                            {st.latestScore}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <Button variant="outline" size="xs" asChild className="h-7 gap-1 rounded-md border-[#CBD5E1]">
                                <Link href={`/teacher/classes/${classInfo.id}/student/${st.id}/report`}>
                                  <Printer className="size-3.5" />
                                  <span>View Progress</span>
                                </Link>
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="xs"
                                onClick={() => setRemoveTarget(st)}
                                className="h-7 gap-1 rounded-md text-[#9B2226] hover:bg-[#FDF0F0]"
                              >
                                <Trash2 className="size-3.5" />
                                <span>Remove</span>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="mt-6">
          <ClassChatClient
            classId={classInfo.id}
            teacherId={teacherId}
            currentUserId={teacherId}
            currentUserRole="teacher"
            participants={participants}
            questions={questions}
            examQuestions={examQuestions}
            initialMessages={initialMessages}
          />
        </TabsContent>
      </Tabs>

      <BoardPresenterModal target={boardTarget} onClose={() => setBoardTarget(null)} />

      {/* Add Student Modal */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">Add Student to {classInfo.name}</DialogTitle>
            <DialogDescription className="text-xs text-[#475569]">
              Look up a student by their Orbis Account ID (e.g. ORB-10001) or exact email address.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleLookupStudent} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]" />
              <Input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="ORB-10001 or student@email.com"
                className="rounded-lg border-[#CBD5E1] pl-9"
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={lookingUp || !identifier.trim()}
              className="rounded-lg border-[#CBD5E1]"
            >
              {lookingUp ? "Searching..." : "Find Student"}
            </Button>
          </form>

          {lookupResult?.checked && (
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4 text-sm">
              {!lookupResult.found || !lookupResult.student ? (
                <p className="text-[#9B2226]">No account matched that Orbis ID or email.</p>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10 border border-[#CBD5E1]">
                      {lookupResult.student.avatar_url ? (
                        <AvatarImage src={lookupResult.student.avatar_url} />
                      ) : null}
                      <AvatarFallback className="bg-white font-semibold text-[#0B1B34]">
                        {lookupResult.student.full_name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-[#0A1220]">
                        {lookupResult.student.full_name}
                      </p>
                      <p className="orbis-mono text-xs text-[#475569]">
                        {lookupResult.student.public_id} · {lookupResult.student.role}
                      </p>
                    </div>
                  </div>
                  {lookupResult.student.already_in_class ? (
                    <Badge variant="outline" className="border-[#E2E8F0] bg-white text-[#475569]">
                      Already Enrolled
                    </Badge>
                  ) : lookupResult.student.is_suspended ? (
                    <Badge variant="destructive">Suspended</Badge>
                  ) : lookupResult.student.role !== "student" ? (
                    <Badge variant="outline">Not a Student</Badge>
                  ) : (
                    <Button
                      type="button"
                      disabled={addingStudent}
                      onClick={() => void handleAddStudent()}
                      className="h-9 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
                    >
                      {addingStudent ? "Adding..." : "Add to Class"}
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Remove Student Confirmation */}
      <Dialog open={Boolean(removeTarget)} onOpenChange={(o) => !o && setRemoveTarget(null)}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">Remove Student from Class?</DialogTitle>
            <DialogDescription className="text-sm text-[#475569]">
              Removing <strong>{removeTarget?.fullName}</strong> ({removeTarget?.publicId}) will revoke their Classroom B2B Pro access if they are not enrolled in another active class. Their historical mock results and XP stay intact.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setRemoveTarget(null)} className="rounded-lg">
              Cancel
            </Button>
            <Button
              type="button"
              disabled={removing}
              onClick={() => void handleConfirmRemove()}
              className="rounded-lg bg-[#9B2226] text-white hover:bg-[#7F1D1D]"
            >
              {removing ? "Removing..." : "Remove Student"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Regenerate Code Confirmation */}
      <Dialog open={regenOpen} onOpenChange={setRegenOpen}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">Regenerate Invite Code?</DialogTitle>
            <DialogDescription className="text-sm text-[#475569]">
              Generating a new 6-character code will immediately invalidate the previous code (<strong className="orbis-mono">{joinCode}</strong>). Current students remain enrolled.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setRegenOpen(false)} className="rounded-lg">
              Cancel
            </Button>
            <Button
              type="button"
              disabled={regenBusy}
              onClick={() => void handleRegenerateCode()}
              className="rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
            >
              {regenBusy ? "Generating..." : "Confirm Regenerate"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
