import type { ReactNode } from "react";
import { requireOnboardedUser } from "@/lib/auth/session";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireOnboardedUser(["admin"]);
  return <>{children}</>;
}
