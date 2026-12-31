"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClipboardList, KeyRound, Play, Trophy } from "lucide-react";
import { toast } from "sonner";
import { joinClassByCodeAction } from "@/app/classes/actions";
import {
  ClassChatClient,
  type ChatMessageItem,
  type ChatParticipant,
} from "@/components/chat/class-chat-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SafeExamQuestion, SafeQuestion } from "@/lib/questions";
import { formatDateTime } from "@/lib/format-date";

export interface StudentClassBundle {
  id: string;
  name: string;
  description: string;
  examType?: string;
  teacherId: string;
  teacherName: string;
  assignments: {
    id: string;
    examType?: string;
    title: string;
    instructions: string;
    questionCount: number;
    deadline: string | null;
    status: "not_started" | "in_progress" | "completed";
    scorePercent: number | null;
  }[];
  leaderboard: {
    id: string;
    fullName: string;
    username: string | null;
    xp: number;
    streakDays: number;
  }[];
  participants: ChatParticipant[];
  messages: ChatMessageItem[];
}

export function StudentClassesClient({
  currentUserId,
  initialClasses,
  questions,
  examQuestions = [],
  prefillCode,
}: {
  currentUserId: string;
  initialClasses: StudentClassBundle[];
  questions: SafeQuestion[];
  examQuestions?: SafeExamQuestion[];
  prefillCode?: string;
}) {
  const router = useRouter();
  const [joinCode, setJoinCode] = React.useState(prefillCode ?? "");
  const [joining, setJoining] = React.useState(false);
  const [activeClassId, setActiveClassId] = React.useState(initialClasses[0]?.id ?? "");

  const activeClass =
    initialClasses.find((c) => c.id === activeClassId) ?? initialClasses[0] ?? null;

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!joinCode.trim() || joining) return;
    setJoining(true);
    try {
      const res = await joinClassByCodeAction(joinCode);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success("Joined class!");
      setJoinCode("");
      setActiveClassId(res.classId);
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Classes</h1>
          <p className="mt-1 text-muted-foreground">
            Join your tutor&apos;s cohort with a 6-character code, complete homework, and chat live.
          </p>
        </div>

        <form onSubmit={handleJoin} className="flex items-center gap-2">
          <div className="relative">
            <KeyRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              maxLength={6}
              placeholder="6-CHAR CODE"
              className="w-40 pl-9 font-mono uppercase"
            />
          </div>
          <Button type="submit" disabled={joining}>
            {joining ? "Joining…" : "Join Class"}
          </Button>
        </form>
      </div>

      {initialClasses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            You are not enrolled in any classes yet. Ask your tutor for a 6-character join code above.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {initialClasses.map((cls) => (
              <Button
                key={cls.id}
                variant={activeClass?.id === cls.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveClassId(cls.id)}
              >
                {cls.name}
              </Button>
            ))}
          </div>

          {activeClass && (
            <Tabs defaultValue="homework">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="text-[10px] uppercase">
                      {activeClass.examType ?? "sat"}
                    </Badge>
                    <h2 className="text-xl font-semibold">{activeClass.name}</h2>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tutor: {activeClass.teacherName}
                    {activeClass.description ? ` · ${activeClass.description}` : ""}
                  </p>
                </div>
                <TabsList>
                  <TabsTrigger value="homework">
                    Homework ({activeClass.assignments.length})
                  </TabsTrigger>
                  <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
                  <TabsTrigger value="chat">Class Chat</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="homework" className="space-y-3">
                {activeClass.assignments.length === 0 ? (
                  <Card>
                    <CardContent className="py-8 text-center text-sm text-muted-foreground">
                      No assignments posted in this class yet.
                    </CardContent>
                  </Card>
                ) : (
                  activeClass.assignments.map((hw) => (
                    <Card key={hw.id}>
                      <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                        <div className="flex items-start gap-3">
                          <ClipboardList className="mt-0.5 size-5 text-primary" />
                          <div>
                            <p className="font-medium">{hw.title}</p>
                            {hw.instructions && (
                              <p className="text-xs text-muted-foreground">{hw.instructions}</p>
                            )}
                            <p className="mt-1 text-xs text-muted-foreground">
                              {hw.questionCount} questions
                              {hw.deadline ? ` · Due ${formatDateTime(hw.deadline)}` : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          {hw.status === "completed" ? (
                            <Badge variant="secondary" className="font-mono">
                              Completed{hw.scorePercent !== null ? ` · ${hw.scorePercent}%` : ""}
                            </Badge>
                          ) : (
                            <Button size="sm" asChild className="gap-1.5">
                              <Link href={`/classes/assignment/${hw.id}`}>
                                <Play className="size-3.5" />
                                <span>Start Homework</span>
                              </Link>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="leaderboard">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Trophy className="size-5 text-summit" />
                      <span>Class Leaderboard</span>
                    </CardTitle>
                    <CardDescription>Ranked by total XP</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {activeClass.leaderboard.map((st, idx) => (
                      <div
                        key={st.id}
                        className="flex items-center justify-between rounded-xl border bg-background p-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 font-mono text-sm font-semibold text-muted-foreground">
                            #{idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-medium">{st.fullName}</p>
                            <p className="text-xs text-muted-foreground">
                              @{st.username} · {st.streakDays}d streak
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="font-mono">
                          {st.xp} XP
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="chat">
                <ClassChatClient
                  classId={activeClass.id}
                  teacherId={activeClass.teacherId}
                  currentUserId={currentUserId}
                  currentUserRole="student"
                  participants={activeClass.participants}
                  questions={activeClass.examType === "sat" || !activeClass.examType ? questions : []}
                  examQuestions={
                    activeClass.examType && activeClass.examType !== "sat"
                      ? examQuestions.filter((eq) => eq.exam_type === activeClass.examType)
                      : []
                  }
                  initialMessages={activeClass.messages}
                />
              </TabsContent>
            </Tabs>
          )}
        </div>
      )}
    </div>
  );
}
