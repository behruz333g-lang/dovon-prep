"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, GraduationCap, ShieldCheck, Users, X } from "lucide-react";
import { toast } from "sonner";
import {
  rejectStudentSubscriptionRequestAction,
  rejectSubscriptionRequestAction,
  updateStudentSubscriptionAction,
  updateTeacherSubscriptionAction,
} from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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

export interface AdminTeacherRow {
  teacherId: string;
  fullName: string;
  username: string | null;
  planName: "trial" | "starter" | "pro" | "center" | "markaz";
  maxStudents: number;
  status: "active" | "expired" | "cancelled";
  expiresAt: string;
  usedSeats: number;
}

export interface AdminRequestRow {
  id: string;
  teacherId: string;
  teacherName: string;
  requestedPlan: "starter" | "pro" | "center" | "markaz";
  telegramUsername: string | null;
  phone: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
}

export interface AdminStudentRow {
  studentId: string;
  fullName: string;
  username: string | null;
  activeExam: string;
  planName: "free" | "student_pro" | "student_all_access";
  status: "active" | "expired" | "cancelled";
  expiresAt: string;
}

export interface AdminStudentRequestRow {
  id: string;
  studentId: string;
  studentName: string;
  requestedPlan: "student_pro" | "student_all_access";
  telegramUsername: string | null;
  phone: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
}

const PLAN_DEFAULT_SEATS: Record<string, number> = {
  trial: 10,
  starter: 10,
  pro: 15,
  center: 25,
  markaz: 50,
};

export function AdminClient({
  teachers,
  requests,
  students,
  studentRequests,
  totals,
}: {
  teachers: AdminTeacherRow[];
  requests: AdminRequestRow[];
  students: AdminStudentRow[];
  studentRequests: AdminStudentRequestRow[];
  totals: { students: number; teachers: number; classes: number; mockAttempts: number };
}) {
  const router = useRouter();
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

      <Tabs defaultValue={pendingB2c > 0 && pendingB2b === 0 ? "student_pro" : "teachers"}>
        <TabsList>
          <TabsTrigger value="teachers" className="gap-1.5">
            <Users className="size-4" />
            <span>Teacher B2B ({requests.length})</span>
          </TabsTrigger>
          <TabsTrigger value="student_pro" className="gap-1.5">
            <GraduationCap className="size-4" />
            <span>Student Pro Requests ({studentRequests.length})</span>
          </TabsTrigger>
        </TabsList>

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
                                <SelectItem value="center">center</SelectItem>
                                <SelectItem value="markaz">markaz</SelectItem>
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
              <CardTitle className="text-lg">Student Pro Activation Requests</CardTitle>
              <CardDescription>Approve 30-day Student Pro or All-Access Pass plans</CardDescription>
            </CardHeader>
            <CardContent>
              {studentRequests.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No Student Pro requests yet.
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
                            {req.requestedPlan === "student_all_access"
                              ? "All-Access (119k)"
                              : "Student Pro (79k)"}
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
              <CardDescription>Manually toggle Student Pro or All-Access Pass status</CardDescription>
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
                                <SelectItem value="student_pro">student_pro</SelectItem>
                                <SelectItem value="student_all_access">student_all_access</SelectItem>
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
                              value={row.expiresAt.slice(0, 10)}
                              onChange={(e) =>
                                setStudentEdits((prev) => ({
                                  ...prev,
                                  [s.studentId]: {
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
    </div>
  );
}
