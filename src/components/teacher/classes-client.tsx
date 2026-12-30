"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Archive,
  ArrowRight,
  Copy,
  GraduationCap,
  Link2,
  RotateCcw,
  Send,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { toggleClassActiveAction } from "@/app/teacher/actions";
import { OpenClassButton } from "@/components/classroom/classroom-action-buttons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/lib/i18n/provider";

export interface TeacherClassItem {
  id: string;
  name: string;
  description: string;
  exam_type: string;
  join_code: string;
  is_active: boolean;
  created_at: string;
  memberCount: number;
}

export function TeacherClassesClient({
  initialClasses,
  usedSeats,
  maxSeats,
}: {
  initialClasses: TeacherClassItem[];
  usedSeats: number;
  maxSeats: number;
}) {
  const { locale } = useI18n();
  const isUz = locale === "uz";
  const router = useRouter();

  function copyText(value: string, label: string) {
    void navigator.clipboard.writeText(value);
    toast.success(`${label} copied`);
  }

  async function handleToggleActive(cls: TeacherClassItem) {
    const res = await toggleClassActiveAction(cls.id, !cls.is_active);
    if (!res.ok) {
      toast.error(res.error || "Failed");
      return;
    }
    toast.success(cls.is_active ? "Class archived" : "Class restored");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="orbis-serif text-3xl font-semibold tracking-tight text-[#0A1220]">
            {isUz ? "Sinflarim" : "My Classes"}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            {isUz
              ? `6 xonali sinf kodini ulashing (${usedSeats} / ${maxSeats} o‘rin band).`
              : `Share a 6-character join code across SAT, IELTS & Multilevel (${usedSeats} / ${maxSeats} seats used).`}
          </p>
        </div>
        <OpenClassButton size="lg" />
      </div>

      {initialClasses.length === 0 ? (
        <Card className="orbis-card border-dashed border-[#CBD5E1]">
          <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]">
              <GraduationCap className="size-6 text-[#8F7448]" />
            </div>
            <h2 className="mt-3 text-lg font-semibold text-[#0A1220]">
              {isUz ? "Hali sinf ochilmagan" : "No classes yet"}
            </h2>
            <p className="mt-1 max-w-md text-xs text-[#64748B]">
              {isUz
                ? "Yangi sinf oching va o‘quvchilarga kodni yuboring — ularning Pro kirishi avtomatik ochiladi."
                : "Open your first classroom to get an instant invite code, assignment builder, and parent reports."}
            </p>
            <div className="mt-5">
              <OpenClassButton />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {initialClasses.map((cls) => {
            const inviteUrl =
              typeof window !== "undefined"
                ? `${window.location.origin}/classroom?code=${cls.join_code}`
                : `/classroom?code=${cls.join_code}`;
            const tgText = isUz
              ? `"${cls.name}" sinfiga qo‘shiling! Sinf kodi: ${cls.join_code}`
              : `Join "${cls.name}" on Orbis! Class Code: ${cls.join_code}`;

            return (
              <Card key={cls.id} className="orbis-card flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge className="rounded-md bg-[#0B1B34] font-mono text-[10px] text-white uppercase">
                          {cls.exam_type}
                        </Badge>
                        <CardTitle className="truncate text-xl text-[#0A1220]">{cls.name}</CardTitle>
                      </div>
                      {cls.description && (
                        <CardDescription className="mt-1 text-xs">{cls.description}</CardDescription>
                      )}
                    </div>
                    <Badge variant={cls.is_active ? "secondary" : "outline"}>
                      {cls.is_active ? (isUz ? "Faol" : "Active") : isUz ? "Arxiv" : "Archived"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] px-3.5 py-2.5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
                        {isUz ? "Sinf kodi" : "Invite Code"}
                      </p>
                      <p className="orbis-mono text-lg font-semibold tracking-[0.2em] text-[#0B1B34]">
                        {cls.join_code}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => copyText(cls.join_code, "Join code")}
                        className="h-8 gap-1 rounded-md border-[#CBD5E1] bg-white"
                      >
                        <Copy className="size-3" />
                        <span>{isUz ? "Kod" : "Code"}</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => copyText(inviteUrl, "Invite link")}
                        className="h-8 gap-1 rounded-md border-[#CBD5E1] bg-white"
                      >
                        <Link2 className="size-3" />
                        <span>{isUz ? "Havola" : "Link"}</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        asChild
                        className="h-8 gap-1 rounded-md border-[#CBD5E1] bg-white"
                      >
                        <a
                          href={`https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(tgText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Send className="size-3" />
                          <span>TG</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-sm text-[#475569]">
                    <Users className="size-4 text-[#0B1B34]" />
                    <span>
                      <strong className="orbis-mono text-[#0B1B34]">{cls.memberCount}</strong>{" "}
                      {isUz ? "ta o‘quvchi" : "enrolled student(s)"}
                    </span>
                  </p>
                </CardContent>
                <CardFooter className="justify-between gap-2 border-t border-[#E2E8F0] pt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => void handleToggleActive(cls)}
                    className="gap-1.5 text-[#64748B]"
                  >
                    {cls.is_active ? <Archive className="size-4" /> : <RotateCcw className="size-4" />}
                    <span>{cls.is_active ? (isUz ? "Arxivlash" : "Archive") : isUz ? "Tiklash" : "Restore"}</span>
                  </Button>
                  <Button size="sm" asChild className="min-h-[38px] gap-1.5 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
                    <Link href={`/teacher/classes/${cls.id}`}>
                      <span>{isUz ? "Sinfga kirish" : "Open Classroom"}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
