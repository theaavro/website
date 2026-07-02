# Images & visuals

## Static images (preferred for real photography)

Place files in **`public/images/`**. Reference them with a leading slash:

```
/images/gallery/residence.jpg
/images/featured/my-project.webp
```

Files in `public/` are copied to the site root at build time — no import step.

### Recommended sizes

| Use | Guidance |
|---|---|
| Gallery / card images | Min 1600px wide; WebP or JPEG |
| Hero / full-bleed | Min 2400px wide |
| OG / social | `public/og/` — currently SVG placeholders |

Always set meaningful **`alt`** text when editing `home-gallery.ts` or future image fields.

## Home gallery placeholders

Current placeholders live in **`public/images/gallery/`** (`residence.svg`, `workplace.svg`, etc.).

To replace with photos:

1. Add `public/images/gallery/residence.jpg` (or `.webp`).
2. In `src/data/home-gallery.ts`, change `image: '/images/gallery/residence.svg'` to your new path.
3. Update `alt` to describe the real photo.

## Programmatic vignettes (placeholders)

`StoryArt` components render soft atmospheric interiors from code (`src/utils/visual/story-svg.ts`). These appear on:

- Home services grid
- Curated spaces list and detail (until project photos are wired)
- Bespoke piece heroes
- The Atelier image spreads

**Do not edit** `story-svg.ts` for copy updates — that is a developer/design task. Regenerate gallery SVGs after scene changes:

```bash
npm run gallery:generate
```

## Diagram art

`DiagramArt` (wireframe-style technical drawings) is legacy/internal. Customer-facing pages use `StoryArt` or static images instead.

## Favicon and OG images

| Asset | Path |
|---|---|
| Favicon | `public/favicon.svg` |
| Default OG | `public/og/default.svg` |
| Home OG | `public/og/home.svg` |

Replace with branded raster images when ready for production social sharing.

## Colour palette

Marketing visuals should stay aligned with **`src/styles/tokens.css`**. SVG generators in `story-svg.ts` and `diagram-svg.ts` mirror those tokens — developer maintains consistency.
