"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MathText } from "@/components/math/math-text";

interface RefItem {
  label: string;
  formula: string;
  svg: React.ReactNode;
}

const FORMULAS: RefItem[] = [
  {
    label: "Circle",
    formula: "$A = \\pi r^2 \\quad C = 2\\pi r$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <circle cx="40" cy="30" r="22" />
        <line x1="40" y1="30" x2="62" y2="30" />
        <circle cx="40" cy="30" r="1.5" fill="#0B1B34" />
        <text x="49" y="26" className="fill-[#0B1B34] stroke-none text-[10px] italic">r</text>
      </svg>
    ),
  },
  {
    label: "Rectangle",
    formula: "$A = lw$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <rect x="14" y="14" width="52" height="32" />
        <text x="38" y="56" className="fill-[#0B1B34] stroke-none text-[10px] italic">l</text>
        <text x="69" y="33" className="fill-[#0B1B34] stroke-none text-[10px] italic">w</text>
      </svg>
    ),
  },
  {
    label: "Triangle",
    formula: "$A = \\frac{1}{2}bh$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <polygon points="12,48 68,48 44,12" />
        <line x1="44" y1="12" x2="44" y2="48" strokeDasharray="3 2" />
        <text x="38" y="57" className="fill-[#0B1B34] stroke-none text-[10px] italic">b</text>
        <text x="47" y="34" className="fill-[#0B1B34] stroke-none text-[10px] italic">h</text>
      </svg>
    ),
  },
  {
    label: "Right Triangle",
    formula: "$c^2 = a^2 + b^2$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <polygon points="16,48 64,48 16,12" />
        <polyline points="16,41 23,41 23,48" />
        <text x="8" y="32" className="fill-[#0B1B34] stroke-none text-[10px] italic">a</text>
        <text x="38" y="57" className="fill-[#0B1B34] stroke-none text-[10px] italic">b</text>
        <text x="42" y="27" className="fill-[#0B1B34] stroke-none text-[10px] italic">c</text>
      </svg>
    ),
  },
  {
    label: "30°–60°–90° Special Triangle",
    formula: "$x, \\; x\\sqrt{3}, \\; 2x$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <polygon points="14,48 66,48 14,16" />
        <polyline points="14,42 20,42 20,48" />
        <text x="6" y="34" className="fill-[#0B1B34] stroke-none text-[9px]">x</text>
        <text x="34" y="57" className="fill-[#0B1B34] stroke-none text-[9px]">x√3</text>
        <text x="42" y="28" className="fill-[#0B1B34] stroke-none text-[9px]">2x</text>
      </svg>
    ),
  },
  {
    label: "45°–45°–90° Special Triangle",
    formula: "$s, \\; s, \\; s\\sqrt{2}$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.6">
        <polygon points="20,48 60,48 20,12" />
        <polyline points="20,42 26,42 26,48" />
        <text x="11" y="33" className="fill-[#0B1B34] stroke-none text-[9px]">s</text>
        <text x="38" y="57" className="fill-[#0B1B34] stroke-none text-[9px]">s</text>
        <text x="43" y="27" className="fill-[#0B1B34] stroke-none text-[9px]">s√2</text>
      </svg>
    ),
  },
  {
    label: "Rectangular Prism",
    formula: "$V = lwh$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.5">
        <rect x="14" y="22" width="38" height="26" />
        <polygon points="14,22 28,12 66,12 52,22" />
        <polyline points="52,48 66,38 66,12" />
        <text x="30" y="57" className="fill-[#0B1B34] stroke-none text-[9px]">l</text>
        <text x="61" y="45" className="fill-[#0B1B34] stroke-none text-[9px]">w</text>
        <text x="70" y="27" className="fill-[#0B1B34] stroke-none text-[9px]">h</text>
      </svg>
    ),
  },
  {
    label: "Cylinder",
    formula: "$V = \\pi r^2 h$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.5">
        <ellipse cx="40" cy="14" rx="18" ry="6" />
        <path d="M22 14 V46 A18 6 0 0 0 58 46 V14" />
        <line x1="40" y1="14" x2="58" y2="14" />
        <text x="48" y="11" className="fill-[#0B1B34] stroke-none text-[9px]">r</text>
        <text x="62" y="33" className="fill-[#0B1B34] stroke-none text-[9px]">h</text>
      </svg>
    ),
  },
  {
    label: "Sphere & Cone",
    formula: "$V = \\frac{4}{3}\\pi r^3 \\quad V = \\frac{1}{3}\\pi r^2 h$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.5">
        <circle cx="24" cy="32" r="15" />
        <ellipse cx="24" cy="32" rx="15" ry="5" strokeDasharray="3 2" />
        <ellipse cx="58" cy="46" rx="12" ry="4" />
        <polyline points="46,46 58,14 70,46" />
      </svg>
    ),
  },
  {
    label: "Pyramid",
    formula: "$V = \\frac{1}{3}lwh$",
    svg: (
      <svg viewBox="0 0 80 60" className="h-14 w-20 stroke-[#0B1B34]" fill="none" strokeWidth="1.5">
        <polygon points="18,46 50,46 62,36 30,36" />
        <polyline points="18,46 40,12 50,46" />
        <line x1="40" y1="12" x2="62" y2="36" />
        <line x1="40" y1="12" x2="40" y2="41" strokeDasharray="3 2" />
      </svg>
    ),
  },
];

export function ReferenceSheetModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto bg-[#FFFFFF]">
        <DialogHeader>
          <DialogTitle className="text-[#0B1B34]">Official SAT® Math Reference Sheet</DialogTitle>
          <DialogDescription>
            Standard geometry diagrams and formulas available throughout both Math modules.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {FORMULAS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3"
            >
              <div className="shrink-0">{item.svg}</div>
              <div>
                <p className="text-xs font-semibold text-[#475569]">{item.label}</p>
                <div className="mt-1 text-sm font-medium text-[#0A1220]">
                  <MathText text={item.formula} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-1 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]/60 p-3.5 text-xs leading-relaxed text-[#475569]">
          <p>• The number of degrees of arc in a circle is 360.</p>
          <p>
            • The number of radians of arc in a circle is <MathText text="$2\pi$" />.
          </p>
          <p>• The sum of the measures in degrees of the angles of a triangle is 180.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
