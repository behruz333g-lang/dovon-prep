import { Compass, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { VisualMapData } from "@/lib/questions";

export function VisualMapCard({ map }: { map: VisualMapData }) {
  return (
    <div className="space-y-3 rounded-xl border bg-background p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-primary" />
          <p className="text-sm font-semibold">{map.title}</p>
        </div>
        <Badge variant="outline" className="gap-1 text-xs">
          <Compass className="size-3" />
          {map.entrance}
        </Badge>
      </div>

      {map.landmarks.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {map.landmarks.map((lm) => (
            <Badge key={lm} variant="secondary" className="text-[11px]">
              {lm}
            </Badge>
          ))}
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {map.zones.map((zone) => (
          <div
            key={zone.label}
            className="flex flex-col justify-between rounded-lg border border-dashed bg-muted/40 p-2.5 text-xs"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-primary font-mono font-bold text-primary-foreground">
                {zone.label}
              </span>
              <span className="text-[10px] uppercase text-muted-foreground">
                {zone.position}
              </span>
            </div>
            {zone.hint && (
              <p className="mt-1.5 text-[11px] text-muted-foreground">{zone.hint}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
