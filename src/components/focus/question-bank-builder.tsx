"use client";

import * as React from "react";
import { Check, ChevronDown, ChevronRight, Play, SlidersHorizontal, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  FocusQuestionSolver,
  type FocusQuestion,
} from "@/components/focus/focus-question-solver";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pickHomeworkQuestions } from "@/lib/practice/pick-homework-questions";
import { cn } from "@/lib/utils";

export interface QuestionBankItem extends FocusQuestion {
  sectionKey: string; // e.g., 'reading_writing' | 'math'
  subLabel: string; // e.g., skill or 'Part 1'
  solvedState: "unsolved" | "correct" | "missed";
  inMock: boolean;
  inMistakeBank: boolean;
}

// Passed to SelectValue as children: Radix fills the label in only after mounting,
// so without them the first paint shows empty boxes.
const SOLVED_LABELS = {
  all: "All Questions",
  unsolved: "Unsolved Only",
  solved: "Solved Only",
  incorrect: "Incorrect Only",
} as const;
const BOOKMARK_LABELS = { all: "All", marked: "Marked Only", unmarked: "Unmarked Only" } as const;
const REDO_LABELS = { all: "Include Entire Pool", mistake_bank: "In Mistake Bank Only" } as const;

export function QuestionBankBuilder({
  title,
  items,
  bookmarkedIds,
  defaultSectionKey,
}: {
  title: string;
  items: QuestionBankItem[];
  bookmarkedIds: string[];
  defaultSectionKey?: string;
}) {
  const sections = React.useMemo(() => {
    return [
      { key: "reading_writing", label: "Reading & Writing" },
      { key: "math", label: "Math" },
    ];
  }, []);

  const [sourceTab, setSourceTab] = React.useState<"bank" | "curated">("bank");
  const [activeSection, setActiveSection] = React.useState<string>(
    defaultSectionKey ?? sections[0].key,
  );
  const [selectedDomains, setSelectedDomains] = React.useState<Set<string>>(() => new Set());
  const [selectedSkills, setSelectedSkills] = React.useState<Set<string>>(() => new Set());
  const [expandedDomains, setExpandedDomains] = React.useState<Set<string>>(() => new Set());

  // Right column: Advanced Filters
  const [mockInclusion, setMockInclusion] = React.useState<"include" | "exclude">("exclude");
  const [difficulties, setDifficulties] = React.useState<Set<"easy" | "medium" | "hard">>(
    () => new Set(["easy", "medium", "hard"]),
  );
  const [bandSlider, setBandSlider] = React.useState<number>(7);
  const [solvedFilter, setSolvedFilter] = React.useState<
    "all" | "unsolved" | "solved" | "incorrect"
  >("all");
  const [bookmarkFilter, setBookmarkFilter] = React.useState<"all" | "marked" | "unmarked">("all");
  const [redoFilter, setRedoFilter] = React.useState<"all" | "mistake_bank">("all");

  // Launch bar
  const [volume, setVolume] = React.useState<"10" | "20" | "30" | "40" | "50" | "all">("20");
  const [mode, setMode] = React.useState<"untimed" | "timed">("untimed");

  // Session state
  const [localItems, setLocalItems] = React.useState(items);
  const [activeSessionQs, setActiveSessionQs] = React.useState<FocusQuestion[] | null>(null);
  const bookmarkSet = React.useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const sectionItems = React.useMemo(
    () => localItems.filter((q) => q.sectionKey === activeSection),
    [localItems, activeSection],
  );

  // Domain -> subSkills grouping
  const domainTree = React.useMemo(() => {
    const map = new Map<string, { count: number; skills: Map<string, number> }>();
    for (const q of sectionItems) {
      let entry = map.get(q.domain);
      if (!entry) {
        entry = { count: 0, skills: new Map() };
        map.set(q.domain, entry);
      }
      entry.count++;
      const sk = q.subLabel || "General";
      entry.skills.set(sk, (entry.skills.get(sk) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([domain, val]) => ({
      domain,
      count: val.count,
      skills: Array.from(val.skills.entries()).map(([skill, cnt]) => ({ skill, cnt })),
    }));
  }, [sectionItems]);

  // Filtered matching pool
  const filteredPool = React.useMemo(() => {
    return sectionItems.filter((q) => {
      if (sourceTab === "curated" && q.difficulty === "easy") return false;
      if (selectedDomains.size > 0 && !selectedDomains.has(q.domain)) return false;
      if (selectedSkills.size > 0 && !selectedSkills.has(q.subLabel)) return false;
      if (mockInclusion === "exclude" && q.inMock) return false;
      if (!difficulties.has(q.difficulty)) return false;
      if (bandSlider <= 2 && q.difficulty === "hard") return false;
      if (bandSlider <= 1 && q.difficulty === "medium") return false;
      if (solvedFilter === "unsolved" && q.solvedState !== "unsolved") return false;
      if (solvedFilter === "solved" && q.solvedState === "unsolved") return false;
      if (solvedFilter === "incorrect" && q.solvedState !== "missed") return false;
      if (bookmarkFilter === "marked" && !bookmarkSet.has(q.id)) return false;
      if (bookmarkFilter === "unmarked" && bookmarkSet.has(q.id)) return false;
      if (redoFilter === "mistake_bank" && !q.inMistakeBank) return false;
      return true;
    });
  }, [
    sectionItems,
    sourceTab,
    selectedDomains,
    selectedSkills,
    mockInclusion,
    difficulties,
    bandSlider,
    solvedFilter,
    bookmarkFilter,
    bookmarkSet,
    redoFilter,
  ]);

  function toggleDomain(domain: string) {
    setSelectedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(domain)) next.delete(domain);
      else next.add(domain);
      return next;
    });
  }

  function toggleSkill(skill: string) {
    setSelectedSkills((prev) => {
      const next = new Set(prev);
      if (next.has(skill)) next.delete(skill);
      else next.add(skill);
      return next;
    });
  }

  function toggleExpand(domain: string) {
    setExpandedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(domain)) next.delete(domain);
      else next.add(domain);
      return next;
    });
  }

  function toggleDifficulty(d: "easy" | "medium" | "hard") {
    setDifficulties((prev) => {
      const next = new Set(prev);
      if (next.has(d)) {
        if (next.size > 1) next.delete(d);
      } else {
        next.add(d);
      }
      return next;
    });
  }

  function handleLaunch() {
    if (filteredPool.length === 0) {
      toast.error("No questions match your current filters.");
      return;
    }
    const count = volume === "all" ? filteredPool.length : Math.min(Number(volume), filteredPool.length);
    if (count === filteredPool.length) {
      setActiveSessionQs(filteredPool);
      return;
    }
    // A new random set every time, questions the student has not solved yet first.
    const solved = new Set(filteredPool.filter((q) => q.solvedState !== "unsolved").map((q) => q.id));
    const byId = new Map(filteredPool.map((q) => [q.id, q]));
    const picks = pickHomeworkQuestions(
      filteredPool.map((q) => ({ id: q.id, group: null })),
      count,
      solved,
    );
    setActiveSessionQs(picks.flatMap((id) => byId.get(id) ?? []));
  }

  const sliderLabel =
    `Max Complexity Tier: ${bandSlider} / 7`;

  const launchCount =
    volume === "all" ? filteredPool.length : Math.min(Number(volume), filteredPool.length);

  if (activeSessionQs) {
    return (
      <FocusQuestionSolver
        title={title}
        questions={activeSessionQs}
        initialBookmarkedIds={bookmarkedIds}
        timedSeconds={mode === "timed" ? activeSessionQs.length * 75 : null}
        onExit={() => setActiveSessionQs(null)}
        onQuestionSolved={(qid, isCorrect) => {
          setLocalItems((prev) =>
            prev.map((it) =>
              it.id === qid
                ? {
                  ...it,
                  solvedState: isCorrect ? "correct" : "missed",
                  priorAttempts: (it.priorAttempts ?? 0) + 1,
                  inMistakeBank: !isCorrect || it.inMistakeBank,
                }
                : it,
            ),
          );
        }}
      />
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col justify-between gap-6">
      <div className="space-y-8">
        {/* Centered Header & Mode Pill */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div>
            <h1 className=" text-3xl font-semibold tracking-tight text-[#0B1B34]">
              {title}
            </h1>
            <p className="mt-1 text-sm text-[#475569]">
              Build a custom distraction-free practice set tailored to your exact domains and goals.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-1">
            <button
              type="button"
              onClick={() => setSourceTab("bank")}
              className={cn(
                "rounded-full px-5 py-1.5 text-xs font-semibold transition",
                sourceTab === "bank"
                  ? "bg-[#0B1B34] text-[#FFFFFF] shadow-xs"
                  : "text-[#475569] hover:text-[#0B1B34]",
              )}
            >
              Question Bank
            </button>
            <button
              type="button"
              onClick={() => setSourceTab("curated")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-5 py-1.5 text-xs font-semibold transition",
                sourceTab === "curated"
                  ? "bg-[#0B1B34] text-[#FFFFFF] shadow-xs"
                  : "text-[#475569] hover:text-[#0B1B34]",
              )}
            >
              <Sparkles className="size-3 text-[#8F7448]" />
              <span>Orbis Curated (Med/Hard)</span>
            </button>
          </div>
        </div>

        {/* 2-Column Main Builder */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: SELECT DOMAINS */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#475569]">
                SELECT DOMAINS
              </span>
              <Badge variant="outline" className="border-[#CBD5E1] bg-[#EEF2F7] font-mono text-xs text-[#0B1B34]">
                {filteredPool.length.toLocaleString("en-US")} questions
              </Badge>
            </div>

            {/* Section Segmented Switcher */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F1F4F8] p-1">
              {sections.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => {
                    setActiveSection(sec.key);
                    setSelectedDomains(new Set());
                    setSelectedSkills(new Set());
                  }}
                  className={cn(
                    "rounded-lg py-2 text-xs font-semibold transition",
                    activeSection === sec.key
                      ? "bg-[#FFFFFF] text-[#0B1B34] shadow-xs"
                      : "text-[#475569] hover:text-[#0B1B34]",
                  )}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {/* Expandable Domain Accordions */}
            <div className="space-y-2.5">
              {domainTree.map(({ domain, count, skills }) => {
                const isSelected = selectedDomains.has(domain);
                const isExpanded = expandedDomains.has(domain);
                return (
                  <div
                    key={domain}
                    className={cn(
                      "rounded-2xl border bg-[#FFFFFF] transition",
                      isSelected ? "border-[#0B1B34] ring-1 ring-[#0B1B34]/15" : "border-[#E2E8F0]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleDomain(domain)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border transition",
                            isSelected
                              ? "border-[#0B1B34] bg-[#0B1B34] text-[#FFFFFF]"
                              : "border-[#CBD5E1] bg-white",
                          )}
                        >
                          {isSelected && <Check className="size-3" />}
                        </span>
                        <span className="truncate text-sm font-semibold text-[#0B1B34]">
                          {domain}
                        </span>
                      </button>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#64748B]">{count}</span>
                        <button
                          type="button"
                          onClick={() => toggleExpand(domain)}
                          aria-label={`Expand ${domain}`}
                          className="rounded-md p-1 text-[#475569] hover:bg-[#F7F8FA]"
                        >
                          {isExpanded ? (
                            <ChevronDown className="size-4" />
                          ) : (
                            <ChevronRight className="size-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="flex flex-wrap gap-2 border-t border-[#E2E8F0]/70 px-4 py-3">
                        {skills.map(({ skill, cnt }) => {
                          const skSel = selectedSkills.has(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => toggleSkill(skill)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition",
                                skSel
                                  ? "border-[#0B1B34] bg-[#0B1B34] text-[#FFFFFF]"
                                  : "border-[#E2E8F0] bg-[#F7F8FA]/60 text-[#475569] hover:border-[#8F7448]",
                              )}
                            >
                              <span>{skill}</span>
                              <span className="font-mono text-[10px] opacity-75">({cnt})</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: ADVANCED FILTER */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-3.5 text-[#8F7448]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#475569]">
                ADVANCED FILTER
              </span>
            </div>

            <div className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
              {/* Mock Inclusion */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-[#0B1B34]">
                  Questions from mocks you have not finished
                </Label>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F1F4F8] p-1">
                  <button
                    type="button"
                    onClick={() => setMockInclusion("include")}
                    className={cn(
                      "rounded-lg py-1.5 text-xs font-semibold transition",
                      mockInclusion === "include"
                        ? "bg-[#FFFFFF] text-[#0B1B34] shadow-xs"
                        : "text-[#475569]",
                    )}
                  >
                    Include
                  </button>
                  <button
                    type="button"
                    onClick={() => setMockInclusion("exclude")}
                    className={cn(
                      "rounded-lg py-1.5 text-xs font-semibold transition",
                      mockInclusion === "exclude"
                        ? "bg-[#FFFFFF] text-[#0B1B34] shadow-xs"
                        : "text-[#475569]",
                    )}
                  >
                    Exclude
                  </button>
                </div>
              </div>

              {/* Difficulty Multi-Select Pills */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-[#0B1B34]">Difficulty</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(["easy", "medium", "hard"] as const).map((diff) => {
                    const active = difficulties.has(diff);
                    return (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => toggleDifficulty(diff)}
                        className={cn(
                          "rounded-xl border py-2 text-xs font-semibold capitalize transition",
                          active
                            ? "border-[#0B1B34] bg-[#0B1B34] text-[#FFFFFF]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F7F8FA]",
                        )}
                      >
                        {diff}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Score Band / Skill Range Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <Label className="font-semibold text-[#0B1B34]">Skill / Score Band</Label>
                  <span className="font-mono font-semibold text-[#475569]">{sliderLabel}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={7}
                  value={bandSlider}
                  onChange={(e) => setBandSlider(Number(e.target.value))}
                  className="w-full accent-[#0B1B34]"
                />
              </div>

              {/* 3 Compact Dropdowns */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-[#0B1B34]">Solved</Label>
                  <Select
                    value={solvedFilter}
                    onValueChange={(v) =>
                      setSolvedFilter(v as "all" | "unsolved" | "solved" | "incorrect")
                    }
                  >
                    <SelectTrigger className="w-full border-[#CBD5E1] bg-white">
                      <SelectValue>{SOLVED_LABELS[solvedFilter]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(SOLVED_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-[#0B1B34]">
                    Marked for Review
                  </Label>
                  <Select
                    value={bookmarkFilter}
                    onValueChange={(v) =>
                      setBookmarkFilter(v as "all" | "marked" | "unmarked")
                    }
                  >
                    <SelectTrigger className="w-full border-[#CBD5E1] bg-white">
                      <SelectValue>{BOOKMARK_LABELS[bookmarkFilter]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(BOOKMARK_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label className="text-xs font-semibold text-[#0B1B34]">
                    Redo List / Mistake Bank
                  </Label>
                  <Select
                    value={redoFilter}
                    onValueChange={(v) => setRedoFilter(v as "all" | "mistake_bank")}
                  >
                    <SelectTrigger className="w-full border-[#CBD5E1] bg-white">
                      <SelectValue>{REDO_LABELS[redoFilter]}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(REDO_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Launch Bar */}
      <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t border-[#E2E8F0] bg-[#FFFFFF]/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#475569]">Volume:</span>
              <div className="flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-0.5">
                {(["10", "20", "30", "40", "50", "all"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVolume(v)}
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition",
                      volume === v
                        ? "bg-[#0B1B34] text-[#FFFFFF]"
                        : "text-[#475569] hover:text-[#0B1B34]",
                    )}
                  >
                    {v === "all" ? "All" : v}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#475569]">Mode:</span>
              <div className="flex rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-0.5">
                {(["untimed", "timed"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold capitalize transition",
                      mode === m
                        ? "bg-[#0B1B34] text-[#FFFFFF]"
                        : "text-[#475569] hover:text-[#0B1B34]",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            type="button"
            disabled={launchCount === 0}
            onClick={handleLaunch}
            className="gap-2 rounded-full bg-[#0B1B34] px-6 text-xs font-semibold text-[#FFFFFF] hover:bg-[#13294B]"
          >
            <Play className="size-3.5" />
            <span>Start Practice Session ({launchCount})</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
