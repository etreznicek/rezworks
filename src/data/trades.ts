/**
 * The master list of trades. Filters, hub pages, the home page grid, the footer
 * and the quote form all read from here, so adding a trade is one new entry.
 */
export const tradeSlugs = [
  "woodworking",
  "3d-printing",
  "home-repair",
  "garden-homestead",
  "smart-home",
] as const;

export type TradeSlug = (typeof tradeSlugs)[number];

export interface Trade {
  slug: TradeSlug;
  name: string;
  blurb: string;
  highlights: string[];
  /** true = offered as paid work and listed on the quote form */
  forHire: boolean;
  /** SVG path data on a 24x24 grid, drawn as a stroke */
  icon: string;
  /** Tailwind classes for the icon tile */
  accent: string;
}

export const trades: Trade[] = [
  {
    slug: "woodworking",
    name: "Woodworking & Carpentry",
    blurb:
      "The original love. Custom furniture, live-edge boards, signs. If it's made of wood, I'm probably already thinking about it.",
    highlights: [
      "Custom furniture & shelving",
      "Cutting boards & serving trays",
      "Signs, ornaments & decor",
      "Lathe turning & joinery",
    ],
    forHire: true,
    icon: "M15 12l-8.5 8.5a2.1 2.1 0 01-3-3L12 9M17.6 15L22 10.6M20.9 11.7l-1.25-1.25a2 2 0 01-.6-1.4V8.2L16.8 6a5.6 5.6 0 00-3.95-1.64H9l.92.82A6.2 6.2 0 0112 9.8v1.56l2 2h2.47L18.8 15",
    accent: "bg-amber text-charcoal",
  },
  {
    slug: "3d-printing",
    name: "3D Printing & Making",
    blurb:
      "The newest obsession. Functional prints and prototypes, plus vinyl, decals and apparel. If I can put a logo on it, I will.",
    highlights: [
      "Functional parts & prototypes",
      "Home improvement prints",
      "Cricut, vinyl & decals",
      "Custom t-shirts & apparel",
    ],
    forHire: true,
    icon: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
    accent: "bg-charcoal text-amber-light",
  },
  {
    slug: "home-repair",
    name: "Home Repair & Reno",
    blurb:
      "No job too small, no fix too weird. The stuff that keeps a house running, and the yard around it.",
    highlights: [
      "Electrical & plumbing",
      "Tile, drywall & carpentry",
      "Appliance & printer fixes",
      "Landscaping & outdoor builds",
    ],
    forHire: true,
    icon: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
    accent: "bg-rust text-white",
  },
  {
    slug: "garden-homestead",
    name: "Garden & Homestead",
    blurb:
      "Grow it, cook it, can it, store it. What comes out of the garden and what happens to it next.",
    highlights: [
      "Garden beds & growing",
      "Canning",
      "Food storage",
      "Cooking",
    ],
    forHire: false,
    icon: "M12 21v-9M12 12c0-4.4 3-7 8-7 0 4.8-3 7-8 7zM12 15c0-3.6-2.6-6-8-6 0 4 3 6 8 6z",
    accent: "bg-forest text-white",
  },
  {
    slug: "smart-home",
    name: "Smart Home & IoT",
    blurb:
      "Home automation and connected gadgets: teaching the house to do a few things on its own.",
    highlights: [
      "Home automation",
      "IoT projects",
      "Connected gadgets",
      "Electronics tinkering",
    ],
    forHire: false,
    icon: "M5 12.5a10 10 0 0114 0M8 15.5a5.7 5.7 0 018 0M2 9.5a14.4 14.4 0 0120 0M12 19h.01",
    accent: "bg-warm-gray text-white",
  },
];

const bySlug = new Map<string, Trade>(trades.map((t) => [t.slug, t]));

export function isTradeSlug(value: unknown): value is TradeSlug {
  return typeof value === "string" && bySlug.has(value);
}

export function getTrade(slug: TradeSlug): Trade {
  return bySlug.get(slug)!;
}
