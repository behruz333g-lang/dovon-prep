"use client";

import { MathText } from "@/components/math/math-text";
import { cn } from "@/lib/utils";

/** Keeps what the real test accepts: digits, one ".", one "/", a leading "-", 5 characters (6 if negative). */
export function cleanSprInput(raw: string): string {
  const negative = raw.trim().startsWith("-");
  let body = "";
  for (const ch of raw.replace(/[^\d./]/g, "")) {
    if ((ch === "." || ch === "/") && /[./]/.test(body)) continue;
    body += ch;
  }
  return (negative ? "-" : "") + body.slice(0, 5);
}

/** Student-produced response ("grid-in") box with the preview shown on test day. */
export function SprInput({
  value,
  onChange,
  disabled,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const fraction = value.match(/^(-?)(\d+)\/(\d+)$/);
  return (
    <div className={cn("space-y-3 rounded-xl border bg-muted/30 p-4", className)}>
      <label className="block space-y-1.5 text-sm font-semibold">
        <span>Your answer</span>
        <input
          type="text"
          autoComplete="off"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(cleanSprInput(e.target.value))}
          placeholder="3/4 or 12.5"
          className="block h-11 w-44 rounded-lg border border-[#0B1B34]/40 bg-white px-3 font-mono text-base text-[#0B1B34] focus-visible:ring-2 focus-visible:ring-[#0B1B34]/30 focus-visible:outline-none"
        />
      </label>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Answer preview:{" "}
        <span className="font-semibold text-foreground">
          {fraction ? <MathText text={`$${fraction[1]}\\frac{${fraction[2]}}{${fraction[3]}}$`} /> : value || "—"}
        </span>
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Enter one answer as an integer, decimal, or fraction. Write mixed numbers as fractions
        (3 1/2 is 7/2). If a decimal does not fit, fill the box with a rounded or truncated value.
      </p>
    </div>
  );
}
