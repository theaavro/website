# Enquiry & legal

## Private enquiry page

**Marketing copy:** `placeholder-copy.json` → `privateEnquiry`

| Field | Controls |
|---|---|
| `overline`, `headline`, `intro` | Page header |
| `metaDescription` | SEO description |
| `formSubmit` | Submit button label |

**Form fields** (name, email, property, message) are defined in `src/components/ui/EnquiryForm.astro`. Changing labels or adding fields requires a developer — Netlify Forms must recognize new field names on deploy.

### Success message

The post-submit thank-you line is in `EnquiryForm.astro`:

> Thank you. We will respond within two business days.

Align this with `privateEnquiry.intro` if you change response-time copy.

### How submissions work

The form uses `data-netlify="true"` and posts to Netlify Forms when the site is hosted on Netlify (`netlify.toml` in repo). No server-side code in this project.

## Privacy policy

**File:** `src/pages/legal/privacy.astro`

Legal body copy is inline in the page template today — not in `placeholder-copy.json`. Edit the paragraph under the `<h1>` directly, or ask a developer to move it to JSON if you want non-technical editing.

The page is marked `noindex` in metadata (not intended for SEO).

## Primary CTA sitewide

**Book a consultation** → `/private-enquiry` is the default primary action across index pages. Secondary CTAs vary by page (`placeholder-copy.json` → `cta` objects).

When editing CTA labels, keep the destination paths consistent unless you are intentionally changing the user journey.
