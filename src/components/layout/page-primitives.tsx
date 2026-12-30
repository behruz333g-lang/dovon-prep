import * as React from "react";
import { cn } from "@/lib/utils";

export type PageContainerSize = "default" | "wide" | "reading" | "full";

const CONTAINER_SIZE_CLASSES: Record<PageContainerSize, string> = {
  default: "w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6 lg:space-y-8",
  wide: "w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6",
  reading: "w-full max-w-[78ch] mx-auto px-4 sm:px-6 py-8 space-y-6",
  full: "w-full h-full min-h-0 flex flex-col",
};

const INNER_SIZE_CLASSES: Record<PageContainerSize, string> = {
  default: "w-full max-w-[1360px] mx-auto space-y-6 lg:space-y-8",
  wide: "w-full max-w-[1520px] mx-auto space-y-6",
  reading: "w-full max-w-[78ch] mx-auto py-2 space-y-6",
  full: "w-full h-full min-h-0 flex flex-col",
};

export function PageContainer({
  size = "default",
  inShell = false,
  className,
  children,
}: {
  size?: PageContainerSize;
  /** Set true when rendered inside PortalShell <main> which already provides horizontal/vertical padding */
  inShell?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn(inShell ? INNER_SIZE_CLASSES[size] : CONTAINER_SIZE_CLASSES[size], className)}>
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  badge,
  actions,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0 space-y-1.5">
        {badge ? <div className="flex flex-wrap items-center gap-2">{badge}</div> : null}
        <h1 className="orbis-serif text-2xl font-semibold tracking-tight text-[#0F213B] sm:text-3xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-2xl text-sm leading-relaxed text-[#4C5768]">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

const GRID_COL_CLASSES: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
};

export function SectionGrid({
  cols = 3,
  className,
  children,
}: {
  cols?: 2 | 3 | 4;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid items-stretch gap-5 lg:gap-6", GRID_COL_CLASSES[cols], className)}>
      {children}
    </div>
  );
}
