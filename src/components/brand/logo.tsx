import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Two peaks with the pass (dovon) between them; the sun-coloured dot marks the crossing. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M5 24 L11.5 10 L16 17 L20.5 10 L27 24"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-foreground"
      />
      <circle cx="16" cy="17" r="2.6" className="fill-summit" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-heading text-lg font-semibold tracking-tight">{BRAND.name}</span>
    </span>
  );
}
