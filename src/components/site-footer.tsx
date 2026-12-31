import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { format } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";

/** Footer for public pages; carries the required College Board notice (contract rule 9). */
export async function SiteFooter() {
  const { t } = await getI18n();
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <p>{format(t.footer.copyright, { year: new Date().getFullYear(), brand: BRAND.name })}</p>
          <Link href="/pricing" className="text-xs underline-offset-4 hover:text-foreground hover:underline">
            {t.portal.nav.pricing}
          </Link>
          <Link href="/privacy" className="text-xs underline-offset-4 hover:text-foreground hover:underline">
            {t.footer.privacy}
          </Link>
          <Link href="/terms" className="text-xs underline-offset-4 hover:text-foreground hover:underline">
            {t.footer.terms}
          </Link>
        </div>
        <p lang="en" className="max-w-xl text-xs sm:text-right">
          {BRAND.trademarkNotice}
        </p>
      </div>
    </footer>
  );
}
