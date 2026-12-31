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
import type { SafeExamQuestion, SafeQuestion } from "@/lib/questions";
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
  examQuestions = [],
  writingPrompts = [],
  speakingPrompts = [],
  initialAssignments,
}: {
  classes: { id: string; name: string; exam_type?: string }[];
  questions: SafeQuestion[];
  examQuestions?: SafeExamQuestion[];
  writingPrompts?: { id: string; exam_type: string; task_type: string; title: string }[];
  speakingPrompts?: { id: string; exam_type: string; part_label: string; topic: string }[];
  initialAssignments: TeacherAssignmentSummary[];
}) {
  const router = useRouter();
  const [classId, setClassId] = React.useState(classes[0]?.id ?? "");
  const activeClass = classes.find((c) => c.id === classId) ?? classes[0];
  const activeExamType = (activeClass?.exam_type ?? "sat") as "sat" | "ielts";

  const [title, setTitle] = React.useState("");
  const [instructions, setInstructions] = React.useState("");
  const [deadline, setDeadline] = React.useState("");

  // SAT filters & picks
  const [sectionFilter, setSectionFilter] = React.useState("all");
  const [difficultyFilter, setDifficultyFilter] = React.useState("all");
  const [autoCount, setAutoCount] = React.useState(5);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // IELTS mode & picks
  const [examTaskMode, setExamTaskMode] = React.useState<"questions" | "writing" | "speaking">(
    "questions",
  );
  const [examSkillFilter, setExamSkillFilter] = React.useState("all");
  const [selectedExamIds, setSelectedExamIds] = React.useState<string[]>([]);
  const [selectedWritingId, setSelectedWritingId] = React.useState<string>("");
  const [selectedSpeakingId, setSelectedSpeakingId] = React.useState<string>("");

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

  const filteredExamQuestions = React.useMemo(() => {
    return examQuestions.filter((q) => {
      if (q.exam_type !== activeExamType) return false;
      if (examSkillFilter !== "all" && q.skill !== examSkillFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [examQuestions, activeExamType, examSkillFilter, difficultyFilter]);

  const scopedWritings = React.useMemo(
    () => writingPrompts.filter((w) => w.exam_type === activeExamType),
    [writingPrompts, activeExamType],
  );
  const scopedSpeakings = React.useMemo(
    () => speakingPrompts.filter((s) => s.exam_type === activeExamType),
    [speakingPrompts, activeExamType],
  );

  const poolSize =
    activeExamType === "sat" ? filteredQuestions.length : filteredExamQuestions.length;

  function handleAutoSelect() {
    if (activeExamType === "sat") {
      const picks = pickHomeworkQuestions(
        filteredQuestions.map((q) => ({ id: q.id, group: null })),
        autoCount,
        NONE_ASSIGNED,
      );
      setSelectedIds(picks);
      setPinnedIds(picks);
      toast.success(`Selected ${picks.length} SAT question(s).`);
    } else {
      const picks = pickHomeworkQuestions(
        filteredExamQuestions.map((q) => ({ id: q.id, group: q.passage_or_transcript || null })),
        autoCount,
        NONE_ASSIGNED,
      );
      setSelectedExamIds(picks);
      setPinnedIds(picks);
      toast.success(`Selected ${picks.length} ${activeExamType.toUpperCase()} question(s).`);
    }
  }

  function toggleQuestion(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function toggleExamQuestion(id: string) {
    setSelectedExamIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !title.trim()) {
      toast.error("Select a class and enter an assignment title.");
      return;
    }
    if (activeExamType === "sat" && selectedIds.length === 0) {
      toast.error("Pick at least 1 SAT question.");
      return;
    }
    if (activeExamType !== "sat") {
      if (examTaskMode === "questions" && selectedExamIds.length === 0) {
        toast.error("Pick at least 1 Listening/Reading question.");
        return;
      }
      if (examTaskMode === "writing" && !selectedWritingId) {
        toast.error("Choose a Writing prompt.");
        return;
      }
      if (examTaskMode === "speaking" && !selectedSpeakingId) {
        toast.error("Choose a Speaking prompt.");
        return;
      }
    }

    setSubmitting(true);
    try {
      const res = await createAssignmentAction({
        classId,
        examType: activeExamType,
        title: title.trim(),
        instructions: instructions.trim(),
        questionIds: activeExamType === "sat" ? selectedIds : [],
        examQuestionIds:
          activeExamType !== "sat" && examTaskMode === "questions" ? selectedExamIds : [],
        writingPromptId:
          activeExamType !== "sat" && examTaskMode === "writing" ? selectedWritingId : null,
        speakingPromptId:
          activeExamType !== "sat" && examTaskMode === "speaking" ? selectedSpeakingId : null,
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
      setSelectedExamIds([]);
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
          Dynamically builds SAT or IELTS Academic homework based on the selected class track.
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
                  : activeExamType === "sat"
                    ? `${selectedIds.length} SAT question(s) selected`
                    : examTaskMode === "questions"
                      ? `${selectedExamIds.length} ${activeExamType.toUpperCase()} question(s) selected`
                      : `Assigning ${examTaskMode} prompt`}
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
                    setSelectedExamIds([]);
                    setSelectedWritingId("");
                    setSelectedSpeakingId("");
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        [{(c.exam_type ?? "sat").toUpperCase()}] {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="hw-title">Title</Label>
                <Input
                  id="hw-title"
                  placeholder="Week 3 Practice / Academic Reading Set"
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

            {activeExamType !== "sat" && (
              <div className="flex flex-wrap gap-2">
                {(["questions", "writing", "speaking"] as const).map((mode) => (
                  <Button
                    key={mode}
                    type="button"
                    size="sm"
                    variant={examTaskMode === mode ? "default" : "outline"}
                    onClick={() => setExamTaskMode(mode)}
                    className="capitalize"
                  >
                    {mode === "questions" ? "Listening / Reading Qs" : `${mode} Prompt`}
                  </Button>
                ))}
              </div>
            )}

            {(activeExamType === "sat" || examTaskMode === "questions") && (
              <>
                <div className="flex flex-wrap items-end gap-3 rounded-xl border bg-muted/40 p-3.5">
                  {activeExamType === "sat" ? (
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
                  ) : (
                    <div className="w-44 space-y-1">
                      <Label className="text-xs">Skill</Label>
                      <Select value={examSkillFilter} onValueChange={setExamSkillFilter}>
                        <SelectTrigger aria-label="Skill">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Skills</SelectItem>
                          <SelectItem value="listening">Listening</SelectItem>
                          <SelectItem value="reading">Reading</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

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
                  {activeExamType === "sat"
                    ? pinnedFirst(filteredQuestions, pinnedIds, shown).map((q) => {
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
                      })
                    : pinnedFirst(filteredExamQuestions, pinnedIds, shown).map((q) => {
                        const checked = selectedExamIds.includes(q.id);
                        return (
                          <label
                            key={q.id}
                            className="flex cursor-pointer items-start gap-3 rounded-lg border bg-background p-2.5 hover:bg-muted/40"
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={() => toggleExamQuestion(q.id)}
                              className="mt-0.5"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant="outline" className="text-[10px] uppercase">
                                  {q.skill} · Part {q.part_number}
                                </Badge>
                                <Badge variant="secondary" className="text-[10px] uppercase">
                                  {q.question_type}
                                </Badge>
                              </div>
                              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                {q.question_text}
                              </p>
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
              </>
            )}

            {activeExamType !== "sat" && examTaskMode === "writing" && (
              <div className="space-y-1.5">
                <Label>Select {activeExamType.toUpperCase()} Writing Prompt</Label>
                <Select value={selectedWritingId} onValueChange={setSelectedWritingId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a writing prompt" />
                  </SelectTrigger>
                  <SelectContent>
                    {scopedWritings.map((w) => (
                      <SelectItem key={w.id} value={w.id}>
                        {w.task_type.toUpperCase()} — {w.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {activeExamType !== "sat" && examTaskMode === "speaking" && (
              <div className="space-y-1.5">
                <Label>Select {activeExamType.toUpperCase()} Speaking Prompt</Label>
                <Select value={selectedSpeakingId} onValueChange={setSelectedSpeakingId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a speaking cue card" />
                  </SelectTrigger>
                  <SelectContent>
                    {scopedSpeakings.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.part_label} — {s.topic}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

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
