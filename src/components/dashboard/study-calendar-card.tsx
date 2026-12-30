"use client";

import * as React from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface StudyCalendarData {
  today_seconds: number;
  month_seconds: number;
  active_dates: string[];
  daily_breakdown: { date: string; seconds: number }[];
}

function formatDuration(secs: number): string {
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function StudyCalendarCard({
  examType,
  initialData,
}: {
  examType: ExamTrack;
  initialData: StudyCalendarData;
}) {
  const { locale } = useI18n();
  const now = React.useMemo(() => new Date(), []);
  const [year, setYear] = React.useState(now.getFullYear());
  const [month, setMonth] = React.useState(now.getMonth() + 1); // 1..12
  const [cal, setCal] = React.useState<StudyCalendarData>(initialData);

  async function loadMonth(nextYear: number, nextMonth: number) {
    setYear(nextYear);
    setMonth(nextMonth);
    const supabase = createClient();
    const { data } = await supabase.rpc("get_study_calendar", {
      p_year: nextYear,
      p_month: nextMonth,
      p_exam_type: examType,
    });
    if (data && typeof data === "object") {
      setCal(data as unknown as StudyCalendarData);
    }
  }

  function handlePrev() {
    if (month === 1) void loadMonth(year - 1, 12);
    else void loadMonth(year, month - 1);
  }

  function handleNext() {
    if (month === 12) void loadMonth(year + 1, 1);
    else void loadMonth(year, month + 1);
  }

  const firstDayOfMonth = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const secondsByDate = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const d of cal.daily_breakdown ?? []) {
      map.set(d.date, d.seconds);
    }
    return map;
  }, [cal.daily_breakdown]);

  const monthTitle = new Date(year, month - 1, 1).toLocaleDateString(
    locale === "uz" ? "uz-UZ" : "en-US",
    { month: "long", year: "numeric" },
  );

  return (
    <Card className="orbis-card flex h-full flex-col justify-between">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="orbis-serif flex items-center gap-2 text-base font-semibold uppercase tracking-[0.04em] text-[#0F213B]">
            <Clock className="size-4 text-[#B89352]" />
            {locale === "uz" ? "O‘qish faolligi" : "Study Time"}
          </CardTitle>
          <div className="flex items-center gap-1">
            <Button type="button" variant="ghost" size="icon-xs" onClick={handlePrev} aria-label="Previous month">
              <ChevronLeft className="size-3.5 text-[#4C5768]" />
            </Button>
            <span className="min-w-[105px] text-center text-xs font-semibold text-[#0F213B]">{monthTitle}</span>
            <Button type="button" variant="ghost" size="icon-xs" onClick={handleNext} aria-label="Next month">
              <ChevronRight className="size-3.5 text-[#4C5768]" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between space-y-4">
        <div className="grid grid-cols-2 gap-3 border-b border-[#E5DEC9] pb-3.5">
          <div>
            <p className="text-2xl font-bold text-[#0F213B] orbis-serif">
              {formatDuration(cal.today_seconds)}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7C8492]">
              {locale === "uz" ? "Bugun o‘qildi" : "Study Time Today"}
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0F213B] orbis-serif">
              {formatDuration(cal.month_seconds)}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7C8492]">
              {locale === "uz" ? "Shu oy" : "This Month"}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-1.5 grid grid-cols-7 text-center text-[10px] font-semibold uppercase tracking-wider text-[#7C8492]">
            {WEEKDAYS.map((wd) => (
              <span key={wd}>{wd}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 place-items-center gap-1 text-center text-xs">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <span key={`empty-${idx}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const secs = secondsByDate.get(iso) ?? 0;
              const isToday = iso === todayStr;
              const isActive = secs > 0;
              const mins = Math.round(secs / 60);
              return (
                <div
                  key={iso}
                  title={isActive ? `${iso}: ${mins} min studied` : iso}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full font-mono text-[11px] transition",
                    isToday &&
                      "bg-[#0F213B] font-bold text-[#FAF6EE] ring-2 ring-[#B89352]",
                    !isToday &&
                      isActive &&
                      "bg-[#0F213B] font-semibold text-[#FAF6EE] ring-1 ring-[#B89352]/60",
                    !isToday && !isActive && "text-[#4C5768] hover:bg-[#EBE4D6]",
                  )}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#7C8492]">
          <span className="flex items-center gap-1">
            <CalendarIcon className="size-3 text-[#B89352]" />
            {cal.active_dates.length} {locale === "uz" ? "faol kun" : "active days"}
          </span>
          <span>60s active heartbeat</span>
        </div>
      </CardContent>
    </Card>
  );
}
