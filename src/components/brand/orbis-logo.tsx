import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function OrbisMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn("size-10 shrink-0", className)}
    >
      <circle cx="24" cy="24" r="13" fill="none" stroke="#0F213B" strokeWidth="2.2" />
      <ellipse
        cx="24"
        cy="24"
        rx="20"
        ry="7.5"
        transform="rotate(-24 24 24)"
        fill="none"
        stroke="#0F213B"
        strokeWidth="2"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="20"
        ry="7.5"
        transform="rotate(24 24 24)"
        fill="none"
        stroke="#B89352"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <path
        d="M24 18 L25.5 22.5 L30 24 L25.5 25.5 L24 30 L22.5 25.5 L18 24 L22.5 22.5 Z"
        fill="#B89352"
      />
      <circle cx="38" cy="14" r="2.2" fill="#B89352" />
    </svg>
  );
}

export function OrbisLogo({
  compact = false,
  stacked = false,
  inverted = false,
  className,
}: {
  compact?: boolean;
  stacked?: boolean;
  inverted?: boolean;
  className?: string;
}) {
  if (stacked) {
    return (
      <span className={cn("inline-flex flex-col items-center gap-1.5 text-center", className)}>
        <OrbisMark className="size-11" />
        <span
          className={cn(
            "orbis-serif text-xl font-semibold tracking-[0.18em] uppercase",
            inverted ? "text-[#FAF6EE]" : "text-[#0F213B]",
          )}
        >
          {BRAND.name}
        </span>
        {!compact && (
          <span className="rounded-md border border-[#DFC99B]/80 bg-[#F6EFE0] px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#7C5F2A] uppercase">
            SAT • IELTS • MULTILEVEL
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <OrbisMark className={compact ? "size-7" : "size-9"} />
      <span className="flex flex-col">
        <span
          className={cn(
            "orbis-serif font-semibold tracking-[0.14em] uppercase leading-none",
            compact ? "text-base" : "text-lg",
            inverted ? "text-[#FAF6EE]" : "text-[#0F213B]",
          )}
        >
          {BRAND.name}
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase",
              inverted ? "text-[#DFC99B]" : "text-[#7C5F2A]",
            )}
          >
            SAT • IELTS • MULTILEVEL
          </span>
        )}
      </span>
    </span>
  );
}
