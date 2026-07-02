# Marketing copy

Index-page headlines, intros, CTAs, and most home-page sections live in one file:

**`src/data/placeholder-copy.json`**

TypeScript imports this file via `src/data/placeholder-copy.ts` — edit the JSON only; do not change the `.ts` wrapper unless adding new top-level keys (which requires a developer).

## Keys and pages

| JSON key | Page(s) |
|---|---|
| `home` | `/` — hero, USP, services, build list, gallery header, trust strip, pull quote fallback |
| `theAtelier` | `/the-atelier` |
| `curatedSpaces.index` | `/curated-spaces` |
| `bespokeCraftsmanship.index` | `/bespoke-craftsmanship` |
| `theJournal` | `/the-journal` |
| `privateEnquiry` | `/private-enquiry` |

## Home page (`home`)

The home key is the largest block. Main sections:

| Section | JSON path | Notes |
|---|---|---|
| Hero | `overline`, `headline`, `subheadline`, `cta`, `secondaryCta` | CTAs link in code; labels are editable |
| USP band | `usp.overline`, `usp.title`, `usp.body`, `usp.pillars[]` | Three pillars with `title` + `body` |
| Process overline | `processOverline` | Step text is in `home-gallery.ts` |
| Services grid | `servicesOverline`, `servicesTitle`, `services[]` | Each item: `title`, `body`, `href`, `linkLabel` |
| Build list | `build.overline`, `build.title`, `build.intro`, `build.items[]`, `build.sourcedNote` | `items` is a simple string array |
| Featured labels | `featured.overline`, `featured.linkLabel` | Project title/description come from the featured case study |
| Gallery header | `gallery.overline`, `gallery.title`, `gallery.intro`, `gallery.linkLabel` | Images from `home-gallery.ts` |
| Trust strip | `trust.items[]` | Short reassurance lines |
| Pull quote fallback | `pullQuote.quote`, `pullQuote.attribution` | Used when featured project has no testimonial |
| Closing CTA | `closingCta.secondaryLabel` | Primary label reuses `cta` |

## Other pages

**The Atelier** (`theAtelier`): `overline`, `headline`, `intro`, `body`, `spreadCaption`, `processTitle`, `cta.primary`, `cta.secondary`.

**Index pages** (`curatedSpaces.index`, `bespokeCraftsmanship.index`): `overline`, `headline`, `intro`, plus `disclaimer` on curated spaces. All have `cta.primary` and `cta.secondary`.

**The Journal** (`theJournal`): `overline`, `headline`, `intro`, `metaDescription` (used for SEO), `cta`.

**Private Enquiry** (`privateEnquiry`): `overline`, `headline`, `intro`, `metaDescription`, `formSubmit` (submit button label).

## Example edit

To change the home hero headline, open `placeholder-copy.json` and update:

```json
"headline": "Interiors designed and built on-site."
```

Save, refresh the browser. Run `npm run check` before committing.

## What you cannot change here

- **Individual case studies, pieces, or articles** — those are Markdown files (see the collection guides).
- **Navigation links** — `src/data/settings.json`.
- **Form field labels** — `src/components/ui/EnquiryForm.astro` (developer change).
- **Privacy policy body** — `src/pages/legal/privacy.astro`.

## JSON tips

- Use double quotes for all strings.
- No trailing commas after the last item in an array or object.
- Keep special characters as plain UTF-8 (em dashes and middle dots are fine).
