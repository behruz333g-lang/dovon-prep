"use client";

import * as React from "react";
import { CheckCircle2, ChevronDown, Clock, SearchX, Target } from "lucide-react";
import { AccessStatusBanner, MockTierBadge } from "@/components/paywall/upgrade-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { StudentAccessStatus } from "@/lib/access/types";
import { cn } from "@/lib/utils";

export type MockStatus = "new" | "in_progress" | "completed";
type PlanFilter = "all" | "free" | "pro" | "max";
type StatusFilter = "any" | MockStatus;

export interface CatalogItem {
  id: string;
  /** Mock number; 0 is the short diagnostic, which is not counted as a full mock. */
  number: number;
  title: string;
  description: string | null;
  requiredPlan: string;
  difficultyTier: string;
  targetLabel: string;
  facts: string;
  status: MockStatus;
  /** "Module 2/4", "Band 7.5", "1480 / 1600" */
  statusLabel: string | null;
  actions: React.ReactNode;
}

const SHELF_PAGE = 6;

const SHELVES: { id: string; title: string; hint: string; match: (m: CatalogItem) => boolean }[] = [
  { id: "diagnostic", title: "Warm-up diagnostic", hint: "A short first check", match: (m) => m.number < 1 },
  { id: "free", title: "Free mocks", hint: "Open to everyone", match: (m) => m.requiredPlan === "free" },
  { id: "standard", title: "Standard mocks", hint: "Included with Pro and Max", match: (m) => m.difficultyTier === "standard" },
  { id: "hard", title: "Hard mocks", hint: "Included with Pro and Max", match: (m) => m.difficultyTier === "hard" },
  { id: "elite", title: "Elite series", hint: "Included with Max", match: () => true },
];

const STATUS_OPTIONS: { id: StatusFilter; label: string }[] = [
  { id: "any", label: "Any status" },
  { id: "new", label: "Not started" },
  { id: "in_progress", label: "In progress" },
  { id: "completed", label: "Completed" },
];

const DIFFICULTY: Record<string, { label: string; className: string }> = {
  standard: { label: "Standard", className: "border-[#CBD5E1] bg-[#EEF2F7] text-[#0B1B34]" },
  hard: { label: "Hard", className: "border-[#0B1B34] bg-[#0B1B34] text-white" },
  elite: { label: "Elite", className: "border-[#8F7448] bg-[#8F7448] text-white" },
};

