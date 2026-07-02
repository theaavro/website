# The Aavro — Content & copy guides

How to update marketing copy, projects, and site settings without touching layout code.

## Start here

| Guide | Use when you want to… |
|---|---|
| [Getting started](./getting-started.md) | Run the site locally and verify changes |
| [Voice & tone](./voice-and-tone.md) | Write copy that fits the brand |
| [Marketing copy](./marketing-copy.md) | Edit headlines, intros, and CTAs on index pages |
| [Site settings](./site-settings.md) | Change navigation, contact details, or the featured project |
| [Home page](./home-page.md) | Update the gallery strip, process steps, or featured case study |
| [Curated spaces](./curated-spaces.md) | Add or edit case studies |
| [Bespoke craftsmanship](./bespoke-craftsmanship.md) | Add or edit furniture / woodwork pieces |
| [The Journal](./the-journal.md) | Publish or edit essays |
| [Images & visuals](./images-and-visuals.md) | Swap placeholders for real photography |
| [Enquiry & legal](./enquiry-and-legal.md) | Update the consultation form or privacy page |
| [Deploy & verify](./deploy-and-verify.md) | Build, test, and ship changes |

## Where content lives

```
src/data/
  placeholder-copy.json   ← Marketing text for page headers, CTAs, home sections
  settings.json           ← Nav, contact, social, featured project slug
  home-gallery.ts         ← Home gallery items + process strip steps

src/content/
  curated-spaces/         ← Case study Markdown files
  bespoke-craftsmanship/  ← Piece Markdown files
  the-journal/            ← Article Markdown files

public/images/            ← Static images (gallery, OG, favicon)
```

**Rule of thumb:** page headlines and marketing blurbs → `placeholder-copy.json`. Individual projects, pieces, and articles → Markdown in `src/content/`. Global nav and contact → `settings.json`.

## Quick workflow

1. Edit the relevant file (see table above).
2. Run `npm run dev` and open [http://localhost:3000](http://localhost:3000).
3. Run `npm run check` before committing.
4. Push to `main` to deploy (see [Deploy & verify](./deploy-and-verify.md)).

For frontmatter field reference, each collection guide links to `src/content.config.ts` — that file is the source of truth for required fields and character limits.
