# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

**The Aavro** — marketing site for a Pune-based interior design studio that also builds custom woodwork on-site.

| | |
|---|---|
| **Audience** | Private homes and commercial spaces (50/50) — offices, hospitality, retail, clinics |
| **Geography** | Pune first; expanding to nearby cities |
| **USP** | Timber woodwork built on-site; steel and glass specified and sourced transparently |
| **Tone** | Quiet luxury — marketing copy, not spec sheets. No fake stats. Simple words (prefer **woodwork** over joinery, **millwork** only where established) |
| **Production domain** | `https://www.theaavro.com` |
| **Preview deploy** | GitHub Pages at `https://theaavro.github.io/website/` |

Static **Astro 5** site. No runtime backend — enquiry form posts to Netlify Forms (`data-netlify="true"`).

## Running the app

- **Always port `3000`.** Never use 4321 or auto-increment.

  ```bash
  nvm use 22   # see .nvmrc
  npm install
  npm run dev  # http://localhost:3000/
  ```

- If port 3000 is in use, kill that process and restart — do not pick another port.

## Verification

```bash
npm run check          # TypeScript + Astro diagnostics
npm run test           # build + scripts/verify-build.mjs (required for CI)
npm run gallery:generate   # Regenerate public/images/gallery/*.svg from story-svg.ts
```

Consider work done only after `npm run check` passes (or `npm run test` for deploy-related changes).

## Repository map

```
src/
  pages/              # Routes (file-based)
  layouts/            # BaseLayout, PageLayout, CaseStudyLayout, ArticleLayout
  components/
    editorial/        # HomeHero, HorizontalGallery, ProcessTimeline, …
    layout/           # Header, Footer, Nav, Link, CtaPair
    visual/           # StoryArt (marketing vignettes), DiagramArt (technical SVGs)
    ui/               # EnquiryForm
  content/            # Markdown collections (Zod schemas in content.config.ts)
  data/
    placeholder-copy.json   # All marketing copy — prefer editing here
    settings.json           # Nav, contact, featured home project slug
    home-gallery.ts         # Home gallery items + process strip steps
  styles/             # tokens.css drives all color/spacing; plain CSS only
  utils/
    visual/story-svg.ts     # Atmospheric placeholder interiors (no wireframes)
    visual/diagram-svg.ts   # Architectural diagram SVGs (internal/legacy use)
    routes/metadata.ts      # SEO helpers
    schema/                 # JSON-LD graph generation
public/
  images/gallery/     # Static gallery placeholders (swap for JPEG/WebP later)
scripts/
  verify-build.mjs    # Post-build route + home structure checks
.github/workflows/deploy.yml   # CI: build with ASTRO_BASE=/website → GitHub Pages
```

## Routes (nav)

| Path | Source | Notes |
|---|---|---|
| `/` | `pages/index.astro` | Home — hero, USP, process, services, gallery, featured case study |
| `/the-atelier` | `pages/the-atelier.astro` | Studio philosophy + process |
| `/curated-spaces` | `pages/curated-spaces/` | Case study index + `[slug]` detail |
| `/bespoke-craftsmanship` | `pages/bespoke-craftsmanship/` | Piece index + `[slug]` detail |
| `/the-journal` | `pages/the-journal/` | Editorial index + `[slug]` articles |
| `/private-enquiry` | `pages/private-enquiry.astro` | Consultation form |
| `/legal/privacy` | `pages/legal/privacy.astro` | Privacy policy |

Featured home project slug: `settings.json` → `home.featuredCuratedSpace`.

## Content & copy

- **Marketing copy** for index pages lives in `src/data/placeholder-copy.json` (keys: `home`, `theAtelier`, `curatedSpaces`, `bespokeCraftsmanship`, `theJournal`, `privateEnquiry`).
- **Case studies / pieces / journal** — Markdown in `src/content/{collection}/` with frontmatter validated by `content.config.ts`.
- **Navigation & contact** — `src/data/settings.json`.
- **Home gallery** — `src/data/home-gallery.ts`. Use `image: '/images/gallery/…'` for static assets; real photos replace placeholders without code changes.
- **Home process strip** — same file (`ATELIER_PROCESS`, `PROCESS_NOTE`).

See `docs/README.md` for content how-to guides (frontmatter templates, copy files, workflows).

## Visuals

| Component | Use when |
|---|---|
| `StoryArt` | Marketing placeholders — soft atmospheric interiors (`story-svg.ts`) |
| `<img src="/images/…">` | Gallery placeholders or future project photography |
| `DiagramArt` | Avoid on customer-facing marketing surfaces; wireframe-style |

Regenerate gallery SVGs after editing `story-svg.ts`: `npm run gallery:generate`.

Colors: CSS variables in `src/styles/tokens.css`. Keep `story-svg.ts` / `diagram-svg.ts` palette constants aligned with tokens.

## Build & deploy

**Local / production (`theaavro.com`):** default `astro.config.mjs` — `site` + `base: '/'`.

**GitHub Pages (CI):** workflow sets `ASTRO_SITE=https://theaavro.github.io` and `ASTRO_BASE=/website`. Do not hardcode `/website` in source — Astro `base` handles asset paths.

Output: `dist/` (static). CI runs `npm run test` on every push/PR; deploys to Pages on push to `main`.

## Conventions

- Plain CSS with design tokens — no Tailwind, no CSS-in-JS.
- Prefer extending existing components and copy keys over new abstractions.
- Type-check before finishing: `npm run check`.
- No narration-style comments; only non-obvious intent.
- Do not invent project stats, client counts, or fake testimonials.
- Primary CTA sitewide: **Book a consultation** → `/private-enquiry`.
