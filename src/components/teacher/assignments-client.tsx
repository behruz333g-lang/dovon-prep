"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Calendar, Plus, Trash2, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { createAssignmentAction, deleteAssignmentAction } from "@/app/teacher/actions";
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
import { Textarea } from "@/components/ui/textarea";
import { pickHomeworkQuestions, pinnedFirst } from "@/lib/practice/pick-homework-questions";
import type { SafeQuestion } from "@/lib/questions";
import { formatDateTime } from "@/lib/format-date";

export interface TeacherAssignmentSummary {
  id: string;
  classId: string;
  className: string;
  examType?: string;
  title: string;
  instructions: string;
  questionCount: number;
  deadline: string | null;
  completedCount: number;
}

const QUESTIONS_PER_PAGE = 50;
const NONE_ASSIGNED: ReadonlySet<string> = new Set();

export function AssignmentsClient({
  classes,
  questions,
  initialAssignments,
}: {
  classes: { id: string; name: string; exam_type?: string }[];
  questions: SafeQuestion[];
  initialAssignments: TeacherAssignmentSummary[];
}) {
  const router = useRouter();
  const [classId, setClassId] = React.useState(classes[0]?.id ?? "");
  const activeClass = classes.find((c) => c.id === classId) ?? classes[0];
  const activeExamType = (activeClass?.exam_type ?? "sat") as "sat";

  const [title, setTitle] = React.useState("");
  const [instructions, setInstructions] = React.useState("");
  const [deadline, setDeadline] = React.useState("");

  // SAT filters & picks
  const [sectionFilter, setSectionFilter] = React.useState("all");
  const [difficultyFilter, setDifficultyFilter] = React.useState("all");
  const [autoCount, setAutoCount] = React.useState(5);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const [submitting, setSubmitting] = React.useState(false);
  const [pinnedIds, setPinnedIds] = React.useState<string[]>([]);
  const [shown, setShown] = React.useState(QUESTIONS_PER_PAGE);

  const filteredQuestions = React.useMemo(() => {
    return questions.filter((q) => {
      if (sectionFilter !== "all" && q.section !== sectionFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [questions, sectionFilter, difficultyFilter]);

  const poolSize =
    filteredQuestions.length;

  function handleAutoSelect() {
    const picks = pickHomeworkQuestions(
      filteredQuestions.map((q) => ({ id: q.id, group: null })),
      autoCount,
      NONE_ASSIGNED,
    );
    setSelectedIds(picks);
    setPinnedIds(picks);
    toast.success(`Selected ${picks.length} SAT question(s).`);
  }

  function toggleQuestion(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !title.trim()) {
      toast.error("Select a class and enter an assignment title.");
      return;
    }
    if (selectedIds.length === 0) {
      toast.error("Pick at least 1 SAT question.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await createAssignmentAction({
        classId,
        examType: activeExamType,
        title: title.trim(),
        instructions: instructions.trim(),
        questionIds: selectedIds,
        deadline: deadline ? new Date(deadline).toISOString() : null,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success("Assignment created!");
      setTitle("");
      setInstructions("");
      setSelectedIds([]);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await deleteAssignmentAction(id);
    if (!res.ok) {
      toast.error(res.error || "Could not delete assignment");
      return;
    }
    toast.success("Assignment deleted");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Assignment Builder</h1>
        <p className="mt-1 text-muted-foreground">
          Build SAT homework for a class: pick questions yourself or let Orbis choose a balanced set.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">Create New Assignment</CardTitle>
              <CardDescription>
                {classes.length === 0
                  ? "Create a class first before assigning homework."
                  : `${selectedIds.length} SAT question(s) selected`}
              </CardDescription>
            </div>
            {classes.length > 0 && (
              <Badge className="uppercase">{activeExamType} Track</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Class</Label>
                <Select
                  value={classId}
                  onValueChange={(v) => {
                    setClassId(v);
                    setSelectedIds([]);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="hw-title">Title</Label>
                <Input
                  id="hw-title"
                  placeholder="Week 3: Linear Equations"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="hw-deadline">Deadline (optional)</Label>
                <Input
                  id="hw-deadline"
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="hw-instructions">Instructions</Label>
              <Textarea
                id="hw-instructions"
                rows={2}
                placeholder="Complete before Friday's review session."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
            </div>


            <div className="flex flex-wrap items-end gap-3 rounded-xl border bg-muted/40 p-3.5">
              <div className="w-44 space-y-1">
                <Label className="text-xs">Section</Label>
                <Select value={sectionFilter} onValueChange={setSectionFilter}>
                  <SelectTrigger aria-label="Section">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="reading_writing">Reading & Writing</SelectItem>
                    <SelectItem value="math">Math</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-36 space-y-1">
                <Label className="text-xs">Difficulty</Label>
                <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                  <SelectTrigger aria-label="Difficulty">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-24 space-y-1">
                <Label className="text-xs">Count</Label>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={autoCount}
                  onChange={(e) => setAutoCount(Number(e.target.value) || 5)}
                />
              </div>
              <Button type="button" variant="secondary" onClick={handleAutoSelect} className="gap-1.5">
                <Wand2 className="size-4" />
                <span>Auto-select</span>
              </Button>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto rounded-xl border p-3">
              {pinnedFirst(filteredQuestions, pinnedIds, shown).map((q) => {
                const checked = selectedIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border bg-background p-2.5 hover:bg-muted/40"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleQuestion(q.id)}
                      className="mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="outline" className="text-[10px]">
                          {q.section === "math" ? "Math" : "R&W"}
                        </Badge>
                        <span className="text-xs font-medium">{q.domain}</span>
                        <Badge variant="secondary" className="text-[10px] capitalize">
                          {q.difficulty}
                        </Badge>
                      </div>
                      <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        <MathText text={q.question_text} />
                      </div>
                    </div>
                  </label>
                );
              })}
              {poolSize > shown && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => setShown((n) => n + QUESTIONS_PER_PAGE)}
                >
                  Show more ({poolSize - shown} left)
                </Button>
              )}
            </div>



            <Button type="submit" disabled={submitting || classes.length === 0} className="gap-1.5">
              <Plus className="size-4" />
              <span>{submitting ? "Publishing…" : "Publish Assignment"}</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Published Assignments</h2>
        {initialAssignments.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              No assignments published yet.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {initialAssignments.map((a) => (
              <Card key={a.id}>
                <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] uppercase">
                        {a.examType ?? "sat"}
                      </Badge>
                      <p className="font-medium">{a.title}</p>
                      <Badge variant="outline">{a.className}</Badge>
                    </div>
                    <p className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span>{a.questionCount} item(s)</span>
                      <span>{a.completedCount} completed</span>
                      {a.deadline && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="size-3" />
                          Due {formatDateTime(a.deadline)}
                        </span>
                      )}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => void handleDelete(a.id)}
                    aria-label="Delete assignment"
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
