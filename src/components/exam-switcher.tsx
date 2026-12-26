"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { setActiveExamAction } from "@/app/actions/exam-switcher";
import { useI18n } from "@/lib/i18n/provider";
import { getExamHomeRoute, type ExamTrack } from "@/lib/questions";
import { cn } from "@/lib/utils";

const OPTIONS: { value: ExamTrack; label: string }[] = [
  { value: "sat", label: "SAT" },
  { value: "ielts", label: "IELTS" },
  { value: "multilevel", label: "Multilevel" },
];

export function ExamSwitcher({
  activeExam,
  navigateOnSwitch = true,
  compact = false,
}: {
  activeExam: ExamTrack;
  navigateOnSwitch?: boolean;
  compact?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useI18n();
  const [current, setCurrent] = React.useState<ExamTrack>(activeExam);
  const [pending, startTransition] = React.useTransition();

  React.useEffect(() => {
    setCurrent(activeExam);
  }, [activeExam]);

  function handleSelect(next: ExamTrack) {
    if (next === current || pending) return;
    setCurrent(next);
    startTransition(async () => {
      await setActiveExamAction(next);
      if (navigateOnSwitch) {
        const isTeacherOrAdmin =
          pathname.startsWith("/teacher") || pathname.startsWith("/admin");
        if (!isTeacherOrAdmin) {
          router.push(getExamHomeRoute(next));
        }
      }
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={t.portal.examSwitcher.label}
      className={cn(
        "inline-flex w-full items-center rounded-lg border bg-muted/60 p-0.5",
        compact && "w-auto",
      )}
    >
      {OPTIONS.map((opt) => {
        const active = current === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            disabled={pending}
            onClick={() => handleSelect(opt.value)}
            className={cn(
              "flex-1 rounded-md px-2 py-1 text-xs font-semibold transition-all",
              compact && "flex-none px-2.5",
              active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
