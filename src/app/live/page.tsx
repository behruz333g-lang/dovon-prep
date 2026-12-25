import { LiveJoinForm } from "@/components/live-battle/player-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LiveJoinPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-10">
        <LiveJoinForm />
      </main>
      <SiteFooter />
    </div>
  );
}
