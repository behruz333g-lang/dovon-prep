import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert, Send } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { AccountSignOutButton } from "@/components/settings/account-signout-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSessionContext } from "@/lib/auth/session";
import { BILLING_CONFIG } from "@/lib/config/billing";

export default async function AccountSuspendedPage() {
  const { user, profile } = await getSessionContext();
  if (!user || user.isAnonymous) {
    redirect("/login");
  }
  if (!profile?.is_suspended) {
    redirect("/dashboard");
  }

  const tgHandle = BILLING_CONFIG.supportTelegram.replace(/^@/, "");
  const tgUrl = `https://t.me/${tgHandle}?text=${encodeURIComponent(
    `Hello Orbis Support, my account (${profile.public_id}) is currently suspended. Could you please review it?`,
  )}`;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#F7F8FA] px-4 py-12 text-[#0A1220]">
      <div className="mb-6">
        <Logo />
      </div>
      <Card className="w-full max-w-md rounded-xl border-[#E2E8F0] bg-white">
        <CardHeader className="border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-2.5 text-[#9B2226]">
            <ShieldAlert className="size-5" />
            <CardTitle className="text-lg font-semibold text-[#0A1220]">
              Account Suspended
            </CardTitle>
          </div>
          <CardDescription className="text-sm text-[#475569]">
            Access to exam modules, classes, and AI tools has been temporarily disabled for this account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5 text-sm">
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] p-3.5 text-xs">
            <div className="flex items-center justify-between py-1">
              <span className="text-[#64748B]">Orbis Account ID</span>
              <span className="orbis-mono font-semibold text-[#0B1B34]">{profile.public_id}</span>
            </div>
            {user.email && (
              <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2 mt-1">
                <span className="text-[#64748B]">Email</span>
                <span className="font-medium text-[#0A1220]">{user.email}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Button asChild className="h-9 gap-2 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B]">
              <Link href={tgUrl} target="_blank" rel="noopener noreferrer">
                <Send className="size-4" />
                <span>Contact Support ({BILLING_CONFIG.supportTelegram})</span>
              </Link>
            </Button>
            <AccountSignOutButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
