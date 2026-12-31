"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Award, Flame, Globe, Sparkles, Target, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { updateAvatarUrlAction, updateProfileAction } from "@/app/profile/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n/provider";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";

const editSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  country: z.string().trim().max(80),
  bio: z.string().trim().max(1000),
  targetScore: z
    .number()
    .int()
    .min(800)
    .max(1600)
    .refine((v) => v % 10 === 0, "Must be a multiple of 10")
    .optional(),
});

type EditValues = z.infer<typeof editSchema>;

export interface ProfilePublicStats {
  completedMocks: number;
  bestScore: number | null;
  accuracyPercent: number | null;
}

/** The profile fields this page shows; other people's profiles carry nothing more. */
export type PublicProfile = Pick<
  Tables<"profiles">,
  "id" | "full_name" | "username" | "role" | "avatar_url" | "bio" | "country" | "target_score" | "xp" | "streak_days"
>;

export function ProfileView({
  profile,
  stats,
  isOwner,
}: {
  profile: PublicProfile;
  stats: ProfilePublicStats;
  isOwner: boolean;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const [editing, setEditing] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [avatarUrl, setAvatarUrl] = React.useState(profile.avatar_url);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const form = useForm<EditValues>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      fullName: profile.full_name,
      country: profile.country ?? "",
      bio: profile.bio,
      targetScore: profile.target_score ?? 1400,
    },
  });

  const badges = React.useMemo(() => {
    const items: { key: string; title: string; desc: string }[] = [];
    if (profile.xp >= 50) {
      items.push({ key: "firstSteps", ...t.profile.badges.firstSteps });
    }
    if (profile.streak_days >= 7) {
      items.push({ key: "streak7", ...t.profile.badges.streak7 });
    }
    if (profile.xp >= 500) {
      items.push({ key: "scholar500", ...t.profile.badges.scholar500 });
    }
    if (stats.completedMocks >= 1) {
      items.push({ key: "mockFinisher", ...t.profile.badges.mockFinisher });
    }
    if ((stats.bestScore ?? 0) >= 1400) {
      items.push({ key: "target1400", ...t.profile.badges.target1400 });
    }
    return items;
  }, [profile.xp, profile.streak_days, stats.completedMocks, stats.bestScore, t]);

  async function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error(t.profile.avatarHint);
      return;
    }
    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `${profile.id}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: false, contentType: file.type });
      if (uploadError) {
        toast.error(uploadError.message);
        return;
      }
      const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
      const result = await updateAvatarUrlAction(urlData.publicUrl);
      if (!result.ok) {
        toast.error(result.error || "Upload failed");
        return;
      }
      setAvatarUrl(urlData.publicUrl);
      toast.success(t.profile.avatarUpdated);
      router.refresh();
    } finally {
      setUploading(false);
    }
  }

  async function onSave(values: EditValues) {
    const res = await updateProfileAction({
      fullName: values.fullName,
      country: values.country,
      bio: values.bio,
      targetScore: profile.role === "student" ? (values.targetScore ?? 1400) : null,
    });
    if (!res.ok) {
      toast.error(res.error || "Error");
      return;
    }
    toast.success(t.profile.saved);
    setEditing(false);
    router.refresh();
  }

  const initials = (profile.full_name || profile.username || "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const roleLabel =
    profile.role === "teacher"
      ? t.profile.roleLabels.teacher
      : profile.role === "admin"
        ? t.profile.roleLabels.admin
        : t.profile.roleLabels.student;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex flex-col gap-6 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative">
              <Avatar className="size-20 border-2">
                {avatarUrl ? <AvatarImage src={avatarUrl} alt={profile.full_name} /> : null}
                <AvatarFallback className="text-lg">{initials}</AvatarFallback>
              </Avatar>
              {isOwner && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                  <Button
                    type="button"
                    size="xs"
                    variant="secondary"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-2 w-full gap-1"
                  >
                    <Upload className="size-3" />
                    <span>{uploading ? t.profile.uploadingAvatar : t.profile.uploadAvatar}</span>
                  </Button>
                </>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">{profile.full_name}</h1>
                <Badge variant="secondary">{roleLabel}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">@{profile.username}</p>
              {profile.country && (
                <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Globe className="size-3.5" />
                  <span>{profile.country}</span>
                </p>
              )}
              {profile.bio && <p className="max-w-xl pt-1 text-sm leading-relaxed">{profile.bio}</p>}
            </div>
          </div>

          {isOwner && (
            <Button variant="outline" size="sm" onClick={() => setEditing((v) => !v)}>
              {editing ? t.portal.common.cancel : t.profile.editProfile}
            </Button>
          )}
        </CardContent>
      </Card>

      {isOwner && editing && (
        <Card>
          <CardHeader>
            <CardTitle>{t.profile.editProfile}</CardTitle>
            <CardDescription>{t.profile.avatarHint}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSave)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prof-fullname">{t.profile.fullNameLabel}</Label>
                  <Input id="prof-fullname" {...form.register("fullName")} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prof-country">{t.profile.countryLabel}</Label>
                  <Input id="prof-country" {...form.register("country")} />
                </div>
                {profile.role === "student" && (
                  <div className="space-y-1.5">
                    <Label htmlFor="prof-target">{t.profile.targetScoreLabel}</Label>
                    <Input
                      id="prof-target"
                      type="number"
                      min={800}
                      max={1600}
                      step={10}
                      {...form.register("targetScore", { valueAsNumber: true })}
                    />
                  </div>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prof-bio">{t.profile.bioLabel}</Label>
                <Textarea id="prof-bio" rows={3} {...form.register("bio")} />
              </div>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? t.profile.saving : t.profile.saveChanges}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Target className="size-4 text-primary" />
              {t.profile.targetScore}
            </CardDescription>
            <CardTitle className="font-mono text-2xl">
              {profile.target_score ?? "—"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-summit" />
              {t.profile.xp}
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{profile.xp}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Flame className="size-4 text-summit" />
              {t.profile.streak}
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{profile.streak_days}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <Award className="size-4 text-primary" />
              {t.profile.completedMocks}
            </CardDescription>
            <CardTitle className="font-mono text-2xl">
              {stats.completedMocks}
              {stats.accuracyPercent !== null ? (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({stats.accuracyPercent}% {t.profile.accuracy.toLowerCase()})
                </span>
              ) : null}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t.profile.badgesTitle}</CardTitle>
        </CardHeader>
        <CardContent>
          {badges.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.profile.noBadges}</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {badges.map((badge) => (
                <div key={badge.key} className="flex items-start gap-3 rounded-xl border bg-background p-3.5">
                  <Award className="mt-0.5 size-5 shrink-0 text-summit" />
                  <div>
                    <p className="text-sm font-semibold">{badge.title}</p>
                    <p className="text-xs text-muted-foreground">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
