import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function OrbisMark({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const strokeMain = inverted ? "#FFFFFF" : "#0B1B34";
  const accentStroke = inverted ? "#CBD5E1" : "#8F7448";
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("size-8 shrink-0", className)}
    >
      <circle cx="20" cy="20" r="12" fill="none" stroke={strokeMain} strokeWidth="2" />
      <ellipse
        cx="20"
        cy="20"
        rx="17"
        ry="6.2"
        transform="rotate(-24 20 20)"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.6"
      />
      <circle cx="20" cy="20" r="2.2" fill={accentStroke} />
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
        <OrbisMark className="size-10" inverted={inverted} />
        <span
          className={cn(
            "orbis-serif text-xl font-semibold tracking-[0.16em] uppercase",
            inverted ? "text-white" : "text-[#0B1B34]",
          )}
        >
          {BRAND.name}
        </span>
        {!compact && (
          <span className="rounded-md border border-[#E2E8F0] bg-[#F1F4F8] px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.12em] text-[#475569] uppercase">
            SAT · IELTS ACADEMIC
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <OrbisMark className={compact ? "size-7" : "size-8"} inverted={inverted} />
      <span className="flex flex-col">
        <span
          className={cn(
            "orbis-serif font-semibold tracking-[0.14em] uppercase leading-none",
            compact ? "text-base" : "text-lg",
            inverted ? "text-white" : "text-[#0B1B34]",
          )}
        >
          {BRAND.name}
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 hidden font-mono text-[9px] font-medium tracking-[0.12em] whitespace-nowrap uppercase min-[440px]:block",
              inverted ? "text-[#CBD5E1]" : "text-[#64748B]",
            )}
          >
            SAT · IELTS ACADEMIC
          </span>
        )}
      </span>
    </span>
  );
}
