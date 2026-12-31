"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { GraduationCap, Presentation } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { completeOnboardingAction } from "@/app/onboarding/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BRAND } from "@/lib/brand";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";
import { SAT_TEST_DATES } from "@/lib/sat-dates";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  role: z.enum(["student", "teacher"]),
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  username: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_]{3,30}$/, "3–30 chars: letters, numbers, underscores."),
  targetScore: z
    .number()
    .int()
    .min(1200, "Choose a target from 1200 to 1600")
    .max(1600, "Choose a target from 1200 to 1600")
    .refine((v) => v % 10 === 0, "Must be a multiple of 10"),
  testDate: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export function OnboardingForm({ defaultFullName }: { defaultFullName: string }) {
  const copy = useI18n().t.auth.onboarding;
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: "student",
      fullName: defaultFullName,
      username: "",
      targetScore: 1400,
      testDate: "",
    },
  });

  const selectedRole = form.watch("role");
  const testDate = form.watch("testDate");
  const [step, setStep] = React.useState<1 | 2>(1);
  const isStudent = selectedRole === "student";

  async function goToGoal() {
    if (await form.trigger(["role", "fullName", "username"])) setStep(2);
  }

  async function onSubmit(values: FormValues) {
    const res = await completeOnboardingAction({ ...values, testDate: values.testDate || null });
    if (!res.ok) {
      if (res.code === "username_taken") {
        setStep(1);
        form.setError("username", { message: copy.usernameTaken });
        toast.error(copy.usernameTaken);
      } else {
        toast.error(res.message || copy.genericError);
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
          {isStudent ? format(copy.step, { current: step, total: 2 }) : copy.eyebrow}
        </p>
        <CardTitle className="text-2xl">{step === 1 ? copy.title : copy.goalTitle}</CardTitle>
        <CardDescription>
          {step === 1 ? format(copy.subtitle, { brand: BRAND.name }) : copy.goalSubtitle}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {step === 1 ? (
            <>
              <div className="space-y-2">
                <Label>{copy.roleLabel}</Label>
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
                    <div className="font-semibold">{copy.studentTitle}</div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {copy.studentDesc}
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
                    <div className="font-semibold">{copy.teacherTitle}</div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {copy.teacherDesc}
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="onboard-fullname">{copy.fullNameLabel}</Label>
                  <Input id="onboard-fullname" {...form.register("fullName")} />
                  {form.formState.errors.fullName && (
                    <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="onboard-username">{copy.usernameLabel}</Label>
                  <div className="relative">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                      @
                    </span>
                    <Input id="onboard-username" className="pl-7" {...form.register("username")} />
                  </div>
                  <p className="text-xs text-muted-foreground">{copy.usernameHint}</p>
                  {form.formState.errors.username && (
                    <p className="text-xs text-destructive">{form.formState.errors.username.message}</p>
                  )}
                </div>
              </div>

            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="onboard-target">{copy.targetScoreLabel}</Label>
                <Input
                  id="onboard-target"
                  type="number"
                  inputMode="numeric"
                  min={1200}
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
              <div className="space-y-2">
                <Label>{copy.testDateLabel}</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[...SAT_TEST_DATES, { date: "", label: copy.testDateLater }].map((d) => (
                    <button
                      key={d.date}
                      type="button"
                      aria-pressed={testDate === d.date}
                      onClick={() => form.setValue("testDate", d.date)}
                      className={cn(
                        "min-h-11 rounded-lg border px-3 text-left text-sm font-medium transition-colors",
                        testDate === d.date
                          ? "border-primary bg-secondary/70 ring-2 ring-primary/20"
                          : "hover:bg-muted/60",
                      )}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="flex gap-3">
            {step === 2 && (
              <Button type="button" variant="outline" className="min-h-11" onClick={() => setStep(1)}>
                {copy.back}
              </Button>
            )}
            {isStudent && step === 1 ? (
              // The key keeps React from turning this button into the submit button mid-click.
              <Button key="next" type="button" className="min-h-11 flex-1" onClick={() => void goToGoal()}>
                {copy.next}
              </Button>
            ) : (
              <Button key="submit" type="submit" className="min-h-11 flex-1" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? copy.submitting : copy.submit}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
