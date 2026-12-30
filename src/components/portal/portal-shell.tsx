"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  BookmarkCheck,
  Bot,
  Calculator,
  CheckSquare,
  ChevronRight,
  ClipboardList,
  Compass,
  Crown,
  Database,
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
  PanelLeftClose,
  PanelLeftOpen,
  PenTool,
  Presentation,
  Printer,
  Radio,
  Settings,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/logo";
import { OpenClassButton } from "@/components/classroom/classroom-action-buttons";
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
  public_id?: string | null;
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
  const [collapsed, setCollapsed] = React.useState(false);
  const [accessState, setAccessState] = React.useState<{
    hasFullAccess: boolean;
    source: string;
  } | null>(null);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem("orbis_sidebar_collapsed");
      if (saved === "1") setCollapsed(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("orbis_sidebar_collapsed", next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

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
        { href: "/teacher/classes", label: t.portal.nav.teacherClasses, icon: GraduationCap },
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

    const commonTail: NavItem[] = [
      { href: "/study-plan", label: t.portal.nav.studyPlan, icon: Compass, group: "core" },
      { href: "/results", label: t.portal.nav.results, icon: Award, group: "core" },
      { href: "/analytics", label: t.portal.nav.analytics, icon: BarChart3, group: "core" },
      { href: "/question-bank", label: t.portal.nav.questionBank, icon: Database, group: "core" },
      { href: "/ask-ai", label: t.portal.nav.askAi, icon: Bot, group: "ai" },
      { href: "/learn-by-teaching", label: t.portal.nav.learnByTeaching, icon: Sparkles, group: "ai" },
      { href: "/practice/weakness-drill", label: t.portal.nav.weaknessDrill, icon: Target, group: "ai" },
      { href: "/cheat-sheets", label: t.portal.nav.cheatSheets, icon: BookMarked, group: "ai" },
      { href: "/calculator", label: t.portal.nav.calculator, icon: Calculator, group: "ai" },
      { href: "/reports/progress", label: t.portal.nav.progressReport, icon: Printer, group: "ai" },
      { href: "/contests", label: t.portal.nav.contests, icon: Swords, matchExact: true, group: "compete" },
      { href: "/contests/rankings", label: t.portal.nav.contestRankings, icon: Trophy, group: "compete" },
      { href: "/leaderboards", label: t.portal.nav.leaderboards, icon: Medal, group: "compete" },
      { href: "/live", label: t.portal.nav.liveJoin, icon: Radio, group: "compete" },
    ];

    const coreTail = commonTail.filter((x) => x.group === "core");
    const aiTail = commonTail.filter((x) => x.group === "ai");
    const competeTail = commonTail.filter((x) => x.group === "compete");

    if (activeExam === "ielts") {
      return [
        { href: "/ielts/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
        { href: "/classroom", label: t.portal.nav.classroom, icon: GraduationCap, group: "core" },
        { href: "/ielts/mock-tests", label: t.portal.nav.ieltsMocks, icon: Presentation, group: "core" },
        { href: "/ielts/listening", label: t.portal.nav.ieltsListening, icon: Headphones, group: "core" },
        { href: "/ielts/reading", label: t.portal.nav.ieltsReading, icon: BookOpen, group: "core" },
        { href: "/ielts/writing", label: t.portal.nav.ieltsWriting, icon: PenTool, group: "core" },
        { href: "/ielts/speaking", label: t.portal.nav.ieltsSpeaking, icon: Mic, group: "core" },
        { href: "/ielts/vocabulary", label: t.portal.nav.ieltsVocabulary, icon: BookmarkCheck, group: "core" },
        ...coreTail,
        { href: "/ielts/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
        ...aiTail,
        ...competeTail,
      ];
    }

    if (activeExam === "multilevel") {
      return [
        { href: "/multilevel/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
        { href: "/classroom", label: t.portal.nav.classroom, icon: GraduationCap, group: "core" },
        { href: "/multilevel/mock-tests", label: t.portal.nav.multilevelMocks, icon: Presentation, group: "core" },
        { href: "/multilevel/listening", label: t.portal.nav.multilevelListening, icon: Headphones, group: "core" },
        { href: "/multilevel/reading", label: t.portal.nav.multilevelReading, icon: BookOpen, group: "core" },
        { href: "/multilevel/writing", label: t.portal.nav.multilevelWriting, icon: PenTool, group: "core" },
        { href: "/multilevel/speaking", label: t.portal.nav.multilevelSpeaking, icon: Mic, group: "core" },
        { href: "/multilevel/vocabulary", label: t.portal.nav.multilevelVocabulary, icon: BookmarkCheck, group: "core" },
        ...coreTail,
        { href: "/multilevel/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
        ...aiTail,
        ...competeTail,
      ];
    }

    return [
      { href: "/dashboard", label: t.portal.nav.dashboard, icon: LayoutDashboard, matchExact: true, group: "core" },
      { href: "/classroom", label: t.portal.nav.classroom, icon: GraduationCap, group: "core" },
      { href: "/practice", label: t.portal.nav.practice, icon: BookOpen, matchExact: true, group: "core" },
      { href: "/mock-tests", label: t.portal.nav.mockTests, icon: Presentation, group: "core" },
      { href: "/saved-words", label: t.portal.nav.savedWords, icon: BookmarkCheck, group: "core" },
      ...coreTail,
      { href: "/lessons", label: t.portal.nav.lessons, icon: GraduationCap, group: "ai" },
      { href: "/articles", label: t.portal.nav.articles, icon: FileText, group: "ai" },
      { href: "/mistake-bank", label: t.portal.nav.mistakeBank, icon: AlertTriangle, group: "ai" },
      ...aiTail,
      ...competeTail,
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

  function renderSidebarBody(isMobileDrawer: boolean) {
    const isCompact = !isMobileDrawer && collapsed;
    return (
      <div className={cn("flex h-full flex-col gap-3", isCompact ? "p-2.5" : "p-4")}>
        <div className={cn("flex items-center px-1", isCompact ? "justify-center" : "justify-between")}>
          <Link href={homeHref} onClick={() => setMobileOpen(false)}>
            <Logo compact={isCompact} />
          </Link>
          {!isMobileDrawer && !isCompact && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={toggleCollapsed}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0B1B34]"
            >
              <PanelLeftClose className="size-4" />
            </Button>
          )}
          {isMobileDrawer && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setMobileOpen(false)}
              aria-label={t.portal.common.close}
            >
              <X className="size-4" />
            </Button>
          )}
        </div>

        {!isMobileDrawer && isCompact && (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={toggleCollapsed}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="mx-auto text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0B1B34]"
          >
            <PanelLeftOpen className="size-4" />
          </Button>
        )}

        {profile.role === "teacher" && !isCompact && (
          <div className="shrink-0">
            <OpenClassButton variant="compact" size="sm" />
          </div>
        )}

        {profile.role === "student" && !isCompact && (
          <div className="shrink-0 space-y-2">
            <ExamSwitcher activeExam={activeExam} />
            <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] px-3 py-1.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0A1220]">
                <Flame className="size-3.5 text-[#8F7448]" />
                <span className="orbis-mono font-semibold">{profile.streak_days}d</span>
              </span>
              <span className="orbis-mono font-semibold text-[#0B1B34]">
                {profile.xp} XP
              </span>
            </div>
          </div>
        )}

        <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pr-0.5">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = isActive(item);
            const prevGroup = idx > 0 ? navItems[idx - 1].group : undefined;
            const showGroupHeader = !isCompact && item.group && item.group !== prevGroup;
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
                  <p className="mt-3 mb-1 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                    {groupLabel}
                  </p>
                )}
                <Link
                  href={item.href}
                  title={isCompact ? item.label : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex h-9 items-center rounded-lg text-sm font-medium transition-colors duration-150",
                    isCompact ? "justify-center px-2" : "gap-2.5 px-3",
                    active
                      ? "border-l-[2.5px] border-[#0B1B34] bg-[#F1F4F8] font-semibold text-[#0B1B34]"
                      : "text-[#475569] hover:bg-[#F1F4F8]/70 hover:text-[#0B1B34]",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </Link>
              </React.Fragment>
            );
          })}
        </nav>

        {profile.role === "student" && accessState && !isCompact && (
          <div className="shrink-0">
            {accessState.hasFullAccess ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#D6C7AC] bg-[#F7F4EE] px-3 py-2 text-xs font-semibold text-[#0B1B34]">
                <Crown className="size-4 shrink-0 text-[#8F7448]" />
                <span className="truncate">
                  {accessState.source === "b2b_class" ? "Class Full Access" : "Pro Active"}
                </span>
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#1E3A5F] bg-[#0B1B34] p-3.5 text-white transition-colors duration-150 hover:bg-[#13294B]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Crown className="size-3.5 text-[#8F7448]" />
                    <span>Upgrade to Pro</span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-[#CBD5E1]">
                    Unlock 60 Pro Mocks + AI
                  </p>
                </div>
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-[#8F7448] bg-[#13294B] text-white">
                  <ChevronRight className="size-3.5 stroke-[2.25]" />
                </span>
              </Link>
            )}
          </div>
        )}

        <div className="shrink-0 border-t border-[#E2E8F0] pt-2.5">
          <Link
            href="/settings"
            title={isCompact ? `${profile.full_name || profile.username} (${profile.public_id ?? ""})` : undefined}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "mb-2 flex items-center rounded-lg py-1.5 transition-colors hover:bg-[#F1F4F8]",
              isCompact ? "justify-center px-1" : "gap-2.5 px-2",
            )}
          >
            <Avatar className="size-8 shrink-0 border border-[#CBD5E1]">
              {profile.avatar_url ? (
                <AvatarImage src={profile.avatar_url} alt={profile.full_name} />
              ) : null}
              <AvatarFallback className="bg-[#F1F4F8] text-xs font-semibold text-[#0B1B34]">
                {initials}
              </AvatarFallback>
            </Avatar>
            {!isCompact && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#0A1220]">
                    {profile.full_name || profile.username || "Account"}
                  </p>
                  <p className="orbis-mono truncate text-[11px] text-[#64748B]">
                    {profile.public_id ? profile.public_id : profile.username ? `@${profile.username}` : "Settings"}
                  </p>
                </div>
                <Settings className="size-3.5 shrink-0 text-[#64748B]" />
              </>
            )}
          </Link>
          {!isCompact && (
            <div className="flex items-center justify-between gap-2">
              <LocaleToggle />
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="gap-1.5 text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0B1B34]"
              >
                <LogOut className="size-3.5" />
                <span>{t.auth.signOut}</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full overflow-x-clip bg-[#F7F8FA] text-[#0A1220]">
      <StudyTimeTracker activeExam={activeExam} enabled={profile.role === "student"} />
      <aside
        className={cn(
          "relative z-30 hidden shrink-0 border-r border-[#E2E8F0] bg-white transition-all duration-200 lg:block",
          collapsed ? "w-[72px]" : "w-[248px]",
        )}
      >
        <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">{renderSidebarBody(false)}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0B1B34]/30 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-[#E2E8F0] bg-white shadow-xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}

      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setMobileOpen(true)}
            aria-label={t.portal.header.menu}
            className="border-[#CBD5E1] bg-white"
          >
            <Menu className="size-4 text-[#0B1B34]" />
          </Button>
          {profile.role === "student" ? (
            <ExamSwitcher activeExam={activeExam} compact />
          ) : (
            <Link href={homeHref}>
              <Logo compact />
            </Link>
          )}
          <LocaleToggle />
        </header>
        <main className="mx-auto w-full max-w-[1440px] min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
