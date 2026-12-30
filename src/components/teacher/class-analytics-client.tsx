"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Copy,
  Download,
  Link2,
  Megaphone,
  MessageSquare,
  MonitorPlay,
  Pin,
  Plus,
  Printer,
  Radio,
  RefreshCw,
  Search,
  Send,
  Trash2,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  addStudentToClassAction,
  createAnnouncementAction,
  createClassroomAssignmentAction,
  deleteAnnouncementAction,
  gradeSpeakingAttemptAction,
  gradeWritingSubmissionAction,
  lookupStudentForClassAction,
  regenerateClassInviteCodeAction,
  removeStudentFromClassAction,
  togglePinAnnouncementAction,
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Progress } from "@/components/ui/progress";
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
import { useI18n } from "@/lib/i18n/provider";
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
import { cn } from "@/lib/utils";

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
  avgMockPct: number;
  assignmentsDone: number;
  totalAssignments: number;
  lastActiveAt: string;
}

export interface ClassAnnouncementItem {
  id: string;
  title: string;
  content: string;
  is_pinned: boolean;
  created_at: string;
}

export interface ClassLeaderboardEntry {
  student_id: string;
  public_id: string;
  full_name: string;
  avatar_url: string | null;
  xp: number;
  streak_days: number;
  mocks_done: number;
  avg_mock_pct: number;
  assignments_done: number;
  total_assignments: number;
  last_active_at: string;
}

export interface ClassroomAssignmentCardItem {
  id: string;
  title: string;
  instructions: string;
  examType: string;
  assignmentKind: string;
  deadline: string | null;
  createdAt: string;
  completedCount: number;
  totalStudents: number;
  avgScorePct: number | null;
  questionCount: number;
}

export interface ClassroomGradingItem {
  id: string;
  kind: "writing" | "speaking";
  studentId: string;
  studentName: string;
  studentPublicId: string;
  examType: string;
  promptTitle: string;
  taskLabel: string;
  excerpt: string;
  wordCount: number | null;
  aiScore: number | null;
  aiCefr: string | null;
  teacherScore: number | null;
  teacherFeedback: string | null;
  status: string;
  createdAt: string;
}

