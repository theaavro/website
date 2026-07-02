# The Journal

Editorial essays on proportion, material, and place.

**Directory:** `src/content/the-journal/`  
**URL pattern:** `/the-journal/{slug}`  
**Index copy:** `placeholder-copy.json` → `theJournal`

## Add an article

1. Create `src/content/the-journal/your-article-slug.md`.
2. Use the template below.
3. Preview at `/the-journal/your-article-slug`.

Articles are sorted by `publishDate` (newest first) on the index page.

## Frontmatter template

```yaml
---
title: "On proportion in apartments"
description: "An essay on proportion, light, and comfort in well-planned homes."
publishDate: 2025-03-12
seo:
  title: "On proportion in apartments — The Aavro"
  description: "An essay on proportion, light, and comfort in apartments and family homes."
---

The best homes share a quality that floor plans alone cannot explain…

Write the essay in Markdown. Use normal paragraphs; headings are optional.
```

## Field reference

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Article headline |
| `description` | Yes | Max **300** characters; teaser on index |
| `publishDate` | Yes | `YYYY-MM-DD` — displayed in Indian English locale on index |
| `seo.title` | Yes | Page title |
| `seo.description` | Yes | Max **160** characters |

## Index page SEO

The journal index uses `theJournal.metaDescription` from `placeholder-copy.json` for its page meta description — not individual article fields.

## Body content

Standard Markdown: paragraphs, optional `##` headings, emphasis. No images in articles yet unless a developer adds support.

Schema source of truth: `src/content.config.ts` → `theJournal`.
