"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookPlus,
  ClipboardPlus,
  FileUp,
  Plus,
  Radio,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  saveAndCreateAssignmentAction,
  saveAndLaunchLiveAction,
  saveImportedQuestionsAction,
} from "@/app/teacher/import/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useI18n } from "@/lib/i18n/provider";
import {
  type CorrectOption,
  getDomainsForSection,
  type ImportedQuestionDraft,
  type ImportedQuestionInput,
  importedQuestionSchema,
  normalizeDomain,
  parseQuestionsByFormat,
  type QuestionDifficulty,
  type QuestionSection,
  SAMPLE_TXT_TEMPLATE,
} from "@/lib/import/question-parser";

interface TeacherClassOption {
  id: string;
  name: string;
  exam_type?: string;
}

const OPTION_KEYS: readonly CorrectOption[] = ["A", "B", "C", "D"];

function makeBlankDraft(): ImportedQuestionDraft {
  return {
    tempId: `blank-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    section: "reading_writing",
    domain: "Information and Ideas",
    skill: null,
    difficulty: "medium",
    passage: null,
    question_text: "",
    options_json: { A: "", B: "", C: "", D: "" },
    correct_option: "A",
    explanation: "",
    is_math: false,
  };
}

function toPayload(drafts: ImportedQuestionDraft[]): ImportedQuestionInput[] {
  return drafts.map((d) => ({
    section: d.section,
    domain: d.domain,
    skill: d.skill,
    difficulty: d.difficulty,
    passage: d.passage,
    question_text: d.question_text,
    options_json: d.options_json,
    correct_option: d.correct_option,
    explanation: d.explanation,
    is_math: d.section === "math",
  }));
}

export function ImportClient({
  viewerRole,
  classes,
}: {
  viewerRole: "teacher" | "admin";
  classes: TeacherClassOption[];
}) {
  const router = useRouter();
  const { t } = useI18n();
  const copy = t.portal.teacherImport;
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [examTrack, setExamTrack] = React.useState<"sat" | "ielts" | "multilevel">("sat");
  const [rawText, setRawText] = React.useState("");
  const [sourceFilename, setSourceFilename] = React.useState<string | undefined>(undefined);
  const [extractingPdf, setExtractingPdf] = React.useState(false);
  const [warnings, setWarnings] = React.useState<string[]>([]);
  const [drafts, setDrafts] = React.useState<ImportedQuestionDraft[]>([]);
  const [savingMode, setSavingMode] = React.useState<"bank" | "assign" | "live" | null>(null);

  const [assignModalOpen, setAssignModalOpen] = React.useState(false);
  const [liveModalOpen, setLiveModalOpen] = React.useState(false);

  const [selectedClassId, setSelectedClassId] = React.useState(classes[0]?.id ?? "");
  const [assignmentTitle, setAssignmentTitle] = React.useState("");
  const [assignmentInstructions, setAssignmentInstructions] = React.useState("");
  const [assignmentDeadline, setAssignmentDeadline] = React.useState("");
  const [liveClassId, setLiveClassId] = React.useState<string>(classes[0]?.id ?? "open");
  const [secondsPerQuestion, setSecondsPerQuestion] = React.useState("45");

  const isTeacher = viewerRole === "teacher";

  function handleParse(textToParse = rawText, filename = sourceFilename) {
    const { questions, warnings: parseWarnings } = parseQuestionsByFormat(textToParse, filename);
    setWarnings(parseWarnings);
    if (questions.length === 0) {
      toast.error(parseWarnings[0] ?? "No questions detected.");
      return;
    }
    setDrafts(questions);
    toast.success(copy.previewCount.replace("{count}", String(questions.length)));
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSourceFilename(file.name);

    if (file.name.toLowerCase().endsWith(".pdf")) {
      setExtractingPdf(true);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/teacher/extract-pdf", { method: "POST", body: fd });
        const json = (await res.json()) as { ok?: boolean; text?: string; error?: string };
        if (!res.ok || !json.ok || !json.text) {
          toast.error(json.error ?? "Failed to extract text from PDF.");
          return;
        }
        setRawText(json.text);
        handleParse(json.text, `${file.name}.txt`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "PDF upload failed.");
      } finally {
        setExtractingPdf(false);
        e.target.value = "";
      }
      return;
    }

    const content = await file.text();
    setRawText(content);
    handleParse(content, file.name);
    e.target.value = "";
  }

  function loadSample() {
    setSourceFilename("sample.txt");
    setRawText(SAMPLE_TXT_TEMPLATE);
    handleParse(SAMPLE_TXT_TEMPLATE, "sample.txt");
  }

  function updateDraft(tempId: string, updater: (prev: ImportedQuestionDraft) => ImportedQuestionDraft) {
    setDrafts((prev) => prev.map((d) => (d.tempId === tempId ? updater(d) : d)));
  }

  function validateDraftsOrToast(): ImportedQuestionInput[] | null {
    if (drafts.length === 0) {
      toast.error(copy.missingFieldsWarn);
      return null;
    }
    const payload = toPayload(drafts);
    for (let i = 0; i < payload.length; i++) {
      const check = importedQuestionSchema.safeParse(payload[i]);
      if (!check.success) {
        const issue = check.error.issues[0]?.message ?? copy.missingFieldsWarn;
        toast.error(`#${i + 1}: ${issue}`);
        return null;
      }
    }
    return payload;
  }

  async function handleSaveBank() {
    const payload = validateDraftsOrToast();
    if (!payload) return;
    setSavingMode("bank");
    try {
      const res = await saveImportedQuestionsAction({ examTrack, questions: payload });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(copy.savedBank.replace("{count}", String(res.count)));
      setDrafts([]);
      setRawText("");
      setWarnings([]);
      router.refresh();
    } finally {
      setSavingMode(null);
    }
  }

  async function handleSaveAssignment(e: React.FormEvent) {
    e.preventDefault();
    const payload = validateDraftsOrToast();
    if (!payload) return;
    if (!selectedClassId) {
      toast.error(copy.noClasses);
      return;
    }
    setSavingMode("assign");
    try {
      const res = await saveAndCreateAssignmentAction({
        examTrack,
        questions: payload,
        classId: selectedClassId,
        title: assignmentTitle,
        instructions: assignmentInstructions,
        deadline: assignmentDeadline || null,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(copy.savedAssign.replace("{count}", String(res.count)));
      setAssignModalOpen(false);
      router.push(`/teacher/classes/${selectedClassId}`);
    } finally {
      setSavingMode(null);
    }
  }

  async function handleSaveLive(e: React.FormEvent) {
    e.preventDefault();
    const payload = validateDraftsOrToast();
    if (!payload) return;
    setSavingMode("live");
    try {
      const sec = Math.min(300, Math.max(5, Number(secondsPerQuestion) || 45));
      const res = await saveAndLaunchLiveAction({
        examTrack,
        questions: payload,
        classId: liveClassId === "open" ? null : liveClassId,
        secondsPerQuestion: sec,
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(copy.savedLive.replace("{count}", String(res.count)));
      setLiveModalOpen(false);
      router.push("/teacher/live");
    } finally {
      setSavingMode(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{copy.title}</h1>
          <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={loadSample}>
          <Sparkles className="mr-1.5 h-4 w-4" />
          {copy.loadSample}
        </Button>
      </div>

      {!isTeacher ? (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          {copy.adminNote}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileUp className="h-4 w-4 text-primary" />
            {copy.uploadLabel}
          </CardTitle>
          <CardDescription>
            TXT (`Section:`, `Passage:`, `Question:`, `A) ... D)`, `Answer:`, `Explanation:` separated by `---`), CSV, JSON, or PDF.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase text-muted-foreground">
              Target Exam Track:
            </span>
            {(["sat", "ielts", "multilevel"] as const).map((track) => (
              <Button
                key={track}
                type="button"
                size="xs"
                variant={examTrack === track ? "default" : "outline"}
                onClick={() => setExamTrack(track)}
              >
                {track === "sat" ? "Digital SAT®" : track === "ielts" ? "IELTS" : "Multilevel"}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Input
              ref={fileInputRef}
              type="file"
              accept=".txt,.csv,.json,.pdf"
              onChange={handleFileChange}
              disabled={extractingPdf}
              className="max-w-sm cursor-pointer"
            />
            {extractingPdf ? (
              <span className="text-xs font-medium text-muted-foreground">
                {copy.extractingPdf}
              </span>
            ) : null}
            {sourceFilename ? (
              <Badge variant="secondary">{sourceFilename}</Badge>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="raw-sat-input">{copy.pasteLabel}</Label>
            <Textarea
              id="raw-sat-input"
              rows={8}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={copy.pastePlaceholder}
              className="font-mono text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={() => handleParse()}
              disabled={!rawText.trim() || extractingPdf}
            >
              {copy.parseBtn}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDrafts((prev) => [...prev, makeBlankDraft()])}
            >
              <Plus className="mr-1.5 h-4 w-4" />
              {copy.addBlank}
            </Button>
            {drafts.length > 0 ? (
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setDrafts([]);
                  setWarnings([]);
                }}
              >
                {copy.clearAll}
              </Button>
            ) : null}
          </div>

          {warnings.length > 0 ? (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
              <div className="mb-1 flex items-center gap-1.5 font-semibold">
                <AlertCircle className="h-3.5 w-3.5" />
                Warnings ({warnings.length})
              </div>
              <ul className="list-disc space-y-0.5 pl-4">
                {warnings.slice(0, 6).map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {drafts.length > 0 ? (
        <Card>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">{copy.previewTitle}</CardTitle>
              <CardDescription>
                {copy.previewCount.replace("{count}", String(drafts.length))}
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={savingMode !== null}
                onClick={handleSaveBank}
              >
                <BookPlus className="mr-1.5 h-4 w-4" />
                {savingMode === "bank" ? copy.saving : copy.saveBankBtn}
              </Button>
              {isTeacher ? (
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={savingMode !== null}
                    onClick={() => {
                      if (validateDraftsOrToast()) setAssignModalOpen(true);
                    }}
                  >
                    <ClipboardPlus className="mr-1.5 h-4 w-4" />
                    {copy.saveAssignBtn}
                  </Button>
                  <Button
                    type="button"
                    disabled={savingMode !== null}
                    onClick={() => {
                      if (validateDraftsOrToast()) setLiveModalOpen(true);
                    }}
                  >
                    <Radio className="mr-1.5 h-4 w-4" />
                    {copy.saveLiveBtn}
                  </Button>
                </>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full min-w-[980px] border-collapse text-left text-xs">
                <thead className="border-b bg-muted/50 text-[11px] uppercase text-muted-foreground">
                  <tr>
                    <th className="w-10 px-3 py-2.5">#</th>
                    <th className="w-52 px-3 py-2.5">
                      {copy.colSection} / {copy.colDomain} / {copy.colDifficulty}
                    </th>
                    <th className="min-w-[260px] px-3 py-2.5">{copy.colContent}</th>
                    <th className="min-w-[240px] px-3 py-2.5">{copy.colOptions}</th>
                    <th className="min-w-[210px] px-3 py-2.5">{copy.colExplanation}</th>
                    <th className="w-12 px-2 py-2.5" aria-label={copy.removeRow} />
                  </tr>
                </thead>
                <tbody className="divide-y align-top">
                  {drafts.map((q, index) => {
                    const domainOptions = getDomainsForSection(q.section);
                    return (
                      <tr key={q.tempId} className="hover:bg-muted/20">
                        <td className="px-3 py-3 font-semibold text-muted-foreground">
                          {index + 1}
                        </td>
                        <td className="space-y-2 px-3 py-3">
                          <Select
                            value={q.section}
                            onValueChange={(val) => {
                              const nextSection: QuestionSection =
                                val === "math" ? "math" : "reading_writing";
                              updateDraft(q.tempId, (prev) => ({
                                ...prev,
                                section: nextSection,
                                is_math: nextSection === "math",
                                domain: normalizeDomain(prev.domain, nextSection),
                              }));
                            }}
                          >
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="reading_writing">
                                {t.portal.common.readingWriting}
                              </SelectItem>
                              <SelectItem value="math">{t.portal.common.math}</SelectItem>
                            </SelectContent>
                          </Select>

                          <Select
                            value={q.domain}
                            onValueChange={(val) =>
                              updateDraft(q.tempId, (prev) => ({ ...prev, domain: val }))
                            }
                          >
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {domainOptions.map((dom) => (
                                <SelectItem key={dom} value={dom}>
                                  {dom}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <Select
                            value={q.difficulty}
                            onValueChange={(val) => {
                              const nextDiff: QuestionDifficulty =
                                val === "easy" || val === "hard" ? val : "medium";
                              updateDraft(q.tempId, (prev) => ({ ...prev, difficulty: nextDiff }));
                            }}
                          >
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="easy">{t.portal.common.easy}</SelectItem>
                              <SelectItem value="medium">{t.portal.common.medium}</SelectItem>
                              <SelectItem value="hard">{t.portal.common.hard}</SelectItem>
                            </SelectContent>
                          </Select>

                          <Input
                            value={q.skill ?? ""}
                            onChange={(e) =>
                              updateDraft(q.tempId, (prev) => ({
                                ...prev,
                                skill: e.target.value || null,
                              }))
                            }
                            placeholder="Skill (optional)"
                            className="h-8 text-xs"
                          />
                        </td>

                        <td className="space-y-2 px-3 py-3">
                          <Textarea
                            rows={2}
                            value={q.passage ?? ""}
                            onChange={(e) =>
                              updateDraft(q.tempId, (prev) => ({
                                ...prev,
                                passage: e.target.value || null,
                              }))
                            }
                            placeholder={copy.passagePlaceholder}
                            className="text-xs"
                          />
                          <Textarea
                            rows={3}
                            value={q.question_text}
                            onChange={(e) =>
                              updateDraft(q.tempId, (prev) => ({
                                ...prev,
                                question_text: e.target.value,
                              }))
                            }
                            placeholder={copy.questionPlaceholder}
                            className="text-xs font-medium"
                          />
                        </td>

                        <td className="space-y-1.5 px-3 py-3">
                          {OPTION_KEYS.map((key) => (
                            <div key={key} className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateDraft(q.tempId, (prev) => ({
                                    ...prev,
                                    correct_option: key,
                                  }))
                                }
                                title={`Mark ${key} as correct`}
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border text-xs font-bold transition ${
                                  q.correct_option === key
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-border bg-background text-muted-foreground hover:border-primary"
                                }`}
                              >
                                {key}
                              </button>
                              <Input
                                value={q.options_json[key]}
                                onChange={(e) =>
                                  updateDraft(q.tempId, (prev) => ({
                                    ...prev,
                                    options_json: {
                                      ...prev.options_json,
                                      [key]: e.target.value,
                                    },
                                  }))
                                }
                                placeholder={`Option ${key}`}
                                className="h-7 text-xs"
                              />
                            </div>
                          ))}
                        </td>

                        <td className="px-3 py-3">
                          <Textarea
                            rows={5}
                            value={q.explanation}
                            onChange={(e) =>
                              updateDraft(q.tempId, (prev) => ({
                                ...prev,
                                explanation: e.target.value,
                              }))
                            }
                            placeholder={copy.explanationPlaceholder}
                            className="text-xs"
                          />
                        </td>

                        <td className="px-2 py-3 text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={copy.removeRow}
                            onClick={() =>
                              setDrafts((prev) => prev.filter((item) => item.tempId !== q.tempId))
                            }
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Dialog open={assignModalOpen} onOpenChange={setAssignModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.assignModalTitle}</DialogTitle>
            <DialogDescription>
              {copy.previewCount.replace("{count}", String(drafts.length))}
            </DialogDescription>
          </DialogHeader>
          {classes.length === 0 ? (
            <p className="text-sm text-muted-foreground">{copy.noClasses}</p>
          ) : (
            <form onSubmit={handleSaveAssignment} className="space-y-4">
              <div className="space-y-1.5">
                <Label>{copy.selectClass}</Label>
                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                  <SelectTrigger>
                    <SelectValue />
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
                <Label htmlFor="imp-assign-title">{copy.assignmentTitle}</Label>
                <Input
                  id="imp-assign-title"
                  required
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  placeholder="Imported Practice Set #1"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="imp-assign-inst">{copy.instructions}</Label>
                <Textarea
                  id="imp-assign-inst"
                  rows={2}
                  value={assignmentInstructions}
                  onChange={(e) => setAssignmentInstructions(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="imp-assign-deadline">{copy.deadline}</Label>
                <Input
                  id="imp-assign-deadline"
                  type="datetime-local"
                  value={assignmentDeadline}
                  onChange={(e) => setAssignmentDeadline(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setAssignModalOpen(false)}>
                  {t.portal.common.cancel}
                </Button>
                <Button type="submit" disabled={savingMode !== null}>
                  {savingMode === "assign" ? copy.saving : copy.saveAssignBtn}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={liveModalOpen} onOpenChange={setLiveModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.saveLiveBtn}</DialogTitle>
            <DialogDescription>
              {copy.previewCount.replace("{count}", String(drafts.length))}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveLive} className="space-y-4">
            <div className="space-y-1.5">
              <Label>
                {copy.selectClass} ({copy.optional})
              </Label>
              <Select value={liveClassId} onValueChange={setLiveClassId}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open Lobby (Any PIN)</SelectItem>
                  {classes.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="imp-live-sec">{copy.secondsPerQuestion}</Label>
              <Input
                id="imp-live-sec"
                type="number"
                min={5}
                max={300}
                value={secondsPerQuestion}
                onChange={(e) => setSecondsPerQuestion(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setLiveModalOpen(false)}>
                {t.portal.common.cancel}
              </Button>
              <Button type="submit" disabled={savingMode !== null}>
                {savingMode === "live" ? copy.saving : copy.saveLiveBtn}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
