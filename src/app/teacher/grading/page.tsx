import type { AiSpeakingFeedback } from "@/app/api/ai/evaluate-speaking/route";
import type { AiWritingFeedback } from "@/app/api/ai/evaluate-writing/route";
import { PortalShell } from "@/components/portal/portal-shell";
import {
  GradingQueueClient,
  type TeacherSpeakingGradeItem,
  type TeacherWritingGradeItem,
} from "@/components/teacher/grading-queue-client";
import { requireOnboardedUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function TeacherGradingPage() {
  const { user, profile } = await requireOnboardedUser(["teacher"]);
  const supabase = await createClient();

  const { data: classes } = await supabase
    .from("classes")
    .select("id, class_members(student_id)")
    .eq("teacher_id", user.id);

  const studentIds = Array.from(
    new Set(
      (classes ?? []).flatMap((c) =>
        ((c.class_members as { student_id: string }[] | null) ?? []).map((m) => m.student_id),
      ),
    ),
  );

  const [{ data: writingRows }, { data: speakingRows }, { data: studentProfiles }] =
    studentIds.length > 0
      ? await Promise.all([
          supabase
            .from("writing_submissions")
            .select("*, writing_prompts(exam_type,title,task_type)")
            .in("user_id", studentIds)
            .order("created_at", { ascending: false })
            .limit(40),
          supabase
            .from("speaking_attempts")
            .select("*, speaking_prompts(exam_type,part_label,topic)")
            .in("user_id", studentIds)
            .order("created_at", { ascending: false })
            .limit(40),
          supabase
            .from("profiles")
            .select("id,full_name,username")
            .in("id", studentIds),
        ])
      : [{ data: [] }, { data: [] }, { data: [] }];

  const profMap = new Map((studentProfiles ?? []).map((p) => [p.id, p]));

  const writings: TeacherWritingGradeItem[] = (writingRows ?? []).map((r) => {
    const st = profMap.get(r.user_id);
    const pr = r.writing_prompts as {
      exam_type?: string;
      title?: string;
      task_type?: string;
    } | null;
    return {
      id: r.id,
      studentName: st?.full_name || st?.username || "Student",
      studentUsername: st?.username ?? null,
      examType: pr?.exam_type === "multilevel" ? "multilevel" : "ielts",
      promptTitle: pr?.title ?? "Writing Prompt",
      taskType: pr?.task_type ?? "writing",
      essayText: r.essay_text,
      wordCount: r.word_count,
      aiScore: r.ai_score,
      aiCefr: r.ai_cefr_level,
      aiFeedback: r.ai_feedback_json as unknown as AiWritingFeedback | null,
      teacherScore: r.teacher_score,
      teacherFeedback: r.teacher_feedback,
      status: r.status,
      createdAt: r.created_at,
    };
  });

  const speakings: TeacherSpeakingGradeItem[] = await Promise.all(
    (speakingRows ?? []).map(async (r) => {
      const st = profMap.get(r.user_id);
      const pr = r.speaking_prompts as {
        exam_type?: string;
        part_label?: string;
        topic?: string;
      } | null;
      let signedAudioUrl: string | null = null;
      if (r.audio_url) {
        const { data: signed } = await supabase.storage
          .from("speaking-audio")
          .createSignedUrl(r.audio_url, 3600);
        signedAudioUrl = signed?.signedUrl ?? null;
      }
      return {
        id: r.id,
        studentName: st?.full_name || st?.username || "Student",
        studentUsername: st?.username ?? null,
        examType: pr?.exam_type === "multilevel" ? "multilevel" : "ielts",
        partLabel: pr?.part_label ?? "Speaking",
        topic: pr?.topic ?? "Prompt",
        notes: r.notes,
        signedAudioUrl,
        selfScore: r.self_score,
        aiScore: r.ai_score,
        aiCefr: r.ai_cefr_level,
        aiFeedback: r.ai_feedback_json as unknown as AiSpeakingFeedback | null,
        teacherScore: r.teacher_score,
        teacherFeedback: r.teacher_feedback,
        status: r.status,
        createdAt: r.created_at,
      };
    }),
  );

  return (
    <PortalShell profile={profile}>
      <GradingQueueClient writings={writings} speakings={speakings} />
    </PortalShell>
  );
}
