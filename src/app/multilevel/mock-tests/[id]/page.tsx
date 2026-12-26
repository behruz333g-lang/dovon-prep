import { renderMultiMockAttemptPage } from "@/lib/multi-exam/loaders";
export default async function MultilevelMockAttemptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return renderMultiMockAttemptPage("multilevel", id);
}
