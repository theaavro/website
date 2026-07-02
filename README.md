# The Aavro

Luxury interior architecture and bespoke craftsmanship — Pune.

**Content & copy guides:** [docs/README.md](./docs/README.md)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run preview
```

Static output is written to `dist/`.

## GitHub Pages (preview)

Pushes to `main` build and deploy to GitHub Pages at **https://theaavro.github.io/website/**.

One-time repo setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Regenerate gallery placeholders after scene changes:

```bash
npm run gallery:generate
```
