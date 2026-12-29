import { OrbisLogo, OrbisMark } from "@/components/brand/orbis-logo";

export { OrbisLogo, OrbisMark };

export function LogoMark({ className }: { className?: string }) {
  return <OrbisMark className={className} />;
}

export function Logo({
  className,
  compact = false,
  stacked = false,
  inverted = false,
}: {
  className?: string;
  compact?: boolean;
  stacked?: boolean;
  inverted?: boolean;
}) {
  return (
    <OrbisLogo
      className={className}
      compact={compact}
      stacked={stacked}
      inverted={inverted}
    />
  );
}
