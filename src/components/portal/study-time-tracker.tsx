"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";

const TRACKED_PREFIXES = [
  "/practice",
  "/mock-tests",
  "/ielts",
  "/multilevel",
  "/saved-words",
  "/lessons",
  "/ask-ai",
  "/learn-by-teaching",
  "/contests",
  "/study-plan",
  "/mistake-bank",
];

export function StudyTimeTracker({
  activeExam,
  enabled,
}: {
  activeExam: ExamTrack;
  enabled: boolean;
}) {
  const pathname = usePathname();
  const lastActivityRef = React.useRef<number>(Date.now());
  const supabaseRef = React.useRef(createClient());

  const isStudyRoute = React.useMemo(
    () => TRACKED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`)),
    [pathname],
  );

  React.useEffect(() => {
    if (!enabled || !isStudyRoute) return;

    const markActive = () => {
      lastActivityRef.current = Date.now();
    };

    window.addEventListener("pointerdown", markActive, { passive: true });
    window.addEventListener("keydown", markActive, { passive: true });
    window.addEventListener("scroll", markActive, { passive: true });

    const interval = setInterval(() => {
      const visible = document.visibilityState === "visible";
      const recentlyActive = Date.now() - lastActivityRef.current <= 90_000;
      if (visible && recentlyActive) {
        void supabaseRef.current.rpc("log_study_heartbeat", {
          p_seconds: 60,
          p_exam_type: activeExam,
        });
      }
    }, 60_000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("pointerdown", markActive);
      window.removeEventListener("keydown", markActive);
      window.removeEventListener("scroll", markActive);
    };
  }, [enabled, isStudyRoute, activeExam]);

  return null;
}
