import { renderLessonPage } from "@/lib/lessons/pages";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderLessonPage("ielts", slug);
}
