import "server-only";
import { createClient } from "@/lib/supabase/server";
import {
  DEFAULT_FREE_ACCESS,
  normalizeAccessStatus,
  type StudentAccessStatus,
} from "./types";

export type { StudentAccessSource, StudentAccessStatus } from "./types";

export async function getStudentAccess(userId?: string): Promise<StudentAccessStatus> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc(
    "get_student_access_status",
    userId ? { p_user_id: userId } : {},
  );
  if (error || !data) {
    return DEFAULT_FREE_ACCESS;
  }
  return normalizeAccessStatus(data);
}
