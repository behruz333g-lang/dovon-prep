"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, GraduationCap, Search, ShieldAlert, ShieldCheck, UserCheck, Users, X } from "lucide-react";
import { toast } from "sonner";
import {
  adminManageAccountAction,
  adminManageClassMembershipAction,
  grantStudentPlanAction,
  rejectStudentSubscriptionRequestAction,
  rejectSubscriptionRequestAction,
  updateStudentSubscriptionAction,
  updateTeacherSubscriptionAction,
} from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
import { TEACHER_PLANS } from "@/lib/billing/plans";

export interface AdminAccountRow {
  id: string;
  publicId: string;
  fullName: string;
  username: string | null;
  email: string | null;
  role: "student" | "teacher" | "admin";
  isSuspended: boolean;
  activeExam: string;
  enrolledClassIds: string[];
  hasB2cPro: boolean;
  hasB2bPro: boolean;
  planLabel: string;
}

export interface AdminClassOption {
  id: string;
  name: string;
  examType: string;
  teacherName: string;
  isActive: boolean;
}

export interface AdminTeacherRow {
  teacherId: string;
  publicId?: string;
  fullName: string;
  username: string | null;
  planName: "trial" | "starter" | "pro" | "academy";
  maxStudents: number;
  status: "active" | "expired" | "cancelled";
  expiresAt: string;
  usedSeats: number;
}

export interface AdminRequestRow {
  id: string;
  teacherId: string;
  teacherName: string;
  requestedPlan: "starter" | "pro" | "academy";
  telegramUsername: string | null;
  phone: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
}

export interface AdminStudentRow {
  studentId: string;
  publicId?: string;
  fullName: string;
  username: string | null;
  activeExam: string;
  planName: "free" | "pro" | "max";
  status: "active" | "expired" | "cancelled";
  /** null = no end date */
  expiresAt: string | null;
}

export interface AdminStudentRequestRow {
  id: string;
  studentId: string;
  studentName: string;
  requestedPlan: "pro" | "max";
  telegramUsername: string | null;
  phone: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
}

const PLAN_DEFAULT_SEATS: Record<string, number> = {
  trial: 10,
  starter: TEACHER_PLANS.starter.seats,
  pro: TEACHER_PLANS.pro.seats,
  academy: TEACHER_PLANS.academy.seats,
};

type GrantPlan = "free" | "pro" | "max" | "teacher_pro";
type GrantDuration = "7d" | "30d" | "1y" | "lifetime";

const GRANT_LABELS: Record<Exclude<GrantPlan, "free">, string> = {
  pro: "Pro",
  max: "Max",
  teacher_pro: `Teacher ${TEACHER_PLANS.pro.seats}-Seat Classroom`,
};

const GRANT_DURATIONS: { value: GrantDuration; label: string }[] = [
  { value: "7d", label: "7 Days" },
  { value: "30d", label: "30 Days" },
  { value: "1y", label: "1 Year" },
  { value: "lifetime", label: "Lifetime" },
];