export interface ClassroomResourceOptions {
  satMocks: { id: string; title: string }[];
  multiMocks: { id: string; title: string; examType: string }[];
  writingPrompts: { id: string; title: string; examType: string; taskType: string }[];
  speakingPrompts: { id: string; title: string; examType: string; partLabel: string }[];
}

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
  announcements,
  leaderboard,
  gradingItems,
  resources,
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
    isActive?: boolean;
  };
  teacherId: string;
  assignments: ClassroomAssignmentCardItem[];
  matrixRows: MatrixSubmissionRow[];
  missedStats: MissedQuestionStat[];
  roster: ClassRosterMember[];
  announcements: ClassAnnouncementItem[];
  leaderboard: ClassLeaderboardEntry[];
  gradingItems: ClassroomGradingItem[];
  resources: ClassroomResourceOptions;
  usedSeats?: number;
  maxSeats?: number;
  participants: ChatParticipant[];
  questions: SafeQuestion[];
  examQuestions?: SafeExamQuestion[];
  initialMessages: ChatMessageItem[];
}) {
  const { locale } = useI18n();
  const isUz = locale === "uz";
  const router = useRouter();
  const examType = classInfo.examType ?? "sat";
  const defaultAssignExam: "sat" | "ielts" | "multilevel" =
    examType === "ielts" || examType === "multilevel" ? examType : "sat";

  const [activeTab, setActiveTab] = React.useState("overview");
  const [selectedAssignment, setSelectedAssignment] = React.useState<string>(
    assignments[0]?.id ?? "all",
  );
  const [expandedAssignId, setExpandedAssignId] = React.useState<string | null>(null);
  const [sortBy, setSortBy] = React.useState<"student" | "score">("score");
  const [lbSort, setLbSort] = React.useState<"score" | "assignments" | "xp">("score");
  const [rosterSearch, setRosterSearch] = React.useState("");
  const [boardTarget, setBoardTarget] = React.useState<BoardPresenterTarget | null>(null);
  const [joinCode, setJoinCode] = React.useState(classInfo.joinCode);
  const [regenOpen, setRegenOpen] = React.useState(false);
  const [regenBusy, setRegenBusy] = React.useState(false);

  // Announcement Modal
  const [annOpen, setAnnOpen] = React.useState(false);
  const [annTitle, setAnnTitle] = React.useState("");
  const [annContent, setAnnContent] = React.useState("");
  const [annPinned, setAnnPinned] = React.useState(false);
  const [annBusy, setAnnBusy] = React.useState(false);

  // New Assignment Modal
  const [assignOpen, setAssignOpen] = React.useState(false);
  const [assignExam, setAssignExam] = React.useState<"sat" | "ielts" | "multilevel">(defaultAssignExam);
  const [assignKind, setAssignKind] = React.useState<"mock" | "practice" | "writing" | "speaking">("mock");
  const [assignTitle, setAssignTitle] = React.useState("");
  const [assignInstructions, setAssignInstructions] = React.useState("");
  const [assignDeadline, setAssignDeadline] = React.useState("");
  const [assignMockId, setAssignMockId] = React.useState(
    defaultAssignExam === "sat"
      ? resources.satMocks[0]?.id ?? ""
      : resources.multiMocks.find((m) => m.examType === defaultAssignExam)?.id ?? "",
  );
  const [assignPromptId, setAssignPromptId] = React.useState("");
  const [assignCount, setAssignCount] = React.useState(15);
  const [assignBusy, setAssignBusy] = React.useState(false);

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

  // Inline Grading state
  const [gradeInputs, setGradeInputs] = React.useState<Record<string, { score: string; feedback: string }>>({});
  const [gradingBusyId, setGradingBusyId] = React.useState<string | null>(null);

  // Parent report modal / clipboard
  const [parentTarget, setParentTarget] = React.useState<ClassRosterMember | null>(null);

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

  const filteredRoster = React.useMemo(() => {
    const q = rosterSearch.trim().toLowerCase();
    if (!q) return roster;
    return roster.filter(
      (r) =>
        r.fullName.toLowerCase().includes(q) ||
        r.publicId.toLowerCase().includes(q) ||
        (r.email ?? "").toLowerCase().includes(q),
    );
  }, [roster, rosterSearch]);

  const sortedLeaderboard = React.useMemo(() => {
    return [...leaderboard].sort((a, b) => {
      if (lbSort === "score") return (b.avg_mock_pct || 0) - (a.avg_mock_pct || 0);
      if (lbSort === "assignments") return b.assignments_done - a.assignments_done;
      return b.xp - a.xp;
    });
  }, [leaderboard, lbSort]);

  // Overview KPIs
  const completionPct = React.useMemo(() => {
    if (assignments.length === 0 || roster.length === 0) return 0;
    const totalExpected = assignments.length * roster.length;
    const done = assignments.reduce((s, a) => s + a.completedCount, 0);
    return Math.round((done / Math.max(1, totalExpected)) * 100);
  }, [assignments, roster]);

  const classAvgPct = React.useMemo(() => {
    const active = leaderboard.filter((l) => l.avg_mock_pct > 0);
    if (active.length === 0) return null;
    return Math.round(active.reduce((s, l) => s + l.avg_mock_pct, 0) / active.length);
  }, [leaderboard]);

  const pendingGradingCount = React.useMemo(
    () => gradingItems.filter((g) => g.status !== "teacher_graded").length,
    [gradingItems],
  );

  // Needs Attention list: students with lowest mock avg OR incomplete assignments
  const needsAttention = React.useMemo(() => {
    return roster
      .map((st) => {
        const missedDeadlines = assignments.filter((a) => {
          if (!a.deadline) return false;
          const past = new Date(a.deadline).getTime() < Date.now();
          if (!past) return false;
          const row = matrixRows.find((r) => r.assignmentId === a.id && r.studentId === st.id);
          return row?.status !== "completed";
        }).length;
        return {
          student: st,
          missedDeadlines,
          lowMock: st.mocksDone > 0 && st.avgMockPct < 60,
        };
      })
      .filter((x) => x.missedDeadlines > 0 || x.lowMock)
      .slice(0, 5);
  }, [roster, assignments, matrixRows]);

  function buildParentSummaryText(st: ClassRosterMember) {
    const rate =
      st.totalAssignments > 0
        ? Math.round((st.assignmentsDone / st.totalAssignments) * 100)
        : 100;
    const weakTopic = top5Missed[0]
      ? top5Missed[0].kind === "sat"
        ? top5Missed[0].question.domain
        : `${top5Missed[0].question.skill.toUpperCase()} Part ${top5Missed[0].question.part_number}`
      : "vaqt boshqaruvi va murakkab matnlar";

    return isUz
      ? `Assalomu alaykum! Orbis ("${classInfo.name}") sinfidan o‘quvchi natijasi hisoboti:\n\n` +
          `O‘quvchi: ${st.fullName} (${st.publicId})\n` +
          `Yakunlangan Mock testlar: ${st.mocksDone} ta\n` +
          `So‘nggi natija: ${st.latestScore}\n` +
          `Uy vazifalarini bajarish darajasi: ${st.assignmentsDone}/${st.totalAssignments} (${rate}%)\n` +
          `E’tibor qaratish kerak bo‘lgan yo‘nalish: ${weakTopic}\n\n` +
          `Doimiy nazorat va hamkorlik uchun rahmat!`
      : `Hello! Progress summary from Orbis ("${classInfo.name}"):\n\n` +
          `Student: ${st.fullName} (${st.publicId})\n` +
          `Completed Mock Exams: ${st.mocksDone}\n` +
          `Latest Score: ${st.latestScore}\n` +
          `Homework Completion: ${st.assignmentsDone}/${st.totalAssignments} (${rate}%)\n` +
          `Recommended Focus Area: ${weakTopic}`;
  }

  async function handleCopyParentReport(st: ClassRosterMember) {
    await navigator.clipboard.writeText(buildParentSummaryText(st));
    toast.success(isUz ? "Ota-onaga hisobot nusxalandi!" : "Parent report copied!");
  }

  function handleExportCsv() {
    const header = ["Student", "Status", "Score", "Raw", "Avg Time/Q (s)", "Submitted At"];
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

  async function handleCreateAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim() || annBusy) return;
    setAnnBusy(true);
    try {
      const res = await createAnnouncementAction({
        classId: classInfo.id,
        title: annTitle,
        content: annContent,
        isPinned: annPinned,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(isUz ? "E’lon joylandi!" : "Announcement posted!");
      setAnnOpen(false);
      setAnnTitle("");
      setAnnContent("");
      setAnnPinned(false);
      router.refresh();
    } finally {
      setAnnBusy(false);
    }
  }

  async function handleCreateAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!assignTitle.trim() || assignBusy) return;
    setAssignBusy(true);
    try {
      const res = await createClassroomAssignmentAction({
        classId: classInfo.id,
        assignmentKind: assignKind,
        examType: assignExam,
        title: assignTitle,
        instructions: assignInstructions,
        deadline: assignDeadline || null,
        mockExamId: assignExam === "sat" && assignKind === "mock" ? assignMockId || null : null,
        multiMockId: assignExam !== "sat" && assignKind === "mock" ? assignMockId || null : null,
        writingPromptId: assignKind === "writing" ? assignPromptId || null : null,
        speakingPromptId: assignKind === "speaking" ? assignPromptId || null : null,
        questionCount: assignCount,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(isUz ? "Vazifa sinfga yuborildi!" : "Assignment dispatched to class!");
      setAssignOpen(false);
      setAssignTitle("");
      setAssignInstructions("");
      setAssignDeadline("");
      router.refresh();
    } finally {
      setAssignBusy(false);
    }
  }

  async function handleGradeItem(item: ClassroomGradingItem) {
    const inp = gradeInputs[item.id] ?? {
      score: String(item.teacherScore ?? item.aiScore ?? ""),
      feedback: item.teacherFeedback ?? "",
    };
    const numeric = Number(inp.score);
    if (!Number.isFinite(numeric) || numeric < 0 || numeric > 75) {
      toast.error("Enter a valid score (0–9 IELTS / 0–75 Multilevel).");
      return;
    }
    setGradingBusyId(item.id);
    try {
      const res =
        item.kind === "writing"
          ? await gradeWritingSubmissionAction({
              submissionId: item.id,
              teacherScore: numeric,
              teacherFeedback: inp.feedback,
              rubricScores: {},
            })
          : await gradeSpeakingAttemptAction({
              attemptId: item.id,
              teacherScore: numeric,
              teacherFeedback: inp.feedback,
            });
      if (!res.ok) {
        toast.error(res.error || "Could not save grade.");
        return;
      }
      toast.success(isUz ? "Baho saqlandi!" : "Grade saved!");
      router.refresh();
    } finally {
      setGradingBusyId(null);
    }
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

  const inviteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/classroom?code=${joinCode}`
      : `/classroom?code=${joinCode}`;
  const telegramShareHref = `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(
    isUz
      ? `"${classInfo.name}" sinfiga qo‘shiling! Sinf kodi: ${joinCode}`
      : `Join "${classInfo.name}" on Orbis! Class Code: ${joinCode}`,
  )}`;

  const filteredMocksForAssign =
    assignExam === "sat"
      ? resources.satMocks
      : resources.multiMocks.filter((m) => m.examType === assignExam);

  const filteredPromptsForAssign =
    assignKind === "writing"
      ? resources.writingPrompts.filter((p) => p.examType === (assignExam === "sat" ? "ielts" : assignExam))
      : resources.speakingPrompts.filter((p) => p.examType === (assignExam === "sat" ? "ielts" : assignExam));

  return (
    <div className="space-y-6">
      {/* Deep Oxford Navy Institutional Classroom Header */}
      <div className="overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#0B1B34] text-white">
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:flex-row lg:items-center">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-md border border-[#8F7448]/50 bg-[#13294B] font-mono text-[10px] text-[#E5CFA3] uppercase">
                {examType}
              </Badge>
              <Badge className="rounded-md bg-[#15623B] text-[10px] text-white">
                {classInfo.isActive !== false ? (isUz ? "Faol sinf" : "Active") : isUz ? "Arxiv" : "Archived"}
              </Badge>
              <span className="orbis-mono text-xs text-[#CBD5E1]">
                {roster.length} {isUz ? "o‘quvchi" : "students"} · {usedSeats}/{maxSeats}{" "}
                {isUz ? "umumiy o‘rin" : "total seats"}
              </span>
            </div>
            <h1 className="orbis-serif truncate text-2xl font-semibold tracking-tight sm:text-3xl">
              {classInfo.name}
            </h1>
            {classInfo.description && (
              <p className="max-w-2xl text-xs text-[#CBD5E1] sm:text-sm">{classInfo.description}</p>
            )}
          </div>

          {/* Interactive Invite Code Box */}
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#2B4872] bg-[#13294B] p-3">
            <div className="pr-2">
              <p className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                {isUz ? "Sinf kodi" : "Invite Code"}
              </p>
              <p className="orbis-mono text-lg font-bold tracking-[0.2em] text-[#E5CFA3]">
                {joinCode}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => copyValue(joinCode, isUz ? "Sinf kodi" : "Invite code")}
              className="h-8 gap-1 rounded-md border-[#3B5985] bg-[#0B1B34] text-white hover:bg-[#1A3661] hover:text-white"
            >
              <Copy className="size-3.5" />
              <span>{isUz ? "Nusxa" : "Copy"}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="xs"
              asChild
              className="h-8 gap-1 rounded-md border-[#3B5985] bg-[#0B1B34] text-white hover:bg-[#1A3661] hover:text-white"
            >
              <a href={telegramShareHref} target="_blank" rel="noopener noreferrer">
                <Send className="size-3.5 text-[#D4B982]" />
                <span>Telegram</span>
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => setRegenOpen(true)}
              className="h-8 gap-1 rounded-md text-[#CBD5E1] hover:bg-[#0B1B34] hover:text-white"
            >
              <RefreshCw className="size-3.5" />
              <span className="hidden sm:inline">{isUz ? "Yangilash" : "Regenerate"}</span>
            </Button>
          </div>
        </div>

        {/* Quick Action Bar */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#1E3A5F] bg-[#081529] px-5 py-3 sm:px-6">
          <Button
            type="button"
            size="sm"
            onClick={() => setAssignOpen(true)}
            className="min-h-[38px] gap-1.5 rounded-lg bg-white text-[#0B1B34] hover:bg-[#F1F4F8]"
          >
            <Plus className="size-4" />
            <span>{isUz ? "Vazifa berish" : "Assign Work"}</span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setAnnOpen(true)}
            className="min-h-[38px] gap-1.5 rounded-lg border-[#2B4872] bg-[#13294B] text-white hover:bg-[#1A3661] hover:text-white"
          >
            <Megaphone className="size-4 text-[#D4B982]" />
            <span>{isUz ? "E’lon yozish" : "Post Announcement"}</span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            asChild
            className="min-h-[38px] gap-1.5 rounded-lg border-[#2B4872] bg-[#13294B] text-white hover:bg-[#1A3661] hover:text-white"
          >
            <Link href="/teacher/live">
              <Radio className="size-4 text-[#D4B982]" />
              <span>{isUz ? "Live Battle boshlash" : "Launch Class Live Battle"}</span>
            </Link>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => copyValue(inviteUrl, isUz ? "Taklif havolasi" : "Invite link")}
            className="ml-auto min-h-[38px] gap-1.5 rounded-lg text-[#CBD5E1] hover:bg-[#13294B] hover:text-white"
          >
            <Link2 className="size-4" />
            <span>{isUz ? "Havola nusxalash" : "Copy Link"}</span>
          </Button>
        </div>
      </div>

      {/* 5-Tab Flagship Architecture + Chat */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="w-full overflow-x-auto pb-1">
          <TabsList className="inline-flex w-max min-w-full justify-start sm:w-auto">
            <TabsTrigger value="overview" className="gap-1.5">
              <Megaphone className="size-3.5" />
              <span>{isUz ? "Lenta va Umumiy" : "Overview & Stream"}</span>
            </TabsTrigger>
            <TabsTrigger value="assignments" className="gap-1.5">
              <ClipboardList className="size-3.5" />
              <span>{isUz ? "Vazifalar" : "Assignments"} ({assignments.length})</span>
            </TabsTrigger>
            <TabsTrigger value="roster" className="gap-1.5">
              <Users className="size-3.5" />
              <span>{isUz ? "O‘quvchilar" : "Students"} ({roster.length})</span>
            </TabsTrigger>
            <TabsTrigger value="grading" className="gap-1.5">
              <CheckSquare className="size-3.5" />
              <span>{isUz ? "Tekshirish" : "Grading"} ({pendingGradingCount})</span>
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="gap-1.5">
              <Trophy className="size-3.5" />
              <span>{isUz ? "Reyting" : "Leaderboard"}</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="gap-1.5">
              <MessageSquare className="size-3.5" />
              <span>{isUz ? "Sinf chati" : "Chat"}</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* TAB 1: OVERVIEW & STREAM */}
        <TabsContent value="overview" className="mt-5 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="orbis-card">
              <CardHeader className="pb-2">
                <CardDescription>{isUz ? "Faol o‘quvchilar" : "Active Students"}</CardDescription>
                <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">{roster.length}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-[#64748B]">
                {isUz ? "Pro kirish avtomatik faol" : "Full Pro access unlocked"}
              </CardContent>
            </Card>
            <Card className="orbis-card">
              <CardHeader className="pb-2">
                <CardDescription>{isUz ? "Vazifa bajarilishi" : "Assignment Completion"}</CardDescription>
                <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">{completionPct}%</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={completionPct} className="h-2" />
              </CardContent>
            </Card>
            <Card className="orbis-card">
              <CardHeader className="pb-2">
                <CardDescription>{isUz ? "Sinf o‘rtacha bali" : "Class Average Score"}</CardDescription>
                <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">
                  {classAvgPct !== null ? `${classAvgPct}%` : "—"}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-[#64748B]">
                {isUz ? "Yakunlangan mocklar asosida" : "Across completed mock exams"}
              </CardContent>
            </Card>
            <Card className="orbis-card">
              <CardHeader className="pb-2">
                <CardDescription>{isUz ? "Tekshirish navbati" : "Pending Reviews"}</CardDescription>
                <CardTitle className="orbis-mono text-2xl text-[#0B1B34]">{pendingGradingCount}</CardTitle>
              </CardHeader>
              <CardContent>
                <button
                  type="button"
                  onClick={() => setActiveTab("grading")}
                  className="text-xs font-medium text-[#0B1B34] hover:underline"
                >
                  {isUz ? "Navbatni ochish →" : "Open grading queue →"}
                </button>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Announcements Feed */}
            <Card className="orbis-card lg:col-span-7">
              <CardHeader className="flex flex-row items-center justify-between border-b border-[#E2E8F0]">
                <div>
                  <CardTitle className="text-base">{isUz ? "E’lonlar lentasi" : "Class Announcements"}</CardTitle>
                  <CardDescription className="text-xs">
                    {isUz ? "Barcha o‘quvchilarning sinf sahifasida ko‘rinadi" : "Visible immediately to all enrolled students"}
                  </CardDescription>
                </div>
                <Button size="sm" onClick={() => setAnnOpen(true)} className="gap-1.5 rounded-lg bg-[#0B1B34] text-white">
                  <Plus className="size-3.5" />
                  <span>{isUz ? "Yangi e’lon" : "Post"}</span>
                </Button>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {announcements.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#64748B]">
                    {isUz
                      ? "Hali e’lon yo‘q. Imtihon sanasi yoki muhim ko‘rsatmalarni joylang."
                      : "No announcements yet. Post exam dates, study links, or reminders for your class."}
                  </p>
                ) : (
                  announcements.map((a) => (
                    <div
                      key={a.id}
                      className={cn(
                        "rounded-lg border p-4",
                        a.is_pinned ? "border-[#D4B982] bg-[#FAF8F3]" : "border-[#E2E8F0] bg-[#F7F8FA]",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {a.is_pinned && (
                              <Badge variant="outline" className="gap-1 border-[#D4B982] bg-white text-[10px] text-[#8F7448]">
                                <Pin className="size-2.5" />
                                {isUz ? "Qadalgan" : "Pinned"}
                              </Badge>
                            )}
                            <h4 className="text-sm font-semibold text-[#0A1220]">{a.title}</h4>
                          </div>
                          <p className="text-xs text-[#64748B]">
                            {new Date(a.created_at).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={async () => {
                              const r = await togglePinAnnouncementAction(classInfo.id, a.id, !a.is_pinned);
                              if (!r.ok) toast.error(r.error || "Failed");
                              else router.refresh();
                            }}
                            title={a.is_pinned ? "Unpin" : "Pin"}
                          >
                            <Pin className={cn("size-3.5", a.is_pinned ? "text-[#8F7448]" : "text-[#64748B]")} />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={async () => {
                              const r = await deleteAnnouncementAction(classInfo.id, a.id);
                              if (!r.ok) toast.error(r.error || "Failed");
                              else {
                                toast.success(isUz ? "E’lon o‘chirildi" : "Announcement removed");
                                router.refresh();
                              }
                            }}
                            title="Delete"
                          >
                            <Trash2 className="size-3.5 text-[#9B2226]" />
                          </Button>
                        </div>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#0A1220]">
                        {a.content}
                      </p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Needs Attention Smart Widget */}
            <Card className="orbis-card lg:col-span-5">
              <CardHeader className="border-b border-[#E2E8F0]">
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle className="size-4 text-[#92560E]" />
                  <span>{isUz ? "E’tibor talab o‘quvchilar" : "Needs Attention"}</span>
                </CardTitle>
                <CardDescription className="text-xs">
                  {isUz ? "Muddati o‘tgan vazifa yoki past ball olganlar" : "Overdue assignments or mock average below 60%"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {needsAttention.length === 0 ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <CheckCircle2 className="size-8 text-[#15623B]" />
                    <p className="mt-2 text-sm font-medium text-[#0A1220]">
                      {isUz ? "Hamma o‘quvchilar me’yorda!" : "All students are on track!"}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {isUz ? "Muddati o‘tgan vazifalar yo‘q." : "No overdue tasks or risk alerts right now."}
                    </p>
                  </div>
                ) : (
                  needsAttention.map(({ student, missedDeadlines, lowMock }) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#F0D9B5] bg-[#FDF6EA] p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0A1220]">
                          {student.fullName}
                        </p>
                        <p className="text-xs text-[#92560E]">
                          {missedDeadlines > 0 && `${missedDeadlines} overdue task(s)`}
                          {missedDeadlines > 0 && lowMock && " · "}
                          {lowMock && `Avg ${student.avgMockPct}%`}
                        </p>
                      </div>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => setParentTarget(student)}
                        className="shrink-0 border-[#CBD5E1] bg-white text-xs"
                      >
                        {isUz ? "Hisobot" : "Parent Note"}
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2: ASSIGNMENTS & MATRIX */}
        <TabsContent value="assignments" className="mt-5 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#0A1220]">
                {isUz ? "Sinf vazifalari" : "Assignments & Homework"}
              </h2>
              <p className="text-xs text-[#64748B]">
                {isUz ? "Mock test, mashq yoki insho topshirig‘ini yuboring" : "Dispatch Full Mocks, Targeted Drills, or Writing/Speaking tasks"}
              </p>
            </div>
            <Button onClick={() => setAssignOpen(true)} className="gap-1.5 rounded-lg bg-[#0B1B34] text-white">
              <Plus className="size-4" />
              <span>{isUz ? "Yangi vazifa" : "+ New Assignment"}</span>
            </Button>
          </div>

          {assignments.length === 0 ? (
            <Card className="orbis-card">
              <CardContent className="py-12 text-center text-sm text-[#64748B]">
                {isUz ? "Hali vazifa berilmagan." : "No assignments yet. Click '+ New Assignment' to create one."}
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {assignments.map((a) => {
                const pct =
                  a.totalStudents > 0 ? Math.round((a.completedCount / a.totalStudents) * 100) : 0;
                const expanded = expandedAssignId === a.id;
                const rows = matrixRows.filter((r) => r.assignmentId === a.id);
                return (
                  <Card key={a.id} className="orbis-card">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge className="bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                              {a.examType}
                            </Badge>
                            <Badge variant="outline" className="text-[10px] uppercase">
                              {a.assignmentKind}
                            </Badge>
                            {a.deadline && (
                              <Badge variant="outline" className="font-mono text-[10px] text-[#475569]">
                                Due {new Date(a.deadline).toLocaleDateString()}
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-base text-[#0A1220]">{a.title}</CardTitle>
                        </div>
                        <span className="orbis-mono text-sm font-semibold text-[#0B1B34]">
                          {a.avgScorePct !== null ? `${a.avgScorePct}% avg` : "—"}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-[#475569]">
                          <span>{isUz ? "Topshirish holati" : "Completion"}</span>
                          <span className="orbis-mono font-semibold text-[#0B1B34]">
                            {a.completedCount} / {a.totalStudents} ({pct}%)
                          </span>
                        </div>
                        <Progress value={pct} className="h-2" />
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedAssignId(expanded ? null : a.id)}
                        className="w-full justify-between rounded-lg border-[#CBD5E1]"
                      >
                        <span>{isUz ? "Topshiriqlarni ko‘rish" : "View Submissions"}</span>
                        {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                      </Button>

                      {expanded && (
                        <div className="space-y-1.5 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3 text-xs">
                          {rows.length === 0 ? (
                            <p className="text-[#64748B]">No students in class.</p>
                          ) : (
                            rows.map((r) => (
                              <div key={r.studentId} className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-[#E2E8F0]">
                                <span className="font-medium text-[#0A1220]">{r.studentName}</span>
                                <div className="flex items-center gap-2">
                                  <span className="orbis-mono text-[#475569]">
                                    {r.scorePercent !== null ? `${r.scorePercent}%` : "—"}
                                  </span>
                                  <Badge
                                    variant={
                                      r.status === "completed"
                                        ? "default"
                                        : r.status === "in_progress"
                                          ? "secondary"
                                          : "outline"
                                    }
                                    className="text-[10px] capitalize"
                                  >
                                    {r.status.replace("_", " ")}
                                  </Badge>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Matrix & Top 5 Missed */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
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

          <Card className="orbis-card">
            <CardHeader>
              <CardTitle className="text-base">Student Progress Matrix</CardTitle>
              <CardDescription>Completion status, exam-native scores, and average time per question.</CardDescription>
            </CardHeader>
            <CardContent>
              {visibleRows.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#64748B]">No assignment submissions yet.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Raw</TableHead>
                      <TableHead>Avg Time/Q</TableHead>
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
                        <TableCell className="orbis-mono">
                          {formatExamNativeScore(
                            examType,
                            row.correctCount,
                            row.totalCount,
                            row.scorePercent,
                          )}
                        </TableCell>
                        <TableCell className="orbis-mono">
                          {row.correctCount}/{row.totalCount}
                        </TableCell>
                        <TableCell className="orbis-mono">
                          {row.avgTimeSec !== null ? `${row.avgTimeSec}s` : "—"}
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

          {top5Missed.length > 0 && (
            <Card className="orbis-card">
              <CardHeader>
                <CardTitle className="text-base">Top 5 Most Missed Questions</CardTitle>
                <CardDescription>Project directly onto the classroom board.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {top5Missed.map((item, idx) => (
                  <div
                    key={item.question.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-background p-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-muted-foreground">#{idx + 1}</span>
                        <Badge variant="destructive" className="font-mono">
                          {item.missRate}% Missed ({item.missed}/{item.attempts})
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
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* TAB 3: ROSTER & PARENT REPORTS */}
        <TabsContent value="roster" className="mt-5">
          <Card className="orbis-card">
            <CardHeader className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] sm:flex-row sm:items-center">
              <div>
                <CardTitle className="text-base font-semibold text-[#0B1B34]">
                  {isUz ? `O‘quvchilar ro‘yxati (${roster.length})` : `Students Roster (${roster.length})`}
                </CardTitle>
                <CardDescription className="text-xs text-[#64748B]">
                  {usedSeats} / {maxSeats} {isUz ? "o‘rin band · Barcha o‘quvchilarda Pro faol" : "teacher seats used · Full Access active for enrolled students"}
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-56">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#64748B]" />
                  <Input
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    placeholder={isUz ? "Ism yoki ORB-ID..." : "Search name or ORB-ID..."}
                    className="h-9 rounded-lg border-[#CBD5E1] pl-8 text-xs"
                  />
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
                  <span>{isUz ? "O‘quvchi qo‘shish" : "Add Student"}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              {filteredRoster.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#64748B]">
                  {roster.length === 0
                    ? `No students enrolled yet. Share code ${joinCode} or click "Add Student".`
                    : "No students match your search."}
                </p>
              ) : (
                <>
                  {/* Mobile Cards (375px-safe) */}
                  <div className="space-y-3 md:hidden">
                    {filteredRoster.map((st) => (
                      <div key={st.id} className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Avatar className="size-9 border border-[#CBD5E1]">
                              {st.avatarUrl ? <AvatarImage src={st.avatarUrl} alt={st.fullName} /> : null}
                              <AvatarFallback className="bg-white text-xs font-semibold text-[#0B1B34]">
                                {st.fullName.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-semibold text-[#0A1220]">{st.fullName}</p>
                              <p className="orbis-mono text-[11px] text-[#64748B]">{st.publicId}</p>
                            </div>
                          </div>
                          <Badge className="bg-[#EDF7F1] text-[10px] text-[#15623B] border border-[#C3E4D1]">
                            Full Access
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-2 rounded-lg bg-white p-2.5 text-center text-xs border border-[#E2E8F0]">
                          <div>
                            <p className="text-[10px] text-[#64748B]">Mocks</p>
                            <p className="orbis-mono font-semibold text-[#0B1B34]">{st.mocksDone}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-[#64748B]">Latest</p>
                            <p className="orbis-mono font-semibold text-[#0B1B34]">{st.latestScore}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-[#64748B]">Last Active</p>
                            <p className="orbis-mono text-[11px] text-[#475569]">
                              {new Date(st.lastActiveAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button variant="outline" size="xs" asChild className="h-9 flex-1 border-[#CBD5E1] bg-white">
                            <Link href={`/teacher/classes/${classInfo.id}/student/${st.id}/report`}>
                              <Printer className="mr-1 size-3.5" />
                              Progress
                            </Link>
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => void handleCopyParentReport(st)}
                            className="h-9 flex-1 border-[#CBD5E1] bg-white"
                          >
                            <Copy className="mr-1 size-3.5" />
                            {isUz ? "Ota-onaga" : "Parent Report"}
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() => setRemoveTarget(st)}
                            className="h-9 text-[#9B2226]"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden w-full overflow-x-auto rounded-lg border border-[#E2E8F0] md:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F1F4F8]">
                          <TableHead className="whitespace-nowrap">Orbis ID</TableHead>
                          <TableHead>Student</TableHead>
                          <TableHead className="whitespace-nowrap">Plan</TableHead>
                          <TableHead className="whitespace-nowrap">Mocks</TableHead>
                          <TableHead className="whitespace-nowrap">Latest Score</TableHead>
                          <TableHead className="whitespace-nowrap">Last Active</TableHead>
                          <TableHead className="text-right whitespace-nowrap">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRoster.map((st) => (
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
                            <TableCell className="whitespace-nowrap">
                              <Badge className="border border-[#C3E4D1] bg-[#EDF7F1] text-[10px] text-[#15623B]">
                                Full Access Active
                              </Badge>
                            </TableCell>
                            <TableCell className="orbis-mono whitespace-nowrap">{st.mocksDone}</TableCell>
                            <TableCell className="orbis-mono font-medium whitespace-nowrap text-[#0B1B34]">
                              {st.latestScore}
                            </TableCell>
                            <TableCell className="orbis-mono text-xs whitespace-nowrap text-[#475569]">
                              {new Date(st.lastActiveAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <Button variant="outline" size="xs" asChild className="h-8 gap-1 rounded-md border-[#CBD5E1]">
                                  <Link href={`/teacher/classes/${classInfo.id}/student/${st.id}/report`}>
                                    <Printer className="size-3.5" />
                                    <span>Progress</span>
                                  </Link>
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  onClick={() => void handleCopyParentReport(st)}
                                  className="h-8 gap-1 rounded-md border-[#CBD5E1]"
                                >
                                  <Copy className="size-3.5" />
                                  <span>{isUz ? "Ota-onaga hisobot" : "Parent Report"}</span>
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="xs"
                                  onClick={() => setRemoveTarget(st)}
                                  className="h-8 gap-1 rounded-md text-[#9B2226] hover:bg-[#FDF0F0]"
                                >
                                  <Trash2 className="size-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: CLASS-SCOPED GRADING QUEUE */}
        <TabsContent value="grading" className="mt-5 space-y-4">
          {gradingItems.length === 0 ? (
            <Card className="orbis-card">
              <CardContent className="py-12 text-center text-sm text-[#64748B]">
                {isUz
                  ? "Bu sinf o‘quvchilaridan hali Writing yoki Speaking javoblari kelmagan."
                  : "No Writing or Speaking submissions from students in this class yet."}
              </CardContent>
            </Card>
          ) : (
            gradingItems.map((item) => {
              const cur = gradeInputs[item.id] ?? {
                score: String(item.teacherScore ?? item.aiScore ?? ""),
                feedback: item.teacherFeedback ?? "",
              };
              const isGraded = item.status === "teacher_graded";
              return (
                <Card key={item.id} className="orbis-card">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className="bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                            {item.examType} · {item.kind}
                          </Badge>
                          <Badge variant={isGraded ? "secondary" : "outline"} className="text-[10px]">
                            {isGraded ? (isUz ? "Ustoz baholagan" : "Teacher Graded") : isUz ? "Kutilmoqda" : "Needs Review"}
                          </Badge>
                          <span className="orbis-mono text-xs text-[#64748B]">
                            {item.studentName} ({item.studentPublicId})
                          </span>
                        </div>
                        <CardTitle className="mt-1.5 text-base text-[#0A1220]">{item.promptTitle}</CardTitle>
                      </div>
                      {item.aiScore !== null && (
                        <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] px-3 py-1.5 text-right">
                          <p className="text-[10px] text-[#64748B] uppercase">AI Preliminary</p>
                          <p className="orbis-mono text-sm font-semibold text-[#0B1B34]">
                            {item.aiScore} {item.aiCefr ? `(${item.aiCefr})` : ""}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="max-h-40 overflow-y-auto rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3 text-xs leading-relaxed text-[#0A1220]">
                      {item.excerpt}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="space-y-1 sm:col-span-3">
                        <Label className="text-xs">{isUz ? "Ustoz bali" : "Teacher Score"}</Label>
                        <Input
                          type="number"
                          step="0.5"
                          min={0}
                          max={75}
                          value={cur.score}
                          onChange={(e) =>
                            setGradeInputs((p) => ({
                              ...p,
                              [item.id]: { ...cur, score: e.target.value },
                            }))
                          }
                          className="orbis-mono h-9 rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-7">
                        <Label className="text-xs">{isUz ? "Izoh" : "Feedback Note"}</Label>
                        <Input
                          value={cur.feedback}
                          onChange={(e) =>
                            setGradeInputs((p) => ({
                              ...p,
                              [item.id]: { ...cur, feedback: e.target.value },
                            }))
                          }
                          placeholder={isUz ? "Kuchli tomonlar va tavsiyalar..." : "Strengths and priority fixes..."}
                          className="h-9 rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="flex items-end sm:col-span-2">
                        <Button
                          type="button"
                          disabled={gradingBusyId === item.id}
                          onClick={() => void handleGradeItem(item)}
                          className="h-9 w-full rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
                        >
                          {gradingBusyId === item.id ? "..." : isUz ? "Saqlash" : "Save"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        {/* TAB 5: CLASS LEADERBOARD */}
        <TabsContent value="leaderboard" className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "score", label: isUz ? "O‘rtacha Mock" : "Avg Mock Score" },
                  { id: "assignments", label: isUz ? "Vazifalar" : "Assignments Done" },
                  { id: "xp", label: isUz ? "Haftalik XP" : "Activity / XP" },
                ] as const
              ).map((opt) => (
                <Button
                  key={opt.id}
                  size="sm"
                  variant={lbSort === opt.id ? "default" : "outline"}
                  onClick={() => setLbSort(opt.id)}
                  className="rounded-lg"
                >
                  {opt.label}
                </Button>
              ))}
            </div>
            <Button size="sm" asChild className="gap-1.5 rounded-lg bg-[#0B1B34] text-white">
              <Link href="/teacher/live">
                <Radio className="size-4 text-[#D4B982]" />
                <span>{isUz ? "Live Battle boshlash" : "Start Class Live Battle"}</span>
              </Link>
            </Button>
          </div>

          <Card className="orbis-card">
            <CardContent className="space-y-2.5 pt-5">
              {sortedLeaderboard.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#64748B]">No students in class yet.</p>
              ) : (
                sortedLeaderboard.map((entry, idx) => {
                  const rank = idx + 1;
                  return (
                    <div
                      key={entry.student_id}
                      className={cn(
                        "flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5",
                        rank === 1
                          ? "border-[#D4B982] bg-[#FAF8F3]"
                          : rank === 2
                            ? "border-[#CBD5E1] bg-[#F8FAFC]"
                            : rank === 3
                              ? "border-[#DFC99B]/60 bg-[#FDFCF9]"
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
                          <p className="font-semibold text-[#0A1220]">{entry.full_name}</p>
                          <p className="orbis-mono text-[11px] text-[#64748B]">
                            {entry.public_id} · {entry.mocks_done} mock(s)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-5 text-xs">
                        <div className="text-right">
                          <p className="text-[10px] text-[#64748B] uppercase">Avg</p>
                          <p className="orbis-mono font-semibold text-[#0B1B34]">
                            {entry.avg_mock_pct > 0 ? `${entry.avg_mock_pct}%` : "—"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-[#64748B] uppercase">Tasks</p>
                          <p className="orbis-mono font-semibold text-[#0B1B34]">
                            {entry.assignments_done}/{entry.total_assignments}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-[#64748B] uppercase">XP</p>
                          <p className="orbis-mono font-semibold text-[#0B1B34]">{entry.xp}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 6: CLASS CHAT */}
        <TabsContent value="chat" className="mt-5">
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

      {/* Post Announcement Modal */}
      <Dialog open={annOpen} onOpenChange={setAnnOpen}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <form onSubmit={handleCreateAnnouncement} className="space-y-4">
            <DialogHeader>
              <DialogTitle className="text-[#0B1B34]">
                {isUz ? "Yangi sinf e’loni" : "Post Class Announcement"}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#475569]">
                {isUz ? "E’lon barcha o‘quvchilar lentasida ko‘rinadi." : "All enrolled students will see this in their classroom stream."}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="ann-title">{isUz ? "Sarlavha" : "Title"}</Label>
              <Input
                id="ann-title"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder={isUz ? "Shanba kungi Mock imtihon jadvali" : "Saturday Mock Exam Schedule"}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ann-body">{isUz ? "Matn" : "Message"}</Label>
              <Textarea
                id="ann-body"
                rows={4}
                required
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                placeholder={isUz ? "Muhim ko‘rsatmalar, havolalar..." : "Instructions, reminders, or exam links..."}
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-[#0B1B34]">
              <input
                type="checkbox"
                checked={annPinned}
                onChange={(e) => setAnnPinned(e.target.checked)}
                className="size-4 accent-[#0B1B34]"
              />
              <span>{isUz ? "Lentaning eng yuqorisiga qadash" : "Pin to top of stream"}</span>
            </label>
            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setAnnOpen(false)}>
                {isUz ? "Bekor qilish" : "Cancel"}
              </Button>
              <Button type="submit" disabled={annBusy} className="bg-[#0B1B34] text-white">
                {annBusy ? "..." : isUz ? "Joylashtirish" : "Publish"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* New Assignment Modal */}
      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent className="max-w-lg rounded-xl border-[#E2E8F0] bg-white">
          <form onSubmit={handleCreateAssignment} className="space-y-4">
            <DialogHeader>
              <DialogTitle className="text-[#0B1B34]">
                {isUz ? "Yangi vazifa berish" : "Create Classroom Assignment"}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#475569]">
                {isUz ? "To‘liq Mock, Mashq to‘plami yoki Writing/Speaking vazifasini tanlang." : "Assign a Full Mock, Practice Drill, or Writing/Speaking task."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Imtihon turi" : "Exam Track"}</Label>
                <Select
                  value={assignExam}
                  onValueChange={(v) => {
                    const next = v as "sat" | "ielts" | "multilevel";
                    setAssignExam(next);
                    if (next === "sat") {
                      setAssignMockId(resources.satMocks[0]?.id ?? "");
                      if (assignKind === "writing" || assignKind === "speaking") setAssignKind("mock");
                    } else {
                      setAssignMockId(resources.multiMocks.find((m) => m.examType === next)?.id ?? "");
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sat">Digital SAT</SelectItem>
                    <SelectItem value="ielts">IELTS Academic</SelectItem>
                    <SelectItem value="multilevel">Multilevel (CEFR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Vazifa turi" : "Task Type"}</Label>
                <Select
                  value={assignKind}
                  onValueChange={(v) => {
                    const k = v as "mock" | "practice" | "writing" | "speaking";
                    setAssignKind(k);
                    if (k === "writing") {
                      const first = resources.writingPrompts.find(
                        (p) => p.examType === (assignExam === "sat" ? "ielts" : assignExam),
                      );
                      setAssignPromptId(first?.id ?? "");
                    } else if (k === "speaking") {
                      const first = resources.speakingPrompts.find(
                        (p) => p.examType === (assignExam === "sat" ? "ielts" : assignExam),
                      );
                      setAssignPromptId(first?.id ?? "");
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mock">Full Mock Test</SelectItem>
                    <SelectItem value="practice">Targeted Practice</SelectItem>
                    {assignExam !== "sat" && <SelectItem value="writing">Writing Task</SelectItem>}
                    {assignExam !== "sat" && <SelectItem value="speaking">Speaking Task</SelectItem>}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {assignKind === "mock" && (
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Mock imtihonni tanlang" : "Select Mock Exam"}</Label>
                <Select value={assignMockId} onValueChange={setAssignMockId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose mock exam..." />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredMocksForAssign.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {(assignKind === "writing" || assignKind === "speaking") && (
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Mavzuni tanlang" : "Select Prompt"}</Label>
                <Select value={assignPromptId} onValueChange={setAssignPromptId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose prompt..." />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredPromptsForAssign.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {assignKind === "practice" && (
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Savollar soni" : "Number of Questions"}</Label>
                <Input
                  type="number"
                  min={5}
                  max={30}
                  value={assignCount}
                  onChange={(e) => setAssignCount(Number(e.target.value) || 10)}
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-xs">{isUz ? "Vazifa sarlavhasi" : "Assignment Title"}</Label>
              <Input
                required
                value={assignTitle}
                onChange={(e) => setAssignTitle(e.target.value)}
                placeholder={isUz ? "Masalan: Haftalik SAT Mock #3" : "e.g., Weekly SAT Mock #3"}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Muddat (ixtiyoriy)" : "Due Date"}</Label>
                <Input
                  type="date"
                  value={assignDeadline}
                  onChange={(e) => setAssignDeadline(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{isUz ? "Ko‘rsatma" : "Instructions"}</Label>
                <Input
                  value={assignInstructions}
                  onChange={(e) => setAssignInstructions(e.target.value)}
                  placeholder={isUz ? "Vaqtni nazorat qiling..." : "Complete in timed mode..."}
                />
              </div>
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setAssignOpen(false)}>
                {isUz ? "Bekor qilish" : "Cancel"}
              </Button>
              <Button type="submit" disabled={assignBusy} className="bg-[#0B1B34] text-white">
                {assignBusy ? "..." : isUz ? "Yuborish" : "Create Assignment"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Parent Report Modal */}
      <Dialog open={Boolean(parentTarget)} onOpenChange={(o) => !o && setParentTarget(null)}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#0B1B34]">
              <Award className="size-4 text-[#8F7448]" />
              <span>{isUz ? "Ota-onaga hisobot" : "Parent Progress Report"}</span>
            </DialogTitle>
            <DialogDescription className="text-xs">
              {parentTarget?.fullName} ({parentTarget?.publicId})
            </DialogDescription>
          </DialogHeader>
          {parentTarget && (
            <div className="space-y-4">
              <pre className="whitespace-pre-wrap rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4 font-sans text-xs leading-relaxed text-[#0A1220]">
                {buildParentSummaryText(parentTarget)}
              </pre>
              <div className="flex flex-wrap justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  className="gap-1.5 rounded-lg border-[#CBD5E1]"
                >
                  <a
                    href={`https://t.me/share/url?url=${encodeURIComponent("https://dovon-prep.vercel.app")}&text=${encodeURIComponent(
                      buildParentSummaryText(parentTarget),
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send className="size-3.5" />
                    <span>{isUz ? "Telegramda yuborish" : "Send via Telegram"}</span>
                  </a>
                </Button>
                <Button
                  type="button"
                  onClick={() => void handleCopyParentReport(parentTarget)}
                  className="gap-1.5 rounded-lg bg-[#0B1B34] text-white"
                >
                  <Copy className="size-3.5" />
                  <span>{isUz ? "Matnni nusxalash" : "Copy Report"}</span>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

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
                      <p className="font-semibold text-[#0A1220]">{lookupResult.student.full_name}</p>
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
