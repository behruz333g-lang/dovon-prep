import type { ReactNode } from "react";
import { requireOnboardedUser } from "@/lib/auth/session";

export default async function TeacherLayout({ children }: { children: ReactNode }) {
  await requireOnboardedUser(["teacher", "admin"]);
  return <>{children}</>;
}
