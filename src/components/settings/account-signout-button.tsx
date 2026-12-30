"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function AccountSignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function handleSignOut() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <Button
      type="button"
      variant="outline"
      disabled={loading}
      onClick={() => void handleSignOut()}
      className="h-9 gap-2 rounded-lg border-[#CBD5E1] text-[#0B1B34]"
    >
      <LogOut className="size-4" />
      <span>{loading ? "Signing out..." : "Sign Out"}</span>
    </Button>
  );
}
