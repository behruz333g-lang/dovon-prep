import Link from "next/link";
import { notFound } from "next/navigation";
import { ContestLobby } from "@/components/contests/contest-lobby";
import {
  ContestRunnerClient,
  type ContestQuestionItem,
  type ContestResultPayload,
} from "@/components/contests/contest-runner-client";
import { PortalShell } from "@/components/portal/portal-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireOnboardedUser } from "@/lib/auth/session";
import { SAFE_EXAM_QUESTION_COLUMNS, SAFE_QUESTION_COLUMNS } from "@/lib/questions";
import { isValidUuid } from "@/lib/security/validators";
import { createClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/format-date";

export default async function ContestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isValidUuid(id)) notFound();
  const { user, profile } = await requireOnboardedUser(["student"]);
  const supabase = await createClient();

  const { data: contest } = await supabase
    .from("contests")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!contest) notFound();

  const nowMs = Date.now();
  const startsAtMs = new Date(contest.starts_at).getTime();
  if (Number.isFinite(startsAtMs) && startsAtMs > nowMs) {
    return (
      <PortalShell profile={profile}>
        <div className="mx-auto max-w-xl py-12">
          <Card className="border-[#E2E8F0] bg-white">
            <CardHeader>
              <CardTitle>{contest.title}</CardTitle>
              <CardDescription>
                This contest has not started yet. Questions remain locked until start time.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4 text-sm text-[#475569]">
                Starts at: {formatDateTime(contest.starts_at)} ({contest.duration_minutes} min)
              </div>
              <Button asChild variant="outline">
                <Link href="/contests">Back to Contests</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </PortalShell>
    );
  }

  const { data: existingEntry } = await supabase
    .from("contest_entries")
    .select("*")
    .eq("contest_id", contest.id)
    .eq("user_id", user.id)
    .maybeSingle();

  const submitted = existingEntry?.status === "submitted";
  const lobby = {
    contestId: contest.id,
    title: contest.title,
    description: contest.description,
    examType: contest.exam_type,
    durationMinutes: contest.duration_minutes,
    questionCount: contest.question_ids.length,
    isOver: new Date(contest.ends_at).getTime() < nowMs,
  };
  // Questions are sent only after the server has started this student's clock.
  if (!existingEntry) {
    return (
      <PortalShell profile={profile}>
        <ContestLobby {...lobby} />
      </PortalShell>
    );
  }

  let questions: ContestQuestionItem[] = [];
  if (contest.question_source === "sat_questions") {
    const { data: raw } = await supabase
      .from("questions")
      .select(SAFE_QUESTION_COLUMNS)
      .in("id", contest.question_ids);
    const byId = new Map((raw ?? []).map((r) => [r.id, r]));
    questions = contest.question_ids
      .map((qid) => byId.get(qid))
      .filter((r): r is NonNullable<typeof r> => Boolean(r))
      .map((r) => {
        const optsObj = r.options_json as Record<string, string> | null;
        const options = optsObj
          ? Object.entries(optsObj).map(([key, label]) => ({ key, label }))
          : [];
        return {
          id: r.id,
          passage: r.passage,
          question_text: r.question_text,
          options,
          is_gap_fill: options.length === 0,
        };
      });
  } else {
    const { data: raw } = await supabase
      .from("exam_questions")
      .select(SAFE_EXAM_QUESTION_COLUMNS)
      .in("id", contest.question_ids);
    const byId = new Map((raw ?? []).map((r) => [r.id, r]));
    questions = contest.question_ids
      .map((qid) => byId.get(qid))
      .filter((r): r is NonNullable<typeof r> => Boolean(r))
      .map((r) => {
        const rawOpts = r.options_json;
        let options: { key: string; label: string }[] = [];
        if (Array.isArray(rawOpts)) {
          options = rawOpts
            .filter((v): v is string => typeof v === "string")
            .map((v) => ({ key: v, label: v }));
        } else if (rawOpts && typeof rawOpts === "object") {
          options = Object.entries(rawOpts as Record<string, string>).map(([key, label]) => ({
            key,
            label,
          }));
        }
        return {
          id: r.id,
          passage: r.passage_or_transcript,
          question_text: r.question_text,
          options,
          is_gap_fill: r.question_type === "gap_fill" || options.length === 0,
        };
      });
  }

  let initialResult: ContestResultPayload | null = null;
  if (submitted) {
    const { data, error } = await supabase.rpc("get_contest_result", { p_contest_id: contest.id });
    if (error || !data) throw new Error("Could not load the contest result");
    initialResult = data as unknown as ContestResultPayload;
  }
  const secondsLeft = Math.max(
    0,
    Math.round(
      (new Date(existingEntry.started_at).getTime() + contest.duration_minutes * 60_000 - nowMs) / 1000,
    ),
  );

  return (
    <PortalShell profile={profile}>
      <ContestRunnerClient
        contestId={contest.id}
        title={contest.title}
        examType={contest.exam_type}
        initialSecondsLeft={secondsLeft}
        questions={questions}
        initialResult={initialResult}
      />
    </PortalShell>
  );
}
