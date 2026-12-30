"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Crown,
  GraduationCap,
  KeyRound,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { joinClassByCodeAction } from "@/app/classes/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";

export interface StudentClassroomPreview {
  id: string;
  name: string;
  examType: string;
  teacherName: string;
  pendingCount: number;
}

export function StudentDashboardClassroomCard({
  classroom,
  totalClassCount,
}: {
  classroom: StudentClassroomPreview | null;
  totalClassCount: number;
}) {
  const { locale } = useI18n();
  const isUz = locale === "uz";
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [joining, setJoining] = React.useState(false);

  async function handleInlineJoin(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(cleaned) || joining) {
      toast.error(isUz ? "6 xonali sinf kodini kiriting." : "Enter a valid 6-character class code.");
      return;
    }
    setJoining(true);
    try {
      const res = await joinClassByCodeAction(cleaned);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(
        isUz
          ? `"${res.className}" sinfiga qo‘shildingiz! Full Pro ochildi.`
          : `Joined "${res.className}"! Full Pro Access unlocked.`,
      );
      setCode("");
      router.push(`/classroom/${res.classId}`);
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  if (classroom) {
    return (
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#CBD5E1] bg-white p-5 shadow-[0_1px_2px_rgba(11,27,52,0.04)] sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#0B1B34] text-white">
            <GraduationCap className="size-5 text-[#D4B982]" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                {isUz ? "MENING SINFIM" : "MY CLASSROOM"}
              </span>
              <Badge className="rounded-md bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                {classroom.examType}
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#C3E4D1] bg-[#EDF7F1] px-2 py-0.5 text-[11px] font-medium text-[#15623B]">
                <Crown className="size-3" />
                <span>{isUz ? "Pro faol" : "Pro Unlocked"}</span>
              </span>
            </div>
            <h3 className="truncate text-base font-semibold text-[#0A1220]">
              {classroom.name}
              {totalClassCount > 1 && (
                <span className="ml-2 text-xs font-normal text-[#64748B]">
                  (+{totalClassCount - 1} {isUz ? "boshqa sinf" : "more"})
                </span>
              )}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1">
                <Users className="size-3.5 text-[#64748B]" />
                {isUz ? "Ustoz:" : "Teacher:"} <strong className="text-[#0B1B34]">{classroom.teacherName}</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <ClipboardList className="size-3.5 text-[#8F7448]" />
                {classroom.pendingCount > 0 ? (
                  <strong className="text-[#92560E]">
                    {classroom.pendingCount} {isUz ? "ta faol vazifa" : "due assignment(s)"}
                  </strong>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#15623B]">
                    <CheckCircle2 className="size-3" />
                    {isUz ? "Barcha vazifalar bajarilgan" : "All caught up"}
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>

        <Button
          asChild
          className="min-h-[42px] shrink-0 gap-2 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
        >
          <Link href={`/classroom/${classroom.id}`}>
            <span>{isUz ? "Sinfga kirish" : "Enter Classroom"}</span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#CBD5E1] bg-white p-5 shadow-[0_1px_2px_rgba(11,27,52,0.04)] lg:flex-row lg:items-center">
      <div className="flex items-start gap-3.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] text-[#0B1B34]">
          <KeyRound className="size-5 text-[#8F7448]" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#0A1220]">
            {isUz
              ? "Ustoz bilan tayyorlanyapsizmi?"
              : "Studying with a teacher or learning center?"}
          </h3>
          <p className="text-xs leading-relaxed text-[#475569]">
            {isUz
              ? "6 xonali sinf kodini kiriting — uy vazifalari, sinf reytingi va Full Pro kirish darhol ochiladi."
              : "Enter your 6-character class code to unlock homework, class rankings, and Full Pro Access."}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <form onSubmit={handleInlineJoin} className="flex items-center gap-2">
          <Input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
            maxLength={6}
            placeholder={isUz ? "SINF KODI" : "CODE"}
            className="orbis-mono h-10 w-32 rounded-lg border-[#CBD5E1] bg-[#F7F8FA] text-center text-sm font-semibold tracking-[0.18em] uppercase"
          />
          <Button
            type="submit"
            disabled={joining || code.trim().length !== 6}
            className="min-h-[40px] rounded-lg bg-[#0B1B34] px-4 text-white hover:bg-[#13294B]"
          >
            {joining ? "..." : isUz ? "Qo‘shilish" : "Join Class"}
          </Button>
        </form>
        <Link
          href="/pricing"
          className="text-center text-[11px] font-medium text-[#64748B] underline-offset-4 hover:text-[#0B1B34] hover:underline sm:pl-2"
        >
          {isUz ? "O‘qituvchimisiz? Sinf ochish →" : "Are you a teacher? Open a class →"}
        </Link>
      </div>
    </div>
  );
}
