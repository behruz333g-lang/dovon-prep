"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Diamond,
  Flame,
  Lock,
  Radio,
  Square,
  Triangle,
  Trophy,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { OptionKey } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface RevealResults {
  correct_option: OptionKey;
  explanation: string;
  top5: { id: string; nickname: string; score: number; streak: number }[];
}

interface AnswerFeedback {
  is_correct: boolean;
  points_earned: number;
  new_score: number;
  new_streak: number;
}

const TILE_CONFIG: Record<
  OptionKey,
  { bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  A: { bg: "bg-battle-a text-white", icon: Triangle },
  B: { bg: "bg-battle-b text-white", icon: Diamond },
  C: { bg: "bg-battle-c text-foreground", icon: Circle },
  D: { bg: "bg-battle-d text-white", icon: Square },
};

export function LiveJoinForm({ initialPin = "" }: { initialPin?: string }) {
  const router = useRouter();
  const [pin, setPin] = React.useState(initialPin);
  const [nickname, setNickname] = React.useState("");
  const [joining, setJoining] = React.useState(false);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    const cleanPin = pin.trim();
    const cleanNick = nickname.trim();
    if (!/^[0-9]{6}$/.test(cleanPin)) {
      toast.error("Enter a 6-digit PIN.");
      return;
    }
    if (!cleanNick) {
      toast.error("Enter your nickname.");
      return;
    }

    setJoining(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        const { error: anonErr } = await supabase.auth.signInAnonymously();
        if (anonErr) {
          toast.error(anonErr.message);
          return;
        }
      }
      const { data: participantId, error } = await supabase.rpc("join_live_by_pin", {
        p_pin: cleanPin,
        p_nickname: cleanNick,
      });
      if (error || !participantId) {
        toast.error(error?.message ?? "Could not join live battle");
        return;
      }
      router.push(`/live/${cleanPin}?pid=${participantId}&nick=${encodeURIComponent(cleanNick)}`);
    } finally {
      setJoining(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md shadow-sm">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-2xl bg-secondary">
          <Radio className="size-6 text-primary" />
        </div>
        <CardTitle className="text-2xl">Join Live Battle</CardTitle>
        <CardDescription>Enter the 6-digit game PIN shown on the classroom screen.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleJoin} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="live-pin">Game PIN</Label>
            <Input
              id="live-pin"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="123456"
              className="text-center font-mono text-2xl tracking-widest"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="live-nick">Nickname</Label>
            <Input
              id="live-nick"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={40}
              placeholder="Alex"
            />
          </div>
          <Button type="submit" className="w-full" size="lg" disabled={joining}>
            {joining ? "Joining…" : "Enter Lobby"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function LivePlayerController({
  pinCode,
  participantId,
  nickname,
}: {
  pinCode: string;
  participantId: string;
  nickname: string;
}) {
  const [sessionId, setSessionId] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<
    "lobby" | "question" | "reveal" | "leaderboard" | "finished"
  >("lobby");
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [countdown, setCountdown] = React.useState(0);
  const [questionWindow, setQuestionWindow] = React.useState<{
    startedAtIso: string;
    durationSec: number;
  } | null>(null);
  const [lockedOption, setLockedOption] = React.useState<OptionKey | null>(null);
  const [lockedForIndex, setLockedForIndex] = React.useState<number>(-1);
  const lockedForIndexRef = React.useRef(lockedForIndex);
  React.useEffect(() => {
    lockedForIndexRef.current = lockedForIndex;
  }, [lockedForIndex]);

  const [answerFeedback, setAnswerFeedback] = React.useState<AnswerFeedback | null>(null);
  const [liveScore, setLiveScore] = React.useState(0);
  const [liveStreak, setLiveStreak] = React.useState(0);
  const [results, setResults] = React.useState<RevealResults | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const channelRef = React.useRef<ReturnType<ReturnType<typeof createClient>["channel"]> | null>(
    null,
  );

  React.useEffect(() => {
    if (status !== "question" || !questionWindow) {
      setCountdown(0);
      return;
    }
    const startMs = new Date(questionWindow.startedAtIso).getTime();
    const tick = () => {
      const elapsed = (Date.now() - startMs) / 1000;
      setCountdown(Math.max(0, Math.ceil(questionWindow.durationSec - elapsed)));
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [status, questionWindow]);

  React.useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadSession() {
      const { data } = await supabase
        .from("live_sessions")
        .select("id,status,current_question_index,question_started_at,seconds_per_question")
        .eq("pin_code", pinCode)
        .maybeSingle();

      if (!mounted || !data) return;
      setSessionId(data.id);
      setStatus(data.status as typeof status);
      setQuestionIndex(data.current_question_index);
      if (data.status === "question" && data.question_started_at) {
        setQuestionWindow({
          startedAtIso: data.question_started_at,
          durationSec: data.seconds_per_question,
        });
      }
      if (data.status === "reveal" || data.status === "leaderboard" || data.status === "finished") {
        const { data: resData } = await supabase.rpc("live_results", { p_session_id: data.id });
        if (mounted && resData) setResults(resData as unknown as RevealResults);
      }
    }

    void loadSession();

    const privateChannel = supabase.channel(`live-battle:${pinCode}`, {
      config: { private: true },
    });

    privateChannel.on("broadcast", { event: "battle:state_change" }, (msg) => {
      const payload = msg.payload as {
        status: typeof status;
        question_index: number;
      };
      setStatus(payload.status);
      setQuestionIndex(payload.question_index);
      if (payload.status === "question") {
        setLockedOption(null);
        setAnswerFeedback(null);
        setResults(null);
      }
    });

    privateChannel.on("broadcast", { event: "battle:question_start" }, (msg) => {
      const payload = msg.payload as {
        question_index: number;
        started_at_iso: string;
        duration_sec: number;
      };
      setQuestionIndex(payload.question_index);
      setQuestionWindow({
        startedAtIso: payload.started_at_iso,
        durationSec: payload.duration_sec,
      });
      setLockedOption(null);
      setAnswerFeedback(null);
      setResults(null);
    });

    privateChannel.on("broadcast", { event: "battle:reveal" }, (msg) => {
      const payload = msg.payload as RevealResults;
      setResults((prev) => ({
        correct_option: payload.correct_option,
        explanation: payload.explanation,
        top5: prev?.top5 ?? [],
      }));
    });

    privateChannel.on("broadcast", { event: "battle:leaderboard" }, (msg) => {
      const payload = msg.payload as { top5: RevealResults["top5"] };
      setResults((prev) => ({
        correct_option: prev?.correct_option ?? "A",
        explanation: prev?.explanation ?? "",
        top5: payload.top5,
      }));
    });

    privateChannel.subscribe((subState) => {
      if (subState === "SUBSCRIBED") {
        void privateChannel.track({
          participant_id: participantId,
          nickname,
          answered_index: lockedForIndexRef.current,
        });
      }
    });
    channelRef.current = privateChannel;

    const dbChannel = supabase
      .channel(`db-live-session-${pinCode}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "live_sessions",
          filter: `pin_code=eq.${pinCode}`,
        },
        async (payload) => {
          const updated = payload.new as {
            id: string;
            status: typeof status;
            current_question_index: number;
            question_started_at: string | null;
            seconds_per_question: number;
          };
          setSessionId(updated.id);
          setStatus(updated.status);
          setQuestionIndex(updated.current_question_index);
          if (updated.status === "question") {
            setLockedOption(null);
            setAnswerFeedback(null);
            setResults(null);
            if (updated.question_started_at) {
              setQuestionWindow({
                startedAtIso: updated.question_started_at,
                durationSec: updated.seconds_per_question,
              });
            }
          } else if (
            updated.status === "reveal" ||
            updated.status === "leaderboard" ||
            updated.status === "finished"
          ) {
            const { data: resData } = await supabase.rpc("live_results", {
              p_session_id: updated.id,
            });
            if (resData) setResults(resData as unknown as RevealResults);
          }
        },
      )
      .subscribe();

    return () => {
      mounted = false;
      void supabase.removeChannel(privateChannel);
      void supabase.removeChannel(dbChannel);
    };
  }, [pinCode, participantId, nickname]);

  async function handleTapOption(opt: OptionKey) {
    if (!sessionId || submitting || lockedForIndex >= questionIndex) return;
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("submit_live_answer", {
        p_session_id: sessionId,
        p_selected_option: opt,
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      const fb = data as unknown as AnswerFeedback | null;
      if (fb) {
        setAnswerFeedback(fb);
        if (typeof fb.new_score === "number") setLiveScore(fb.new_score);
        if (typeof fb.new_streak === "number") setLiveStreak(fb.new_streak);
      }
      setLockedOption(opt);
      setLockedForIndex(questionIndex);
      await channelRef.current?.track({
        participant_id: participantId,
        nickname,
        answered_index: questionIndex,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const isLocked = lockedForIndex >= questionIndex && lockedOption !== null;
  const myRank = results?.top5.find((r) => r.id === participantId);
  const displayScore = myRank?.score ?? liveScore;

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="flex items-center justify-between rounded-xl border bg-card px-4 py-3">
        <div>
          <p className="text-xs text-muted-foreground">PIN {pinCode}</p>
          <p className="font-semibold">{nickname}</p>
        </div>
        <div className="flex items-center gap-2">
          {liveStreak > 1 && (
            <Badge variant="outline" className="gap-1 font-mono text-xs">
              <Flame className="size-3.5 text-summit" /> {liveStreak} Streak
            </Badge>
          )}
          <Badge variant="secondary" className="font-mono text-sm">
            {displayScore} pts
          </Badge>
        </div>
      </div>

      {status === "lobby" && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <Radio className="size-10 animate-pulse text-primary" />
            <h2 className="text-2xl font-semibold">You&apos;re in!</h2>
            <p className="text-sm text-muted-foreground">
              See your name on the host screen? Get ready for Question 1.
            </p>
          </CardContent>
        </Card>
      )}

      {status === "question" && (
        <div className="space-y-4">
          {countdown > 0 && (
            <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-2 text-xs font-semibold">
              <span>Question {questionIndex + 1}</span>
              <span className="font-mono text-base text-primary">{countdown}s</span>
            </div>
          )}
          {isLocked ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
                <Lock className="size-10 text-primary" />
                <h2 className="text-2xl font-semibold">Answer Locked!</h2>
                <p className="text-sm text-muted-foreground">
                  Selected option <strong className="font-mono">{lockedOption}</strong>. Waiting for others…
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
                const cfg = TILE_CONFIG[opt];
                const Icon = cfg.icon;
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    disabled={submitting}
                    onClick={() => void handleTapOption(opt)}
                    className={cn(
                      "flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl p-6 shadow-md transition-opacity hover:opacity-95",
                      cfg.bg,
                    )}
                  >
                    <Icon className="size-10" />
                    <span className="font-mono text-2xl font-bold">{opt}</span>
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {status === "reveal" && results && (
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-xl">
                {lockedOption === results.correct_option ? (
                  <>
                    <CheckCircle2 className="size-6 text-success" />
                    <span className="text-success">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="size-6 text-destructive" />
                    <span className="text-destructive">
                      Correct answer was {results.correct_option}
                    </span>
                  </>
                )}
              </CardTitle>
              {answerFeedback && (
                <Badge variant={answerFeedback.is_correct ? "default" : "secondary"} className="font-mono">
                  {answerFeedback.is_correct
                    ? `+${answerFeedback.points_earned.toLocaleString("en-US")} pts | ${answerFeedback.new_streak} Streak`
                    : "+0 pts"}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            <MathText text={results.explanation} />
          </CardContent>
        </Card>
      )}

      {(status === "leaderboard" || status === "finished") && results && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Trophy className="size-5 text-summit" />
              <span>{status === "finished" ? "Final Leaderboard" : "Top 5 Standings"}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {results.top5.map((row, idx) => (
              <div
                key={row.id}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-3",
                  row.id === participantId && "border-primary bg-secondary/60",
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold">#{idx + 1}</span>
                  <span className="font-medium">{row.nickname}</span>
                </div>
                <span className="font-mono font-bold">{row.score}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
