"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  KeyRound,
  Link2,
  PlusCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { joinClassByCodeAction } from "@/app/classes/actions";
import { createClassAction } from "@/app/teacher/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ClassExamTrack = "sat" | "ielts" | "all";

const TRACK_OPTIONS: {
  id: ClassExamTrack;
  title: string;
  sub: string;
}[] = [
  {
    id: "sat",
    title: "Digital SAT",
    sub: "Adaptive R&W + Math",
  },
  {
    id: "ielts",
    title: "IELTS Academic",
    sub: "L / R / W / S Band 9",
  },
  {
    id: "all",
    title: "SAT & IELTS",
    sub: "Combined cohort track",
  },
];

export function OpenClassButton({
  variant = "primary",
  size = "default",
  label,
  className,
  onCreated,
}: {
  variant?: "primary" | "compact" | "outline";
  size?: "sm" | "default" | "lg";
  label?: string;
  className?: string;
  onCreated?: (cls: { id: string; name: string; joinCode: string }) => void;
}) {
  const router = useRouter();

  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [examType, setExamType] = React.useState<ClassExamTrack>("sat");
  const [description, setDescription] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [created, setCreated] = React.useState<{
    id: string;
    name: string;
    joinCode: string;
    examType: ClassExamTrack;
  } | null>(null);
  const [copiedType, setCopiedType] = React.useState<"code" | "link" | null>(null);

  function resetAndClose(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setCreated(null);
        setName("");
        setDescription("");
        setExamType("sat");
        setCopiedType(null);
      }, 150);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await createClassAction({
        name: name.trim(),
        description: description.trim(),
        examType,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      const result = {
        id: res.id,
        name: name.trim(),
        joinCode: res.joinCode,
        examType,
      };
      setCreated(result);
      toast.success("Classroom created!");
      onCreated?.({ id: res.id, name: result.name, joinCode: res.joinCode });
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  function getInviteUrl(code: string) {
    if (typeof window === "undefined") return `/classroom?code=${code}`;
    return `${window.location.origin}/classroom?code=${code}`;
  }

  function getTelegramShareUrl(clsName: string, code: string) {
    const inviteUrl = getInviteUrl(code);
    const text = `Join my "${clsName}" classroom on Orbis!\n\nClass Code: ${code}\nDirect Invite: ${inviteUrl}`;
    return `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(text)}`;
  }

  async function copyValue(value: string, type: "code" | "link") {
    await navigator.clipboard.writeText(value);
    setCopiedType(type);
    toast.success(type === "code" ? "Invite code copied" : "Invite link copied");
    setTimeout(() => setCopiedType(null), 2000);
  }

  const defaultLabel = "Open a Class";

  return (
    <>
      <Button
        type="button"
        size={size}
        onClick={() => setOpen(true)}
        className={cn(
          "min-h-[40px] gap-2 rounded-lg font-medium transition-all duration-150",
          variant === "primary" &&
            "border border-[#1E3A5F] bg-gradient-to-b from-[#13294B] to-[#0B1B34] text-white shadow-[0_2px_6px_rgba(11,27,52,0.18)] hover:-translate-y-0.5 hover:from-[#183460] hover:to-[#0F2444]",
          variant === "compact" &&
            "w-full justify-start border border-[#1E3A5F] bg-[#0B1B34] text-white hover:bg-[#13294B]",
          variant === "outline" &&
            "border border-[#0B1B34] bg-white text-[#0B1B34] hover:bg-[#F7F8FA]",
          size === "lg" && "min-h-[44px] px-5 text-sm",
          className,
        )}
      >
        {variant === "compact" ? (
          <PlusCircle className="size-4 shrink-0 text-[#D4B982]" />
        ) : (
          <GraduationCap className="size-4 shrink-0 text-[#D4B982]" />
        )}
        <span className="truncate">{label ?? defaultLabel}</span>
      </Button>

      <Dialog open={open} onOpenChange={resetAndClose}>
        <DialogContent className="max-w-lg rounded-xl border-[#E2E8F0] bg-white p-0 overflow-hidden">
          {!created ? (
            <form onSubmit={handleCreate}>
              <div className="border-b border-[#E2E8F0] bg-[#0B1B34] px-6 py-5 text-white">
                <DialogHeader className="text-left">
                  <div className="mb-1 inline-flex w-fit items-center gap-1.5 rounded-md border border-[#8F7448]/50 bg-[#13294B] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#E5CFA3] uppercase">
                    <Sparkles className="size-3" />
                    <span>Orbis Classroom</span>
                  </div>
                  <DialogTitle className="text-xl font-semibold text-white">
                    Open a New Classroom
                  </DialogTitle>
                  <DialogDescription className="text-xs text-[#CBD5E1]">
                    Generate an instant 6-character invite code and unlock homework, grading, and Full Pro access for enrolled students.
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="space-y-5 p-6">
                <div className="space-y-1.5">
                  <Label htmlFor="open-class-name" className="text-xs font-semibold text-[#0B1B34]">
                    Class Name
                  </Label>
                  <Input
                    id="open-class-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., SAT 1500+ Morning Group"
                    className="h-10 rounded-lg border-[#CBD5E1] bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-[#0B1B34]">
                    Exam Track
                  </Label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {TRACK_OPTIONS.map((tr) => {
                      const active = examType === tr.id;
                      return (
                        <button
                          key={tr.id}
                          type="button"
                          onClick={() => setExamType(tr.id)}
                          className={cn(
                            "flex flex-col items-start rounded-lg border p-3 text-left transition-colors",
                            active
                              ? "border-[#0B1B34] bg-[#EEF2F7] ring-1 ring-[#0B1B34]"
                              : "border-[#E2E8F0] bg-white hover:bg-[#F7F8FA]",
                          )}
                        >
                          <span className="text-xs font-semibold text-[#0B1B34]">
                            {tr.title}
                          </span>
                          <span className="mt-0.5 text-[11px] text-[#64748B]">
                            {tr.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="open-class-desc" className="text-xs font-semibold text-[#0B1B34]">
                    Schedule / Description (Optional)
                  </Label>
                  <Textarea
                    id="open-class-desc"
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mon/Wed/Fri 09:00 · Weekly mocks and targeted review"
                    className="rounded-lg border-[#CBD5E1] bg-white"
                  />
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => resetAndClose(false)}
                    className="min-h-[42px] rounded-lg border-[#CBD5E1]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting || !name.trim()}
                    className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                  >
                    <span>{submitting ? "Creating..." : "Create Classroom"}</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
            </form>
          ) : (
            <div className="p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#C3E4D1] bg-[#EDF7F1] text-[#15623B]">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <Badge className="mb-1 rounded-md bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                    {created.examType}
                  </Badge>
                  <h3 className="text-lg font-semibold text-[#0A1220]">{created.name}</h3>
                  <p className="text-xs text-[#475569]">
                    Classroom is live! Share the invite code below with your students.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-5 text-center">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">
                  6-CHARACTER INVITE CODE
                </p>
                <p className="orbis-mono mt-2 text-3xl font-bold tracking-[0.22em] text-[#0B1B34]">
                  {created.joinCode}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copyValue(created.joinCode, "code")}
                    className="min-h-[38px] gap-1.5 rounded-lg border-[#CBD5E1] bg-white"
                  >
                    {copiedType === "code" ? <Check className="size-3.5 text-[#15623B]" /> : <Copy className="size-3.5" />}
                    <span>Copy Code</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copyValue(getInviteUrl(created.joinCode), "link")}
                    className="min-h-[38px] gap-1.5 rounded-lg border-[#CBD5E1] bg-white"
                  >
                    {copiedType === "link" ? <Check className="size-3.5 text-[#15623B]" /> : <Link2 className="size-3.5" />}
                    <span>Copy Invite Link</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    asChild
                    className="min-h-[38px] gap-1.5 rounded-lg border-[#0B1B34] bg-[#EEF2F7] text-[#0B1B34] hover:bg-[#E2E8F0]"
                  >
                    <a
                      href={getTelegramShareUrl(created.name, created.joinCode)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send className="size-3.5" />
                      <span>Share Invite</span>
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap justify-between gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => resetAndClose(false)}
                  className="min-h-[42px] rounded-lg text-[#475569]"
                >
                  Close
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    const id = created.id;
                    resetAndClose(false);
                    router.push(`/teacher/classes/${id}`);
                  }}
                  className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                >
                  <span>Enter Classroom</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function JoinClassButton({
  variant = "outline",
  size = "default",
  label,
  className,
  prefillCode,
}: {
  variant?: "primary" | "outline" | "compact";
  size?: "sm" | "default" | "lg";
  label?: string;
  className?: string;
  prefillCode?: string;
}) {
  const router = useRouter();

  const [open, setOpen] = React.useState(Boolean(prefillCode));
  const [code, setCode] = React.useState((prefillCode ?? "").toUpperCase());
  const [joining, setJoining] = React.useState(false);
  const [joined, setJoined] = React.useState<{
    classId: string;
    className: string;
    teacherName: string;
  } | null>(null);

  function resetAndClose(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setJoined(null);
        setCode("");
      }, 150);
    }
  }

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
      setJoined({
        classId: res.classId,
        className: res.className,
        teacherName: res.teacherName,
      });
      toast.success(`Joined "${res.className}"!`);
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  const defaultLabel = "Join a Class";

  return (
    <>
      <Button
        type="button"
        variant={variant === "primary" ? "default" : "outline"}
        size={size}
        onClick={() => setOpen(true)}
        className={cn(
          "min-h-[40px] gap-2 rounded-lg font-medium transition-colors duration-150",
          variant === "primary" && "bg-[#0B1B34] text-white hover:bg-[#13294B]",
          variant === "outline" &&
            "border border-[#0B1B34] bg-white text-[#0B1B34] hover:border-[#8F7448] hover:bg-[#F7F8FA]",
          variant === "compact" &&
            "w-full justify-start border border-[#CBD5E1] bg-white text-[#0B1B34] hover:bg-[#F7F8FA]",
          size === "lg" && "min-h-[44px] px-5 text-sm",
          className,
        )}
      >
        <KeyRound className="size-4 shrink-0 text-[#8F7448]" />
        <span className="truncate">{label ?? defaultLabel}</span>
      </Button>

      <Dialog open={open} onOpenChange={resetAndClose}>
        <DialogContent className="max-w-md rounded-xl border-[#E2E8F0] bg-white p-6">
          {!joined ? (
            <form onSubmit={handleJoin} className="space-y-5">
              <DialogHeader className="text-left">
                <div className="mb-1 inline-flex w-fit items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F7F8FA] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#8F7448] uppercase">
                  <KeyRound className="size-3" />
                  <span>Class Code Entry</span>
                </div>
                <DialogTitle className="text-xl font-semibold text-[#0A1220]">
                  Join a Classroom
                </DialogTitle>
                <DialogDescription className="text-xs text-[#475569]">
                  Enter the 6-character code from your instructor to unlock homework, class rankings, and Full Pro access.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2">
                <Label htmlFor="join-class-code-input" className="text-xs font-semibold text-[#0B1B34]">
                  6-Character Class Code
                </Label>
                <Input
                  id="join-class-code-input"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
                  maxLength={6}
                  placeholder="A7K9P2"
                  className="orbis-mono h-12 rounded-lg border-[#CBD5E1] bg-[#F7F8FA] text-center text-xl font-bold tracking-[0.28em] text-[#0B1B34] uppercase"
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => resetAndClose(false)}
                  className="min-h-[42px] rounded-lg border-[#CBD5E1]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={joining || code.trim().length !== 6}
                  className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                >
                  <span>{joining ? "Joining..." : "Join Class"}</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-[#C3E4D1] bg-[#EDF7F1] text-[#15623B]">
                <CheckCircle2 className="size-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-[#0A1220]">
                  {`Welcome to ${joined.className}!`}
                </h3>
                <p className="text-xs text-[#475569]">
                  {`Instructor: ${joined.teacherName} · Full Pro Access is now unlocked.`}
                </p>
              </div>
              <Button
                type="button"
                asChild
                onClick={() => setOpen(false)}
                className="min-h-[44px] w-full gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
              >
                <Link href={`/classroom/${joined.classId}`}>
                  <span>Enter Classroom</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
