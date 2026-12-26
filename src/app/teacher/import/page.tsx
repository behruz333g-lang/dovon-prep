import { PortalShell } from "@/components/portal/portal-shell";
import { ImportClient } from "@/components/teacher/import-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherImportPage() {
  const { user, profile } = await requireOnboardedUser(["teacher", "admin"]);
  const supabase = await createClient();

  const classes =
    profile.role === "teacher"
      ? (
          await supabase
            .from("classes")
            .select("id,name,exam_type")
            .eq("teacher_id", user.id)
            .eq("is_active", true)
            .order("created_at", { ascending: false })
        ).data ?? []
      : [];

  return (
    <PortalShell profile={profile}>
      <ImportClient
        viewerRole={profile.role === "admin" ? "admin" : "teacher"}
        classes={classes}
      />
    </PortalShell>
  );
}
