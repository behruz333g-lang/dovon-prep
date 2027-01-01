import { BookOpen } from "lucide-react";
import type { BookRow } from "@/lib/books/data";
import { cn } from "@/lib/utils";

/** A drawn book cover: the volume's accent color, its series badge, title and target band. */
export function BookCover({ book, className }: { book: BookRow; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm p-5 text-white shadow-[6px_8px_0_rgba(11,27,52,0.12)]",
        className,
      )}
      style={{ backgroundColor: book.cover_accent }}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-2 bg-black/25" />
      <div className="pl-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">{book.volume_label}</p>
        <p className="mt-1 inline-block rounded-full border border-white/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3D9A4]">
          {book.edition_badge}
        </p>
      </div>
      <div className="pl-2">
        <p className="orbis-serif text-xl font-semibold leading-tight sm:text-2xl">{book.title}</p>
        <p className="mt-2 text-sm leading-snug text-white/80">{book.subtitle}</p>
      </div>
      <div className="flex items-center justify-between pl-2 text-xs text-white/75">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen aria-hidden className="size-3.5" /> Orbis SAT
        </span>
        <span className="orbis-mono font-semibold text-[#F3D9A4]">{book.target_band}</span>
      </div>
    </div>
  );
}
