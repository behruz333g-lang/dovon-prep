"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  EyeOff,
  Lock,
  Search,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { startBankSetAction } from "@/app/question-bank/actions";
import { FocusQuestionSolver, type FocusQuestion } from "@/components/focus/focus-question-solver";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { BankFacets } from "@/lib/question-bank/data";
import type { BankRow } from "@/lib/question-bank/rows";
import {
  BANK_DIFFICULTIES,
  BANK_FORMATS,
  BANK_PAGE_SIZE,
  BANK_POOLS,
  BANK_SECTIONS,
  BANK_STATUSES,
  BANK_TAXONOMY,
  bankHref,
  type BankDifficulty,
  type BankFilters,
} from "@/lib/question-bank/taxonomy";
import { cn } from "@/lib/utils";

const DIFFICULTY_STYLE: Record<string, string> = {
  easy: "border-emerald-200 bg-emerald-50 text-emerald-800",
  medium: "border-sky-200 bg-sky-50 text-sky-800",
  hard: "border-rose-200 bg-rose-50 text-rose-800",
  elite: "border-[#C9A96A] bg-[#FBF3E2] text-[#6B5230]",
};

function toParams(filters: BankFilters): Record<string, string> {
  const href = bankHref(filters, { page: filters.page });
  const query = href.split("?")[1] ?? "";
  return Object.fromEntries(new URLSearchParams(query).entries());
}

