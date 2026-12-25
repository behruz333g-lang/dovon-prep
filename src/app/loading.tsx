import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/lib/i18n/server";

/** Default skeleton for any route without its own loading.tsx. */
export default async function Loading() {
  const { t } = await getI18n();
  return (
    <div role="status" aria-live="polite" className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
      <span className="sr-only">{t.loading.label}</span>
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-12 w-full max-w-2xl" />
      <Skeleton className="h-5 w-full max-w-xl" />
      <div className="grid gap-4 pt-4 md:grid-cols-3">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}
