import { getTrade, isTradeSlug } from "@/data/trades";
import type { PostTag } from "@/lib/types";

/** "2024-12" -> "December 2024", "2026-01-31" -> "January 31, 2026" */
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day ?? 1)).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: day ? "numeric" : undefined,
      timeZone: "UTC",
    },
  );
}

export function tagLabel(tag: PostTag): string {
  if (isTradeSlug(tag)) return getTrade(tag).name;
  return tag === "finops" ? "FinOps" : "General";
}
