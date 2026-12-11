# RezWorks v2 — roadmap

> Merges the restored Next.js site (work-PC version, Sep 2026) with Rez's goals from [`docs/ideas/site-vision-and-rebuild-proposal.md`](../ideas/site-vision-and-rebuild-proposal.md). Decisions below were made with Rez on 2026-11-21. Stack stays **Next.js 16 static export + Tailwind 4 + Framer Motion + Lenis**; the Astro idea from the parked proposal is dropped.

## Goals
- **Portfolio / personal brand** across every hobby — "Rez works. On everything."
- **Side-business leads** for woodworking/custom builds, handyman/repair/reno, and 3D printing & making.
- **Teach & share** — blog posts and step-by-step guides ("Buy It. Learn It. Do It.").
- Not selling products online (no checkout) — made-to-order work goes through Commissions + the request form.

## Decisions

### Identity & content
| Topic | Decision |
|---|---|
| Personal details | Keep **Lincoln, Nebraska**, **full name Eric Reznicek**, **day job (FinOps at Hudl)**. No other people are named. |
| Trades (replaces `ProjectCategory`) | 5 groups: **Woodworking & Carpentry** · **3D Printing & Making** (incl. Cricut/vinyl/decals/apparel) · **Home Repair & Reno** (electrical, plumbing, tile, drywall, appliance/printer fixes, landscaping/outdoor) · **Garden & Homestead** (gardening, canning, food storage, cooking) · **Smart Home & IoT** |
| Paid work offered | Woodworking & Carpentry, Home Repair & Reno, 3D Printing & Making. Garden & Homestead and Smart Home & IoT are share-only (shown, not quotable). |
| Content types | Projects, Blog posts, **Guides** (step-by-step). No recipe cards, no free downloads for now. |
| Authoring | **Markdown/MDX files** in `content/` (one file per item + photo folder), written by Rez or by Claude from notes. |
| Look | **Keep palette + fonts + logo; refresh layouts** for the broader scope. Each trade gets an icon + accent from the palette. Forest green stays an accent only (per CLAUDE.md). |

### Business & launch
| Topic | Decision |
|---|---|
| Shop | **Replace `/shop` with `/commissions`**: made-to-order examples with **"starting at" prices** (Rez supplies numbers) + "Request this" → prefilled request form. |
| Hosting | **Netlify** (drop the Vercel plan). |
| Domain | **rezworks.us** (Rez owns it) → point at Netlify at launch. |
| Lead delivery | Netlify Forms → **email notification**; outgoing webhook → Zapier/Make → **SMS alert** + **Google Sheet log** (status column: new / quoted / done). |
| Analytics | **GA4** (production only) + `generate_lead` event on form success; small cookie notice. |
| Rollout | **Phased, launch early.** |

### Features chosen
- Interactive: **On the bench now**, **before/after sliders**, **site search**, **dark mode**.
- Audience: **Instagram feed strip**, **YouTube/video embeds**.
- Trust: **FAQ**, **service area**, **process / how it works**.
- Community: **/uses (tools I use)**, **Ask Rez questions**, **comments on posts**.
- Not chosen (parked): newsletter, testimonials, Google Business Profile/local SEO push, workshops, recipe cards, downloads, online checkout.

## Keep / change / remove (current code)
| Current | Action |
|---|---|
| `src/data/projects.ts` (12 projects, `category`) | **Migrate** to `content/projects/<slug>.mdx`, photos stay in `public/images/projects/<slug>/`; `category` → `trades: string[]` (multi). Keep slugs (no URL changes). Add `status` (`done`/`in-progress`), `gallery[]`, optional `beforeAfter`, `video`. |
| `src/data/services.ts` (5 services) | **Replace** with `src/data/trades.ts` (5 trades: slug, name, icon, blurb, highlights, `forHire`). Single source for nav, filters, home, request form options. |
| `src/data/blog.ts` (empty, categories incl. FinOps) | **Replace** with `content/blog/*.mdx`; tags = trades + `finops` + `general`. Keep `_placeholder` trick until first post exists. |
| `src/app/shop` | **Remove** → `/commissions`. |
| `src/app/requests` (form is fake — `handleSubmit` only sets state) | **Rework** as `/contact` (keep `/requests` as redirect): tabs **Request a quote** / **Ask Rez** / **General**; Netlify Forms; trade dropdown from `trades.ts` (for-hire only); budget/timeline kept. No photo upload (not chosen). |
| `src/app/about` | **Rewrite**: keep Rez/FinOps/Lincoln, "Rez works" wordplay, skills by the 5 trades, real photo of Rez (needs photo). |
| Home (`src/app/page.tsx`) | **Refresh**: hero (keep tagline) → trade grid (5, links to hubs) → On the bench now → featured projects → about teaser → latest posts/guides → Instagram strip → CTA. Verify "15+ years / 50+ projects" stats. |
| `AnimateIn`, `SmoothScrollProvider`, `ProjectCard`, `PlaceholderImage`, Navbar/Footer | **Keep**; add reduced-motion guard; update nav/footer links; drop crafts copy. |
| `ServiceCard.tsx` (unused) | **Remove**. |
| `/projects` filter bar | **Keep**, driven by trades, synced to `?trade=`. |

