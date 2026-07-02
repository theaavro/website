# Bespoke craftsmanship

Individual furniture and woodwork pieces — custom work the studio builds on-site.

**Directory:** `src/content/bespoke-craftsmanship/`  
**URL pattern:** `/bespoke-craftsmanship/{slug}`  
**Index copy:** `placeholder-copy.json` → `bespokeCraftsmanship.index`

## Add a piece

1. Create `src/content/bespoke-craftsmanship/your-piece-slug.md`.
2. Use the template below.
3. Preview at `/bespoke-craftsmanship/your-piece-slug`.

## Frontmatter template

```yaml
---
title: "Console Piece"
tagline: "A dressing console in fluted oak and brushed bronze"
description: "Designed for a master suite where the morning routine is unhurried. Hand-fluted oak fronts float on a bronze plinth."
materials:
  - "European Oak"
  - "Brushed Bronze"
  - "Leather Lining"
dimensions: "W 180 × D 50 × H 85 cm"
leadTime: "12–16 weeks from approved drawings"
knowsAbout:
  - "Fluted Oak Panels"
  - "Brushed Bronze Hardware"
  - "Custom Woodwork"
diagram: piece
seo:
  title: "Console Piece — The Aavro"
  description: "Bespoke dressing console in fluted oak and brushed bronze."
---

Optional extra narrative in Markdown below the frontmatter.
```

## Field reference

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Piece name |
| `tagline` | Yes | Short poetic line under the title on the detail page |
| `description` | Yes | Max **500** characters; hero intro |
| `materials` | Yes | Array of material names — rendered as a list |
| `dimensions` | Yes | Free text, e.g. `W 180 × D 50 × H 85 cm` |
| `leadTime` | Yes | Free text, e.g. `12–16 weeks from approved drawings` |
| `knowsAbout` | No | Tags for structured data; see `knows-about-taxonomy.ts` |
| `diagram` | No | `piece` or `section` — defaults to `piece` |
| `seo.title` | Yes | Max useful length ~60 chars for display |
| `seo.description` | Yes | Max **160** characters |

## Body content

Markdown below the frontmatter appears after the specs table on the detail page. Use for a short paragraph on craft or context — not a duplicate of `description`.

## Tone

Describe the piece as made for a specific room and way of living. Avoid catalogue SKUs, stock sizes, or pricing unless you add those deliberately later.

Schema source of truth: `src/content.config.ts` → `bespokeCraftsmanship`.
