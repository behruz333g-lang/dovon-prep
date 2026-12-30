"use client";

import * as React from "react";
import { Calculator, GripHorizontal, Maximize2, Minimize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DesmosModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [pos, setPos] = React.useState({ x: 80, y: 72 });
  const [expanded, setExpanded] = React.useState(false);
  const dragging = React.useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  React.useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!dragging.current) return;
      const dx = e.clientX - dragging.current.startX;
      const dy = e.clientY - dragging.current.startY;
      setPos({
        x: Math.max(8, Math.min(window.innerWidth - 360, dragging.current.origX + dx)),
        y: Math.max(8, Math.min(window.innerHeight - 260, dragging.current.origY + dy)),
      });
    }
    function onUp() {
      dragging.current = null;
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      style={
        expanded
          ? { inset: "24px 24px 76px 24px" }
          : { left: `${pos.x}px`, top: `${pos.y}px`, width: "min(560px, calc(100vw - 24px))", height: "min(500px, calc(100dvh - 136px))" }
      }
      className="fixed z-50 flex max-h-[85dvh] max-w-[92vw] flex-col overflow-hidden rounded-xl border bg-card shadow-2xl"
    >
      <div
        onMouseDown={(e) => {
          if (expanded) return;
          dragging.current = {
            startX: e.clientX,
            startY: e.clientY,
            origX: pos.x,
            origY: pos.y,
          };
        }}
        className="flex cursor-move items-center justify-between border-b bg-muted/60 px-3 py-2 select-none"
      >
        <div className="flex items-center gap-2 text-xs font-semibold">
          <GripHorizontal className="size-4 text-muted-foreground" />
          <Calculator className="size-4 text-primary" />
          <span>Graphing Calculator</span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Restore size" : "Expand"}
          >
            {expanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onClose}
            aria-label="Close calculator"
          >
            <X className="size-3.5" />
          </Button>
        </div>
      </div>

      <iframe
        title="Desmos Graphing Calculator"
        src="https://www.desmos.com/calculator?embed"
        className="h-full w-full flex-1 border-0 bg-white"
      />
    </div>
  );
}
