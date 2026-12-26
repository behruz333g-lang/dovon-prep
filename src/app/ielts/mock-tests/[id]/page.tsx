import { renderMultiMockAttemptPage } from "@/lib/multi-exam/loaders";
export default async function IeltsMockAttemptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return renderMultiMockAttemptPage("ielts", id);
}
