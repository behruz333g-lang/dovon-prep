"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  BookOpen,
  BookmarkCheck,
  Bot,
  Calculator,
  CheckSquare,
  ClipboardList,
  Compass,
  Crown,
  FileText,
  FileUp,
  Flame,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  LogOut,
  Medal,
  Menu,
  Mic,
  PenTool,
  Presentation,
  Printer,
  Radio,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Trophy,
  User,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/logo";
import { ExamSwitcher } from "@/components/exam-switcher";
import { LocaleToggle } from "@/components/locale-toggle";
import { StudyTimeTracker } from "@/components/portal/study-time-tracker";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/provider";
import { getExamHomeRoute, isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface PortalProfileSummary {
  id: string;
  full_name: string;
  username: string | null;
  role: string | null;
  active_exam?: string | null;
  avatar_url: string | null;
  xp: number;
  streak_days: number;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchExact?: boolean;
  group?: "core" | "ai" | "compete";
}

export function PortalShell({
  profile,
  children,
}: {
  profile: PortalProfileSummary;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [accessState, setAccessState] = React.useState<{
    hasFullAccess: boolean;
    source: string;
  } | null>(null);

  React.useEffect(() => {
    if (profile.role !== "student") return;
    let active = true;
    const supabase = createClient();
    void supabase.rpc("get_student_access_status").then(({ data }) => {
      if (!active || !data || typeof data !== "object") return;
      const obj = data as { has_full_access?: boolean; access_source?: string };
      setAccessState({
        hasFullAccess: Boolean(obj.has_full_access),
        source: obj.access_source ?? "free",
      });
    });
    return () => {
      active = false;
    };
  }, [profile.role]);

  const activeExam: ExamTrack = React.useMemo(() => {
    if (pathname.startsWith("/ielts")) return "ielts";
    if (pathname.startsWith("/multilevel")) return "multilevel";
    if (
      pathname === "/dashboard" ||
      (pathname.startsWith("/practice") && !pathname.startsWith("/practice/weakness-drill")) ||
      pathname.startsWith("/mock-tests") ||
      pathname.startsWith("/mistake-bank") ||
      pathname.startsWith("/articles") ||
      pathname.startsWith("/lessons")
    ) {
      return "sat";
    }
    return isExamTrack(profile.active_exam) ? profile.active_exam : "sat";
  }, [pathname, profile.active_exam]);

  const navItems: NavItem[] = React.useMemo(() => {
    if (profile.role === "teacher") {
      return [
        { href: "/teacher", label: t.portal.nav.teacherOverview, icon: LayoutDashboard, matchExact: true },
        { href: "/teacher/classes", label: t.portal.nav.teacherClasses, icon: Users },
        { href: "/teacher/assignments", label: t.portal.nav.teacherAssignments, icon: ClipboardList },
        { href: "/teacher/grading", label: t.portal.nav.teacherGrading, icon: CheckSquare },
        { href: "/teacher/import", label: t.portal.nav.teacherImport, icon: FileUp },
        { href: "/teacher/live", label: t.portal.nav.teacherLive, icon: Radio },
        { href: "/pricing", label: t.portal.nav.pricing, icon: Sparkles },
      ];
    }
    if (profile.role === "admin") {
      return [
        { href: "/admin", label: t.portal.nav.adminPanel, icon: ShieldCheck, matchExact: true },
        { href: "/teacher/import", label: t.portal.nav.teacherImport, icon: FileUp },
        { href: "/pricing", label: t.portal.nav.pricing, icon: Sparkles },
      ];
    }
    if (activeExam === "ielts") {
      return [
        { href: "/ielts/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
        { href: "/ielts/mock-tests", label: t.portal.nav.ieltsMocks, icon: Presentation, group: "core" },
        { href: "/ielts/listening", label: t.portal.nav.ieltsListening, icon: Headphones, group: "core" },
        { href: "/ielts/reading", label: t.portal.nav.ieltsReading, icon: BookOpen, group: "core" },
        { href: "/ielts/writing", label: t.portal.nav.ieltsWriting, icon: PenTool, group: "core" },
        { href: "/ielts/speaking", label: t.portal.nav.ieltsSpeaking, icon: Mic, group: "core" },
        { href: "/ielts/vocabulary", label: t.portal.nav.ieltsVocabulary, icon: BookmarkCheck, group: "core" },
        { href: "/study-plan", label: t.portal.nav.studyPlan, icon: Compass, group: "core" },
        { href: "/analytics", label: t.portal.nav.analytics, icon: BarChart3, group: "core" },
        { href: "/ielts/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
        { href: "/ask-ai", label: t.portal.nav.askAi, icon: Bot, group: "ai" },
        { href: "/learn-by-teaching", label: t.portal.nav.learnByTeaching, icon: Sparkles, group: "ai" },
        { href: "/practice/weakness-drill", label: t.portal.nav.weaknessDrill, icon: Target, group: "ai" },
        { href: "/cheat-sheets", label: t.portal.nav.cheatSheets, icon: BookMarked, group: "ai" },
        { href: "/calculator", label: t.portal.nav.calculator, icon: Calculator, group: "ai" },
        { href: "/reports/progress", label: t.portal.nav.progressReport, icon: Printer, group: "ai" },
        { href: "/contests", label: t.portal.nav.contests, icon: Swords, matchExact: true, group: "compete" },
        { href: "/contests/rankings", label: t.portal.nav.contestRankings, icon: Trophy, group: "compete" },
        { href: "/leaderboards", label: t.portal.nav.leaderboards, icon: Medal, group: "compete" },
        { href: "/classes", label: t.portal.nav.classes, icon: Users, group: "compete" },
        { href: "/live", label: t.portal.nav.liveJoin, icon: Radio, group: "compete" },
      ];
    }
    if (activeExam === "multilevel") {
      return [
        { href: "/multilevel/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
        { href: "/multilevel/mock-tests", label: t.portal.nav.multilevelMocks, icon: Presentation, group: "core" },
        { href: "/multilevel/listening", label: t.portal.nav.multilevelListening, icon: Headphones, group: "core" },
        { href: "/multilevel/reading", label: t.portal.nav.multilevelReading, icon: BookOpen, group: "core" },
        { href: "/multilevel/writing", label: t.portal.nav.multilevelWriting, icon: PenTool, group: "core" },
        { href: "/multilevel/speaking", label: t.portal.nav.multilevelSpeaking, icon: Mic, group: "core" },
        { href: "/multilevel/vocabulary", label: t.portal.nav.multilevelVocabulary, icon: BookmarkCheck, group: "core" },
        { href: "/study-plan", label: t.portal.nav.studyPlan, icon: Compass, group: "core" },
        { href: "/analytics", label: t.portal.nav.analytics, icon: BarChart3, group: "core" },
        { href: "/multilevel/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
        { href: "/ask-ai", label: t.portal.nav.askAi, icon: Bot, group: "ai" },
        { href: "/learn-by-teaching", label: t.portal.nav.learnByTeaching, icon: Sparkles, group: "ai" },
        { href: "/practice/weakness-drill", label: t.portal.nav.weaknessDrill, icon: Target, group: "ai" },
        { href: "/cheat-sheets", label: t.portal.nav.cheatSheets, icon: BookMarked, group: "ai" },
        { href: "/calculator", label: t.portal.nav.calculator, icon: Calculator, group: "ai" },
        { href: "/reports/progress", label: t.portal.nav.progressReport, icon: Printer, group: "ai" },
        { href: "/contests", label: t.portal.nav.contests, icon: Swords, matchExact: true, group: "compete" },
        { href: "/contests/rankings", label: t.portal.nav.contestRankings, icon: Trophy, group: "compete" },
        { href: "/leaderboards", label: t.portal.nav.leaderboards, icon: Medal, group: "compete" },
        { href: "/classes", label: t.portal.nav.classes, icon: Users, group: "compete" },
        { href: "/live", label: t.portal.nav.liveJoin, icon: Radio, group: "compete" },
      ];
    }
    return [
      { href: "/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
      { href: "/mock-tests", label: t.portal.nav.mockTests, icon: Presentation, group: "core" },
      { href: "/practice", label: t.portal.nav.practice, icon: BookOpen, matchExact: true, group: "core" },
      { href: "/study-plan", label: t.portal.nav.studyPlan, icon: Compass, group: "core" },
      { href: "/analytics", label: t.portal.nav.analytics, icon: BarChart3, group: "core" },
      { href: "/saved-words", label: t.portal.nav.savedWords, icon: BookmarkCheck, group: "core" },
      { href: "/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
      { href: "/articles", label: t.portal.nav.articles, icon: FileText, group: "ai" },
      { href: "/ask-ai", label: t.portal.nav.askAi, icon: Bot, group: "ai" },
      { href: "/learn-by-teaching", label: t.portal.nav.learnByTeaching, icon: Sparkles, group: "ai" },
      { href: "/practice/weakness-drill", label: t.portal.nav.weaknessDrill, icon: Target, group: "ai" },
      { href: "/mistake-bank", label: t.portal.nav.mistakeBank, icon: AlertTriangle, group: "ai" },
      { href: "/cheat-sheets", label: t.portal.nav.cheatSheets, icon: BookMarked, group: "ai" },
      { href: "/calculator", label: t.portal.nav.calculator, icon: Calculator, group: "ai" },
      { href: "/reports/progress", label: t.portal.nav.progressReport, icon: Printer, group: "ai" },
      { href: "/contests", label: t.portal.nav.contests, icon: Swords, matchExact: true, group: "compete" },
      { href: "/contests/rankings", label: t.portal.nav.contestRankings, icon: Trophy, group: "compete" },
      { href: "/leaderboards", label: t.portal.nav.leaderboards, icon: Medal, group: "compete" },
      { href: "/classes", label: t.portal.nav.classes, icon: Users, group: "compete" },
      { href: "/live", label: t.portal.nav.liveJoin, icon: Radio, group: "compete" },
    ];
  }, [activeExam, profile.role, t]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success(t.auth.signedOut);
    router.push("/login");
    router.refresh();
  }

  const initials = (profile.full_name || profile.username || "U")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const homeHref =
    profile.role === "teacher"
      ? "/teacher"
      : profile.role === "admin"
        ? "/admin"
        : getExamHomeRoute(activeExam);

  const isActive = (item: NavItem) => {
    if (item.matchExact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between px-1">
        <Link href={homeHref}>
          <Logo />
        </Link>
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label={t.portal.common.close}
        >
          <X className="size-4" />
        </Button>
      </div>

      {profile.role === "student" && (
        <div className="space-y-2">
          <ExamSwitcher activeExam={activeExam} />
          <div className="flex items-center justify-between rounded-xl border bg-background px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Flame className="size-4 text-summit" />
              <span className="font-mono font-semibold">{profile.streak_days}</span>
            </span>
            <span className="font-mono font-semibold text-summit-foreground">
              {profile.xp} XP
            </span>
          </div>
        </div>
      )}

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto pr-1">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const active = isActive(item);
          const prevGroup = idx > 0 ? navItems[idx - 1].group : undefined;
          const showGroupHeader = item.group && item.group !== prevGroup;
          const groupLabel =
            item.group === "core"
              ? "Core Study"
              : item.group === "ai"
                ? "AI & Mastery"
                : item.group === "compete"
                  ? "Compete & Social"
                  : null;
          return (
            <React.Fragment key={item.href}>
              {showGroupHeader && groupLabel && (
                <p className="mt-2.5 mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                  {groupLabel}
                </p>
              )}
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            </React.Fragment>
          );
        })}
      </nav>

      {profile.role === "student" && accessState && (
        accessState.hasFullAccess ? (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <Crown className="size-4 shrink-0" />
            <span>
              {accessState.source === "b2b_class" ? "Class Full Access" : "Pro Active"}
            </span>
          </div>
        ) : (
          <Link
            href="/pricing"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white shadow-sm transition hover:opacity-95"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Crown className="size-3.5" />
              <span>Upgrade to Pro</span>
            </div>
            <p className="mt-0.5 text-[11px] text-blue-100">
              Unlock 60 Pro Mocks + Daily AI
            </p>
          </Link>
        )
      )}

      <div className="border-t pt-3">
        {profile.username && (
          <Link
            href={`/profile/${profile.username}`}
            onClick={() => setMobileOpen(false)}
            className="mb-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
          >
            <Avatar className="size-8">
              {profile.avatar_url ? (
                <AvatarImage src={profile.avatar_url} alt={profile.full_name} />
              ) : null}
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{profile.full_name || profile.username}</p>
              <p className="truncate text-xs text-muted-foreground">@{profile.username}</p>
            </div>
            <User className="size-3.5 text-muted-foreground" />
          </Link>
        )}
        <div className="flex items-center justify-between gap-2">
          <LocaleToggle />
          <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-1.5 text-muted-foreground">
            <LogOut className="size-3.5" />
            <span>{t.auth.signOut}</span>
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh bg-background">
      <StudyTimeTracker activeExam={activeExam} enabled={profile.role === "student"} />
      <aside className="hidden w-64 shrink-0 border-r bg-card lg:block">
        <div className="sticky top-0 h-dvh">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/25 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r bg-card shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b bg-background/90 px-4 py-3 backdrop-blur-sm lg:hidden">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setMobileOpen(true)}
            aria-label={t.portal.header.menu}
          >
            <Menu className="size-4" />
          </Button>
          {profile.role === "student" ? (
            <ExamSwitcher activeExam={activeExam} compact />
          ) : (
            <Link href={homeHref}>
              <Logo />
            </Link>
          )}
          <LocaleToggle />
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
