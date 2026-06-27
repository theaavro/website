# The Aavro — Content Guide

How to update copy, commissions, and local landing pages without breaking the layout.

## Prerequisites

- Node 22 (`nvm use 22`)
- Run `npm run build` after any content change

## Update global navigation or contact

Edit `src/data/settings.json`:

- `navigation` — menu links
- `contact` — email, phone, address
- `wordmark` — header/footer brand text

## Update home page copy

Edit `src/data/placeholder-copy.json` under the `home` key.

## Add a curated space (case study)

1. Create `src/content/curated-spaces/your-slug.md`
2. Use this frontmatter template:

```yaml
---
title: "Project Name"
description: "One-line summary (max 300 chars)."
featured: false
year: 2026
location: "Koregaon Park, Pune"
sector: koregaon-park
cover: "/images/your-cover.svg"
seo:
  title: "Project Name — The Aavro"
  description: "Meta description max 160 chars."
---

Body copy in Markdown.
```

3. Set `featured: true` on one project to feature it on the home page (match slug in `settings.json` → `home.featuredCuratedSpace`).

## Add bespoke craftsmanship piece

Create `src/content/bespoke-craftsmanship/your-slug.md` with `title`, `tagline`, `description`, `materials`, `dimensions`, `leadTime`, `cover`, and `seo`.

## Add a programmatic local landing (no code)

1. Add an entry to `src/data/local-landings.json`
2. Run `npm run build` — the route `/private-residences/{sector}/{development}` is generated automatically

## Add a journal article

Create `src/content/the-journal/your-slug.md` with `title`, `description`, `publishDate`, and `seo`.

## Images

- Place assets in `public/images/`
- Reference as `/images/filename.svg` in frontmatter
- Use high-res JPEG/WebP for production photography (min 2400px wide for heroes)

## Deploy

Static output is in `dist/` after `npm run build`. Push to `main` to trigger the GitHub Actions build check.
