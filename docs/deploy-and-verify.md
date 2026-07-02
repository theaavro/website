# Deploy & verify

## Before you push

```bash
npm run check    # fast — TypeScript + Astro diagnostics
npm run test     # full — build + route verification (CI)
```

Fix any content validation errors before opening a PR or pushing to `main`.

## What CI does

On every push and pull request, GitHub Actions runs `npm run test` (see `.github/workflows/deploy.yml`).

On push to **`main`**, CI also deploys to **GitHub Pages** at:

[https://theaavro.github.io/website/](https://theaavro.github.io/website/)

Production domain **`https://www.theaavro.com`** uses the same source with `base: '/'` (no `/website` prefix). Do not hardcode `/website` in content — Astro `base` handles preview paths.

## Local production preview

```bash
npm run build
npm run preview
```

Opens at [http://localhost:3000](http://localhost:3000). Use this to confirm assets and routes before deploy.

## Build output

Static HTML is written to **`dist/`**. This folder is generated — do not edit it by hand.

## Verify script

`scripts/verify-build.mjs` runs after build in `npm run test`. It checks expected routes and home page structure. If it fails after a content-only change, read the script output — usually a missing route or renamed slug.

## Gallery regeneration

If a developer changes `story-svg.ts`:

```bash
npm run gallery:generate
```

Commit the updated files under `public/images/gallery/` with the code change.

## Checklist for content PRs

- [ ] `npm run check` passes
- [ ] Previewed changed pages locally
- [ ] SEO descriptions within character limits
- [ ] Featured project slug in `settings.json` matches an existing case study (if changed)
- [ ] No invented stats or unapproved testimonials
- [ ] JSON valid (no trailing commas)
