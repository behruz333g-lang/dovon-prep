"use client";

import * as React from "react";
import { Award, Clock, Flame, Globe2, Medal, Sparkles, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  display_name: string;
  country: string | null;
  avatar_url: string | null;
  xp: number;
  streak_days: number;
  study_seconds: number;
  best_score: number;
  metric_value: number;
}

export interface LeaderboardPayload {
  entries: LeaderboardEntry[];
  me: LeaderboardEntry | null;
}

type Period = "weekly" | "monthly" | "all_time";
type Metric = "xp" | "study_time" | "best_score" | "streak";
type Scope = "global" | "country" | "my_class";

function formatMetric(metric: Metric, val: number): string {
  if (metric === "study_time") {
    const mins = Math.round(val / 60);
    return mins >= 60 ? `${(mins / 60).toFixed(1)}h` : `${mins}m`;
  }
  if (metric === "streak") return `${val}d`;
  if (metric === "best_score") return `${val}`;
  return `${val} XP`;
}

export function LeaderboardsClient({
  initialExam,
  initialData,
}: {
  initialExam: ExamTrack;
  initialData: LeaderboardPayload;
}) {
  const [exam, setExam] = React.useState<ExamTrack>(initialExam);
  const [period, setPeriod] = React.useState<Period>("weekly");
  const [metric, setMetric] = React.useState<Metric>("xp");
  const [scope, setScope] = React.useState<Scope>("global");
  const [data, setData] = React.useState<LeaderboardPayload>(initialData);
  const [loading, setLoading] = React.useState(false);

  async function refresh(
    nextExam: ExamTrack,
    nextPeriod: Period,
    nextMetric: Metric,
    nextScope: Scope,
  ) {
    setExam(nextExam);
    setPeriod(nextPeriod);
    setMetric(nextMetric);
    setScope(nextScope);
    setLoading(true);
    const supabase = createClient();
    const { data: res } = await supabase.rpc("get_global_leaderboards", {
      p_exam_type: nextExam,
      p_period: nextPeriod,
      p_metric: nextMetric,
      p_scope: nextScope,
    });
    setLoading(false);
    if (res && typeof res === "object") {
      setData(res as unknown as LeaderboardPayload);
    }
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Community Rankings
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Global &amp; Class Leaderboards</h1>
          <p className="mt-1 text-muted-foreground">
            Compare XP, active study hours, best mock scores, and study streaks across Uzbekistan and your classes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["sat", "ielts", "multilevel"] as ExamTrack[]).map((ex) => (
            <Button
              key={ex}
              type="button"
              size="sm"
              variant={exam === ex ? "default" : "outline"}
              onClick={() => void refresh(ex, period, metric, scope)}
              className="uppercase"
            >
              {ex}
            </Button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { k: "xp", label: "XP", icon: Sparkles },
              { k: "study_time", label: "Study Time", icon: Clock },
              { k: "best_score", label: "Best Mock", icon: Award },
              { k: "streak", label: "Streak", icon: Flame },
            ] as { k: Metric; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((m) => (
            <Button
              key={m.k}
              type="button"
              size="xs"
              variant={metric === m.k ? "default" : "outline"}
              onClick={() => void refresh(exam, period, m.k, scope)}
              className="gap-1"
            >
              <m.icon className="size-3" />
              {m.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { k: "weekly", label: "This Week" },
              { k: "monthly", label: "This Month" },
              { k: "all_time", label: "All Time" },
            ] as { k: Period; label: string }[]
          ).map((p) => (
            <Button
              key={p.k}
              type="button"
              size="xs"
              variant={period === p.k ? "secondary" : "outline"}
              onClick={() => void refresh(exam, p.k, metric, scope)}
            >
              {p.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { k: "global", label: "Global", icon: Globe2 },
              { k: "country", label: "Uzbekistan", icon: Globe2 },
              { k: "my_class", label: "My Class", icon: Users },
            ] as { k: Scope; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((s) => (
            <Button
              key={s.k}
              type="button"
              size="xs"
              variant={scope === s.k ? "secondary" : "outline"}
              onClick={() => void refresh(exam, period, metric, s.k)}
              className="gap-1"
            >
              <s.icon className="size-3" />
              {s.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      {data.entries.length >= 3 && (
        <div className="grid gap-4 md:grid-cols-3">
          {data.entries.slice(0, 3).map((e, idx) => (
            <Card
              key={e.user_id}
              className={
                idx === 0
                  ? "border-[#DFC99B] bg-[#F6EFE0]"
                  : idx === 1
                    ? "border-[#8A94A6]/40 bg-[#E8EDF4]/60"
                    : "border-[#A66D4F]/35 bg-[#FBF3E4]/70"
              }
            >
              <CardContent className="flex items-center gap-3 py-5">
                <Medal
                  className={
                    idx === 0
                      ? "size-8 text-[#B89352]"
                      : idx === 1
                        ? "size-8 text-[#8A94A6]"
                        : "size-8 text-[#A66D4F]"
                  }
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    Rank #{e.rank}
                  </p>
                  <p className="truncate font-semibold">{e.display_name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {formatMetric(metric, e.metric_value)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Ranked Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {loading ? "Updating leaderboard..." : "Top 50 Rankings"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.entries.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No entries found for this filter.
            </p>
          ) : (
            <div className="w-full overflow-x-auto rounded-xl border border-[#E5DEC9]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DEC9] bg-[#EFE9DC]/50 text-xs uppercase text-muted-foreground">
                    <th className="px-4 py-3 whitespace-nowrap">Rank</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3 whitespace-nowrap">Country</th>
                    <th className="px-4 py-3 whitespace-nowrap">Streak</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Score / Metric</th>
                  </tr>
                </thead>
                <tbody>
                  {data.entries.map((e) => (
                    <tr
                      key={e.user_id}
                      className={
                        data.me?.user_id === e.user_id
                          ? "border-b border-[#E5DEC9]/70 bg-primary/5 font-medium last:border-0"
                          : "border-b border-[#E5DEC9]/70 last:border-0"
                      }
                    >
                      <td className="px-4 py-3 font-mono font-bold whitespace-nowrap">#{e.rank}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-7 shrink-0">
                            <AvatarImage src={e.avatar_url ?? undefined} />
                            <AvatarFallback>{e.display_name.slice(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span>{e.display_name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap text-muted-foreground">
                        {e.country ?? "Uzbekistan"}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">{e.streak_days}d</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Badge variant="secondary" className="font-mono">
                          {formatMetric(metric, e.metric_value)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pinned Current Rank Card */}
      {data.me && (
        <div className="sticky bottom-4 z-20 rounded-xl border border-[#DFC99B] bg-[#FFFDF9]/95 p-4 shadow-lg backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3">
              <Badge className="font-mono">Your Rank #{data.me.rank}</Badge>
              <span className="font-semibold">{data.me.display_name}</span>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs">
              <span>{formatMetric(metric, data.me.metric_value)}</span>
              <span className="text-muted-foreground">Streak: {data.me.streak_days}d</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
