"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Archive, ArrowRight, Copy, Link2, Plus, RotateCcw, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { createClassAction, toggleClassActiveAction } from "@/app/teacher/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const classSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000),
});

type ClassFormValues = z.infer<typeof classSchema>;

export interface TeacherClassItem {
  id: string;
  name: string;
  description: string;
  join_code: string;
  is_active: boolean;
  created_at: string;
  memberCount: number;
}

export function TeacherClassesClient({
  initialClasses,
  usedSeats,
  maxSeats,
}: {
  initialClasses: TeacherClassItem[];
  usedSeats: number;
  maxSeats: number;
}) {
  const router = useRouter();
  const [creating, setCreating] = React.useState(false);

  const form = useForm<ClassFormValues>({
    resolver: zodResolver(classSchema),
    defaultValues: { name: "", description: "" },
  });

  async function onCreate(values: ClassFormValues) {
    const res = await createClassAction(values);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("Class created!");
    form.reset();
    setCreating(false);
    router.refresh();
  }

  function copyText(value: string, label: string) {
    void navigator.clipboard.writeText(value);
    toast.success(`${label} copied`);
  }

  async function handleToggleActive(cls: TeacherClassItem) {
    const res = await toggleClassActiveAction(cls.id, !cls.is_active);
    if (!res.ok) {
      toast.error(res.error || "Failed");
      return;
    }
    toast.success(cls.is_active ? "Class archived" : "Class restored");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Classes</h1>
          <p className="mt-1 text-muted-foreground">
            Share a 6-character join code with your students ({usedSeats} / {maxSeats} seats used).
          </p>
        </div>
        <Button onClick={() => setCreating((v) => !v)} className="gap-1.5">
          <Plus className="size-4" />
          <span>New Class</span>
        </Button>
      </div>

      {creating && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Create a Class</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onCreate)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cls-name">Class Name</Label>
                <Input
                  id="cls-name"
                  placeholder="Saturday 1400+ Cohort"
                  {...form.register("name")}
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cls-desc">Description</Label>
                <Textarea
                  id="cls-desc"
                  rows={2}
                  placeholder="Focus on Digital SAT Math & Reading pacing."
                  {...form.register("description")}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  Create Class
                </Button>
                <Button type="button" variant="ghost" onClick={() => setCreating(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {initialClasses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No classes yet. Click “New Class” to create one.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {initialClasses.map((cls) => (
            <Card key={cls.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl">{cls.name}</CardTitle>
                    {cls.description && (
                      <CardDescription className="mt-1">{cls.description}</CardDescription>
                    )}
                  </div>
                  <Badge variant={cls.is_active ? "secondary" : "outline"}>
                    {cls.is_active ? "Active" : "Archived"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border bg-background px-3.5 py-2.5">
                  <div>
                    <p className="text-xs text-muted-foreground">Join Code</p>
                    <p className="font-mono text-lg font-semibold tracking-wider">
                      {cls.join_code}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => copyText(cls.join_code, "Join code")}
                      className="gap-1"
                    >
                      <Copy className="size-3" />
                      <span>Code</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() =>
                        copyText(`${window.location.origin}/classes?code=${cls.join_code}`, "Invite link")
                      }
                      className="gap-1"
                    >
                      <Link2 className="size-3" />
                      <span>Link</span>
                    </Button>
                  </div>
                </div>
                <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="size-4" />
                  <span>{cls.memberCount} enrolled student(s)</span>
                </p>
              </CardContent>
              <CardFooter className="justify-between gap-2 border-t pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => void handleToggleActive(cls)}
                  className="gap-1.5 text-muted-foreground"
                >
                  {cls.is_active ? <Archive className="size-4" /> : <RotateCcw className="size-4" />}
                  <span>{cls.is_active ? "Archive" : "Restore"}</span>
                </Button>
                <Button size="sm" asChild className="gap-1.5">
                  <Link href={`/teacher/classes/${cls.id}`}>
                    <span>Analytics & Chat</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
