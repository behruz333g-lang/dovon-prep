import type * as React from "react";
import { Progress } from "@/components/ui/progress";

/** Four IELTS criteria, each with its band and the examiner's reason. */
export function CriteriaGrid({
  criteria,
}: {
  criteria: { label: string; band: number; reason?: string }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {criteria.map((c) => (
        <div key={c.label} className="space-y-1.5 rounded-lg border bg-background p-3">
          <div className="flex items-center justify-between text-xs font-medium">
            <span>{c.label}</span>
            <span className="font-mono font-semibold">{c.band.toFixed(1)}</span>
          </div>
          <Progress value={Math.round((c.band / 9) * 100)} />
          {c.reason && <p className="text-xs leading-relaxed text-muted-foreground">{c.reason}</p>}
        </div>
      ))}
    </div>
  );
}

export function BandBox({ band }: { band: number }) {
  return (
    <div className="rounded-xl border bg-background px-4 py-2 text-center">
      <p className="text-[10px] font-medium text-muted-foreground uppercase">Overall Band</p>
      <p className="font-mono text-2xl font-bold text-primary">{band.toFixed(1)}</p>
    </div>
  );
}

/** Weak original beside its Band 8.5 version. */
export function RewriteTable({
  rows,
  noteLabel,
}: {
  rows: { original: string; upgrade: string; note: string; tag?: string }[];
  noteLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="hidden grid-cols-2 border-b bg-muted/50 text-xs font-semibold sm:grid">
        <p className="px-3 py-2">Original</p>
        <p className="border-l px-3 py-2">Band 8.5 Upgrade</p>
      </div>
      {rows.map((row, i) => (
        <div key={i} className="border-b text-xs leading-relaxed last:border-b-0">
          <div className="grid sm:grid-cols-2">
            <p className="bg-[#FDF0F0] p-3 text-[#7A1B1F]">
              <span className="mb-1 block text-[10px] font-semibold uppercase sm:hidden">Original</span>
              {row.original}
            </p>
            <p className="bg-emerald-50 p-3 font-medium text-[#0B1B34] sm:border-l">
              <span className="mb-1 block text-[10px] font-semibold uppercase sm:hidden">
                Band 8.5 Upgrade
              </span>
              {row.upgrade}
            </p>
          </div>
          <p className="border-t px-3 py-2 text-muted-foreground">
            <span className="font-semibold text-foreground">
              {noteLabel}
              {row.tag && ` (${row.tag})`}:{" "}
            </span>
            {row.note}
          </p>
        </div>
      ))}
    </div>
  );
}

export function BulletBox({ title, items }: { title: React.ReactNode; items: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <div className="rounded-xl border bg-background p-3.5">
      <div className="mb-2 text-xs font-semibold">{title}</div>
      <ul className="list-disc space-y-1.5 pl-4 text-xs text-muted-foreground">
        {items.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
