import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";
import { BookCover } from "@/components/books/book-cover";
import { PortalShell } from "@/components/portal/portal-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadBooks, loadProgress } from "@/lib/books/data";

export const metadata: Metadata = {
  title: "Orbis 1500+ Library",
  description: "Five Orbis SAT textbooks: two Math volumes, two English volumes and the Essential Lexicon.",
};

export default async function BooksPage() {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const [{ books, chapters }, progress, access] = await Promise.all([
    loadBooks(),
    loadProgress(user.id),
    getStudentAccess(user.id),
  ]);
  const hasAccess = access.tier === "pro" || access.tier === "max";
  const done = new Set(progress.filter((p) => p.isCompleted).map((p) => p.chapterId));
  const totalWords = chapters.reduce((sum, c) => sum + c.word_count, 0);

  return (
    <PortalShell profile={profile}>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F7448]">Orbis SAT 1500+ Series</p>
          <h1 className="orbis-serif mt-2 text-3xl font-semibold text-[#0B1B34] sm:text-4xl">The Orbis Library</h1>
          <p className="mt-3 text-[#475569]">
            Five textbooks written for the Digital SAT®: {chapters.length} chapters and{" "}
            {Math.round(totalWords / 1000)},000+ words of teaching, each chapter ending in a drill of real bank questions.
            Chapter 1 of every book is free.
          </p>
        </header>

        {!hasAccess && (
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#E8D9B8] bg-[#FBF7EE] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm text-[#5B4A2E]">
              <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0" />
              You are reading the free previews. Orbis Pro opens all {chapters.length} chapters, every drill and the
              printable edition.
            </p>
            <div className="flex shrink-0 gap-2">
              <Button asChild size="sm">
                <Link href="/pricing">See Pro plans</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href="/classroom">Join with Class Code</Link>
              </Button>
            </div>
          </div>
        )}

        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => {
            const own = chapters.filter((c) => c.book_id === book.id);
            const finished = own.filter((c) => done.has(c.id)).length;
            const percent = own.length ? Math.round((finished / own.length) * 100) : 0;
            const next = own.find((c) => !done.has(c.id) && (c.is_free_preview || hasAccess)) ?? own[0];
            return (
              <li key={book.id} className="flex flex-col">
                <Link href={`/books/${book.slug}`} className="group block" aria-label={`${book.title}, ${book.volume_label}`}>
                  <BookCover book={book} className="transition-transform group-hover:-translate-y-1" />
                </Link>
                <p className="mt-4 text-sm leading-6 text-[#475569]">{book.description}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
                  <span>
                    {finished} of {own.length} chapters complete
                  </span>
                  <span className="orbis-mono font-semibold text-[#0B1B34]">{percent}%</span>
                </div>
                <Progress value={percent} className="mt-1.5 h-1.5" aria-label={`${book.title} progress`} />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {next && (
                    <Button asChild size="sm">
                      <Link href={`/books/${book.slug}/${next.slug}`}>
                        {finished === 0 ? "Start reading" : finished === own.length ? "Review" : "Continue"}
                      </Link>
                    </Button>
                  )}
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/books/${book.slug}`}>Contents</Link>
                  </Button>
                  {hasAccess ? (
                    finished === own.length && own.length > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D]">
                        <CheckCircle2 aria-hidden className="size-3.5" /> Finished
                      </span>
                    ) : null
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <Lock aria-hidden className="size-3.5" /> {own.length - 1} chapters with Pro
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </PortalShell>
  );
}
