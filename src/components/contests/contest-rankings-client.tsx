"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Medal, Trophy } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";

export interface ContestRankingRow {
  rank: number;
  user_id: string;
  display_name: string;
  country: string | null;
  avatar_url: string | null;
  score_points: number;
  correct_count: number;
  total_questions: number;
  accuracy_pct: number;
  time_spent_sec: number;
  contests_played: number;
}

export function ContestRankingsClient({
  initialExam,
  contests,
  initialRows,
}: {
  initialExam: ExamTrack;
  contests: { id: string; title: string; exam_type: string }[];
  initialRows: ContestRankingRow[];
}) {
  const [exam, setExam] = React.useState<ExamTrack>(initialExam);
  const [contestId, setContestId] = React.useState<string>("all");
  const [rows, setRows] = React.useState<ContestRankingRow[]>(initialRows);
  const [loading, setLoading] = React.useState(false);

  async function fetchRankings(nextExam: ExamTrack, nextContestId: string) {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.rpc("get_contest_rankings", {
      p_contest_id: nextContestId === "all" ? undefined : nextContestId,
      p_exam_type: nextExam,
      p_limit: 50,
    });
    setLoading(false);
    if (Array.isArray(data)) {
      setRows(data as unknown as ContestRankingRow[]);
    }
  }

  const scopedContests = contests.filter((c) => c.exam_type === exam);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2 gap-1">
            <Link href="/contests">
              <ArrowLeft className="size-4" />
              Back to Contests
            </Link>
          </Button>
          <h1 className="flex items-center gap-2 text-3xl font-semibold tracking-tight">
            <Trophy className="size-7 text-amber-500" />
            Contests Rankings
          </h1>
          <p className="mt-1 text-muted-foreground">
            Official standings across weekly sprints, skill challenges, and monthly olympiads.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["sat", "ielts", "multilevel"] as ExamTrack[]).map((ex) => (
            <Button
              key={ex}
              type="button"
              size="sm"
              variant={exam === ex ? "default" : "outline"}
              onClick={() => {
                setExam(ex);
                setContestId("all");
                void fetchRankings(ex, "all");
              }}
              className="uppercase"
            >
              {ex}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="xs"
          variant={contestId === "all" ? "secondary" : "outline"}
          onClick={() => {
            setContestId("all");
            void fetchRankings(exam, "all");
          }}
        >
          Overall {exam.toUpperCase()} Rating
        </Button>
        {scopedContests.map((c) => (
          <Button
            key={c.id}
            type="button"
            size="xs"
            variant={contestId === c.id ? "secondary" : "outline"}
            onClick={() => {
              setContestId(c.id);
              void fetchRankings(exam, c.id);
            }}
          >
            {c.title}
          </Button>
        ))}
      </div>

      {rows.length >= 3 && (
        <div className="grid gap-4 md:grid-cols-3">
          {rows.slice(0, 3).map((r, idx) => (
            <Card
              key={r.user_id}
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
                    Rank #{r.rank}
                  </p>
                  <p className="truncate font-semibold">{r.display_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {r.score_points} pts · {r.accuracy_pct}% acc
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {loading ? "Loading standings..." : "Standings Table"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No submitted contest entries yet for this selection. Enter a live contest to claim #1!
            </p>
          ) : (
            <div className="w-full overflow-x-auto rounded-xl border border-[#E5DEC9]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DEC9] bg-[#EFE9DC]/50 text-xs uppercase text-muted-foreground">
                    <th className="px-4 py-3 whitespace-nowrap">Rank</th>
                    <th className="px-4 py-3">Contender</th>
                    <th className="px-4 py-3 whitespace-nowrap">Country</th>
                    <th className="px-4 py-3 whitespace-nowrap">Contests</th>
                    <th className="px-4 py-3 whitespace-nowrap">Accuracy</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.user_id} className="border-b border-[#E5DEC9]/70 last:border-0">
                      <td className="px-4 py-3 font-mono font-bold whitespace-nowrap">#{r.rank}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-7 shrink-0">
                            <AvatarImage src={r.avatar_url ?? undefined} />
                            <AvatarFallback>{r.display_name.slice(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{r.display_name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap text-muted-foreground">
                        {r.country ?? "Uzbekistan"}
                      </td>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">{r.contests_played}</td>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">{r.accuracy_pct}%</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Badge variant="secondary" className="font-mono">
                          {r.score_points} pts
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
    </div>
  );
}
