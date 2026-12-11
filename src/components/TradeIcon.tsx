import type { Trade } from "@/data/trades";
import { StrokeIcon } from "./Icons";

export default function TradeIcon({ trade }: { trade: Trade }) {
  return (
    <span
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${trade.accent}`}
    >
      <StrokeIcon path={trade.icon} />
    </span>
  );
}
