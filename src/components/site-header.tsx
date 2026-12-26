import Link from "next/link";
import { Radio } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ExamSwitcher } from "@/components/exam-switcher";
import { LocaleToggle } from "@/components/locale-toggle";
import { Button } from "@/components/ui/button";
import { getHomeForRole, getSessionContext } from "@/lib/auth/session";
import { getI18n } from "@/lib/i18n/server";
import { isExamTrack, type ExamTrack } from "@/lib/questions";

/** Header for public pages (home, pricing, live join). */
export async function SiteHeader() {
  const { t } = await getI18n();
  let portalHref: string | null = null;
  let activeExam: ExamTrack = "sat";

  try {
    const { user, profile } = await getSessionContext();
    if (user && !user.isAnonymous) {
      portalHref = getHomeForRole(profile?.role, profile?.active_exam);
      if (isExamTrack(profile?.active_exam)) {
        activeExam = profile.active_exam;
      }
    }
  } catch {
    portalHref = null;
  }

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5">
      <Logo />
      <nav className="flex items-center gap-2 sm:gap-3">
        <div className="hidden md:block">
          <ExamSwitcher activeExam={activeExam} navigateOnSwitch={Boolean(portalHref)} compact />
        </div>
        <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
          <Link href="/pricing">{t.portal.nav.pricing}</Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/live" className="gap-1.5">
            <Radio className="size-3.5 text-primary" />
            <span>{t.portal.nav.liveJoin}</span>
          </Link>
        </Button>
        <LocaleToggle />
        {portalHref ? (
          <Button size="sm" asChild>
            <Link href={portalHref}>{t.portal.header.openPortal}</Link>
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/login">{t.portal.header.signIn}</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">{t.portal.header.getStarted}</Link>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
