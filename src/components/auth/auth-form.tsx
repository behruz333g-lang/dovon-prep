"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BRAND } from "@/lib/brand";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";
import { getExamHomeRoute } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const signupSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8),
});

type LoginValues = z.infer<typeof loginSchema>;
type SignupValues = z.infer<typeof signupSchema>;

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const [oauthLoading, setOauthLoading] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signupForm = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });

  async function handleGoogleAuth() {
    setOauthLoading(true);
    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback${
        nextPath ? `?next=${encodeURIComponent(nextPath)}` : ""
      }`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) {
        toast.error(error.message);
        setOauthLoading(false);
      }
    } catch {
      toast.error(mode === "login" ? t.auth.login.genericError : t.auth.signup.genericError);
      setOauthLoading(false);
    }
  }

  async function onLogin(values: LoginValues) {
    setServerError(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });
    if (error || !data.user) {
      setServerError(t.auth.login.invalidCredentials);
      toast.error(t.auth.login.invalidCredentials);
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("role,active_exam,onboarding_completed_at,is_suspended")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profile?.is_suspended) {
      router.push("/account-suspended");
      router.refresh();
      return;
    }

    if (!profile?.onboarding_completed_at || !profile?.role) {
      router.push("/onboarding");
      router.refresh();
      return;
    }

    const roleHome =
      profile.role === "teacher"
        ? "/teacher"
        : profile.role === "admin"
          ? "/admin"
          : getExamHomeRoute(profile.active_exam);
    const safeNext =
      nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//")
        ? nextPath
        : roleHome;
    router.push(safeNext);
    router.refresh();
  }

  async function onSignup(values: SignupValues) {
    setServerError(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      const msg = error.message || t.auth.signup.genericError;
      setServerError(msg);
      toast.error(msg);
      return;
    }
    if (data.session) {
      router.push("/onboarding");
      router.refresh();
      return;
    }
    toast.success(t.auth.signup.checkEmail);
    router.push("/login");
  }

  const isLogin = mode === "login";
  const copy = isLogin ? t.auth.login : t.auth.signup;

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{copy.title}</CardTitle>
        <CardDescription>{copy.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={oauthLoading}
          onClick={handleGoogleAuth}
        >
          {copy.googleButton}
        </Button>

        <div className="relative flex items-center py-1">
          <span className="h-px flex-1 bg-border" />
          <span className="px-3 text-xs text-muted-foreground">{copy.divider}</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {serverError && (
          <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            {serverError}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-email">{t.auth.login.emailLabel}</Label>
              <Input
                id="login-email"
                type="email"
                placeholder={t.auth.login.emailPlaceholder}
                {...loginForm.register("email")}
              />
              {loginForm.formState.errors.email && (
                <p className="text-xs text-destructive">{loginForm.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="login-password">{t.auth.login.passwordLabel}</Label>
              <Input
                id="login-password"
                type="password"
                placeholder={t.auth.login.passwordPlaceholder}
                {...loginForm.register("password")}
              />
              {loginForm.formState.errors.password && (
                <p className="text-xs text-destructive">{loginForm.formState.errors.password.message}</p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={loginForm.formState.isSubmitting}
            >
              {loginForm.formState.isSubmitting ? t.auth.login.submitting : t.auth.login.submit}
            </Button>
          </form>
        ) : (
          <form onSubmit={signupForm.handleSubmit(onSignup)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="signup-name">{t.auth.signup.fullNameLabel}</Label>
              <Input
                id="signup-name"
                type="text"
                placeholder={t.auth.signup.fullNamePlaceholder}
                {...signupForm.register("fullName")}
              />
              {signupForm.formState.errors.fullName && (
                <p className="text-xs text-destructive">{signupForm.formState.errors.fullName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="signup-email">{t.auth.signup.emailLabel}</Label>
              <Input
                id="signup-email"
                type="email"
                placeholder={t.auth.signup.emailPlaceholder}
                {...signupForm.register("email")}
              />
              {signupForm.formState.errors.email && (
                <p className="text-xs text-destructive">{signupForm.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="signup-password">{t.auth.signup.passwordLabel}</Label>
              <Input
                id="signup-password"
                type="password"
                placeholder={t.auth.signup.passwordPlaceholder}
                {...signupForm.register("password")}
              />
              {signupForm.formState.errors.password && (
                <p className="text-xs text-destructive">{signupForm.formState.errors.password.message}</p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={signupForm.formState.isSubmitting}
            >
              {signupForm.formState.isSubmitting ? t.auth.signup.submitting : t.auth.signup.submit}
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        {isLogin ? (
          <span>
            {format(t.auth.login.noAccount, { brand: BRAND.name })}{" "}
            <Link href="/signup" className="font-medium text-primary hover:underline">
              {t.auth.login.createAccount}
            </Link>
          </span>
        ) : (
          <span>
            {t.auth.signup.hasAccount}{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              {t.auth.signup.signInLink}
            </Link>
          </span>
        )}
      </CardFooter>
    </Card>
  );
}
