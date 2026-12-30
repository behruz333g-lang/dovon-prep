import { redirect } from "next/navigation";

export default async function LegacyClassesRedirect({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  redirect(code ? `/classroom?code=${encodeURIComponent(code)}` : "/classroom");
}
