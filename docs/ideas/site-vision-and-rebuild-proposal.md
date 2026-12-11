# RezWorks — site vision & parked rebuild proposal

> **Status: merged into [`docs/plans/rezworks-v2-roadmap.md`](../plans/rezworks-v2-roadmap.md) (2026-11-21) — kept for reference.** Originally: parked idea, NOT implemented. The live codebase is the Next.js site restored from the work PC (see `CLAUDE.md`). This file keeps Rez's stated goals and an earlier rebuild proposal (written 2026-11-18, before the Next.js site was recovered) so they can feed future updates. The proposal's stack choice (Astro) does not apply — any ideas taken from it should be adapted to the current Next.js codebase.

## What Rez wants the site to be (his words, condensed)

- An **interactive** site: Home, About me, Blog, Gallery, Contact — plus anything else worth adding.
- **Not a single theme** like woodworking. Rez is a jack of all trades and wants to share all his hobbies with others.
- **The name:** RezWorks is the business name. The things he builds are "rezworks"; his nickname is Rez — so *Rez works* (does work) on all sorts of things. Tagline: **"Rez works. On everything."** (Older 2016 tagline: "Buy It. Learn It. Do It.")
- **Trades / hobbies to cover:** woodworking, 3D printing, gardening, homesteading (canning & food storage), cooking, electrical, plumbing, IoT projects, home automation, fixing things (dishwashers, printers), home renovations, tiling, carpentry, etc.
- Original 2016 About text — two purposes: (1) make pieces for people who lack the tools/know-how, (2) be a small hub of education: simple projects, how to get started, a place to ask questions or be inspired.

## Parked rebuild proposal (ideas to mine)

**Trade taxonomy as the backbone** — one master list of trades (slug, name, icon, blurb, accent color); every post, project and photo is tagged with one or more trades. Filters, per-trade pages and the home grid all derive from it, so adding a hobby is one line.
- Current site has `category` types (`furniture`, `kitchen`, `signs`, `holiday`, `outdoor`, `handyman`, `crafts`, `3d-printing`, `landscaping`) in `src/data/projects.ts` — these are mostly woodworking-centric and would need to broaden toward the trade list above.

**Pages proposed**
| Route | Idea |
|---|---|
| `/` | Hero with tagline, interactive "What Rez works on" trade grid, latest posts, featured projects, gallery strip, contact CTA, "On the bench now" (in-progress projects) |
| `/about` | Story + "Rez works" wordplay, skills by trade |
| `/blog` | Posts filterable by trade; related posts on detail page |
| `/projects` | Build logs: photos, materials, tools, time, difficulty, status |
| `/gallery` | Masonry grid, trade filter chips, lightbox (keyboard + swipe) — *not in current site* |
| `/works/[trade]` | Hub per trade: blurb + that trade's posts, projects, photos — *not in current site* |
| `/contact` | Subjects: Commission ("Buy It") / Repair or project question / Teach me ("Learn It") / General — current site has `/requests` |
| `/uses` | Tools & gear Rez uses, by trade — *not in current site* |

**Interactivity proposed**
- Trade filter chips shared across pages, synced to `?trade=` so filtered views are linkable.
- Static site search (e.g. Pagefind).
- Dark/light toggle.
- Reduced-motion respect for all animations.

**Later / v2 ideas**
Shop/checkout (current site plans Shopify), comments, newsletter, YouTube embeds per project, printable recipe & canning cards, guides/how-tos separate from blog.