## New routes
`/works/[trade]` (hub per trade) · `/gallery` · `/learn` + `/learn/[slug]` (guides) · `/commissions` · `/contact` · `/faq` · `/uses` · `/search` (or header search box)

## Phases

### Phase 1 — Foundation & launch
> **Status 2026-12-11: launched at https://rezworks.us.** rez-works.com forwards to it. Form alerts go to email. Still to do from item 7: SMS alert, Google Sheet log, GA4 ID. Commission prices, some FAQ answers and a photo of Rez are still placeholders.
1. `src/data/trades.ts` + content layer: `content/` MDX parsed at build (gray-matter + `next-mdx-remote/rsc`), typed loaders in `src/lib/content.ts`.
2. Migrate 12 projects to MDX with `trades`; recategorize (e.g. signs/ornaments → Woodworking + 3D Printing & Making; garden planters → Garden & Homestead + Woodworking).
3. Layout refresh: Home, About, Projects + detail, Navbar/Footer, `/works/[trade]` hubs.
4. `/contact` with Netlify Forms (static form stub in `public/__forms.html` so Netlify detects forms in a static export), success state, GA4 lead event. `/requests` → redirect.
5. `/commissions` (prices from Rez), `/faq` + process steps + service area (on Contact/Commissions).
6. SEO basics: per-page metadata, OG image, `sitemap.xml`, `robots.txt`, LocalBusiness JSON-LD (Lincoln, NE).
7. `netlify.toml`, deploy, connect **rezworks.us**, email notification, Zapier/Make → SMS + Google Sheet.

### Phase 2 — Show the work
Gallery page (masonry, trade chips, lightbox w/ keyboard + swipe) · multi-photo project pages · before/after slider component · On the bench now (projects with `status: in-progress`) · dark mode toggle.

### Phase 3 — Teach & share
`/learn` guides (difficulty, time, tools & materials, numbered steps w/ photos) · first blog posts · comments via **giscus** (GitHub Discussions on the public `rezworks` repo) · YouTube/Reel embeds in MDX · site search via **Pagefind** (indexes `out/` after build).

### Phase 4 — Community & extras
`/uses` (tools by trade, optional affiliate links + disclosure) · Ask Rez flow (answered questions → posts) · Instagram strip (needs an Instagram professional account + token, or a widget service like Behold — decide at that phase).

## Inputs needed from Rez
- "Starting at" prices for each commission item.
- Photos: a real photo of Rez for About; extra project photos (multi-angle), any before/after pairs; projects from new trades (garden, canning, IoT, reno).
- Confirm stats (15+ years, 50+ projects) and service area (towns / radius from Lincoln).
- FAQ answers (deposits, turnaround, jobs you won't take, materials).
- Email for Netlify form notifications; phone for SMS alerts (set in dashboards, not code).
- GA4 property (or OK for Claude to walk you through creating one).
- Netlify account + DNS access for rezworks.us.

## Verification (each phase)
- `npm run build` clean; page count grows as expected; no broken images.
- Dev server click-through incl. `?trade=` filters; mobile (375px) + dark mode.
- Phase 1: test form submission on Netlify deploy preview → email + SMS + Sheet row arrive.
- Lighthouse pass (perf / a11y / SEO) before pointing the domain.
