# Site settings

Global configuration — navigation, contact, social links, and which case study appears on the home page.

**File:** `src/data/settings.json`

## Fields

```json
{
  "studioName": "The Aavro",
  "tagline": "Interior architecture & bespoke craftsmanship",
  "wordmark": "The Aavro",
  "contact": {
    "email": "enquiries@theaavro.com",
    "phone": "+91 20 XXXX XXXX",
    "address": "By appointment"
  },
  "social": {
    "instagram": "https://instagram.com/theaavro",
    "linkedin": "https://linkedin.com/company/the-aavro"
  },
  "home": {
    "featuredCuratedSpace": "residence-study-a"
  },
  "navigation": [
    { "label": "The Atelier", "href": "/the-atelier" }
  ]
}
```

| Field | Used for |
|---|---|
| `studioName` | SEO and schema metadata |
| `tagline` | Site-wide descriptor |
| `wordmark` | Header and footer brand text |
| `contact.*` | Footer and structured data |
| `social.*` | Footer social links |
| `home.featuredCuratedSpace` | Slug of the case study on the home page (must match a file in `src/content/curated-spaces/`) |
| `navigation` | Main menu — `label` is visible text, `href` is the path |

## Change the featured project

1. Note the **slug** of the case study file (filename without `.md`), e.g. `residence-study-a` for `residence-study-a.md`.
2. Set `home.featuredCuratedSpace` to that slug.
3. Optionally set `featured: true` on that case study's frontmatter (convention only — the home page reads `settings.json`, not the `featured` flag).

The featured block on the home page shows the project's `title`, `description`, `location`, `year`, `knowsAbout` tags, and optional `testimonial` (which also powers the pull quote when present).

## Change navigation

Edit the `navigation` array. Keep `href` values as site-relative paths (e.g. `/the-atelier`). Order in the array is menu order.

Adding a new top-level page requires a developer to create the route under `src/pages/` — settings alone cannot add new pages.

## Contact details

Update `contact.email`, `contact.phone`, and `contact.address` for the footer. The enquiry form does not pre-fill these; submissions go to Netlify Forms when deployed on Netlify.
