"use client";

import * as React from "react";
import Link from "next/link";
import { Award, Clock, Flame, Play, Trophy, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";
import { formatDate } from "@/lib/format-date";

export interface ContestItem {
  id: string;
  exam_type: ExamTrack;
  title: string;
  description: string;
  contest_type: string;
  question_count: number;
  duration_minutes: number;
  starts_at: string;
  ends_at: string;
  xp_reward_first: number;
  xp_reward_participation: number;
  is_featured: boolean;
  entry_status: "none" | "in_progress" | "submitted";
  entry_score: number | null;
}

type StatusTab = "live" | "upcoming" | "past";

export function ContestsHubClient({
  contests,
  initialExamFilter,
}: {
  contests: ContestItem[];
  initialExamFilter: "all" | ExamTrack;
}) {
  const [tab, setTab] = React.useState<StatusTab>("live");
  const [examFilter, setExamFilter] = React.useState<"all" | ExamTrack>(initialExamFilter);
  const nowMs = Date.now();

  const categorized = React.useMemo(() => {
    const live: ContestItem[] = [];
    const upcoming: ContestItem[] = [];
    const past: ContestItem[] = [];
    for (const c of contests) {
      if (examFilter !== "all" && c.exam_type !== examFilter) continue;
      const start = new Date(c.starts_at).getTime();
      const end = new Date(c.ends_at).getTime();
      if (nowMs >= start && nowMs <= end) live.push(c);
      else if (nowMs < start) upcoming.push(c);
      else past.push(c);
    }
    return { live, upcoming, past };
  }, [contests, examFilter, nowMs]);

  const activeList = categorized[tab];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Competitive Arena
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Contests &amp; Challenges</h1>
          <p className="mt-1 text-muted-foreground">
            Compete in timed sprints and monthly olympiads across SAT and IELTS for XP prizes and global rankings.
          </p>
        </div>

        <Button asChild variant="outline" className="gap-1.5">
          <Link href="/contests/rankings">
            <Trophy className="size-4 text-amber-500" />
            <span>Contests Rankings</span>
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: "live", label: "Live Now", count: categorized.live.length },
              { key: "upcoming", label: "Upcoming", count: categorized.upcoming.length },
              { key: "past", label: "Past", count: categorized.past.length },
            ] as { key: StatusTab; label: string; count: number }[]
          ).map((t) => (
            <Button
              key={t.key}
              type="button"
              size="sm"
              variant={tab === t.key ? "default" : "outline"}
              onClick={() => setTab(t.key)}
              className="gap-1.5"
            >
              <span>{t.label}</span>
              <Badge variant={tab === t.key ? "secondary" : "outline"} className="px-1.5 py-0 text-[11px]">
                {t.count}
              </Badge>
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "sat", "ielts"] as const).map((ex) => (
            <Button
              key={ex}
              type="button"
              size="xs"
              variant={examFilter === ex ? "secondary" : "outline"}
              onClick={() => setExamFilter(ex)}
              className="uppercase"
            >
              {ex}
            </Button>
          ))}
        </div>
      </div>

      {activeList.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No contests in this category right now. Check another tab or exam filter.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {activeList.map((c) => {
            const endsDate = new Date(c.ends_at);
            const startsDate = new Date(c.starts_at);
            return (
              <Card key={c.id} className="flex h-full flex-col justify-between">
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="uppercase">
                      {c.exam_type}
                    </Badge>
                    <Badge variant="secondary" className="capitalize">
                      {c.contest_type.replace("_", " ")}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{c.title}</CardTitle>
                  <CardDescription className="text-xs">{c.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex flex-wrap gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5 text-primary" />
                      {c.duration_minutes} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="size-3.5 text-primary" />
                      {c.question_count} Qs
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="size-3.5 text-amber-500" />
                      +{c.xp_reward_first} XP (1st)
                    </span>
                  </div>
                  <p>
                    {tab === "upcoming"
                      ? `Starts ${formatDate(startsDate)}`
                      : tab === "live"
                        ? `Ends ${formatDate(endsDate)}`
                        : `Ended ${formatDate(endsDate)}`}
                  </p>
                </CardContent>

                <CardFooter className="border-t pt-4">
                  {tab === "upcoming" ? (
                    <Button type="button" variant="outline" disabled className="w-full">
                      Opens Soon
                    </Button>
                  ) : c.entry_status === "submitted" ? (
                    <Button asChild variant="secondary" className="w-full gap-1.5">
                      <Link href={`/contests/${c.id}`}>
                        <Award className="size-4 text-emerald-600" />
                        <span>View Results ({c.entry_score ?? 0} pts)</span>
                      </Link>
                    </Button>
                  ) : tab === "past" && c.entry_status === "none" ? (
                    <Button type="button" variant="outline" disabled className="w-full">
                      Closed
                    </Button>
                  ) : (
                    <Button asChild className="w-full gap-1.5">
                      <Link href={`/contests/${c.id}`}>
                        <Play className="size-4" />
                        <span>{c.entry_status === "in_progress" ? "Continue" : "Enter Contest"}</span>
                      </Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
