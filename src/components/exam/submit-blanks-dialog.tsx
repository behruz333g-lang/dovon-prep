"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/** Asks before work with unanswered questions is handed in. */
export function SubmitBlanksDialog({
  open,
  blanks,
  submitLabel,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  blanks: number;
  submitLabel: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#FFFFFF] text-[#0A1220]">
        <DialogHeader>
          <DialogTitle>
            {blanks === 1 ? "1 question is unanswered" : `${blanks} questions are unanswered`}
          </DialogTitle>
          <DialogDescription>
            Unanswered questions count as incorrect. There is no penalty for guessing, and you
            can&apos;t change your answers after you submit.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Keep Working
          </Button>
          <Button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onConfirm();
            }}
            className="bg-[#0B1B34] text-[#FFFFFF] hover:bg-[#13294B]"
          >
            {submitLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
