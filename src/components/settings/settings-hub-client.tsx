"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Crown,
  KeyRound,
  LogOut,
  ShieldCheck,
  Trash2,
  Upload,
  User as UserIcon,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { joinClassByCodeAction, leaveClassAction } from "@/app/classes/actions";
import {
  saveSettingsProfileAction,
  updateSettingsAvatarAction,
} from "@/app/settings/actions";
import { LocaleToggle } from "@/components/locale-toggle";
import { PageContainer, PageHeader } from "@/components/layout/page-primitives";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { StudentAccessStatus } from "@/lib/access/types";
import { useI18n } from "@/lib/i18n/provider";
import { createClient } from "@/lib/supabase/client";
import type { Tables } from "@/types/database";

export interface EnrolledClassItem {
  id: string;
  name: string;
  examType: string;
  teacherName: string;
  joinedAt: string;
  providesB2bPro: boolean;
}

const MULTILEVEL_PRESETS: { label: string; score: number }[] = [
  { label: "B1 (45)", score: 45 },
  { label: "B2 (58)", score: 58 },
  { label: "C1 (65)", score: 65 },
  { label: "C1+ (72)", score: 72 },
];

export function SettingsHubClient({
  profile,
  email,
  authProvider,
  access,
  enrolledClasses,
  initialTab,
  prefillCode,
}: {
  profile: Tables<"profiles">;
  email: string;
  authProvider: string;
  access: StudentAccessStatus;
  enrolledClasses: EnrolledClassItem[];
  initialTab?: string;
  prefillCode?: string;
}) {
  const router = useRouter();
  const { locale } = useI18n();
  const isUz = locale === "uz";

  const allowedTabs =
    profile.role === "student"
      ? ["profile", "classes", "plan", "security"]
      : ["profile", "plan", "security"];
  const defaultTab =
    initialTab && allowedTabs.includes(initialTab)
      ? initialTab
      : prefillCode && profile.role === "student"
        ? "classes"
        : "profile";

  // Identity & Profile State
  const [copiedId, setCopiedId] = React.useState(false);
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(profile.avatar_url);
  const [uploadingAvatar, setUploadingAvatar] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = React.useState(profile.full_name);
  const [country, setCountry] = React.useState(profile.country ?? "");
  const [bio, setBio] = React.useState(profile.bio ?? "");
  const [activeExam, setActiveExam] = React.useState<"sat" | "ielts" | "multilevel">(
    profile.active_exam === "ielts" || profile.active_exam === "multilevel"
      ? profile.active_exam
      : "sat",
  );
  const [targetScore, setTargetScore] = React.useState<number>(profile.target_score ?? 1400);
  const [targetIelts, setTargetIelts] = React.useState<number>(
    Number(profile.target_ielts_band ?? 7.5),
  );
  const [targetMultilevel, setTargetMultilevel] = React.useState<number>(
    profile.target_multilevel_score ?? 65,
  );
  const [satDate, setSatDate] = React.useState(profile.sat_exam_date ?? "");
  const [ieltsDate, setIeltsDate] = React.useState(profile.ielts_exam_date ?? "");
  const [mlDate, setMlDate] = React.useState(profile.multilevel_exam_date ?? "");
  const [savingProfile, setSavingProfile] = React.useState(false);

  // Classes State
  const [joinCode, setJoinCode] = React.useState((prefillCode ?? "").toUpperCase());
  const [joining, setJoining] = React.useState(false);
  const [leaveTarget, setLeaveTarget] = React.useState<EnrolledClassItem | null>(null);
  const [leaving, setLeaving] = React.useState(false);

  // Security State
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [updatingPassword, setUpdatingPassword] = React.useState(false);
  const [signingOutAll, setSigningOutAll] = React.useState(false);

  const initials = (fullName || profile.username || "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleCopyId() {
    await navigator.clipboard.writeText(profile.public_id);
    setCopiedId(true);
    toast.success(isUz ? "Orbis ID nusxalandi" : "Orbis ID copied");
    setTimeout(() => setCopiedId(false), 1800);
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error(isUz ? "Rasm hajmi 2 MB dan oshmasligi kerak." : "Avatar must be 2 MB or smaller.");
      return;
    }
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      toast.error("Supported formats: PNG, JPG, WebP.");
      return;
    }
    setUploadingAvatar(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `${profile.id}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: false, contentType: file.type });
      if (upErr) {
        toast.error(upErr.message);
        return;
      }
      const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
      const res = await updateSettingsAvatarAction(urlData.publicUrl);
      if (!res.ok) {
        toast.error(res.error ?? "Failed to update avatar");
        return;
      }
      setAvatarUrl(urlData.publicUrl);
      toast.success(isUz ? "Profil rasmi yangilandi" : "Avatar updated");
      router.refresh();
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleRemoveAvatar() {
    setUploadingAvatar(true);
    try {
      const res = await updateSettingsAvatarAction(null);
      if (!res.ok) {
        toast.error(res.error ?? "Failed to remove avatar");
        return;
      }
      setAvatarUrl(null);
      toast.success(isUz ? "Rasm olib tashlandi" : "Avatar removed");
      router.refresh();
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await saveSettingsProfileAction({
        fullName,
        country,
        bio,
        activeExam,
        targetScore,
        targetIeltsBand: targetIelts,
        targetMultilevelScore: targetMultilevel,
        satExamDate: satDate || null,
        ieltsExamDate: ieltsDate || null,
        multilevelExamDate: mlDate || null,
      });
      if (!res.ok) {
        toast.error(res.error ?? "Could not save profile");
        return;
      }
      toast.success(isUz ? "Sozlamalar saqlandi" : "Account settings saved");
      router.refresh();
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleJoinClass(e: React.FormEvent) {
    e.preventDefault();
    if (!joinCode.trim() || joining) return;
    setJoining(true);
    try {
      const res = await joinClassByCodeAction(joinCode);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(
        isUz
          ? `${res.className} sinfiga qo‘shildingiz!`
          : `Joined ${res.className} (${res.teacherName})!`,
      );
      setJoinCode("");
      router.refresh();
    } finally {
      setJoining(false);
    }
  }

  async function confirmLeaveClass() {
    if (!leaveTarget) return;
    setLeaving(true);
    try {
      const res = await leaveClassAction(leaveTarget.id);
      if (!res.ok) {
        toast.error(res.error ?? "Could not leave class");
        return;
      }
      toast.success(
        isUz ? `${leaveTarget.name} sinfidan chiqdingiz` : `Left ${leaveTarget.name}`,
      );
      setLeaveTarget(null);
      router.refresh();
    } finally {
      setLeaving(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error(isUz ? "Parol kamida 8 ta belgidan iborat bo‘lishi kerak." : "Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(isUz ? "Parollar mos kelmadi." : "Passwords do not match.");
      return;
    }
    setUpdatingPassword(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success(isUz ? "Parol yangilandi" : "Password updated");
      setNewPassword("");
      setConfirmPassword("");
    } finally {
      setUpdatingPassword(false);
    }
  }

  async function handleSignOut(scope: "local" | "global") {
    setSigningOutAll(true);
    const supabase = createClient();
    await supabase.auth.signOut({ scope });
    router.push("/login");
    router.refresh();
  }

  const otherActiveB2bClassesCount = leaveTarget
    ? enrolledClasses.filter((c) => c.id !== leaveTarget.id && c.providesB2bPro).length
    : 0;
  const leavingEndsB2bPro =
    Boolean(leaveTarget?.providesB2bPro) &&
    otherActiveB2bClassesCount === 0 &&
    access.access_source === "b2b_class";

  return (
    <PageContainer inShell size="default">
      <PageHeader
        title={isUz ? "Hisob va Sozlamalar" : "Account & Settings"}
        subtitle={
          isUz
            ? "Orbis ID raqamingiz, shaxsiy ma’lumotlar, sinflar va xavfsizlik boshqaruvi."
            : "Manage your permanent Orbis Account ID, study profile, class enrollments, plan access, and security."
        }
      />

      <Tabs defaultValue={defaultTab} className="space-y-6">
        <TabsList className="h-auto flex-wrap rounded-lg border border-[#E2E8F0] bg-[#F1F4F8] p-1">
          <TabsTrigger value="profile" className="gap-1.5 rounded-md">
            <UserIcon className="size-3.5" />
            <span>{isUz ? "Profil va ID" : "Identity & Profile"}</span>
          </TabsTrigger>
          {profile.role === "student" && (
            <TabsTrigger value="classes" className="gap-1.5 rounded-md">
              <Users className="size-3.5" />
              <span>{isUz ? `Sinflarim (${enrolledClasses.length})` : `My Classes (${enrolledClasses.length})`}</span>
            </TabsTrigger>
          )}
          <TabsTrigger value="plan" className="gap-1.5 rounded-md">
            <Crown className="size-3.5" />
            <span>{isUz ? "Tarif va Ruxsat" : "Plan & Access"}</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5 rounded-md">
            <ShieldCheck className="size-3.5" />
            <span>{isUz ? "Xavfsizlik" : "Security & Session"}</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: IDENTITY & PROFILE */}
        <TabsContent value="profile" className="space-y-6">
          {/* Orbis Account ID Card */}
          <Card className="orbis-card">
            <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                  {isUz ? "Doimiy Orbis Hisob ID" : "Orbis Account ID"}
                </p>
                <div className="flex items-center gap-3">
                  <span className="orbis-mono text-2xl font-semibold tracking-wider text-[#0B1B34]">
                    {profile.public_id}
                  </span>
                  <Badge variant="outline" className="rounded-md border-[#E2E8F0] bg-[#F1F4F8] capitalize text-[#475569]">
                    {profile.role ?? "student"}
                  </Badge>
                </div>
                <p className="text-xs text-[#475569]">
                  {isUz
                    ? "Sinfga qo‘shilish uchun ushbu ID raqamini o‘qituvchingizga yuboring."
                    : "Share this ID with your teacher to join a class."}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleCopyId()}
                className="h-9 shrink-0 gap-2 rounded-lg border-[#CBD5E1] bg-white text-[#0B1B34] hover:bg-[#F7F8FA]"
              >
                {copiedId ? <Check className="size-4 text-[#15623B]" /> : <Copy className="size-4" />}
                <span>{copiedId ? (isUz ? "Nusxalandi" : "Copied") : (isUz ? "ID ni nusxalash" : "Copy ID")}</span>
              </Button>
            </CardContent>
          </Card>

          {/* Avatar + Profile Form */}
          <Card className="orbis-card">
            <CardHeader className="border-b border-[#E2E8F0]">
              <CardTitle className="text-base font-semibold text-[#0B1B34]">
                {isUz ? "Profil ma’lumotlari" : "Profile Details"}
              </CardTitle>
              <CardDescription className="text-xs text-[#64748B]">
                {email || "—"} {profile.username ? `· @${profile.username}` : ""}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {/* Avatar Row */}
              <div className="flex flex-wrap items-center gap-4 border-b border-[#E2E8F0] pb-6">
                <Avatar className="size-16 border border-[#CBD5E1]">
                  {avatarUrl ? <AvatarImage src={avatarUrl} alt={fullName} /> : null}
                  <AvatarFallback className="bg-[#F1F4F8] text-lg font-semibold text-[#0B1B34]">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => void handleAvatarUpload(e)}
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={uploadingAvatar}
                      onClick={() => fileRef.current?.click()}
                      className="h-8 gap-1.5 rounded-lg border-[#CBD5E1]"
                    >
                      <Upload className="size-3.5" />
                      <span>{uploadingAvatar ? "Uploading..." : (isUz ? "Rasm yuklash" : "Upload Avatar")}</span>
                    </Button>
                    {avatarUrl && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={uploadingAvatar}
                        onClick={() => void handleRemoveAvatar()}
                        className="h-8 gap-1 rounded-lg text-[#9B2226] hover:bg-[#FDF0F0]"
                      >
                        <Trash2 className="size-3.5" />
                        <span>{isUz ? "O‘chirish" : "Remove"}</span>
                      </Button>
                    )}
                  </div>
                  <p className="text-[11px] text-[#64748B]">PNG, JPG or WebP up to 2 MB.</p>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="set-name">{isUz ? "To‘liq ism" : "Full Name"}</Label>
                    <Input
                      id="set-name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="rounded-lg border-[#CBD5E1]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="set-country">{isUz ? "Mamlakat" : "Country"}</Label>
                    <Input
                      id="set-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Uzbekistan"
                      className="rounded-lg border-[#CBD5E1]"
                    />
                  </div>
                </div>

                {profile.role === "student" && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label>{isUz ? "Asosiy imtihon" : "Primary Exam Track"}</Label>
                        <Select
                          value={activeExam}
                          onValueChange={(v) => setActiveExam(v as "sat" | "ielts" | "multilevel")}
                        >
                          <SelectTrigger className="rounded-lg border-[#CBD5E1]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sat">Digital SAT</SelectItem>
                            <SelectItem value="ielts">IELTS Academic</SelectItem>
                            <SelectItem value="multilevel">Multilevel (CEFR)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <Label>{isUz ? "Interfeys tili" : "UI Language"}</Label>
                        <div className="flex h-9 items-center">
                          <LocaleToggle />
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="set-sat-target">SAT Target (400–1600)</Label>
                        <Input
                          id="set-sat-target"
                          type="number"
                          min={400}
                          max={1600}
                          step={10}
                          value={targetScore}
                          onChange={(e) => setTargetScore(Number(e.target.value) || 1400)}
                          className="orbis-mono rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="set-ielts-target">IELTS Target (4.0–9.0)</Label>
                        <Input
                          id="set-ielts-target"
                          type="number"
                          min={4}
                          max={9}
                          step={0.5}
                          value={targetIelts}
                          onChange={(e) => setTargetIelts(Number(e.target.value) || 7.5)}
                          className="orbis-mono rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Multilevel Target (38–75)</Label>
                        <div className="flex gap-1.5">
                          <Input
                            type="number"
                            min={38}
                            max={75}
                            value={targetMultilevel}
                            onChange={(e) => setTargetMultilevel(Number(e.target.value) || 65)}
                            className="orbis-mono rounded-lg border-[#CBD5E1]"
                          />
                          <Select
                            value={
                              MULTILEVEL_PRESETS.some((p) => p.score === targetMultilevel)
                                ? String(targetMultilevel)
                                : targetMultilevel >= 70
                                  ? "72"
                                  : targetMultilevel >= 65
                                    ? "65"
                                    : targetMultilevel >= 51
                                      ? "58"
                                      : "45"
                            }
                            onValueChange={(v) => setTargetMultilevel(Number(v))}
                          >
                            <SelectTrigger className="w-36 shrink-0 rounded-lg border-[#CBD5E1]">
                              <SelectValue placeholder="CEFR" />
                            </SelectTrigger>
                            <SelectContent>
                              {MULTILEVEL_PRESETS.map((p) => (
                                <SelectItem key={p.score} value={String(p.score)}>
                                  {p.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="set-sat-date">SAT Exam Date</Label>
                        <Input
                          id="set-sat-date"
                          type="date"
                          value={satDate}
                          onChange={(e) => setSatDate(e.target.value)}
                          className="orbis-mono rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="set-ielts-date">IELTS Exam Date</Label>
                        <Input
                          id="set-ielts-date"
                          type="date"
                          value={ieltsDate}
                          onChange={(e) => setIeltsDate(e.target.value)}
                          className="orbis-mono rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="set-ml-date">Multilevel Exam Date</Label>
                        <Input
                          id="set-ml-date"
                          type="date"
                          value={mlDate}
                          onChange={(e) => setMlDate(e.target.value)}
                          className="orbis-mono rounded-lg border-[#CBD5E1]"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="set-bio">Bio</Label>
                  <Textarea
                    id="set-bio"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Short academic bio or goals..."
                    className="rounded-lg border-[#CBD5E1]"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={savingProfile}
                  className="h-9 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                >
                  {savingProfile ? "Saving..." : (isUz ? "O‘zgarishlarni saqlash" : "Save Changes")}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: MY CLASSES (STUDENT ONLY) */}
        {profile.role === "student" && (
          <TabsContent value="classes" className="space-y-6">
            <Card className="orbis-card">
              <CardHeader className="border-b border-[#E2E8F0]">
                <CardTitle className="text-base font-semibold text-[#0B1B34]">
                  {isUz ? "Sinfga qo‘shilish" : "Join a Class"}
                </CardTitle>
                <CardDescription className="text-xs text-[#64748B]">
                  {isUz
                    ? "O‘qituvchingiz bergan 6 belgili taklif kodini kiriting yoki Orbis ID raqamingizni bering."
                    : "Enter the 6-character invite code shared by your teacher, or share your Orbis ID so they can add you."}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-5">
                <form onSubmit={handleJoinClass} className="flex flex-wrap items-center gap-3">
                  <div className="relative w-full max-w-xs">
                    <KeyRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#64748B]" />
                    <Input
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      placeholder="6-CHAR CODE"
                      className="orbis-mono h-9 rounded-lg border-[#CBD5E1] pl-9 uppercase"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={joining || joinCode.trim().length !== 6}
                    className="h-9 rounded-lg bg-[#0B1B34] px-5 text-white hover:bg-[#13294B]"
                  >
                    {joining ? "Joining..." : (isUz ? "Sinfga qo‘shilish" : "Join Class")}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="orbis-card">
              <CardHeader className="border-b border-[#E2E8F0]">
                <CardTitle className="text-base font-semibold text-[#0B1B34]">
                  {isUz ? "A’zo bo‘lgan sinflar" : "Enrolled Classes"}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-5">
                {enrolledClasses.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#64748B]">
                    {isUz
                      ? "Hozircha birorta sinfga qo‘shilmagansiz."
                      : "You are not enrolled in any active classes yet."}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {enrolledClasses.map((cls) => (
                      <div
                        key={cls.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-[#0B1B34]">{cls.name}</span>
                            <Badge variant="outline" className="rounded-md border-[#E2E8F0] bg-white uppercase text-[10px]">
                              {cls.examType}
                            </Badge>
                            {cls.providesB2bPro && (
                              <Badge className="rounded-md border border-[#C3E4D1] bg-[#EDF7F1] text-[10px] text-[#15623B] hover:bg-[#EDF7F1]">
                                B2B Pro Access Active
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-[#475569]">
                            {isUz ? "Ustoz:" : "Teacher:"} {cls.teacherName} ·{" "}
                            {isUz ? "Qo‘shilgan sana:" : "Joined"}{" "}
                            {new Date(cls.joinedAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" asChild className="h-8 rounded-lg border-[#CBD5E1] bg-white">
                            <Link href="/classes">{isUz ? "Sinfni ochish" : "Open Class"}</Link>
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setLeaveTarget(cls)}
                            className="h-8 rounded-lg border-[#F2C6C7] bg-white text-[#9B2226] hover:bg-[#FDF0F0]"
                          >
                            {isUz ? "Sinfdan chiqish" : "Leave Class"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* TAB 3: PLAN & ACCESS */}
        <TabsContent value="plan" className="space-y-6">
          <Card className="orbis-card">
            <CardHeader className="border-b border-[#E2E8F0]">
              <CardTitle className="text-base font-semibold text-[#0B1B34]">
                {isUz ? "Joriy tarif va kirish huquqi" : "Current Plan & Access"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                    {isUz ? "Kirish darajasi" : "Access Tier"}
                  </p>
                  <p className="text-lg font-semibold text-[#0B1B34]">
                    {access.access_source === "b2b_class"
                      ? `Classroom B2B Pro Access${access.b2b_class_name ? ` (via ${access.b2b_class_name})` : ""}`
                      : access.access_source === "b2c_pro"
                        ? access.plan_name.replaceAll("_", " ").toUpperCase()
                        : "Free Starter"}
                  </p>
                  {access.expires_at && (
                    <p className="orbis-mono text-xs text-[#475569]">
                      Expires: {access.expires_at.slice(0, 10)}
                    </p>
                  )}
                </div>

                <Button asChild className="h-9 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
                  <Link href="/pricing">
                    {access.has_full_access ? "View Plans" : "Upgrade to Pro"}
                  </Link>
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "AI Writing", rem: access.ai_writing_remaining, limit: access.ai_writing_limit },
                  { label: "AI Speaking", rem: access.ai_speaking_remaining, limit: access.ai_speaking_limit },
                  { label: "AI Tutor", rem: access.ai_ask_remaining, limit: access.ai_ask_limit },
                  { label: "Feynman AI", rem: access.ai_feynman_remaining, limit: access.ai_feynman_limit },
                ].map((q) => (
                  <div key={q.label} className="rounded-lg border border-[#E2E8F0] bg-white p-3.5">
                    <p className="text-xs text-[#64748B]">{q.label}</p>
                    <p className="orbis-mono mt-1 text-lg font-semibold text-[#0B1B34]">
                      {q.rem} / {q.limit}
                    </p>
                    <p className="text-[11px] text-[#64748B]">remaining</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: SECURITY & SESSION */}
        <TabsContent value="security" className="space-y-6">
          <Card className="orbis-card">
            <CardHeader className="border-b border-[#E2E8F0]">
              <CardTitle className="text-base font-semibold text-[#0B1B34]">
                {isUz ? "Kirish usuli va Parol" : "Sign-in Method & Password"}
              </CardTitle>
              <CardDescription className="text-xs text-[#64748B]">
                Signed in via <strong className="uppercase text-[#0B1B34]">{authProvider}</strong> · {email || "—"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-5">
              {authProvider === "email" ? (
                <form onSubmit={handlePasswordChange} className="max-w-md space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="new-pw">{isUz ? "Yangi parol" : "New Password"}</Label>
                    <Input
                      id="new-pw"
                      type="password"
                      minLength={8}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      className="rounded-lg border-[#CBD5E1]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="conf-pw">{isUz ? "Parolni tasdiqlang" : "Confirm New Password"}</Label>
                    <Input
                      id="conf-pw"
                      type="password"
                      minLength={8}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="rounded-lg border-[#CBD5E1]"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={updatingPassword}
                    className="h-9 rounded-lg bg-[#0B1B34] px-4 text-white hover:bg-[#13294B]"
                  >
                    {updatingPassword ? "Updating..." : (isUz ? "Parolni yangilash" : "Change Password")}
                  </Button>
                </form>
              ) : (
                <p className="text-sm text-[#475569]">
                  {isUz
                    ? "Siz Google hisobi orqali kirgansiz. Parol Google Security sozlamalari orqali boshqariladi."
                    : "Your account is authenticated via Google OAuth. Password management is handled by your Google account."}
                </p>
              )}

              <div className="border-t border-[#E2E8F0] pt-5">
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  {isUz ? "Sessiyalar" : "Active Sessions"}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={signingOutAll}
                    onClick={() => void handleSignOut("local")}
                    className="h-9 gap-2 rounded-lg border-[#CBD5E1] text-[#0B1B34]"
                  >
                    <LogOut className="size-4" />
                    <span>{isUz ? "Chiqish" : "Sign Out"}</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={signingOutAll}
                    onClick={() => void handleSignOut("global")}
                    className="h-9 gap-2 rounded-lg border-[#F2C6C7] text-[#9B2226] hover:bg-[#FDF0F0]"
                  >
                    <LogOut className="size-4" />
                    <span>{isUz ? "Barcha qurilmalardan chiqish" : "Sign Out All Devices"}</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Leave Class Confirmation Modal */}
      <Dialog open={Boolean(leaveTarget)} onOpenChange={(o) => !o && setLeaveTarget(null)}>
        <DialogContent className="rounded-xl border-[#E2E8F0] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#0B1B34]">
              {isUz ? "Sinfdan chiqishni tasdiqlang" : "Leave Class?"}
            </DialogTitle>
            <DialogDescription className="text-sm text-[#475569]">
              {leavingEndsB2bPro
                ? isUz
                  ? `"${leaveTarget?.name}" sinfidan chiqsangiz, B2B Pro ruxsatingiz tugaydi va hisobingiz Free tarifiga qaytadi.`
                  : `Leaving "${leaveTarget?.name}" will end your Classroom B2B Pro access and return your account to Free tier.`
                : isUz
                  ? `"${leaveTarget?.name}" sinfidan chiqmoqchimisiz? Oldingi mock natijalaringiz va XP ballaringiz saqlanib qoladi.`
                  : `Are you sure you want to leave "${leaveTarget?.name}"? Your past mock attempts and XP will be preserved.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setLeaveTarget(null)} className="rounded-lg">
              {isUz ? "Bekor qilish" : "Cancel"}
            </Button>
            <Button
              type="button"
              disabled={leaving}
              onClick={() => void confirmLeaveClass()}
              className="rounded-lg bg-[#9B2226] text-white hover:bg-[#7F1D1D]"
            >
              {leaving ? "Leaving..." : (isUz ? "Ha, chiqish" : "Confirm Leave")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
