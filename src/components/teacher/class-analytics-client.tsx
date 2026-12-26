"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, MonitorPlay, Printer, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { removeStudentFromClassAction } from "@/app/teacher/actions";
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

export function ClassAnalyticsClient({
  classInfo,
  teacherId,
  assignments,
  matrixRows,
  missedStats,
  roster,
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
  roster: { id: string; fullName: string; username: string | null; xp: number; streakDays: number }[];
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

  async function handleRemoveStudent(studentId: string) {
    const res = await removeStudentFromClassAction(classInfo.id, studentId);
    if (!res.ok) {
      toast.error(res.error || "Could not remove student");
      return;
    }
    toast.success("Student removed");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="default" className="uppercase">
              {examType}
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight">{classInfo.name}</h1>
            <Badge variant="secondary" className="font-mono">
              Code: {classInfo.joinCode}
            </Badge>
          </div>
          {classInfo.description && (
            <p className="mt-1 text-muted-foreground">{classInfo.description}</p>
          )}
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
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Enrolled Students</CardTitle>
            </CardHeader>
            <CardContent>
              {roster.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Share code <span className="font-mono font-semibold">{classInfo.joinCode}</span> with your students.
                </p>
              ) : (
                <div className="space-y-2">
                  {roster.map((st) => (
                    <div
                      key={st.id}
                      className="flex items-center justify-between rounded-xl border bg-background p-3.5"
                    >
                      <div>
                        <p className="font-medium">{st.fullName}</p>
                        <p className="text-xs text-muted-foreground">
                          @{st.username} · {st.xp} XP · {st.streakDays}d streak
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button variant="outline" size="xs" asChild className="gap-1">
                          <Link href={`/teacher/classes/${classInfo.id}/student/${st.id}/report`}>
                            <Printer className="size-3.5" />
                            <span>PDF Report</span>
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => void handleRemoveStudent(st.id)}
                          aria-label="Remove student"
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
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
    </div>
  );
}
