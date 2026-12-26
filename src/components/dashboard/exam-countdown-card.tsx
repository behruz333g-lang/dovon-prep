"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Pencil, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { saveExamDateAction } from "@/app/actions/study-ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";

const SAT_2027_DATES = [
  { date: "2027-03-06", label: "March 6, 2027" },
  { date: "2027-05-01", label: "May 1, 2027" },
  { date: "2027-06-05", label: "June 5, 2027" },
  { date: "2027-08-28", label: "August 28, 2027" },
  { date: "2027-10-02", label: "October 2, 2027" },
  { date: "2027-11-06", label: "November 6, 2027" },
  { date: "2027-12-04", label: "December 4, 2027" },
];

const MOTIVATION_QUOTES = [
  {
    en: "Every mistake reviewed today is 20 points saved on test day.",
    uz: "Bugun tahlil qilingan har bir xato imtihon kuni saqlab qolingan +20 ball demakdir.",
  },
  {
    en: "Consistency beats intensity: 25 focused minutes every day builds 1500+ confidence.",
    uz: "Muntazamlik shoshilishdan kuchli: har kuni 25 daqiqa fokusli mashq 1500+ darajaga olib chiqadi.",
  },
  {
    en: "Top scorers don't just practice what they already know — they drill their weakest domains first.",
    uz: "Eng yuqori ball oluvchilar bilganini emas, avvalo eng zaif mavzularini mashq qiladi.",
  },
  {
    en: "Master the trap patterns, and the right answer jumps off the screen.",
    uz: "Chalg‘ituvchi tuzoqlarni tushunsangiz, to‘g‘ri javobning o‘zi ko‘zga tashlanadi.",
  },
  {
    en: "Small daily streaks compound into university scholarships.",
    uz: "Kundalik kichik streaklar universitet grantlariga aylanadi.",
  },
];

function computeDaysLeft(examDate: string | null): number | null {
  if (!examDate) return null;
  const nowStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const target = new Date(`${examDate}T00:00:00Z`).getTime();
  const today = new Date(`${nowStr}T00:00:00Z`).getTime();
  if (!Number.isFinite(target) || !Number.isFinite(today)) return null;
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

export function ExamCountdownCard({
  examType,
  initialDate,
}: {
  examType: ExamTrack;
  initialDate: string | null;
}) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const cd = t.portal.ecosystem.countdown;

  const [examDate, setExamDate] = React.useState<string | null>(initialDate);
  const [draftDate, setDraftDate] = React.useState(initialDate ?? "");
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const daysLeft = computeDaysLeft(examDate);
  const quoteIdx = new Date().getDate() % MOTIVATION_QUOTES.length;
  const quote = MOTIVATION_QUOTES[quoteIdx] ?? MOTIVATION_QUOTES[0];

  async function handleSaveDate(nextDate: string | null) {
    setSaving(true);
    const res = await saveExamDateAction(examType, nextDate);
    setSaving(false);
    if (!res.ok) {
      toast.error(res.error ?? "Failed to save exam date");
      return;
    }
    setExamDate(nextDate);
    setDraftDate(nextDate ?? "");
    setOpen(false);
    toast.success(nextDate ? `Exam date set to ${nextDate}` : "Exam date cleared");
    router.refresh();
  }

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardDescription className="flex items-center gap-1.5">
              <CalendarDays className="size-4 text-primary" />
              <span>{cd.title}</span>
              <Badge variant="outline" className="ml-1 uppercase text-[10px]">
                {examType}
              </Badge>
            </CardDescription>
            <CardTitle className="mt-1 font-mono text-2xl">
              {daysLeft === null
                ? cd.noDateSet
                : daysLeft <= 0
                  ? cd.examToday
                  : cd.daysLeft.replace("{days}", String(daysLeft))}
            </CardTitle>
            {examDate && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {new Date(`${examDate}T00:00:00Z`).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </p>
            )}
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button type="button" size="xs" variant="outline" className="gap-1.5">
                <Pencil className="size-3.5" />
                <span>{examDate ? cd.changeDate : cd.setDate}</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{cd.setDate}</DialogTitle>
                <DialogDescription>{cd.noDateSet}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {examType === "sat" && (
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                      {cd.pick2027Date}
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {SAT_2027_DATES.map((d) => (
                        <Button
                          key={d.date}
                          type="button"
                          size="sm"
                          variant={draftDate === d.date ? "default" : "outline"}
                          disabled={saving}
                          onClick={() => void handleSaveDate(d.date)}
                          className="justify-start font-mono text-xs"
                        >
                          {d.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="custom-exam-date">{cd.customDate}</Label>
                  <div className="flex gap-2">
                    <Input
                      id="custom-exam-date"
                      type="date"
                      value={draftDate}
                      onChange={(e) => setDraftDate(e.target.value)}
                    />
                    <Button
                      type="button"
                      disabled={saving || !draftDate}
                      onClick={() => void handleSaveDate(draftDate)}
                    >
                      {t.portal.common.save}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-start gap-2 rounded-xl border bg-background/80 p-3 text-xs leading-relaxed text-muted-foreground">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-summit" />
          <div>
            <span className="mr-1.5 font-semibold text-foreground">{cd.motivationLabel}:</span>
            <span>{locale === "uz" ? quote.uz : quote.en}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
