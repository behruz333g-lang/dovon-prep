import {
  LiveJoinForm,
  LivePlayerController,
} from "@/components/live-battle/player-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default async function LiveRoomPage({
  params,
  searchParams,
}: {
  params: Promise<{ pin: string }>;
  searchParams: Promise<{ pid?: string; nick?: string }>;
}) {
  const { pin } = await params;
  const { pid, nick } = await searchParams;

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-10">
        {pid && nick ? (
          <LivePlayerController pinCode={pin} participantId={pid} nickname={nick} />
        ) : (
          <LiveJoinForm initialPin={pin} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