function GrantPlanButton({
  role,
  disabled,
  onGrant,
}: {
  role: "student" | "teacher";
  disabled: boolean;
  onGrant: (plan: GrantPlan, duration: GrantDuration) => void;
}) {
  const [open, setOpen] = React.useState(false);
  function grant(plan: GrantPlan, duration: GrantDuration) {
    setOpen(false);
    onGrant(plan, duration);
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button type="button" size="xs" disabled={disabled}>
          Grant Plan
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 space-y-3 p-3">
        {(role === "teacher"
          ? (["teacher_pro"] as const)
          : (["pro", "max", "teacher_pro"] as const)
        ).map((plan) => (
          <div key={plan} className="space-y-1.5">
            <p className="text-xs font-semibold">{GRANT_LABELS[plan]}</p>
            {role === "student" && plan === "teacher_pro" && (
              <p className="text-xs text-muted-foreground">Changes this account to a teacher account.</p>
            )}
            <div className="grid grid-cols-4 gap-1">
              {GRANT_DURATIONS.map((d) => (
                <Button
                  key={d.value}
                  type="button"
                  size="xs"
                  variant="outline"
                  className="px-1"
                  onClick={() => grant(plan, d.value)}
                >
                  {d.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
        <Button
          type="button"
          size="xs"
          variant="ghost"
          className="w-full text-destructive"
          onClick={() => grant("free", "lifetime")}
        >
          {role === "teacher" ? "End plan now" : "Set to Free"}
        </Button>
      </PopoverContent>
    </Popover>
  );
}

type AccountFilter = "all" | "student" | "teacher" | "admin" | "pro" | "b2b" | "suspended";

export function AdminClient({
  currentAdminId,
  accounts,
  allClasses,
  teachers,
  requests,
  students,
  studentRequests,
  totals,
}: {
  currentAdminId: string;
  accounts: AdminAccountRow[];
  allClasses: AdminClassOption[];
  teachers: AdminTeacherRow[];
  requests: AdminRequestRow[];
  students: AdminStudentRow[];
  studentRequests: AdminStudentRequestRow[];
  totals: { students: number; teachers: number; classes: number; mockAttempts: number };
}) {
  const router = useRouter();
  const [accountQuery, setAccountQuery] = React.useState("");
  const [accountFilter, setAccountFilter] = React.useState<AccountFilter>("all");
  const [classDrawerAccount, setClassDrawerAccount] = React.useState<AdminAccountRow | null>(null);
  const [selectedClassToAdd, setSelectedClassToAdd] = React.useState<string>("");
  const [busyAccountAction, setBusyAccountAction] = React.useState(false);

  const filteredAccounts = React.useMemo(() => {
    const q = accountQuery.trim().toLowerCase();
    return accounts.filter((a) => {
      if (accountFilter === "student" && a.role !== "student") return false;
      if (accountFilter === "teacher" && a.role !== "teacher") return false;
      if (accountFilter === "admin" && a.role !== "admin") return false;
      if (accountFilter === "pro" && !a.hasB2cPro) return false;
      if (accountFilter === "b2b" && !a.hasB2bPro) return false;
      if (accountFilter === "suspended" && !a.isSuspended) return false;
      if (!q) return true;
      return (
        a.publicId.toLowerCase().includes(q) ||
        (a.email ?? "").toLowerCase().includes(q) ||
        a.fullName.toLowerCase().includes(q) ||
        (a.username ?? "").toLowerCase().includes(q)
      );
    });
  }, [accounts, accountQuery, accountFilter]);

  async function handleAccountRole(userId: string, role: "student" | "teacher" | "admin") {
    setBusyAccountAction(true);
    try {
      const res = await adminManageAccountAction({ targetUserId: userId, action: "set_role", role });
      if (!res.ok) {
        toast.error(res.error ?? "Role update failed");
        return;
      }
      toast.success(`Role updated to ${role}`);
      router.refresh();
    } finally {
      setBusyAccountAction(false);
    }
  }

  async function handleToggleSuspend(acc: AdminAccountRow) {
    setBusyAccountAction(true);
    try {
      const res = await adminManageAccountAction({
        targetUserId: acc.id,
        action: "set_suspended",
        isSuspended: !acc.isSuspended,
      });
      if (!res.ok) {
        toast.error(res.error ?? "Update failed");
        return;
      }
      toast.success(acc.isSuspended ? "Account restored" : "Account suspended");
      router.refresh();
    } finally {
      setBusyAccountAction(false);
    }
  }

  async function handleGrantPlan(acc: AdminAccountRow, plan: GrantPlan, duration: GrantDuration) {
    setBusyAccountAction(true);
    try {
      const res = await grantStudentPlanAction({ studentId: acc.id, plan, duration });
      if (!res.ok) {
        toast.error(res.error ?? "Could not grant the plan");
        return;
      }
      if (plan === "free") {
        toast.success(
          res.hasPaidSubscription
            ? `Grant removed. ${acc.fullName} still has a paid subscription, which must be cancelled in the payment provider's dashboard.`
            : acc.role === "teacher"
              ? `${acc.fullName}'s plan has ended`
              : `${acc.fullName} is now on Free`,
        );
      } else {
        const label = GRANT_DURATIONS.find((d) => d.value === duration)?.label;
        toast.success(`Granted ${GRANT_LABELS[plan]} (${label}) to ${acc.fullName}`);
      }
      router.refresh();
    } finally {
      setBusyAccountAction(false);
    }
  }

  async function handleAdminClassAction(action: "add" | "remove", classId: string, studentId: string) {
    setBusyAccountAction(true);
    try {
      const res = await adminManageClassMembershipAction({ action, classId, studentId });
      if (!res.ok) {
        toast.error(res.error ?? "Class update failed");
        return;
      }
      toast.success(action === "add" ? "Added to class" : "Removed from class");
      setClassDrawerAccount((prev) => {
        if (!prev || prev.id !== studentId) return prev;
        const nextIds =
          action === "add"
            ? Array.from(new Set([...prev.enrolledClassIds, classId]))
            : prev.enrolledClassIds.filter((x) => x !== classId);
        return { ...prev, enrolledClassIds: nextIds };
      });
      router.refresh();
    } finally {
      setBusyAccountAction(false);
    }
  }
  const [edits, setEdits] = React.useState<Record<string, AdminTeacherRow>>(() =>
    Object.fromEntries(teachers.map((t) => [t.teacherId, t])),
  );
  const [studentEdits, setStudentEdits] = React.useState<Record<string, AdminStudentRow>>(() =>
    Object.fromEntries(students.map((s) => [s.studentId, s])),
  );
  const [savingId, setSavingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setEdits(Object.fromEntries(teachers.map((t) => [t.teacherId, t])));
  }, [teachers]);

  React.useEffect(() => {
    setStudentEdits(Object.fromEntries(students.map((s) => [s.studentId, s])));
  }, [students]);

  async function handleSaveTeacher(teacherId: string, requestId?: string) {
    const row = edits[teacherId];
    if (!row) return;
    setSavingId(teacherId);
    try {
      const res = await updateTeacherSubscriptionAction({
        teacherId,
        planName: row.planName,
        maxStudents: row.maxStudents,
        status: row.status,
        expiresAt: row.expiresAt,
        requestId,
      });
      if (!res.ok) {
        toast.error(res.error || "Update failed");
        return;
      }
      toast.success("Subscription updated!");
      router.refresh();
    } finally {
      setSavingId(null);
    }
  }

  async function handleApproveRequest(req: AdminRequestRow) {
    const seats = PLAN_DEFAULT_SEATS[req.requestedPlan] ?? 15;
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const res = await updateTeacherSubscriptionAction({
      teacherId: req.teacherId,
      planName: req.requestedPlan,
      maxStudents: seats,
      status: "active",
      expiresAt: expires,
      requestId: req.id,
    });
    if (!res.ok) {
      toast.error(res.error || "Approval failed");
      return;
    }
    toast.success(`Approved ${req.requestedPlan} plan for ${req.teacherName}`);
    router.refresh();
  }

  async function handleReject(reqId: string) {
    const res = await rejectSubscriptionRequestAction(reqId);
    if (!res.ok) {
      toast.error(res.error || "Reject failed");
      return;
    }
    toast.success("Request rejected");
    router.refresh();
  }

  async function handleSaveStudent(studentId: string, requestId?: string) {
    const row = studentEdits[studentId];
    if (!row) return;
    setSavingId(studentId);
    try {
      const res = await updateStudentSubscriptionAction({
        studentId,
        planName: row.planName,
        status: row.status,
        expiresAt: row.expiresAt,
        requestId,
      });
      if (!res.ok) {
        toast.error(res.error || "Student update failed");
        return;
      }
      toast.success("Student subscription updated!");
      router.refresh();
    } finally {
      setSavingId(null);
    }
  }

  async function handleApproveStudentRequest(req: AdminStudentRequestRow) {
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const res = await updateStudentSubscriptionAction({
      studentId: req.studentId,
      planName: req.requestedPlan,
      status: "active",
      expiresAt: expires,
      requestId: req.id,
    });
    if (!res.ok) {
      toast.error(res.error || "Approval failed");
      return;
    }
    toast.success(`Approved ${req.requestedPlan.replaceAll("_", " ")} for ${req.studentName}`);
    router.refresh();
  }

  async function handleRejectStudent(reqId: string) {
    const res = await rejectStudentSubscriptionRequestAction(reqId);
    if (!res.ok) {
      toast.error(res.error || "Reject failed");
      return;
    }
    toast.success("Student request rejected");
    router.refresh();
  }

  const pendingB2b = requests.filter((r) => r.status === "pending").length;
  const pendingB2c = studentRequests.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <ShieldCheck className="size-7 text-primary" />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Super Admin Panel</h1>
          <p className="text-muted-foreground">
            Approve B2B Teacher &amp; B2C Student Pro activation requests and manage limits.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Students</CardDescription>
            <CardTitle className="font-mono text-2xl">{totals.students}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Teachers</CardDescription>
            <CardTitle className="font-mono text-2xl">{totals.teachers}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Active Classes</CardDescription>
            <CardTitle className="font-mono text-2xl">{totals.classes}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Digital Test Attempts</CardDescription>
            <CardTitle className="font-mono text-2xl">{totals.mockAttempts}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue={pendingB2c > 0 && pendingB2b === 0 ? "student_pro" : pendingB2b > 0 ? "teachers" : "accounts"}>
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="accounts" className="gap-1.5">
            <ShieldCheck className="size-4" />
            <span>All Accounts ({accounts.length})</span>
          </TabsTrigger>
          <TabsTrigger value="teachers" className="gap-1.5">
            <Users className="size-4" />
            <span>Teacher B2B ({requests.length})</span>
          </TabsTrigger>
          <TabsTrigger value="student_pro" className="gap-1.5">
            <GraduationCap className="size-4" />
            <span>Student Plan Requests ({studentRequests.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-6 space-y-5">
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-lg">Accounts Directory &amp; Access Control</CardTitle>
                  <CardDescription>
                    Search by Orbis ID (ORB-XXXXX), email, or full name. Manage roles, B2C Pro, B2B classes, and suspensions.
                  </CardDescription>
                </div>
                <div className="relative w-full sm:w-80">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={accountQuery}
                    onChange={(e) => setAccountQuery(e.target.value)}
                    placeholder="Search ORB-10001, email, name..."
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { k: "all", label: "All" },
                    { k: "student", label: "Students" },
                    { k: "teacher", label: "Teachers" },
                    { k: "admin", label: "Admins" },
                    { k: "pro", label: "Pro" },
                    { k: "b2b", label: "B2B" },
                    { k: "suspended", label: "Suspended" },
                  ] as { k: AccountFilter; label: string }[]
                ).map((f) => (
                  <Button
                    key={f.k}
                    type="button"
                    size="xs"
                    variant={accountFilter === f.k ? "default" : "outline"}
                    onClick={() => setAccountFilter(f.k)}
                  >
                    {f.label}
                  </Button>
                ))}
              </div>
            </CardHeader>

            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Orbis ID</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Classes</TableHead>
                    <TableHead>Access</TableHead>
                    <TableHead className="text-right">Controls</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAccounts.map((acc) => {
                    const isSelf = acc.id === currentAdminId;
                    return (
                      <TableRow key={acc.id}>
                        <TableCell className="orbis-mono font-semibold whitespace-nowrap text-[#0B1B34]">
                          {acc.publicId}
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{acc.fullName}</p>
                          <p className="text-xs text-muted-foreground">
                            {acc.email ?? "—"} {acc.username ? `· @${acc.username}` : ""}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Select
                            disabled={isSelf || busyAccountAction}
                            value={acc.role}
                            onValueChange={(val) =>
                              void handleAccountRole(acc.id, val as "student" | "teacher" | "admin")
                            }
                          >
                            <SelectTrigger className="w-28">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="student">student</SelectItem>
                              <SelectItem value="teacher">teacher</SelectItem>
                              <SelectItem value="admin">admin</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          {acc.role === "student" ? (
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              onClick={() => {
                                setClassDrawerAccount(acc);
                                setSelectedClassToAdd("");
                              }}
                            >
                              {acc.enrolledClassIds.length} · Manage
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant="outline" className="font-mono text-[11px]">
                              {acc.planLabel}
                            </Badge>
                            {acc.isSuspended && <Badge variant="destructive">Suspended</Badge>}
                          </div>
                        </TableCell>
                        <TableCell className="text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {acc.role !== "admin" && (
                              <GrantPlanButton
                                role={acc.role}
                                disabled={busyAccountAction}
                                onGrant={(plan, duration) => void handleGrantPlan(acc, plan, duration)}
                              />
                            )}
                            <Button
                              type="button"
                              size="xs"
                              variant={acc.isSuspended ? "secondary" : "ghost"}
                              disabled={isSelf || busyAccountAction}
                              onClick={() => void handleToggleSuspend(acc)}
                              className={!acc.isSuspended ? "text-destructive" : undefined}
                            >
                              {acc.isSuspended ? (
                                <>
                                  <UserCheck className="mr-1 size-3.5" /> Restore
                                </>
                              ) : (
                                <>
                                  <ShieldAlert className="mr-1 size-3.5" /> Suspend
                                </>
                              )}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teachers" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Teacher Activation Requests</CardTitle>
              <CardDescription>Pending and processed B2B tutor upgrade requests</CardDescription>
            </CardHeader>
            <CardContent>
              {requests.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No B2B activation requests yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-medium">{req.teacherName}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {req.requestedPlan}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          <p>{req.telegramUsername}</p>
                          <p className="text-muted-foreground">{req.phone}</p>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-xs text-muted-foreground">
                          {req.notes || "—"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              req.status === "approved"
                                ? "secondary"
                                : req.status === "rejected"
                                  ? "destructive"
                                  : "outline"
                            }
                            className="capitalize"
                          >
                            {req.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {req.status === "pending" && (
                            <div className="inline-flex items-center gap-1">
                              <Button
                                size="xs"
                                onClick={() => void handleApproveRequest(req)}
                                className="gap-1"
                              >
                                <Check className="size-3.5" />
                                <span>Approve 30d</span>
                              </Button>
                              <Button
                                size="xs"
                                variant="ghost"
                                onClick={() => void handleReject(req.id)}
                              >
                                <X className="size-3.5 text-destructive" />
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Teachers &amp; Subscriptions</CardTitle>
              <CardDescription>Manually adjust plan, seat limit, status, or expiry date</CardDescription>
            </CardHeader>
            <CardContent>
              {teachers.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No teachers yet.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher</TableHead>
                      <TableHead>Seats Used</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Max Seats</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Expires At</TableHead>
                      <TableHead className="text-right">Save</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teachers.map((t) => {
                      const row = edits[t.teacherId] ?? t;
                      return (
                        <TableRow key={t.teacherId}>
                          <TableCell>
                            <p className="font-medium">{t.fullName}</p>
                            <p className="text-xs text-muted-foreground">@{t.username}</p>
                          </TableCell>
                          <TableCell className="font-mono">{t.usedSeats}</TableCell>
                          <TableCell>
                            <Select
                              value={row.planName}
                              onValueChange={(val) =>
                                setEdits((prev) => ({
                                  ...prev,
                                  [t.teacherId]: {
                                    ...row,
                                    planName: val as AdminTeacherRow["planName"],
                                    maxStudents: PLAN_DEFAULT_SEATS[val] ?? row.maxStudents,
                                  },
                                }))
                              }
                            >
                              <SelectTrigger className="w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="trial">trial</SelectItem>
                                <SelectItem value="starter">starter</SelectItem>
                                <SelectItem value="pro">pro</SelectItem>
                                <SelectItem value="academy">academy</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min={1}
                              className="w-20 font-mono"
                              value={row.maxStudents}
                              onChange={(e) =>
                                setEdits((prev) => ({
                                  ...prev,
                                  [t.teacherId]: {
                                    ...row,
                                    maxStudents: Number(e.target.value) || 10,
                                  },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Select
                              value={row.status}
                              onValueChange={(val) =>
                                setEdits((prev) => ({
                                  ...prev,
                                  [t.teacherId]: {
                                    ...row,
                                    status: val as AdminTeacherRow["status"],
                                  },
                                }))
                              }
                            >
                              <SelectTrigger className="w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">active</SelectItem>
                                <SelectItem value="expired">expired</SelectItem>
                                <SelectItem value="cancelled">cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="date"
                              className="w-40"
                              value={row.expiresAt.slice(0, 10)}
                              onChange={(e) =>
                                setEdits((prev) => ({
                                  ...prev,
                                  [t.teacherId]: {
                                    ...row,
                                    expiresAt: e.target.value
                                      ? new Date(`${e.target.value}T23:59:59Z`).toISOString()
                                      : row.expiresAt,
                                  },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="xs"
                              disabled={savingId === t.teacherId}
                              onClick={() => void handleSaveTeacher(t.teacherId)}
                            >
                              {savingId === t.teacherId ? "Saving…" : "Save"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="student_pro" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Student Plan Requests</CardTitle>
              <CardDescription>Approve a 30-day Pro or Max plan</CardDescription>
            </CardHeader>
            <CardContent>
              {studentRequests.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No student plan requests yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentRequests.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-medium">{req.studentName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {req.requestedPlan === "max" ? "Max ($35)" : "Pro ($17)"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          <p>{req.telegramUsername}</p>
                          <p className="text-muted-foreground">{req.phone}</p>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-xs text-muted-foreground">
                          {req.notes || "—"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              req.status === "approved"
                                ? "secondary"
                                : req.status === "rejected"
                                  ? "destructive"
                                  : "outline"
                            }
                            className="capitalize"
                          >
                            {req.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {req.status === "pending" && (
                            <div className="inline-flex items-center gap-1">
                              <Button
                                size="xs"
                                onClick={() => void handleApproveStudentRequest(req)}
                                className="gap-1"
                              >
                                <Check className="size-3.5" />
                                <span>Approve 30d</span>
                              </Button>
                              <Button
                                size="xs"
                                variant="ghost"
                                onClick={() => void handleRejectStudent(req.id)}
                              >
                                <X className="size-3.5 text-destructive" />
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Students &amp; B2C Subscriptions</CardTitle>
              <CardDescription>Adjust a granted plan. Leave the date empty for no end date.</CardDescription>
            </CardHeader>
            <CardContent>
              {students.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No students yet.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Exam</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Expires At</TableHead>
                      <TableHead className="text-right">Save</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((s) => {
                      const row = studentEdits[s.studentId] ?? s;
                      return (
                        <TableRow key={s.studentId}>
                          <TableCell>
                            <p className="font-medium">{s.fullName}</p>
                            <p className="text-xs text-muted-foreground">@{s.username}</p>
                          </TableCell>
                          <TableCell className="uppercase text-xs">{s.activeExam}</TableCell>
                          <TableCell>
                            <Select
                              value={row.planName}
                              onValueChange={(val) =>
                                setStudentEdits((prev) => ({
                                  ...prev,
                                  [s.studentId]: {
                                    ...row,
                                    planName: val as AdminStudentRow["planName"],
                                  },
                                }))
                              }
                            >
                              <SelectTrigger className="w-40">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="free">free</SelectItem>
                                <SelectItem value="pro">pro</SelectItem>
                                <SelectItem value="max">max</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={row.status}
                              onValueChange={(val) =>
                                setStudentEdits((prev) => ({
                                  ...prev,
                                  [s.studentId]: {
                                    ...row,
                                    status: val as AdminStudentRow["status"],
                                  },
                                }))
                              }
                            >
                              <SelectTrigger className="w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="active">active</SelectItem>
                                <SelectItem value="expired">expired</SelectItem>
                                <SelectItem value="cancelled">cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="date"
                              className="w-40"
                              value={row.expiresAt?.slice(0, 10) ?? ""}
                              onChange={(e) =>
                                setStudentEdits((prev) => ({
                                  ...prev,
                                  [s.studentId]: {
                                    ...row,
                                    expiresAt: e.target.value
                                      ? new Date(`${e.target.value}T23:59:59Z`).toISOString()
                                      : null,
                                  },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="xs"
                              disabled={savingId === s.studentId}
                              onClick={() => void handleSaveStudent(s.studentId)}
                            >
                              {savingId === s.studentId ? "Saving…" : "Save"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Admin Quick Class Assign/Remove Modal */}
      <Dialog open={Boolean(classDrawerAccount)} onOpenChange={(o) => !o && setClassDrawerAccount(null)}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">
              Manage Classes · {classDrawerAccount?.fullName} ({classDrawerAccount?.publicId})
            </DialogTitle>
            <DialogDescription className="text-xs text-[#475569]">
              Enroll or remove this student from any active class. Changes sync B2B Pro access immediately.
            </DialogDescription>
          </DialogHeader>

          {classDrawerAccount && (
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  Current Enrollments
                </p>
                {classDrawerAccount.enrolledClassIds.length === 0 ? (
                  <p className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3 text-xs text-[#64748B]">
                    Not enrolled in any classes.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {classDrawerAccount.enrolledClassIds.map((cid) => {
                      const cls = allClasses.find((c) => c.id === cid);
                      return (
                        <div
                          key={cid}
                          className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] px-3 py-2 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-[#0B1B34]">{cls?.name ?? cid}</p>
                            <p className="text-[#64748B]">
                              {cls?.examType?.toUpperCase()} · {cls?.teacherName}
                            </p>
                          </div>
                          <Button
                            type="button"
                            size="xs"
                            variant="ghost"
                            disabled={busyAccountAction}
                            onClick={() => void handleAdminClassAction("remove", cid, classDrawerAccount.id)}
                            className="text-[#9B2226] hover:bg-[#FDF0F0]"
                          >
                            Remove
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
                <p className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  Add to Active Class
                </p>
                <div className="flex gap-2">
                  <Select value={selectedClassToAdd} onValueChange={setSelectedClassToAdd}>
                    <SelectTrigger className="flex-1 rounded-lg border-[#CBD5E1]">
                      <SelectValue placeholder="Select a class..." />
                    </SelectTrigger>
                    <SelectContent>
                      {allClasses
                        .filter(
                          (c) =>
                            c.isActive && !classDrawerAccount.enrolledClassIds.includes(c.id),
                        )
                        .map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name} ({c.examType.toUpperCase()} · {c.teacherName})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <Button
                    type="button"
                    disabled={!selectedClassToAdd || busyAccountAction}
                    onClick={() =>
                      selectedClassToAdd &&
                      void handleAdminClassAction("add", selectedClassToAdd, classDrawerAccount.id)
                    }
                    className="rounded-lg bg-[#0B1B34] text-white"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
