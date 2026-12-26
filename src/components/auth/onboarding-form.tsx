"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Award, BookOpen, GraduationCap, Presentation, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { completeOnboardingAction } from "@/app/onboarding/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BRAND } from "@/lib/brand";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  role: z.enum(["student", "teacher"]),
  activeExam: z.enum(["sat", "ielts", "multilevel"]),
  fullName: z.string().trim().min(2).max(120),
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_]{3,30}$/, "3–30 chars: letters, numbers, underscores."),
  country: z.string().trim().max(80),
  targetScore: z
    .number()
    .int()
    .min(800)
    .max(1600)
    .refine((v) => v % 10 === 0, "Must be a multiple of 10"),
  targetIeltsBand: z.number().min(5).max(9),
  targetMultilevelScore: z.number().int().min(38).max(75),
  bio: z.string().trim().max(1000),
});

type FormValues = z.infer<typeof formSchema>;

export function OnboardingForm({ defaultFullName }: { defaultFullName: string }) {
  const { t } = useI18n();
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: "student",
      activeExam: "sat",
      fullName: defaultFullName,
      username: "",
      country: "Uzbekistan",
      targetScore: 1400,
      targetIeltsBand: 7.5,
      targetMultilevelScore: 65,
      bio: "",
    },
  });

  const selectedRole = form.watch("role");
  const selectedExam = form.watch("activeExam");

  async function onSubmit(values: FormValues) {
    const res = await completeOnboardingAction(values);
    if (!res.ok) {
      if (res.code === "username_taken") {
        form.setError("username", { message: t.auth.onboarding.usernameTaken });
        toast.error(t.auth.onboarding.usernameTaken);
      } else {
        toast.error(res.message || t.auth.onboarding.genericError);
      }
      return;
    }
    router.push(res.redirectTo);
    router.refresh();
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <p className="text-xs font-semibold tracking-wide text-primary uppercase">
          {t.auth.onboarding.eyebrow}
        </p>
        <CardTitle className="text-2xl">{t.auth.onboarding.title}</CardTitle>
        <CardDescription>
          {format(t.auth.onboarding.subtitle, { brand: BRAND.name })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label>{t.auth.onboarding.roleLabel}</Label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => form.setValue("role", "student")}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all",
                  selectedRole === "student"
                    ? "border-primary bg-secondary/70 ring-2 ring-primary/20"
                    : "hover:bg-muted/60",
                )}
              >
                <GraduationCap className="size-5 text-primary" />
                <div className="font-semibold">{t.auth.onboarding.studentTitle}</div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t.auth.onboarding.studentDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => form.setValue("role", "teacher")}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all",
                  selectedRole === "teacher"
                    ? "border-primary bg-secondary/70 ring-2 ring-primary/20"
                    : "hover:bg-muted/60",
                )}
              >
                <Presentation className="size-5 text-primary" />
                <div className="font-semibold">{t.auth.onboarding.teacherTitle}</div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t.auth.onboarding.teacherDesc}
                </p>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t.auth.onboarding.primaryExamLabel}</Label>
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    id: "sat",
                    title: t.auth.onboarding.examSatTitle,
                    desc: t.auth.onboarding.examSatDesc,
                    icon: BookOpen,
                  },
                  {
                    id: "ielts",
                    title: t.auth.onboarding.examIeltsTitle,
                    desc: t.auth.onboarding.examIeltsDesc,
                    icon: Sparkles,
                  },
                  {
                    id: "multilevel",
                    title: t.auth.onboarding.examMultilevelTitle,
                    desc: t.auth.onboarding.examMultilevelDesc,
                    icon: Award,
                  },
                ] as const
              ).map((exam) => {
                const Icon = exam.icon;
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => form.setValue("activeExam", exam.id)}
                    className={cn(
                      "flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-all",
                      selectedExam === exam.id
                        ? "border-primary bg-secondary/70 ring-2 ring-primary/20"
                        : "hover:bg-muted/60",
                    )}
                  >
                    <Icon className="size-4 text-primary" />
                    <div className="text-sm font-semibold">{exam.title}</div>
                    <p className="text-[11px] leading-snug text-muted-foreground">{exam.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="onboard-fullname">{t.auth.onboarding.fullNameLabel}</Label>
              <Input id="onboard-fullname" {...form.register("fullName")} />
              {form.formState.errors.fullName && (
                <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="onboard-username">{t.auth.onboarding.usernameLabel}</Label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                  @
                </span>
                <Input id="onboard-username" className="pl-7" {...form.register("username")} />
              </div>
              <p className="text-xs text-muted-foreground">{t.auth.onboarding.usernameHint}</p>
              {form.formState.errors.username && (
                <p className="text-xs text-destructive">{form.formState.errors.username.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="onboard-country">{t.auth.onboarding.countryLabel}</Label>
              <Input
                id="onboard-country"
                placeholder={t.auth.onboarding.countryPlaceholder}
                {...form.register("country")}
              />
            </div>

            {selectedRole === "student" && selectedExam === "sat" && (
              <div className="space-y-1.5">
                <Label htmlFor="onboard-target">{t.auth.onboarding.targetScoreLabel}</Label>
                <Input
                  id="onboard-target"
                  type="number"
                  min={800}
                  max={1600}
                  step={10}
                  {...form.register("targetScore", { valueAsNumber: true })}
                />
                {form.formState.errors.targetScore && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.targetScore.message}
                  </p>
                )}
              </div>
            )}

            {selectedRole === "student" && selectedExam === "ielts" && (
              <div className="space-y-1.5">
                <Label htmlFor="onboard-target-ielts">{t.auth.onboarding.targetIeltsLabel}</Label>
                <Input
                  id="onboard-target-ielts"
                  type="number"
                  min={5.0}
                  max={9.0}
                  step={0.5}
                  {...form.register("targetIeltsBand", { valueAsNumber: true })}
                />
                {form.formState.errors.targetIeltsBand && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.targetIeltsBand.message}
                  </p>
                )}
              </div>
            )}

            {selectedRole === "student" && selectedExam === "multilevel" && (
              <div className="space-y-1.5">
                <Label htmlFor="onboard-target-ml">{t.auth.onboarding.targetMultilevelLabel}</Label>
                <Input
                  id="onboard-target-ml"
                  type="number"
                  min={38}
                  max={75}
                  step={1}
                  {...form.register("targetMultilevelScore", { valueAsNumber: true })}
                />
                {form.formState.errors.targetMultilevelScore && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.targetMultilevelScore.message}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="onboard-bio">{t.auth.onboarding.bioLabel}</Label>
            <Textarea
              id="onboard-bio"
              rows={3}
              placeholder={t.auth.onboarding.bioPlaceholder}
              {...form.register("bio")}
            />
          </div>

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t.auth.onboarding.submitting : t.auth.onboarding.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
