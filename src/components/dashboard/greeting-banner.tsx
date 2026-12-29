"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";

export function GreetingBanner({
  fullName,
  examType,
}: {
  fullName: string;
  examType: ExamTrack;
}) {
  const { locale } = useI18n();
  const [now, setNow] = React.useState<Date>(() => new Date());

  React.useEffect(() => {
    setNow(new Date());
  }, []);

  const firstName = fullName.trim().split(/\s+/)[0] || fullName;
  const hour = now.getHours();

  const greeting =
    locale === "uz"
      ? hour < 12
        ? `Xayrli tong, ${firstName}!`
        : hour < 18
          ? `Xayrli kun, ${firstName}!`
          : `Xayrli kech, ${firstName}!`
      : hour < 12
        ? `Good Morning, ${firstName}!`
        : hour < 18
          ? `Good Afternoon, ${firstName}!`
          : `Good Evening, ${firstName}!`;

  const dateLabel = now
    .toLocaleDateString(locale === "uz" ? "uz-UZ" : "en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();

  const examBadge =
    examType === "sat"
      ? "Digital SAT®"
      : examType === "ielts"
        ? "IELTS Academic"
        : "Multilevel CEFR";

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 px-6 py-6 text-white shadow-sm">
      <div className="pointer-events-none absolute -top-12 -right-10 size-48 rounded-full bg-white/10 blur-xl" />
      <div className="pointer-events-none absolute right-12 -bottom-16 size-40 rounded-full border border-white/15 bg-white/5" />
      <div className="pointer-events-none absolute top-4 right-8 hidden size-16 rotate-12 rounded-2xl border border-white/20 bg-white/10 sm:block" />

      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-blue-100">{dateLabel}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{greeting}</h1>
          <p className="mt-1 text-sm text-blue-100">
            {locale === "uz"
              ? "Bugungi kunlik maqsadingizni bajaring va ballingizni oshiring."
              : "Stay consistent today — every solved question builds exam-day mastery."}
          </p>
        </div>

        <Badge className="w-fit gap-1.5 border-white/25 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20">
          <Sparkles className="size-3.5" />
          <span>{examBadge}</span>
        </Badge>
      </div>
    </div>
  );
}
