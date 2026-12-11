import type { TradeSlug } from "@/data/trades";

export interface Project {
  slug: string;
  title: string;
  /** First entry is the primary trade, shown on cards */
  trades: TradeSlug[];
  description: string;
  /** YYYY-MM */
  date: string;
  status: "done" | "in-progress";
  featured: boolean;
  images: string[];
  materials: string[];
  techniques: string[];
  /** MDX source */
  body: string;
}

/** Posts can use any trade, plus topics that aren't trades */
export type PostTag = TradeSlug | "finops" | "general";

export interface Post {
  slug: string;
  title: string;
  tags: PostTag[];
  excerpt: string;
  /** YYYY-MM-DD */
  date: string;
  published: boolean;
  /** MDX source */
  body: string;
}
