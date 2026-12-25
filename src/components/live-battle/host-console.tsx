"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Award, Copy, Play, Radio, Trophy, Users } from "lucide-react";
import { toast } from "sonner";
import {
  createLiveSessionAction,
  updateLiveSessionStateAction,
} from "@/app/teacher/live/actions";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { OptionKey, SafeQuestion } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";

interface LiveResultsPayload {
  correct_option: OptionKey;
  explanation: string;
  distribution: Record<OptionKey, number>;
  top5: { id: string; nickname: string; score: number; streak: number }[];
}

interface PresenceParticipant {
  participant_id: string;
  nickname: string;
  answered_index?: number;
}

export function LiveHostConsole({
  classes,
  questions,
  activeSessionInitial,
}: {
  classes: { id: string; name: string }[];
  questions: SafeQuestion[];
  activeSessionInitial: Tables<"live_sessions"> | null;
}) {
  const [session, setSession] = React.useState<Tables<"live_sessions"> | null>(
    activeSessionInitial,
  );
  const [classId, setClassId] = React.useState<string>("open");
  const [secondsPerQ, setSecondsPerQ] = React.useState(30);
  const [selectedQIds, setSelectedQIds] = React.useState<string[]>(() =>
    questions.slice(0, 5).map((q) => q.id),
  );
  const [creating, setCreating] = React.useState(false);

  const [participants, setParticipants] = React.useState<PresenceParticipant[]>([]);
  const [results, setResults] = React.useState<LiveResultsPayload | null>(null);
  const [countdown, setCountdown] = React.useState(0);
  const channelRef = React.useRef<ReturnType<ReturnType<typeof createClient>["channel"]> | null>(
    null,
  );

  const questionMap = React.useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const sessionId = session?.id;
  const sessionPin = session?.pin_code;

  // Subscribe to private live-battle:<pin> channel for Presence & Broadcast
  React.useEffect(() => {
    if (!sessionId || !sessionPin) return;
    const supabase = createClient();
    const topic = `live-battle:${sessionPin}`;
    const ch = supabase.channel(topic, { config: { private: true } });

    ch.on("presence", { event: "sync" }, () => {
      const state = ch.presenceState<PresenceParticipant>();
      const list: PresenceParticipant[] = [];
      const seen = new Set<string>();
      for (const entries of Object.values(state)) {
        for (const p of entries) {
          if (p.participant_id && !seen.has(p.participant_id)) {
            seen.add(p.participant_id);
            list.push(p);
          }
        }
      }
      setParticipants(list);
    });

    ch.subscribe();
    channelRef.current = ch;

    return () => {
      void supabase.removeChannel(ch);
      channelRef.current = null;
    };
  }, [sessionId, sessionPin]);

  // Question countdown timer
  React.useEffect(() => {
    if (!session || session.status !== "question" || !session.question_started_at) {
      setCountdown(0);
      return;
    }
    const startMs = new Date(session.question_started_at).getTime();
    const update = () => {
      const elapsed = (Date.now() - startMs) / 1000;
      const rem = Math.max(0, Math.ceil(session.seconds_per_question - elapsed));
      setCountdown(rem);
    };
    update();
    const id = window.setInterval(update, 500);
    return () => window.clearInterval(id);
  }, [session]);

  async function handleCreateSession() {
    if (selectedQIds.length === 0) {
      toast.error("Select at least 1 question");
      return;
    }
    setCreating(true);
    try {
      const res = await createLiveSessionAction({
        classId: classId === "open" ? null : classId,
        questionIds: selectedQIds,
        secondsPerQuestion: secondsPerQ,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("live_sessions")
        .select("*")
        .eq("id", res.sessionId)
        .single();
      if (data) setSession(data);
      toast.success(`Live Battle created! PIN: ${res.pinCode}`);
    } finally {
      setCreating(false);
    }
  }

  async function broadcastState(
    status: "lobby" | "question" | "reveal" | "leaderboard" | "finished",
    questionIndex: number,
    startedAt: string | null,
  ) {
    if (!session) return;
    const res = await updateLiveSessionStateAction({
      sessionId: session.id,
      status,
      questionIndex,
      questionStartedAt: startedAt,
    });
    if (!res.ok) {
      toast.error(res.error || "Failed to update battle state");
      return;
    }
    const nextSession: Tables<"live_sessions"> = {
      ...session,
      status,
      current_question_index: questionIndex,
      question_started_at: startedAt,
    };
    setSession(nextSession);

    await channelRef.current?.send({
      type: "broadcast",
      event: "battle:state_change",
      payload: { status, question_index: questionIndex },
    });

    if (status === "question") {
      setResults(null);
      await channelRef.current?.send({
        type: "broadcast",
        event: "battle:question_start",
        payload: {
          question_index: questionIndex,
          question_id: session.question_ids[questionIndex],
          started_at_iso: startedAt,
          duration_sec: session.seconds_per_question,
        },
      });
    } else if (status === "reveal" || status === "leaderboard" || status === "finished") {
      const supabase = createClient();
      const { data } = await supabase.rpc("live_results", { p_session_id: session.id });
      const parsed = data as unknown as LiveResultsPayload | null;
      if (parsed) {
        setResults(parsed);
        if (status === "reveal") {
          await channelRef.current?.send({
            type: "broadcast",
            event: "battle:reveal",
            payload: {
              correct_option: parsed.correct_option,
              distribution: parsed.distribution,
              explanation: parsed.explanation,
            },
          });
        } else {
          await channelRef.current?.send({
            type: "broadcast",
            event: "battle:leaderboard",
            payload: { top5: parsed.top5 },
          });
        }
      }
    }
  }

  if (!session) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Live Battle Host Console</h1>
          <p className="mt-1 text-muted-foreground">
            Launch a real-time Kahoot-style SAT quiz battle with a 6-digit PIN.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Configure Battle</CardTitle>
            <CardDescription>{selectedQIds.length} question(s) selected</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Audience</Label>
                <Select value={classId} onValueChange={setClassId}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open Lobby (PIN + Guests)</SelectItem>
                    {classes.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        Class Only: {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sec-per-q">Seconds per Question</Label>
                <Input
                  id="sec-per-q"
                  type="number"
                  min={10}
                  max={180}
                  value={secondsPerQ}
                  onChange={(e) => setSecondsPerQ(Number(e.target.value) || 30)}
                />
              </div>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto rounded-xl border p-3">
              {questions.map((q) => {
                const checked = selectedQIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border bg-background p-2.5"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() =>
                        setSelectedQIds((prev) =>
                          prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id],
                        )
                      }
                      className="mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs">
                        <Badge variant="outline">{q.domain}</Badge>
                        <span className="capitalize text-muted-foreground">{q.difficulty}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs">{q.question_text}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            <Button onClick={() => void handleCreateSession()} disabled={creating} className="gap-2">
              <Radio className="size-4" />
              <span>{creating ? "Creating Lobby…" : "Open Live Lobby"}</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questionMap.get(session.question_ids[session.current_question_index] ?? "");
  const answeredCount = participants.filter(
    (p) => (p.answered_index ?? -1) >= session.current_question_index,
  ).length;
  const hasNext = session.current_question_index < session.question_ids.length - 1;

  const chartData = results
    ? [
        { option: "A", count: results.distribution.A, fill: "var(--battle-a)" },
        { option: "B", count: results.distribution.B, fill: "var(--battle-b)" },
        { option: "C", count: results.distribution.C, fill: "var(--battle-c)" },
        { option: "D", count: results.distribution.D, fill: "var(--battle-d)" },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
        <div>
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Join at /live/{session.pin_code}
          </p>
          <div className="mt-1 flex items-center gap-3">
            <span className="font-mono text-4xl font-bold tracking-widest text-primary">
              {session.pin_code}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                void navigator.clipboard.writeText(
                  `${window.location.origin}/live/${session.pin_code}`,
                );
                toast.success("Join link copied!");
              }}
              className="gap-1.5"
            >
              <Copy className="size-3.5" />
              <span>Copy Link</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 font-mono text-sm">
            <Users className="size-4" />
            <span>{participants.length} players</span>
          </Badge>
          <Button variant="ghost" size="sm" onClick={() => setSession(null)}>
            New Battle
          </Button>
        </div>
      </div>

      {session.status === "lobby" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Waiting Lobby</CardTitle>
            <CardDescription>
              Ask players to open /live and enter PIN {session.pin_code}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {participants.length === 0 ? (
                <p className="text-sm text-muted-foreground">Waiting for players to join…</p>
              ) : (
                participants.map((p) => (
                  <motion.div
                    key={p.participant_id}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <Badge variant="secondary" className="px-3 py-1.5 text-sm">
                      {p.nickname}
                    </Badge>
                  </motion.div>
                ))
              )}
            </div>
            <Button
              size="lg"
              onClick={() => void broadcastState("question", 0, new Date().toISOString())}
              className="gap-2"
            >
              <Play className="size-4" />
              <span>Start Question 1</span>
            </Button>
          </CardContent>
        </Card>
      )}

      {session.status === "question" && currentQ && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div>
              <Badge variant="outline">
                Question {session.current_question_index + 1} of {session.question_ids.length}
              </Badge>
              <CardTitle className="mt-2 text-lg">{currentQ.domain}</CardTitle>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Answered</p>
                <p className="font-mono text-xl font-bold">
                  {answeredCount} / {participants.length}
                </p>
              </div>
              <div className="flex size-14 items-center justify-center rounded-full border-2 border-primary font-mono text-xl font-bold">
                {countdown}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {currentQ.passage && (
              <div className="rounded-xl border bg-muted/40 p-4 text-base leading-relaxed">
                <MathText text={currentQ.passage} />
              </div>
            )}
            <div className="text-xl leading-relaxed font-semibold">
              <MathText text={currentQ.question_text} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => (
                <div
                  key={opt}
                  className="flex items-start gap-3 rounded-xl border bg-background p-4 text-base"
                >
                  <span className="font-mono font-bold">{opt}.</span>
                  <span>
                    <MathText text={currentQ.options_json[opt]} />
                  </span>
                </div>
              ))}
            </div>
            <Button
              size="lg"
              onClick={() => void broadcastState("reveal", session.current_question_index, null)}
            >
              Reveal Answer
            </Button>
          </CardContent>
        </Card>
      )}

      {session.status === "reveal" && results && currentQ && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div>
              <Badge className="bg-success text-white">Correct Answer: {results.correct_option}</Badge>
              <CardTitle className="mt-2 text-lg">Answer Distribution</CardTitle>
            </div>
            <Button
              onClick={() =>
                void broadcastState(
                  hasNext ? "leaderboard" : "finished",
                  session.current_question_index,
                  null,
                )
              }
            >
              {hasNext ? "Show Leaderboard" : "Show Final Podium"}
            </Button>
          </CardHeader>
          <CardContent className="grid gap-6 pt-6 lg:grid-cols-2">
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="option" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell key={entry.option} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
              <p className="font-semibold">Explanation</p>
              <MathText text={results.explanation} />
            </div>
          </CardContent>
        </Card>
      )}

      {(session.status === "leaderboard" || session.status === "finished") && results && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b">
            <div className="flex items-center gap-2">
              <Trophy className="size-6 text-summit" />
              <CardTitle className="text-2xl">
                {session.status === "finished" ? "Final Podium" : "Top 5 Standings"}
              </CardTitle>
            </div>
            {session.status === "leaderboard" && hasNext && (
              <Button
                size="lg"
                onClick={() =>
                  void broadcastState(
                    "question",
                    session.current_question_index + 1,
                    new Date().toISOString(),
                  )
                }
              >
                Next Question
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {session.status === "finished" && results.top5.length > 0 && (
              <div className="grid items-end gap-4 sm:grid-cols-3">
                {[results.top5[1], results.top5[0], results.top5[2]].map((entry, idx) => {
                  if (!entry) return <div key={idx} />;
                  const place = idx === 1 ? 1 : idx === 0 ? 2 : 3;
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: place * 0.15 }}
                      className={`flex flex-col items-center justify-end rounded-2xl border p-5 text-center ${
                        place === 1 ? "min-h-44 border-summit bg-summit/15" : "min-h-32 bg-card"
                      }`}
                    >
                      <Award className="mb-2 size-6 text-summit" />
                      <p className="font-mono text-xs text-muted-foreground">#{place}</p>
                      <p className="mt-1 text-lg font-semibold">{entry.nickname}</p>
                      <p className="font-mono text-xl font-bold text-primary">{entry.score}</p>
                    </motion.div>
                  );
                })}
              </div>
            )}

            <div className="space-y-2">
              {results.top5.map((row, idx) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between rounded-xl border bg-background px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-muted-foreground">
                      #{idx + 1}
                    </span>
                    <span className="font-medium">{row.nickname}</span>
                    {row.streak > 1 && (
                      <Badge variant="secondary" className="text-xs">
                        {row.streak}🔥 streak
                      </Badge>
                    )}
                  </div>
                  <span className="font-mono text-lg font-bold">{row.score}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
