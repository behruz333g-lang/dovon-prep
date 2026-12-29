"use client";

import * as React from "react";
import { Eraser, Highlighter, NotebookPen, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { ORBIS_CHART_COLORS } from "@/lib/theme/chart-colors";
import { cn } from "@/lib/utils";
import type { Json } from "@/types/database";

export interface CbtTextHighlight {
  id: string;
  start: number;
  end: number;
  note: string;
}

export function CbtHighlightableText({
  text,
  highlights,
  onAddHighlight,
  onRemoveHighlight,
  onClearAll,
  className,
}: {
  text: string;
  highlights: CbtTextHighlight[];
  onAddHighlight: (h: CbtTextHighlight) => void;
  onRemoveHighlight: (id: string) => void;
  onClearAll: () => void;
  className?: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [menu, setMenu] = React.useState<{
    text: string;
    start: number;
    end: number;
    x: number;
    y: number;
  } | null>(null);
  const [noteMode, setNoteMode] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");

  function handleMouseUp() {
    if (!containerRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const selected = sel.toString().trim();
    if (!selected) return;
    const range = sel.getRangeAt(0);
    if (!containerRef.current.contains(range.commonAncestorContainer)) return;

    const pre = document.createRange();
    pre.selectNodeContents(containerRef.current);
    pre.setEnd(range.startContainer, range.startOffset);
    const approx = pre.toString().length;
    const exact = text.indexOf(selected, Math.max(0, approx - 12));
    const start = exact >= 0 ? exact : Math.max(0, approx);
    const end = Math.min(text.length, start + selected.length);
    const rect = range.getBoundingClientRect();

    setNoteMode(false);
    setNoteText("");
    setMenu({
      text: selected,
      start,
      end,
      x: Math.min(window.innerWidth - 260, Math.max(12, rect.left)),
      y: Math.max(60, rect.top - 48),
    });
  }

  function applyHighlight(withNote: boolean) {
    if (!menu) return;
    onAddHighlight({
      id: crypto.randomUUID(),
      start: menu.start,
      end: menu.end,
      note: withNote ? noteText.trim() : "",
    });
    window.getSelection()?.removeAllRanges();
    setMenu(null);
    setNoteMode(false);
    setNoteText("");
  }

  const sorted = [...highlights].sort((a, b) => a.start - b.start);
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  for (const h of sorted) {
    const start = Math.max(cursor, h.start);
    const end = Math.max(start, Math.min(text.length, h.end));
    if (start > cursor) {
      nodes.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor, start)}</React.Fragment>);
    }
    if (end > start) {
      nodes.push(
        <mark
          key={h.id}
          title={h.note || undefined}
          className="group relative rounded bg-[#F9EDC3] px-0.5 text-[#141D2B]"
        >
          {text.slice(start, end)}
          {h.note && (
            <span className="ml-1 inline-block rounded bg-[#B89352] px-1 text-[10px] font-semibold text-[#0F213B]">
              Note
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemoveHighlight(h.id);
            }}
            className="ml-1 inline-flex align-middle opacity-0 transition-opacity group-hover:opacity-100"
            title="Clear highlight"
          >
            <Trash2 className="size-3 text-[#9E2F36]" />
          </button>
        </mark>,
      );
    }
    cursor = end;
  }
  if (cursor < text.length) {
    nodes.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor)}</React.Fragment>);
  }

  return (
    <div className="relative">
      <div
        ref={containerRef}
        onMouseUp={handleMouseUp}
        className={cn("whitespace-pre-line select-text", className)}
      >
        {nodes}
      </div>

      {menu && (
        <div
          style={{ left: `${menu.x}px`, top: `${menu.y}px` }}
          className="fixed z-50 flex flex-col gap-1.5 rounded-lg border border-[#D4C9AF] bg-[#FFFDF9] p-1.5 text-[#141D2B] shadow-xl"
        >
          <div className="flex items-center gap-1">
            <Button
              type="button"
              size="xs"
              variant="secondary"
              onClick={() => applyHighlight(false)}
              className="gap-1 bg-[#F9EDC3] text-[#141D2B] hover:bg-[#F5E19E]"
            >
              <Highlighter className="size-3" /> Highlight
            </Button>
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={() => setNoteMode((v) => !v)}
              className="gap-1"
            >
              <NotebookPen className="size-3" /> Notes
            </Button>
            {highlights.length > 0 && (
              <Button
                type="button"
                size="xs"
                variant="ghost"
                onClick={() => {
                  onClearAll();
                  setMenu(null);
                  window.getSelection()?.removeAllRanges();
                }}
                className="gap-1 text-[#9E2F36]"
              >
                <Eraser className="size-3" /> Clear All
              </Button>
            )}
          </div>
          {noteMode && (
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Sticky note..."
                className="h-7 flex-1 rounded border border-[#D4C9AF] bg-white px-2 text-xs text-[#141D2B]"
              />
              <Button type="button" size="xs" onClick={() => applyHighlight(true)}>
                Save
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ParsedVisualData {
  chartType?: "bar" | "line";
  title?: string;
  xLabel?: string;
  yLabel?: string;
  data?: Record<string, string | number>[];
  series?: string[];
  headers?: string[];
  rows?: (string | number)[][];
}

export function CbtWritingVisual({ visualJson }: { visualJson: Json | null }) {
  if (!visualJson || typeof visualJson !== "object" || Array.isArray(visualJson)) {
    return null;
  }
  const visual = visualJson as unknown as ParsedVisualData;

  if (Array.isArray(visual.headers) && Array.isArray(visual.rows)) {
    return (
      <div className="overflow-x-auto rounded-xl border border-[#E5DEC9] bg-white p-3">
        {visual.title && (
          <p className="mb-2 text-xs font-semibold text-[#0F213B]">{visual.title}</p>
        )}
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DEC9] bg-[#F5F1E8]">
              {visual.headers.map((h) => (
                <th key={h} className="px-2.5 py-1.5 font-semibold text-[#0F213B]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, idx) => (
              <tr key={idx} className="border-b border-[#E5DEC9]/60">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-2.5 py-1.5 font-mono text-[#141D2B]">
                    {String(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!Array.isArray(visual.data) || visual.data.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[#E5DEC9] bg-white p-3">
      {visual.title && (
        <p className="mb-2 text-xs font-semibold text-[#0F213B]">{visual.title}</p>
      )}
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {visual.chartType === "line" ? (
            <LineChart data={visual.data}>
              <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
              <YAxis tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
              <Tooltip />
              {(visual.series ?? ["value"]).map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={i === 0 ? ORBIS_CHART_COLORS.navy : ORBIS_CHART_COLORS.gold}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          ) : (
            <BarChart data={visual.data}>
              <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
              <YAxis tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
              <Tooltip />
              {(visual.series ?? ["value"]).map((key, i) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={i === 0 ? ORBIS_CHART_COLORS.navy : ORBIS_CHART_COLORS.gold}
                  radius={[4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function playCbtChime(muted: boolean) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Audio playback optional if blocked by browser autoplay policy
  }
}

export function formatMmSs(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}
