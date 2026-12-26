"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getSessionContext } from "@/lib/auth/session";
import { ACTIVE_EXAM_COOKIE, isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export async function setActiveExamAction(
  exam: ExamTrack,
): Promise<{ ok: boolean; exam: ExamTrack }> {
  const safeExam: ExamTrack = isExamTrack(exam) ? exam : "sat";
  const cookieStore = await cookies();
  cookieStore.set(ACTIVE_EXAM_COOKIE, safeExam, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  try {
    const { user } = await getSessionContext();
    if (user && !user.isAnonymous) {
      const supabase = await createClient();
      await supabase.rpc("set_active_exam", { p_exam: safeExam });
    }
  } catch {
    // Non-blocking fallback to cookie when unauthenticated
  }

  revalidatePath("/", "layout");
  return { ok: true, exam: safeExam };
}
