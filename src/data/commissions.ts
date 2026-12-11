import type { TradeSlug } from "@/data/trades";

export interface Commission {
  slug: string;
  name: string;
  description: string;
  trade: TradeSlug;
  /** US dollars. null shows "Ask for a price" until Rez sets one. */
  startingAt: number | null;
  /** Slug in content/projects whose photo illustrates this */
  example: string;
}

// TODO(rez): fill in the startingAt prices
export const commissions: Commission[] = [
  {
    slug: "family-name-sign",
    name: "Family name sign",
    description: "Framed wood sign with your family name and the year it started.",
    trade: "woodworking",
    startingAt: null,
    example: "family-name-sign",
  },
  {
    slug: "ornaments",
    name: "Personalized ornaments",
    description: "Wood slice ornaments with a monogram, a date or an inside joke.",
    trade: "woodworking",
    startingAt: null,
    example: "christmas-ornaments",
  },
  {
    slug: "stove-cover",
    name: "Stove range cover",
    description: "A wood cover that turns the stovetop back into counter space.",
    trade: "woodworking",
    startingAt: null,
    example: "stove-range-cover",
  },
  {
    slug: "pet-bowl-stand",
    name: "Raised pet bowl stand",
    description: "Easier on their back, better looking in your kitchen.",
    trade: "woodworking",
    startingAt: null,
    example: "pet-bowl-stand",
  },
  {
    slug: "custom-furniture",
    name: "Custom furniture",
    description: "Desks, stools, shelving. Built to the space you have.",
    trade: "woodworking",
    startingAt: null,
    example: "custom-desk",
  },
  {
    slug: "custom-apparel",
    name: "Custom shirts & decals",
    description: "Your design or mine, in vinyl, on a shirt or on just about anything else.",
    trade: "3d-printing",
    startingAt: null,
    example: "happiness-tee",
  },
];

export function getCommission(slug: string | null): Commission | undefined {
  return commissions.find((c) => c.slug === slug);
}
