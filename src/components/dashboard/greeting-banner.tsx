"use client";

import * as React from "react";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";

export function GreetingBanner({
  fullName,
  examType,
  targetBadge,
  targetValue,
  daysLeft,
  readinessPct,
}: {
  fullName: string;
  examType: ExamTrack;
  targetBadge?: string;
  targetValue?: string;
  daysLeft?: number | null;
  readinessPct?: number | null;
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
        ? `Xayrli tong, ${firstName}`
        : hour < 18
          ? `Xayrli kun, ${firstName}`
          : `Xayrli kech, ${firstName}`
      : hour < 12
        ? `Good Morning, ${firstName}`
        : hour < 18
          ? `Good Afternoon, ${firstName}`
          : `Good Evening, ${firstName}`;

  const dateLabel = now
    .toLocaleDateString(locale === "uz" ? "uz-UZ" : "en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();

  const examLabel =
    targetBadge ??
    (examType === "sat"
      ? "DIGITAL SAT"
      : examType === "ielts"
        ? "IELTS ACADEMIC"
        : "MULTILEVEL CEFR");

  return (
    <div className="orbis-navy-banner relative overflow-hidden rounded-xl px-6 py-6 text-white sm:px-7">
      {/* Subtle architectural 1px precision grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="orbis-mono text-[11px] font-medium tracking-[0.14em] text-[#CBD5E1]">
              {dateLabel}
            </span>
            <span className="text-[#475569]">·</span>
            <span className="orbis-mono rounded border border-[#1E3A5F] bg-[#13294B] px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] text-[#CBD5E1]">
              {examLabel}
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {greeting}
          </h1>
        </div>

        {/* Structured executive readout */}
        <div className="grid grid-cols-3 divide-x divide-[#1E3A5F] rounded-lg border border-[#1E3A5F] bg-[#0F2342]/80">
          <div className="px-4 py-2.5">
            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
              {locale === "uz" ? "Maqsad" : "Target"}
            </p>
            <p className="orbis-mono mt-0.5 text-sm font-semibold text-white">
              {targetValue ?? "—"}
            </p>
          </div>
          <div className="px-4 py-2.5">
            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
              {locale === "uz" ? "Qolgan kun" : "Days Left"}
            </p>
            <p className="orbis-mono mt-0.5 text-sm font-semibold text-white">
              {daysLeft !== null && daysLeft !== undefined ? `${Math.max(0, daysLeft)}d` : "—"}
            </p>
          </div>
          <div className="px-4 py-2.5">
            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
              {locale === "uz" ? "Tayyorlik" : "Readiness"}
            </p>
            <p className="orbis-mono mt-0.5 text-sm font-semibold text-white">
              {readinessPct !== null && readinessPct !== undefined ? `${readinessPct}%` : "0%"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
