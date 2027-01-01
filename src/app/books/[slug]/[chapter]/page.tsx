import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterReader } from "@/components/books/chapter-reader";
import { PortalShell } from "@/components/portal/portal-shell";
import { getStudentAccess } from "@/lib/access/student-access";
import { requireOnboardedUser } from "@/lib/auth/session";
import { loadBooks, loadChapterBody, loadProgress } from "@/lib/books/data";

type Props = { params: Promise<{ slug: string; chapter: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, chapter } = await params;
  const { books, chapters } = await loadBooks();
  const book = books.find((b) => b.slug === slug);
  const row = book && chapters.find((c) => c.book_id === book.id && c.slug === chapter);
  return row ? { title: `${row.title} · ${book.volume_label}`, description: row.subtitle } : {};
}

export default async function ChapterPage({ params }: Props) {
  const { user, profile } = await requireOnboardedUser(["student"]);
  const { slug, chapter: chapterSlug } = await params;
  const [{ books, chapters }, progress, access] = await Promise.all([
    loadBooks(),
    loadProgress(user.id),
    getStudentAccess(user.id),
  ]);
  const book = books.find((b) => b.slug === slug);
  if (!book) notFound();
  const own = chapters.filter((c) => c.book_id === book.id);
  const chapter = own.find((c) => c.slug === chapterSlug);
  if (!chapter) notFound();

  const hasAccess = access.tier === "pro" || access.tier === "max";
  const body = await loadChapterBody(chapter, hasAccess);
  const index = own.indexOf(chapter);

  return (
    <PortalShell profile={profile}>
      <ChapterReader
        key={chapter.id}
        book={book}
        chapters={own}
        chapter={chapter}
        next={own[index + 1] ?? null}
        body={body}
        hasAccess={hasAccess}
        licenseId={profile.public_id}
        progress={progress.filter((p) => own.some((c) => c.id === p.chapterId))}
      />
    </PortalShell>
  );
}
