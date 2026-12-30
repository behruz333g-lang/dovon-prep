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
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type ClassExamTrack = "sat" | "ielts" | "multilevel" | "all";

const TRACK_OPTIONS: {
  id: ClassExamTrack;
  titleEn: string;
  titleUz: string;
  subEn: string;
  subUz: string;
}[] = [
  {
    id: "sat",
    titleEn: "Digital SAT",
    titleUz: "Digital SAT",
    subEn: "Adaptive R&W + Math",
    subUz: "Adaptiv R&W + Matematika",
  },
  {
    id: "ielts",
    titleEn: "IELTS Academic",
    titleUz: "IELTS Academic",
    subEn: "L / R / W / S Band 9",
    subUz: "L / R / W / S Band 9",
  },
  {
    id: "multilevel",
    titleEn: "Multilevel (CEFR)",
    titleUz: "Multilevel (CEFR)",
    subEn: "B1–C1 BBA/DTM Format",
    subUz: "B1–C1 BBA/DTM formati",
  },
  {
    id: "all",
    titleEn: "All Tracks",
    titleUz: "Barcha yo‘nalishlar",
    subEn: "Combined center group",
    subUz: "Umumiy o‘quv markaz guruhi",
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
  const { locale } = useI18n();
  const isUz = locale === "uz";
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
      toast.success(isUz ? "Yangi sinf ochildi!" : "Classroom created!");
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
    const text = isUz
      ? `Assalomu alaykum! Orbis platformasidagi "${clsName}" sinfimizga qo‘shiling.\n\nSinf kodi: ${code}\nHavola orqali kirish: ${inviteUrl}`
      : `Join my "${clsName}" classroom on Orbis!\n\nClass Code: ${code}\nDirect Invite: ${inviteUrl}`;
    return `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(text)}`;
  }

  async function copyValue(value: string, type: "code" | "link") {
    await navigator.clipboard.writeText(value);
    setCopiedType(type);
    toast.success(
      type === "code"
        ? isUz
          ? "Sinf kodi nusxalandi"
          : "Invite code copied"
        : isUz
          ? "Taklif havolasi nusxalandi"
          : "Invite link copied",
    );
    setTimeout(() => setCopiedType(null), 2000);
  }

  const defaultLabel = isUz ? "Yangi sinf ochish" : "Open a Class";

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
                    <span>{isUz ? "O‘qituvchi sinfi" : "Orbis Classroom"}</span>
                  </div>
                  <DialogTitle className="text-xl font-semibold text-white">
                    {isUz ? "Yangi sinf ochish" : "Open a New Classroom"}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-[#CBD5E1]">
                    {isUz
                      ? "Bir zumda 6 xonali sinf kodi oling va o‘quvchilarga Full Pro kirishni oching."
                      : "Generate an instant 6-character invite code and unlock homework, grading, and Full Pro access for enrolled students."}
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="space-y-5 p-6">
                <div className="space-y-1.5">
                  <Label htmlFor="open-class-name" className="text-xs font-semibold text-[#0B1B34]">
                    {isUz ? "Sinf nomi" : "Class Name"}
                  </Label>
                  <Input
                    id="open-class-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isUz ? "Masalan: SAT 1500+ Ertalabki guruh" : "e.g., SAT 1500+ Morning Group"}
                    className="h-10 rounded-lg border-[#CBD5E1] bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-[#0B1B34]">
                    {isUz ? "Imtihon yo‘nalishi" : "Exam Track"}
                  </Label>
                  <div className="grid grid-cols-2 gap-2.5">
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
                            {isUz ? tr.titleUz : tr.titleEn}
                          </span>
                          <span className="mt-0.5 text-[11px] text-[#64748B]">
                            {isUz ? tr.subUz : tr.subEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="open-class-desc" className="text-xs font-semibold text-[#0B1B34]">
                    {isUz ? "Jadval va izoh (ixtiyoriy)" : "Schedule / Description (Optional)"}
                  </Label>
                  <Textarea
                    id="open-class-desc"
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      isUz
                        ? "Dushanba/Chorshanba/Juma 09:00 · Haftalik mock va insho tahlili"
                        : "Mon/Wed/Fri 09:00 · Weekly mocks and targeted review"
                    }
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
                    {isUz ? "Bekor qilish" : "Cancel"}
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting || !name.trim()}
                    className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                  >
                    <span>
                      {submitting
                        ? isUz
                          ? "Yaratilmoqda..."
                          : "Creating..."
                        : isUz
                          ? "Sinfni ochish"
                          : "Create Classroom"}
                    </span>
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
                    {isUz
                      ? "Sinf tayyor! Quyidagi kodni Telegram guruhingizga yuboring."
                      : "Classroom is live! Share the invite code below with your students."}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-5 text-center">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">
                  {isUz ? "6 XONALI SINF KODI" : "6-CHARACTER INVITE CODE"}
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
                    <span>{isUz ? "Kodni nusxalash" : "Copy Code"}</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void copyValue(getInviteUrl(created.joinCode), "link")}
                    className="min-h-[38px] gap-1.5 rounded-lg border-[#CBD5E1] bg-white"
                  >
                    {copiedType === "link" ? <Check className="size-3.5 text-[#15623B]" /> : <Link2 className="size-3.5" />}
                    <span>{isUz ? "Havolani nusxalash" : "Copy Invite Link"}</span>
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
                      <span>{isUz ? "Telegramga ulashish" : "Share to Telegram"}</span>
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
                  {isUz ? "Yopish" : "Close"}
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
                  <span>{isUz ? "Sinfga kirish" : "Enter Classroom"}</span>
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
  const { locale } = useI18n();
  const isUz = locale === "uz";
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
      toast.error(isUz ? "6 ta belgili sinf kodini kiriting." : "Enter a valid 6-character class code.");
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
      toast.success(
        isUz
          ? `"${res.className}" sinfiga qo‘shildingiz!`
          : `Joined "${res.className}"!`,
      );
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  const defaultLabel = isUz ? "Sinfga qo‘shilish" : "Join a Class";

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
                  <span>{isUz ? "Sinf kodi orqali kirish" : "Class Code Entry"}</span>
                </div>
                <DialogTitle className="text-xl font-semibold text-[#0A1220]">
                  {isUz ? "Sinfga qo‘shilish" : "Join a Classroom"}
                </DialogTitle>
                <DialogDescription className="text-xs text-[#475569]">
                  {isUz
                    ? "Ustozingiz bergan 6 xonali kodni kiriting — uy vazifalari, sinf reytingi va Full Pro imkoniyatlari darhol ochiladi."
                    : "Enter the 6-character code from your teacher to unlock homework, class rankings, and Full Pro access."}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2">
                <Label htmlFor="join-class-code-input" className="text-xs font-semibold text-[#0B1B34]">
                  {isUz ? "6 xonali sinf kodi" : "6-Character Class Code"}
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
                  {isUz ? "Bekor qilish" : "Cancel"}
                </Button>
                <Button
                  type="submit"
                  disabled={joining || code.trim().length !== 6}
                  className="min-h-[42px] gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                >
                  <span>{joining ? (isUz ? "Tekshirilmoqda..." : "Joining...") : isUz ? "Qo‘shilish" : "Join Class"}</span>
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
                  {isUz ? `${joined.className} sinfiga xush kelibsiz!` : `Welcome to ${joined.className}!`}
                </h3>
                <p className="text-xs text-[#475569]">
                  {isUz
                    ? `Ustoz: ${joined.teacherName} · Barcha Pro Mocklar va AI studiyalar ochildi.`
                    : `Teacher: ${joined.teacherName} · Full Pro Access is now unlocked.`}
                </p>
              </div>
              <Button
                type="button"
                asChild
                onClick={() => setOpen(false)}
                className="min-h-[44px] w-full gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]"
              >
                <Link href={`/classroom/${joined.classId}`}>
                  <span>{isUz ? "Sinfga kirish" : "Enter Classroom"}</span>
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