function Pill({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition",
        active
          ? "border-[#0B1B34] bg-[#0B1B34] text-white"
          : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#8F7448] hover:text-[#0B1B34]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function StatusIcon({ status }: { status: BankRow["status"] }) {
  if (status === "correct") return <CheckCircle2 aria-label="Answered correctly" className="size-4 text-emerald-600" />;
  if (status === "missed") return <XCircle aria-label="Missed last time" className="size-4 text-rose-600" />;
  return <Circle aria-label="Not attempted" className="size-4 text-[#CBD5E1]" />;
}

export function QuestionBankBrowser({
  filters,
  facets,
  total,
  rows,
  fullAccess,
  bookmarkedIds,
}: {
  filters: BankFilters;
  facets: BankFacets;
  total: number;
  rows: BankRow[];
  fullAccess: boolean;
  bookmarkedIds: string[];
}) {
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();
  const [search, setSearch] = React.useState(filters.search);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);
  const [session, setSession] = React.useState<{ title: string; questions: FocusQuestion[]; index: number } | null>(
    null,
  );
  const [starting, setStarting] = React.useState<number | null>(null);
  const solvedRef = React.useRef(false);

  React.useEffect(() => setSearch(filters.search), [filters.search]);

  const go = React.useCallback(
    (patch: Partial<BankFilters>) => {
      startTransition(() => router.push(bankHref(filters, patch), { scroll: false }));
    },
    [filters, router],
  );

  const sectionSkills = facets.skills.filter((s) => s.section === filters.section);
  const sectionTotals = Object.fromEntries(
    BANK_SECTIONS.map((sec) => [
      sec.key,
      facets.skills.filter((s) => s.section === sec.key).reduce((sum, s) => sum + s.n, 0),
    ]),
  );
  const done = sectionSkills.reduce((sum, s) => sum + s.done, 0);
  const correct = sectionSkills.reduce((sum, s) => sum + s.correct, 0);
  const sectionTotal = sectionTotals[filters.section] ?? 0;
  const freeTotal = facets.skills.reduce((sum, s) => sum + s.free, 0);
  const skillCount = (skill: string) => sectionSkills.find((s) => s.skill === skill);
  const difficultyCount = (d: string) =>
    facets.difficulty.find((x) => x.section === filters.section && x.value === d)?.n ?? 0;
  const formatCount = (f: string) =>
    f === "all" ? sectionTotal : (facets.format.find((x) => x.section === filters.section && x.value === f)?.n ?? 0);

  const pages = Math.max(1, Math.ceil(total / BANK_PAGE_SIZE));
  const openRows = rows.filter((r) => r.question);

  function toggle<T extends string>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  }

  function toggleDomain(domain: string, skills: string[]) {
    go({ domains: toggle(filters.domains, domain), skills: filters.skills.filter((s) => !skills.includes(s)) });
  }

  function toggleSkill(domain: string, skill: string) {
    go({ skills: toggle(filters.skills, skill), domains: filters.domains.filter((d) => d !== domain) });
  }

  function openRow(row: BankRow) {
    if (!row.question) {
      setUpgradeOpen(true);
      return;
    }
    const questions = openRows.flatMap((r) => (r.question ? [r.question] : []));
    setSession({
      title: "Question Bank",
      questions,
      index: Math.max(0, questions.findIndex((q) => q.id === row.id)),
    });
  }

  async function startSet(count: 10 | 20 | 30) {
    setStarting(count);
    const result = await startBankSetAction({ params: toParams(filters), count });
    setStarting(null);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    if (result.questions.length < count) {
      toast.message(`${result.questions.length} questions match these filters, so the set is shorter.`);
    }
    setSession({ title: `Custom Practice Set · ${result.questions.length} questions`, questions: result.questions, index: 0 });
  }

  const selectedCount = filters.domains.length + filters.skills.length;
  const skillTree = (
    <>
          {BANK_TAXONOMY[filters.section].map(({ domain, skills }) => {
        const domainN = skills.reduce((sum, s) => sum + (skillCount(s)?.n ?? 0), 0);
        const domainSelected = filters.domains.includes(domain);
        return (
          <div
            key={domain}
            className={cn(
              "rounded-xl border bg-white",
              domainSelected ? "border-[#0B1B34] ring-1 ring-[#0B1B34]/15" : "border-[#E2E8F0]",
            )}
          >
            <button
              type="button"
              onClick={() => toggleDomain(domain, skills)}
              aria-pressed={domainSelected}
              className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
            >
              <span className="text-sm font-semibold text-[#0B1B34]">{domain}</span>
              <span className="font-mono text-xs text-[#64748B]">{domainN}</span>
            </button>
            <ul className="space-y-1 border-t border-[#E2E8F0]/70 px-2 py-2">
              {skills.map((skill) => {
                const facet = skillCount(skill);
                const n = facet?.n ?? 0;
                const selected = filters.skills.includes(skill) || domainSelected;
                return (
                  <li key={skill}>
                    <button
                      type="button"
                      onClick={() => toggleSkill(domain, skill)}
                      aria-pressed={filters.skills.includes(skill)}
                      className={cn(
                        "w-full rounded-lg px-2 py-1.5 text-left transition",
                        selected ? "bg-[#EEF2F7]" : "hover:bg-[#F7F8FA]",
                      )}
                    >
                      <span className="flex items-center justify-between gap-2 text-xs">
                        <span className={cn("font-medium", selected ? "text-[#0B1B34]" : "text-[#475569]")}>{skill}</span>
                        <span className="shrink-0 font-mono text-[#64748B]">
                          {facet?.done ?? 0}/{n}
                        </span>
                      </span>
                      <span className="mt-1 block h-1 overflow-hidden rounded-full bg-[#EEF2F7]">
                        <span
                          className="block h-full rounded-full bg-[#8F7448]"
                          style={{ width: `${n ? Math.min(100, ((facet?.done ?? 0) / n) * 100) : 0}%` }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </>
  );

  if (session) {
    return (
      <FocusQuestionSolver
        title={session.title}
        questions={session.questions}
        initialIndex={session.index}
        initialBookmarkedIds={bookmarkedIds}
        onQuestionSolved={() => {
          solvedRef.current = true;
        }}
        onExit={() => {
          setSession(null);
          if (solvedRef.current) {
            solvedRef.current = false;
            router.refresh();
          }
        }}
      />
    );
  }

  return (
    <div className={cn("space-y-6 transition-opacity", pending && "opacity-70")} aria-busy={pending}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F7448]">8 domains · 29 skills</p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0B1B34] sm:text-3xl">Digital SAT® Question Bank</h1>
          <p className="mt-1 max-w-2xl text-sm text-[#475569]">
            Filter by domain, skill and difficulty, open any question in the focus solver, or start a random set.
            Answers and explanations appear only after you answer.
          </p>
        </div>
        <div className="min-w-56 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
          <p className="text-xs font-semibold text-[#475569]">
            Your progress in {filters.section === "math" ? "Math" : "Reading & Writing"}
          </p>
          <p className="mt-1 font-mono text-sm text-[#0B1B34]">
            {done.toLocaleString("en-US")} / {sectionTotal.toLocaleString("en-US")} attempted ·{" "}
            {done > 0 ? Math.round((correct / done) * 100) : 0}% correct
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EEF2F7]">
            <div
              className="h-full rounded-full bg-[#0B1B34]"
              style={{ width: `${sectionTotal ? Math.min(100, (done / sectionTotal) * 100) : 0}%` }}
            />
          </div>
        </div>
      </header>

      {!fullAccess && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8D9B8] bg-[#FBF7EE] px-4 py-3 text-sm text-[#0A1220]">
          <p>
            <span className="font-semibold">Free plan:</span> {freeTotal.toLocaleString("en-US")} questions across
            every skill are open. Locked questions show only their skill and difficulty until you upgrade.
          </p>
          <div className="flex gap-2">
            <Button size="sm" asChild>
              <Link href="/pricing">See Pro</Link>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <Link href="/classroom">Join with Class Code</Link>
            </Button>
          </div>
        </div>
      )}

      <div role="tablist" aria-label="Section" className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F1F4F8] p-1 sm:max-w-md">
        {BANK_SECTIONS.map((sec) => (
          <button
            key={sec.key}
            type="button"
            role="tab"
            aria-selected={filters.section === sec.key}
            onClick={() => go({ section: sec.key, domains: [], skills: [] })}
            className={cn(
              "min-h-10 rounded-lg text-sm font-semibold transition",
              filters.section === sec.key ? "bg-white text-[#0B1B34] shadow-xs" : "text-[#475569] hover:text-[#0B1B34]",
            )}
          >
            {sec.label} <span className="font-mono text-xs opacity-70">({(sectionTotals[sec.key] ?? 0).toLocaleString("en-US")})</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <details className="rounded-xl border border-[#E2E8F0] bg-white lg:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between px-4 text-sm font-semibold text-[#0B1B34]">
            Domains and skills
            <span className="font-mono text-xs text-[#64748B]">
              {selectedCount > 0 ? `${selectedCount} selected` : "All"}
            </span>
          </summary>
          <div className="space-y-3 border-t border-[#E2E8F0] p-3">{skillTree}</div>
        </details>
        <aside className="hidden min-w-0 space-y-3 lg:col-span-4 lg:block" aria-label="Domains and skills">
          {skillTree}
        </aside>

        <section className="min-w-0 space-y-4 lg:col-span-8" aria-label="Questions">
          <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-4">
            <form
              role="search"
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                go({ search: search.replace(/\s+/g, " ").trim().slice(0, 80) });
              }}
            >
              <label htmlFor="bank-search" className="sr-only">
                Search questions
              </label>
              <Input
                id="bank-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search question text, passages or skills"
                maxLength={80}
                className="min-h-10"
              />
              <Button type="submit" className="min-h-10 gap-1.5">
                <Search className="size-4" aria-hidden />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" aria-label="Source">
                {BANK_POOLS.map((pool) => (
                  <Pill key={pool.key} active={filters.pool === pool.key} onClick={() => go({ pool: pool.key })}>
                    {pool.key === "book" && <BookOpen className="size-3.5" aria-hidden />}
                    {pool.label}
                  </Pill>
                ))}
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={filters.hideMock}
                onClick={() => go({ hideMock: !filters.hideMock })}
                className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[#0B1B34]"
              >
                <span
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 rounded-full transition",
                    filters.hideMock ? "bg-[#0B1B34]" : "bg-[#CBD5E1]",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 size-4 rounded-full bg-white shadow transition",
                      filters.hideMock ? "left-[18px]" : "left-0.5",
                    )}
                  />
                </span>
                <EyeOff className="size-3.5" aria-hidden />
                Exclude Mock Exam Questions
              </button>
            </div>
            <p className="-mt-2 text-xs text-[#64748B]">
              {filters.hideMock
                ? "Questions that appear in a mock you have not finished are hidden, so your mocks stay unseen."
                : "Questions from mocks you have not finished are included. Questions that exist only inside a mock stay hidden until you finish it."}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#0B1B34]">Difficulty</p>
                <div className="flex flex-wrap gap-1.5">
                  {BANK_DIFFICULTIES.map((d) => (
                    <Pill
                      key={d}
                      active={filters.difficulties.includes(d)}
                      onClick={() => go({ difficulties: toggle<BankDifficulty>(filters.difficulties, d) })}
                      className="capitalize"
                    >
                      {d === "elite" && <Sparkles className="size-3.5 text-[#C9A96A]" aria-hidden />}
                      {d} <span className="font-mono opacity-70">{difficultyCount(d)}</span>
                    </Pill>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#0B1B34]">Progress</p>
                <div className="flex flex-wrap gap-1.5">
                  {BANK_STATUSES.map((s) => (
                    <Pill key={s.key} active={filters.status === s.key} onClick={() => go({ status: s.key })}>
                      {s.label}
                    </Pill>
                  ))}
                </div>
              </div>
              {filters.section === "math" && (
                <div className="sm:col-span-2">
                  <p className="mb-1.5 text-xs font-semibold text-[#0B1B34]">Format</p>
                  <div className="flex flex-wrap gap-1.5">
                    {BANK_FORMATS.map((f) => (
                      <Pill key={f.key} active={filters.format === f.key} onClick={() => go({ format: f.key })}>
                        {f.label} <span className="font-mono opacity-70">{formatCount(f.key)}</span>
                      </Pill>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] px-4 py-3">
            <p className="text-sm text-[#0B1B34]">
              <span className="font-semibold">{total.toLocaleString("en-US")}</span> questions match
              {filters.search && (
                <>
                  {" "}
                  “<span className="font-medium">{filters.search}</span>”
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-semibold text-[#475569]">
                <Shuffle className="size-3.5" aria-hidden /> Start Custom Practice Set
              </span>
              {([10, 20, 30] as const).map((count) => (
                <Button
                  key={count}
                  size="sm"
                  disabled={starting !== null || total === 0}
                  onClick={() => void startSet(count)}
                  className="min-h-9 min-w-12"
                >
                  {starting === count ? "…" : count}
                </Button>
              ))}
            </div>
          </div>

          {rows.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-[#475569]">
              No questions match these filters.{" "}
              {filters.hideMock && "Turning off “Exclude Mock Exam Questions” or clearing a filter will show more."}
            </div>
          ) : (
            <ol className="space-y-2" start={(filters.page - 1) * BANK_PAGE_SIZE + 1}>
              {rows.map((row, i) => (
                <li key={row.id}>
                  <button
                    type="button"
                    onClick={() => openRow(row)}
                    className={cn(
                      "w-full rounded-xl border bg-white p-4 text-left transition hover:border-[#8F7448]",
                      row.locked ? "border-[#E2E8F0] bg-[#FAFAFB]" : "border-[#E2E8F0]",
                    )}
                  >
                    <span className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono text-[#94A3B8]">#{(filters.page - 1) * BANK_PAGE_SIZE + i + 1}</span>
                      <StatusIcon status={row.status} />
                      <span className="font-semibold text-[#0B1B34]">{row.skill ?? row.domain}</span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 font-semibold capitalize",
                          DIFFICULTY_STYLE[row.difficulty] ?? DIFFICULTY_STYLE.medium,
                        )}
                      >
                        {row.difficulty}
                      </span>
                      {row.format === "spr" && (
                        <span className="rounded-full border border-[#E2E8F0] px-2 py-0.5 text-[#475569]">Grid-in</span>
                      )}
                      {row.inBook && (
                        <span className="rounded-full border border-[#E8D9B8] bg-[#FBF7EE] px-2 py-0.5 text-[#6B5230]">
                          Book drill
                        </span>
                      )}
                      {row.pool === "mock_exam" && (
                        <span className="rounded-full border border-[#E2E8F0] px-2 py-0.5 text-[#475569]">From a finished mock</span>
                      )}
                      {row.free && !fullAccess && (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-800">
                          Free
                        </span>
                      )}
                      {row.locked && (
                        <span className="ml-auto inline-flex items-center gap-1 font-semibold text-[#8F7448]">
                          <Lock className="size-3.5" aria-hidden /> Pro
                        </span>
                      )}
                    </span>
                    <span className="mt-2 line-clamp-2 block text-sm text-[#334155]">
                      {row.locked
                        ? `${/^[aeiou]/.test(row.difficulty) ? "An" : "A"} ${row.difficulty} ${row.skill ?? row.domain} question from ${row.domain}. Upgrade to open it.`
                        : row.preview}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}

          {pages > 1 && (
            <nav className="flex items-center justify-between gap-3" aria-label="Pages">
              <Button
                variant="outline"
                size="sm"
                disabled={filters.page <= 1}
                onClick={() => go({ page: filters.page - 1 })}
                className="min-h-9 gap-1"
              >
                <ChevronLeft className="size-4" aria-hidden /> Previous
              </Button>
              <span className="font-mono text-xs text-[#475569]">
                Page {filters.page} of {pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={filters.page >= pages}
                onClick={() => go({ page: filters.page + 1 })}
                className="min-h-9 gap-1"
              >
                Next <ChevronRight className="size-4" aria-hidden />
              </Button>
            </nav>
          )}
        </section>
      </div>

      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </div>
  );
}
