# Home page

The home page (`/`) combines three sources:

| Source | What it controls |
|---|---|
| `src/data/placeholder-copy.json` → `home` | Hero, USP, services, build list, gallery header, trust strip, CTA labels |
| `src/data/home-gallery.ts` | Horizontal gallery items and process strip steps |
| `src/data/settings.json` → `home.featuredCuratedSpace` | Which case study is featured |

## Process strip

Edit **`src/data/home-gallery.ts`**:

- **`ATELIER_PROCESS`** — four steps, each with `title` and `description`. Shown on the home page and on `/the-atelier`.
- **`PROCESS_NOTE`** — single line below the steps (honest-sourcing message).
- **`processOverline`** on the home page — in `placeholder-copy.json` → `home.processOverline`.

## Gallery strip

Also in **`home-gallery.ts`**, the `galleryItems` array:

```ts
{
  image: '/images/gallery/residence.svg',
  alt: 'Placeholder — private residence interior',
  label: 'Private residences',
}
```

| Field | Purpose |
|---|---|
| `image` | Path under `public/` — use `/images/...` |
| `alt` | Accessibility text |
| `label` | Caption shown on the gallery |
| `scene` | Optional programmatic vignette if `image` is omitted |

**To swap in real photography:** place JPEG or WebP in `public/images/gallery/`, update the `image` path, and keep `alt` and `label` accurate. No code changes beyond this file.

Section heading copy (`gallery.overline`, `gallery.title`, etc.) is in `placeholder-copy.json` → `home.gallery`.

## Featured case study

Controlled by `settings.json` → `home.featuredCuratedSpace`. See [Site settings](./site-settings.md) and [Curated spaces](./curated-spaces.md).

## Pull quote

The closing pull quote prefers the featured case study's `testimonial` frontmatter. If absent, it uses `home.pullQuote` from `placeholder-copy.json`.

## Section order (reference)

1. Hero  
2. USP band  
3. Process strip  
4. Services grid  
5. Build capability list  
6. Featured case study  
7. Manifesto  
8. Horizontal gallery  
9. Trust strip  
10. Pull quote + CTAs  

Most section *text* is in `placeholder-copy.json`; layout order is fixed in `src/pages/index.astro` (developer change).
