import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Lock } from "lucide-react";
import { BookCover } from "@/components/books/book-cover";
import { PortalShell } from "@/components/portal/portal-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadBooks, loadProgress } from "@/lib/books/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { books } = await loadBooks();
  const book = books.find((b) => b.slug === slug);
  return book ? { title: `${book.title}: ${book.subtitle}`, description: book.description } : {};
}

export default async function BookPage({ params }: Props) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const { slug } = await params;
  const [{ books, chapters }, progress, access] = await Promise.all([
    loadBooks(),
    loadProgress(user.id),
    getStudentAccess(user.id),
  ]);
  const book = books.find((b) => b.slug === slug);
  if (!book) notFound();

  const hasAccess = access.tier === "pro" || access.tier === "max";
  const own = chapters.filter((c) => c.book_id === book.id);
  const byChapter = new Map(progress.map((p) => [p.chapterId, p]));
  const finished = own.filter((c) => byChapter.get(c.id)?.isCompleted).length;
  const percent = own.length ? Math.round((finished / own.length) * 100) : 0;

  return (
    <PortalShell profile={profile}>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Link href="/books" className="inline-flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#0B1B34]">
          <ArrowLeft aria-hidden className="size-4" /> Library
        </Link>

        <div className="mt-6 grid gap-8 md:grid-cols-[220px_1fr]">
          <BookCover book={book} className="mx-auto w-48 md:w-full" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F7448]">{book.volume_label}</p>
            <h1 className="orbis-serif mt-2 text-3xl font-semibold text-[#0B1B34]">{book.title}</h1>
            <p className="mt-1 text-lg text-[#334155]">{book.subtitle}</p>
            <p className="mt-4 leading-7 text-[#475569]">{book.description}</p>
            <div className="mt-5 max-w-sm">
              <div className="flex justify-between text-xs text-[#64748B]">
                <span>
                  {finished} of {own.length} chapters complete
                </span>
                <span className="orbis-mono font-semibold text-[#0B1B34]">{percent}%</span>
              </div>
              <Progress value={percent} className="mt-1.5 h-1.5" aria-label="Book progress" />
            </div>
          </div>
        </div>

        <h2 className="orbis-serif mt-10 text-xl font-semibold text-[#0B1B34]">Contents</h2>
        <ol className="mt-4 divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          {own.map((c) => {
            const open = c.is_free_preview || hasAccess;
            const state = byChapter.get(c.id);
            return (
              <li key={c.id}>
                <Link
                  href={`/books/${book.slug}/${c.slug}`}
                  className="flex items-start gap-4 px-4 py-4 transition-colors hover:bg-[#F7F8FA] sm:px-5"
                >
                  <span className="orbis-mono mt-0.5 w-7 shrink-0 text-sm font-semibold text-[#94A3B8]">
                    {String(c.chapter_number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-[#0B1B34]">{c.title}</span>
                    <span className="mt-1 block text-sm text-[#475569]">{c.subtitle}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <Clock aria-hidden className="size-3.5" /> {c.estimated_minutes} min
                      </span>
                      <span>{c.difficulty_level}</span>
                      {c.is_free_preview && (
                        <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 font-medium text-[#047857]">Free preview</span>
                      )}
                      {state && state.drillTotal > 0 && (
                        <span>
                          Drill {state.drillScore}/{state.drillTotal}
                        </span>
                      )}
                    </span>
                  </span>
                  {state?.isCompleted ? (
                    <CheckCircle2 aria-label="Completed" className="mt-0.5 size-5 shrink-0 text-[#15803D]" />
                  ) : open ? null : (
                    <Lock aria-label="Pro chapter" className="mt-0.5 size-5 shrink-0 text-[#94A3B8]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ol>

        {!hasAccess && (
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/pricing">Unlock every chapter with Pro</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/classroom">Join with Class Code</Link>
            </Button>
          </div>
        )}
      </div>
    </PortalShell>
  );
}
