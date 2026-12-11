import type { Trade } from "@/data/trades";
import { StrokeIcon } from "./Icons";

/** Stands in for a project that has no photo yet */
export function PlaceholderImage({ trade }: { trade: Trade }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber/20 via-cream-dark to-forest/10">
      <StrokeIcon path={trade.icon} className="h-16 w-16 text-forest/30" />
    </div>
  );
}
