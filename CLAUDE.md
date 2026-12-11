# RezWorks — Personal Brand Website

Portfolio, side-business leads and teaching, across every hobby. Decisions and phases: `docs/plans/rezworks-v2-roadmap.md`.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript, static export to `/out` (`output: "export"`)
- **Styling:** Tailwind CSS 4, theme tokens in `src/app/globals.css`
- **Content:** MDX files in `content/`, read at build time (`gray-matter` + `next-mdx-remote/rsc`)
- **Animation:** Framer Motion (reveal on scroll) + Lenis (smooth scroll), both off for `prefers-reduced-motion`
- **Fonts:** Playfair Display (headings) + Inter (body)
- **Hosting:** Netlify project `rezworks` (`netlify.toml`). Live at rezworks.us; rez-works.com forwards to it. DNS is at GoDaddy. **Every push to `master` goes live**
- **Forms:** Netlify Forms
- **Analytics:** GA4, only when `NEXT_PUBLIC_GA_ID` is set in Netlify, in production, after the visitor accepts

## Commands

```bash
npm run dev      # localhost:3000 (forms can't send here, expect the error message)
npm run build    # Static build to /out, also type-checks and validates content
```

## Where things live

- `src/data/trades.ts` — **the master list of 5 trades.** Filters, `/works/[trade]` pages, home grid, footer and quote form all read it
- `src/data/site.ts` — domain, location, service area, social links
- `src/data/commissions.ts` — made-to-order items; `startingAt: null` shows "Ask for a price"
- `src/data/faq.ts` — questions with `answer: null` stay hidden
- `src/lib/content.ts` — loads and validates `content/` (server only, uses `fs`)
- `src/lib/related.ts` — picks "More like this" projects
- `public/__forms.html` — form definitions Netlify scans at deploy

## Adding content

**Project:** `content/projects/<slug>.mdx`, photos in `public/images/projects/<slug>/`. The slug is the URL.

```yaml
---
title: Hand-Crafted Cedar Stools
description: One sentence for cards and search results.
trades: [woodworking]        # first one is primary; see trades.ts for slugs
date: 2024-12
status: done                 # or in-progress
featured: true               # newest 5 featured show on the home page
images: [/images/projects/cedar-stools/01.jpg]
materials: [Cedar]
techniques: [Lathe turning]
---
The story, in Markdown.
```

**Blog post:** `content/blog/<slug>.mdx` with `title`, `tags` (trade slugs, `finops`, `general`), `excerpt`, `date: 2026-01-31`, `published: true`.

A typo in a trade, date or image path fails the build and names the file.

## Rules

- Form fields in `ContactForm.tsx` and `public/__forms.html` must match, or Netlify drops the extras
- Voice: first person singular ("I", not "we"), warm, slightly humorous. "Rez works. On everything."
- Don't invent prices, policies or project facts. Leave them `null` and ask Rez
- Personal details on the site are limited to Lincoln NE, Rez's full name and the Hudl day job. Don't name family or partners
- Colors: forest green (#2D5016) is for small accents and buttons, never a full-bleed background. Charcoal and amber carry the heavy moments
- Moved URLs get a redirect in `netlify.toml`
- Blog returns a `_placeholder` path until the first post exists (static export needs one)
- `AnimateIn` keeps content visible in the static HTML and only hides blocks that start below the screen
- Logo: `public/images/logo.svg` (letters are outlines, transparent background, so it can be recolored or inverted). Below about 48px use `icon.svg`, the tree on its own
