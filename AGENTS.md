# AGENTS.md

Guidance for AI coding agents working in this repository (The Aavro — Astro site).

## Running the app

- **Always run the app on port `3000`.** Do not use Astro's default port (4321) or let it auto-increment to another port.
- Start the dev server with:

  ```bash
  npm run dev
  ```

  The `dev`, `preview`, and `start` scripts are pinned to `--port 3000`, so the app is served at **http://localhost:3000/**.
- If port 3000 is already in use, stop the process occupying it (or kill the existing dev server) and restart on 3000 — do **not** fall back to a different port.

## Project overview

- Framework: **Astro 5** (static-first, `.astro` components).
- Styling: plain CSS with design tokens in `src/styles/tokens.css`. Prefer CSS variables over hardcoded values.
- Diagrams: SVGs are generated in `src/utils/visual/diagram-svg.ts`.
- Copy/content: editorial copy lives in `src/data/placeholder-copy.json`; content collections in `src/content/`.

## Conventions

- Type-check before considering work done: `npm run check` (or `npm run build`, which runs `astro check` first).
- Keep colors driven by tokens in `src/styles/tokens.css`; the SVG palette constants in `diagram-svg.ts` should stay visually aligned with those tokens.
- Don't add narration-style code comments; only explain non-obvious intent.
