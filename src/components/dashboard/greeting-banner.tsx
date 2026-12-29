"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";

export function GreetingBanner({
  fullName,
  examType,
  targetBadge,
}: {
  fullName: string;
  examType: ExamTrack;
  targetBadge?: string;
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
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();

  const examBadge =
    targetBadge ??
    (examType === "sat"
      ? "Digital SAT®"
      : examType === "ielts"
        ? "IELTS Academic"
        : "Multilevel CEFR");

  return (
    <div className="orbis-navy-banner relative overflow-hidden rounded-2xl px-6 py-7 text-[#FAF6EE] sm:px-8">
      {/* Subtle architectural columns & orbital constellation line-art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 150"
        className="pointer-events-none absolute top-0 right-0 h-full w-auto opacity-30"
      >
        <g fill="none" stroke="#B89352" strokeWidth="1">
          <circle cx="240" cy="40" r="68" strokeDasharray="3 4" />
          <ellipse cx="235" cy="45" rx="115" ry="34" transform="rotate(-18 235 45)" />
          <circle cx="268" cy="22" r="2.2" fill="#B89352" />
          <circle cx="195" cy="78" r="1.8" fill="#B89352" />
          {/* Classical colonnade silhouette */}
          <path d="M275 45 H412 M280 54 H408 M286 54 V148 M296 54 V148 M320 54 V148 M330 54 V148 M354 54 V148 M364 54 V148 M388 54 V148 M398 54 V148" />
        </g>
      </svg>

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#DFC99B]">
            {dateLabel}
          </p>
          <h1 className="orbis-serif mt-1.5 text-3xl font-semibold tracking-tight text-[#FAF6EE] sm:text-4xl">
            {greeting}
          </h1>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#B89352]/45 bg-[#0F213B]/60 px-4 py-1.5 text-xs font-semibold text-[#E5CFA3]">
          <Sparkles className="size-3.5 text-[#DFC99B]" />
          <span>{examBadge}</span>
        </div>
      </div>
    </div>
  );
}
