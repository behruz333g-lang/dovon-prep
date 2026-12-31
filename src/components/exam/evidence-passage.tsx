"use client";

import * as React from "react";
import { findQuote } from "@/lib/exam/evidence";

/** Passage with the evidence marked and scrolled into view inside its own box. */
export function EvidencePassage({
  text,
  quote,
  className,
}: {
  text: string;
  quote: string | null;
  className?: string;
}) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const markRef = React.useRef<HTMLElement>(null);
  const range = React.useMemo(() => findQuote(text, quote), [text, quote]);

  React.useEffect(() => {
    const box = boxRef.current;
    const mark = markRef.current;
    if (box && mark) {
      box.scrollTo({ top: mark.offsetTop - box.clientHeight / 3, behavior: "smooth" });
    }
  }, [range]);

  return (
    <div
      ref={boxRef}
      className={`relative overflow-y-auto text-sm leading-relaxed whitespace-pre-line ${className ?? ""}`}
    >
      {range ? (
        <>
          {text.slice(0, range[0])}
          <mark ref={markRef} className="rounded bg-[#FEF3C7] font-medium text-[#0A1220]">
            {text.slice(range[0], range[1])}
          </mark>
          {text.slice(range[1])}
        </>
      ) : (
        text
      )}
    </div>
  );
}