function MockCard({ item, access }: { item: CatalogItem; access: StudentAccessStatus }) {
  const difficulty = DIFFICULTY[item.difficultyTier] ?? DIFFICULTY.standard;
  return (
    <Card
      className={cn(
        "flex h-full flex-col gap-0 py-0 transition-shadow hover:shadow-md",
        item.status === "in_progress" && "border-[#8F7448]/60",
        item.status === "completed" && "border-[#15623B]/40",
      )}
    >
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold leading-tight tracking-tight">{item.title}</h3>
          <MockTierBadge requiredPlan={item.requiredPlan} tier={access.tier} />
        </div>
        {item.number >= 1 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className={cn("rounded border px-2 py-0.5 font-semibold", difficulty.className)}>
              {difficulty.label}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground/85">
              <Target className="size-3.5 text-[#8F7448]" aria-hidden />
              <span className="sr-only">Target score:</span>
              {item.targetLabel}
            </span>
          </div>
        )}
        {item.description && (
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{item.facts}</span>
          {item.statusLabel && (
            <Badge
              variant="outline"
              className={cn(
                "gap-1",
                item.status === "completed" && "border-[#15623B]/30 bg-[#EDF7F1] text-[#15623B]",
              )}
            >
              {item.status === "completed" ? <CheckCircle2 className="size-3" /> : <Clock className="size-3" />}
              {item.statusLabel}
            </Badge>
          )}
        </div>
      </CardContent>
      <div className="border-t px-4 py-3">{item.actions}</div>
    </Card>
  );
}

export function MockCatalog({
  title,
  subtitle,
  eliteLabel,
  items,
  access,
  children,
}: {
  title: string;
  subtitle: string;
  /** "Elite 1550+" or "Elite Band 8.5+" */
  eliteLabel: string;
  items: CatalogItem[];
  access: StudentAccessStatus;
  children?: React.ReactNode;
}) {
  const [plan, setPlan] = React.useState<PlanFilter>("all");
  const [status, setStatus] = React.useState<StatusFilter>("any");
  const [openShelves, setOpenShelves] = React.useState<string[]>([]);

  const full = items.filter((m) => m.number >= 1);
  const completed = full.filter((m) => m.status === "completed").length;
  const pct = full.length > 0 ? Math.round((completed / full.length) * 100) : 0;
  const countOf = (p: string) => full.filter((m) => m.requiredPlan === p).length;

  const tabs: { id: PlanFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: full.length },
    { id: "free", label: "Free", count: countOf("free") },
    { id: "pro", label: "Standard & Hard — Pro", count: countOf("pro") },
    { id: "max", label: `${eliteLabel} — Max`, count: countOf("max") },
  ];

  const visible = items.filter(
    (m) =>
      (plan === "all" || (m.number >= 1 && m.requiredPlan === plan)) &&
      (status === "any" || m.status === status),
  );
  // Each mock sits on the first shelf that matches it.
  const shelves = SHELVES.map((shelf, i) => ({
    ...shelf,
    items: visible.filter((m) => shelf.match(m) && !SHELVES.slice(0, i).some((s) => s.match(m))),
  })).filter((shelf) => shelf.items.length > 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        </div>
        <div className="space-y-2 rounded-xl border bg-card p-4">
          <p className="flex items-baseline justify-between gap-2 text-sm font-medium">
            <span>
              Completed: {completed} / {full.length} Full Mocks
            </span>
            <span className="font-mono text-[#8F7448]">{pct}%</span>
          </p>
          <Progress value={pct} className="h-2" aria-label={`${completed} of ${full.length} full mocks completed`} />
        </div>
      </div>

      <AccessStatusBanner access={access} />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by plan">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={plan === tab.id}
              onClick={() => setPlan(tab.id)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                plan === tab.id
                  ? "border-[#0B1B34] bg-[#0B1B34] text-white"
                  : "bg-card text-muted-foreground hover:border-[#0B1B34]/40 hover:text-foreground",
              )}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
        <label className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
          <span className="sr-only">Filter by status</span>
          <select
            value={status}
            onChange={(e) => setStatus(STATUS_OPTIONS.find((o) => o.id === e.target.value)?.id ?? "any")}
            className="h-9 w-full rounded-lg border bg-card px-3 text-sm text-foreground md:w-40"
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {shelves.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <SearchX className="mb-3 size-8 text-muted-foreground/70" aria-hidden />
            <p className="font-medium">No mocks match these filters</p>
            <Button
              variant="link"
              onClick={() => {
                setPlan("all");
                setStatus("any");
              }}
            >
              Show all mocks
            </Button>
          </CardContent>
        </Card>
      ) : (
        shelves.map((shelf) => {
          const open = openShelves.includes(shelf.id);
          const shown = open ? shelf.items : shelf.items.slice(0, SHELF_PAGE);
          return (
            <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b pb-2">
                <h2 id={`shelf-${shelf.id}`} className="text-lg font-semibold tracking-tight">
                  {shelf.title}
                </h2>
                <p className="text-xs text-muted-foreground">{shelf.hint}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((m) => (
                  <MockCard key={m.id} item={m} access={access} />
                ))}
              </div>
              {shelf.items.length > SHELF_PAGE && (
                <Button
                  variant="outline"
                  className="w-full gap-2 sm:w-auto"
                  aria-expanded={open}
                  onClick={() =>
                    setOpenShelves((prev) =>
                      open ? prev.filter((id) => id !== shelf.id) : [...prev, shelf.id],
                    )
                  }
                >
                  <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
                  {open ? "Show fewer" : `Show all ${shelf.items.length}`}
                </Button>
              )}
            </section>
          );
        })
      )}

      {children}
    </div>
  );
}

/** Newest in-progress and newest completed attempt of each mock. Attempts come newest first. */
export function latestAttempts<T extends { status: string }>(attempts: T[], mockIdOf: (a: T) => string) {
  const inProgress = new Map<string, T>();
  const completed = new Map<string, T>();
  for (const a of attempts) {
    const target = a.status === "completed" ? completed : a.status === "in_progress" ? inProgress : null;
    if (target && !target.has(mockIdOf(a))) target.set(mockIdOf(a), a);
  }
  return { inProgress, completed };
}
