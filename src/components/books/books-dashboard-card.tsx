import Link from "next/link";
import { Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

/** Dashboard card for the Orbis 1500+ Library: the last chapter read, or an invitation to start. */
export async function BooksDashboardCard({ userId }: { userId: string }) {
  const supabase = await createClient();
  const [last, done] = await Promise.all([
    supabase
      .from("user_book_progress")
      .select("is_completed, sat_book_chapters(slug,title,chapter_number), sat_books(slug,volume_label)")
      .eq("user_id", userId)
      .order("last_read_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("user_book_progress")
      .select("chapter_id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("is_completed", true),
  ]);
  const chapter = last.data?.sat_book_chapters;
  const book = last.data?.sat_books;
  const finished = done.count ?? 0;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#E8D9B8] bg-[#FBF7EE] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1B34] text-white">
          <Library aria-hidden className="size-5" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F7448]">Orbis 1500+ Library</p>
          {chapter && book ? (
            <p className="mt-1 text-sm text-[#0A1220]">
              Last read: <span className="font-semibold">{book.volume_label}, Chapter {chapter.chapter_number}</span> ·{" "}
              {chapter.title}. {finished} {finished === 1 ? "chapter" : "chapters"} complete.
            </p>
          ) : (
            <p className="mt-1 text-sm text-[#0A1220]">
              Five SAT textbooks with 39 chapters and a drill in every chapter. Chapter 1 of each book is free.
            </p>
          )}
        </div>
      </div>
      <Button asChild className="shrink-0">
        <Link href={chapter && book ? `/books/${book.slug}/${chapter.slug}` : "/books"}>
          {chapter && book ? "Continue reading" : "Open the library"}
        </Link>
      </Button>
    </div>
  );
}
