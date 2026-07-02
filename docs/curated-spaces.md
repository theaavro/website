# Curated spaces

Case studies — completed or in-progress projects published as Markdown.

**Directory:** `src/content/curated-spaces/`  
**URL pattern:** `/curated-spaces/{slug}` (slug = filename without `.md`)  
**Index copy:** `placeholder-copy.json` → `curatedSpaces.index`

## Add a case study

1. Create `src/content/curated-spaces/your-project-slug.md`.
2. Use lowercase kebab-case for the slug (e.g. `koregaon-park-residence.md`).
3. Paste the template below and fill in values.
4. Run `npm run dev` and open `/curated-spaces/your-project-slug`.

## Frontmatter template

```yaml
---
title: "Project Name"
description: "One-line summary for listings and SEO preview."
featured: false
year: 2026
location: "Koregaon Park, Pune"
sector: heritage-enclave
diagram: plan
knowsAbout:
  - "Teak Woodwork"
  - "Lime Plaster Finishes"
testimonial:
  quote: "Optional client quote — only if real and approved."
  attribution: "Client"
seo:
  title: "Project Name — The Aavro"
  description: "Meta description, max 160 characters."
---

Body copy in Markdown. One or more paragraphs telling the project story.
```

## Field reference

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Display title |
| `description` | Yes | Max **300** characters; shown on index and home featured block |
| `featured` | No | Defaults to `false`; convention for marking a lead project |
| `year` | Yes | Number, e.g. `2025` |
| `location` | Yes | Shown as "Location · Year" on listings |
| `sector` | No | One of the slugs below — used for taxonomy / future landing pages |
| `diagram` | No | `plan`, `elevation`, or `section` — defaults to `plan` |
| `knowsAbout` | No | String array — tags shown on home featured block; prefer terms from `src/data/knows-about-taxonomy.ts` |
| `testimonial` | No | `quote` + `attribution` — powers home pull quote when this project is featured |
| `seo.title` | Yes | Browser tab and search title |
| `seo.description` | Yes | Max **160** characters |

### Valid `sector` values

- `heritage-enclave`
- `river-adjacent`
- `established-prestige`
- `contemporary-skyline`
- `villa-enclaves`
- `premium-residential`

## Body content

Write in Markdown below the closing `---`. Paragraphs render as the case study narrative. Keep [voice & tone](./voice-and-tone.md) in mind.

## Feature on the home page

1. Set `home.featuredCuratedSpace` in `settings.json` to your slug.
2. Optionally add a `testimonial` — it will appear in the home pull quote section.

See [Site settings](./site-settings.md).

## Edit or remove

- **Edit:** change the `.md` file; slug changes require updating `settings.json` if featured.
- **Remove:** delete the file. Run `npm run check` — if it was featured, update `settings.json` to another slug.

## Images

List and detail pages currently use programmatic interior vignettes (`StoryArt`), not per-project cover images. To add project photography later, a developer will wire a `cover` or similar field — for now, focus on copy and frontmatter.

Schema source of truth: `src/content.config.ts` → `curatedSpaces`.
