import { LogoMark } from "@/components/brand/logo";

/** Shared layout for full-page states (not found, errors). */
export function StatusScreen({
  code,
  title,
  body,
  children,
}: {
  code?: string;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16">
      <div className="flex max-w-md flex-col items-start gap-5">
        <LogoMark className="size-10" />
        {code ? <p className="font-mono text-sm text-muted-foreground">{code}</p> : null}
        <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
        <p className="leading-relaxed text-muted-foreground">{body}</p>
        {children ? <div className="flex flex-wrap gap-3 pt-2">{children}</div> : null}
      </div>
    </main>
  );
}
