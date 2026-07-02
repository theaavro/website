# Getting started

## Prerequisites

- **Node 22** — run `nvm use 22` (see `.nvmrc` in the repo root).
- A text editor. JSON and Markdown files are edited directly; no CMS.

## Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server always uses port **3000** — if it is in use, stop the other process and restart; do not switch ports.

## Check your changes

| Command | When to use |
|---|---|
| `npm run dev` | Preview in the browser while editing |
| `npm run check` | TypeScript and Astro diagnostics — run before every commit |
| `npm run test` | Full build + route verification (what CI runs) |
| `npm run gallery:generate` | After editing gallery placeholder scenes in code |

## What to edit for common tasks

| Task | File |
|---|---|
| Home headline or services copy | `src/data/placeholder-copy.json` → `home` |
| Studio philosophy page | `placeholder-copy.json` → `theAtelier` |
| Nav menu or phone number | `src/data/settings.json` |
| Add a case study | New file in `src/content/curated-spaces/` |
| Add a furniture piece | New file in `src/content/bespoke-craftsmanship/` |
| Add a journal essay | New file in `src/content/the-journal/` |
| Home gallery labels or images | `src/data/home-gallery.ts` |
| Swap a gallery placeholder image | `public/images/gallery/` |

## If the build fails

Content is validated at build time. Common causes:

- **Invalid JSON** — trailing commas or unescaped quotes in `placeholder-copy.json`.
- **Frontmatter errors** — missing required fields, description over character limit, or invalid `sector` value in a case study.
- **Wrong date format** — journal `publishDate` must be `YYYY-MM-DD`.

Run `npm run check` for a clear error message pointing to the file and field.
