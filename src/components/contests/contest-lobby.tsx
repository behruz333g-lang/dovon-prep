"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Play } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

export function ContestLobby({
  contestId,
  title,
  description,
  examType,
  durationMinutes,
  questionCount,
  isOver,
}: {
  contestId: string;
  title: string;
  description: string;
  examType: string;
  durationMinutes: number;
  questionCount: number;
  isOver: boolean;
}) {
  const router = useRouter();
  const [starting, setStarting] = React.useState(false);

  async function start() {
    setStarting(true);
    try {
      const { error } = await createClient().rpc("start_contest_entry", { p_contest_id: contestId });
      if (error) throw error;
      // Keep the button busy: the refreshed page replaces this card.
      router.refresh();
    } catch {
      setStarting(false);
      toast.error("Could not start the contest. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-xl py-12">
      <Card>
        <CardHeader>
          <Badge variant="outline" className="mb-1 w-fit uppercase">
            {examType} Contest
          </Badge>
          <CardTitle>
            <h1 className="text-xl font-semibold">{title}</h1>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isOver ? (
            <p className="text-sm text-muted-foreground">This contest has ended.</p>
          ) : (
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>
                {questionCount} questions in {durationMinutes} minutes, one attempt.
              </li>
              <li>The clock starts when you press Start and keeps running if you leave the page.</li>
              <li>100 points per correct answer, plus up to 100 for speed.</li>
            </ul>
          )}
          <div className="flex flex-wrap gap-2">
            {!isOver && (
              <Button type="button" disabled={starting} onClick={() => void start()} className="gap-1.5">
                <Play className="size-4" />
                {starting ? "Starting..." : "Start Contest"}
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/contests">Back to Contests</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
