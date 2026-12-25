"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MathText } from "@/components/math/math-text";

const FORMULAS = [
  { label: "Area of a circle", formula: "$A = \\pi r^2$" },
  { label: "Circumference of a circle", formula: "$C = 2\\pi r$" },
  { label: "Area of a rectangle", formula: "$A = lw$" },
  { label: "Area of a triangle", formula: "$A = \\frac{1}{2}bh$" },
  { label: "Pythagorean theorem", formula: "$c^2 = a^2 + b^2$" },
  { label: "30°-60°-90° triangle", formula: "$x, \\; x\\sqrt{3}, \\; 2x$" },
  { label: "45°-45°-90° triangle", formula: "$s, \\; s, \\; s\\sqrt{2}$" },
  { label: "Volume of a rectangular prism", formula: "$V = lwh$" },
  { label: "Volume of a cylinder", formula: "$V = \\pi r^2 h$" },
  { label: "Volume of a sphere", formula: "$V = \\frac{4}{3}\\pi r^3$" },
  { label: "Volume of a cone", formula: "$V = \\frac{1}{3}\\pi r^2 h$" },
  { label: "Volume of a pyramid", formula: "$V = \\frac{1}{3}lwh$" },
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Math Reference Sheet</DialogTitle>
          <DialogDescription>
            Standard geometry formulas and angle facts available during the Math section.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {FORMULAS.map((item) => (
            <div key={item.label} className="rounded-lg border bg-background p-3">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <div className="mt-1 text-base font-medium">
                <MathText text={item.formula} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
          The number of degrees of arc in a circle is 360. The number of radians of arc in a circle is{" "}
          <MathText text="$2\pi$" />. The sum of the measures in degrees of the angles of a triangle is 180.
        </div>
      </DialogContent>
    </Dialog>
  );
}
