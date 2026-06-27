# The Aavro — Luxury Interior Design & Custom Furniture — Implementation Plan

> **For agentic workers:** Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement phase-by-phase. Track progress with checkbox (`- [ ]`) syntax.

**Goal:** Build a static, editorial luxury website for Pune's ultra-high-net-worth (UHNWI), luxury real estate investor, and NRI audiences — communicating exclusivity through asymmetrical layouts, refined typography, material-aware surfaces, and flawless UX that feels **quiet, slow, and considered** (never loud, crowded, or promotional).

**Architecture:** Astro 5 SSG (primary) or Next.js 14+ App Router (alternate) with programmatic local landing pages, Zod-validated content collections, nested JSON-LD graph generation, and a **luxury design-system** layer (tokens, surfaces, motion, imagery). Deploy to edge CDN with immutable asset caching.

**Tech Stack:** Astro 5 / Next.js 14+ · TypeScript · CSS custom properties · View Transitions API · Sharp · Programmatic SEO data layer · Decap CMS (optional) · Netlify or Cloudflare Pages

**Audience & Geography:** UHNWIs, luxury real estate investors, NRIs commissioning Pune residences — Koregaon Park, Kalyani Nagar, Boat Club Road, Baner, Kharadi premium towers and villa enclaves.

**Brand:** **The Aavro** — use in all titles, schema, and UI wordmark. Domain placeholder: `theaavro.com` (update if final domain differs).

---

## Table of Contents

1. [Design & UX Philosophy](#1-design--ux-philosophy)
2. [Technical Stack & Architecture](#2-technical-stack--architecture)
3. [SEO, AI-SEO IA & Routing Architecture](#3-seo-ai-seo-ia--routing-architecture)
4. [Programmatic Schema Markup (JSON-LD)](#4-programmatic-schema-markup-json-ld)
5. [Premium Placeholder Copy & Typography Tokens](#5-premium-placeholder-copy--typography-tokens)
6. [Production Dynamic Route Structure](#6-production-dynamic-route-structure)
7. [Implementation Roadmap](#7-implementation-roadmap)
8. [Content & Maintenance Strategy](#8-content--maintenance-strategy)

---

## 1. Design & UX Philosophy

> **Luxury UI north star:** The interface should feel like walking into a considered gallery or private showroom — not opening a marketing site. If a element draws attention to itself, it is probably too loud.

### 1.0 Luxury Feel — Quick Reference

| Dimension | Premium signal | Cheap signal (reject) |
|---|---|---|
| Density | Few elements, large imagery, long scroll pauses | Packed sections, icon rows, badge strips |
| Type | Serif-led editorial hierarchy, generous line-height | Inter-heavy SaaS look, tight UI labels |
| Colour | Warm neutrals, bronze as jewellery (sparse) | High contrast CTAs, gold gradients, pure `#000` |
| Imagery | Full-bleed, slow reveals, material close-ups | Stock interiors, uniform card thumbnails |
| Motion | 600–1200ms, ease-out-expo, one motion per viewport | Bouncy easing, parallax overload, autoplay video |
| Chrome | Hairline rules, letter-spaced nav, quiet header | Shadow cards, rounded pills, sticky promo bars |
| Conversion | "Private enquiry" as invitation | "Get a quote", countdown timers, chat widgets |

**Reference calibre (study, do not clone):** Molteni&C editorial sites, Studio Mumbai project pages, The Row minimalism, high-end architecture monographs — asymmetry, silence, material honesty.

### 1.1 Anti-AI Aesthetic Principles

The site must feel like a bespoke editorial publication — not a SaaS landing page.

| Avoid (AI boilerplate) | Do instead |
|---|---|
| Centered hero + 3 icon cards | Offset hero with full-bleed image and narrow text column |
| Uniform 3-column card grid | Masonry-like editorial spreads with varied image ratios |
| Rounded pill buttons everywhere | Understated text links with hairline rules and micro-underlines |
| Purple gradients, glassmorphism | Matte surfaces, paper texture hints, restrained shadows |
| Stock "team" headshots in circles | Candid atelier photography, generous crops |
| Carousel of testimonials | Single pull-quote per scroll section, large serif type |
| Sticky CTA bar on mobile | Discrete "Enquire" link in persistent header |
| Drop shadows on cards | Flat surfaces separated by `1px` champagne rules or whitespace only |
| Serif display + sans body (Inter) | **Serif-forward pairing** — display and body in harmony (§1.3) |
| Identical programmatic landings | Shared luxury shell with unique hero image + editorial intro per development (§1.8) |
| Emoji, exclamation marks, "!" CTAs | Periods only. Restraint in punctuation mirrors brand voice |

### 1.2 Layout System

**Grid:** 12-column fluid grid with asymmetric spans — e.g., `col-span-7` image left, `col-span-4` text right with `col-start-9`, intentional empty columns as breathing room. On mobile, collapse to single column but **preserve vertical pause** — never stack 6 sections back-to-back without a full-bleed image break.

**Vertical rhythm:** Base unit `8px`. Section padding: `clamp(5rem, 14vw, 12rem)` on flagship pages; programmatic landings may use `clamp(4rem, 10vw, 8rem)`. Paragraph measure: `38–48ch` max for body copy; headlines may break measure intentionally.

**Section alternation:** Alternate `theme-light` (alabaster) and `theme-dark` (charcoal) no more than once per 2–3 scroll depths — creates gallery pacing. Never use more than two consecutive same-theme sections without a visual break (image, rule, or pull-quote).

**Whitespace:** Treat negative space as a luxury signal. Minimum `24vh` between major narrative beats on desktop; `16vh` minimum on mobile. Never fill empty columns with decorative filler, patterns, or SVG flourishes.

**Safe zones:** Keep text out of the bottom 15% of full-bleed heroes (reserved for caption or nothing). Logo and nav never overlap headline ascenders on load.

### 1.3 Typography

**Principle:** Luxury UI is serif-forward. Avoid Inter (or any neutral tech sans) as the dominant voice — it reads as startup/SaaS and undermines premium positioning.

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / headlines | **Cormorant Garamond** | 300–400 | `clamp(2.75rem, 6.5vw, 5.5rem)`, optical sizing on |
| Body / long-form | **Source Serif 4** | 400 | 19–20px, `line-height: 1.75` — editorial, warm |
| Nav / labels / captions | **DM Sans** or **Outfit** (light) | 400–500 | 11–12px small caps, `letter-spacing: 0.14em` — functional only |
| Pull quotes | Cormorant Garamond | 300 italic | `clamp(1.75rem, 4vw, 3rem)`, champagne rule above |
| Numerals / dimensions | Tabular lining figures | — | Furniture specs: aligned columns, muted stone colour |

```css
/* Pairing — src/styles/typography.css */
:root {
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --font-body:    "Source Serif 4", "Georgia", serif;
  --font-ui:      "DM Sans", system-ui, sans-serif; /* nav, forms, metadata only */
}

/* Luxury headline treatment */
.headline-editorial {
  font-family: var(--font-display);
  font-weight: 300;
  font-feature-settings: "liga" 1, "kern" 1;
  hanging-punctuation: first last;
}

/* Body never below 18px on mobile — luxury reads generous */
.text-body { font-size: max(1.125rem, 18px); }
```

Load via `font-display: swap` with self-hosted WOFF2 subsets (Latin only). Preload **display + body regular** only (two files) — UI sans loads async.

**Typographic don'ts:** No all-caps headlines longer than three words. No bold body paragraphs. No centred paragraphs except pull-quotes.

### 1.4 Color Palette & CSS Custom Properties

```css
/* src/styles/tokens.css */
:root {
  /* Surfaces */
  --color-void:        #1A1A1A;   /* deep charcoal — primary text, dark sections */
  --color-alabaster:   #F5F0EB;   /* warm alabaster — page background */
  --color-parchment:   #EDE6DC;   /* secondary surface, cards */
  --color-ivory:       #FAF8F5;   /* elevated panels */

  /* Accents */
  --color-champagne:   #C9B99A;   /* muted champagne — borders, dividers */
  --color-bronze:      #8B7355;   /* brushed bronze — links, focus rings */
  --color-bronze-deep: #6B5740;   /* hover states */
  --color-stone:       #9A9590;   /* tertiary text, captions */

  /* Functional */
  --color-error:       #8B4545;
  --color-success:     #5A6B52;

  /* Typography */
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --font-body:    "Source Serif 4", "Georgia", serif;
  --font-ui:      "DM Sans", system-ui, sans-serif;

  /* Surfaces — material metaphors */
  --surface-base:       var(--color-alabaster);
  --surface-elevated:   var(--color-ivory);
  --surface-inset:      var(--color-parchment);
  --border-hairline:    1px solid color-mix(in srgb, var(--color-champagne) 60%, transparent);
  --border-accent:      1px solid var(--color-champagne);

  /* Elevation — luxury uses almost no shadow */
  --shadow-ambient:     0 1px 2px color-mix(in srgb, var(--color-void) 4%, transparent);
  --shadow-lifted:      0 8px 32px color-mix(in srgb, var(--color-void) 6%, transparent); /* rare: modals only */

  /* Imagery */
  --image-radius:       0;           /* never round portfolio images */
  --image-warmth:       sepia(0.04) saturate(1.05); /* CSS filter on editorial photos */

  /* Spacing scale (8px base) */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 1rem;     /* 16px */
  --space-4: 1.5rem;   /* 24px */
  --space-5: 2.5rem;   /* 40px */
  --space-6: 4rem;     /* 64px */
  --space-7: 6rem;     /* 96px */
  --space-8: 10rem;    /* 160px */

  /* Motion — luxury is slow */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:   cubic-bezier(0.45, 0, 0.15, 1);
  --duration-fast: 300ms;
  --duration-base: 700ms;
  --duration-slow: 1200ms;
  --stagger-step:  80ms;          /* scroll-reveal children */

  /* Layout */
  --content-max: 1440px;
  --measure: 42ch;
  --header-height: 4.5rem;
}

/* Dark editorial sections (e.g., footer, featured project) */
.theme-dark {
  --color-bg:     var(--color-void);
  --color-text:   var(--color-alabaster);
  --color-accent: var(--color-champagne);
}

/* Light default */
.theme-light {
  --color-bg:     var(--color-alabaster);
  --color-text:   var(--color-void);
  --color-accent: var(--color-bronze);
}
```

**Usage rule:** Never hardcode hex values in components — always reference tokens. Bronze/champagne used as **jewellery**: one accent per viewport (a rule, an active link, or a caption — not all three).

### 1.5 Surface & Component Treatments

Luxury is conveyed through **material honesty** in the UI chrome — not decoration.

| Component | Premium treatment | Avoid |
|---|---|---|
| **Header** | Fixed, transparent over hero; solid alabaster + hairline border after `80px` scroll. Logo wordmark in display serif, small. | Bold logo icon, filled button in header |
| **Nav links** | Small caps, `0.14em` tracking, bronze underline on hover (width animates 0→100%) | Pill nav, hamburger without custom drawer styling |
| **Buttons / CTAs** | Text-only: "Private enquiry →" with underline; optional `1px` bronze outline for form submit | Filled bronze buttons, "Submit", rounded corners |
| **Dividers** | `40px` bronze rule, left-aligned or centred in narrow column | Full-width heavy borders, gradient dividers |
| **Cards** | No card UI — use editorial rows: image + text, separated by whitespace | Box shadows, `border-radius: 12px` |
| **Images** | `object-fit: cover`, zero radius, optional `2%` slow scale on hover (desktop) | Overlays, gradients on photos, lazy "blur-up" that flashes |
| **Captions** | `--font-ui`, stone colour, below image, `max-width: 32ch` | Centred captions on wide images |
| **Forms** | Underline inputs only, no boxes; labels as small caps above | Material UI-style filled fields, validation red banners |
| **Footer** | Dark theme, 3 columns max, no newsletter popup | Link farms, social icon circles |

```css
/* Premium link — src/styles/components/link.css */
.link-luxury {
  font-family: var(--font-ui);
  font-size: var(--text-overline);
  letter-spacing: var(--tracking-overline);
  text-transform: uppercase;
  color: var(--color-bronze);
  background-image: linear-gradient(var(--color-bronze), var(--color-bronze));
  background-size: 0% 1px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size var(--duration-base) var(--ease-out-expo);
}
.link-luxury:hover { background-size: 100% 1px; }

/* Premium underline input — private enquiry */
.field-luxury {
  border: none;
  border-bottom: var(--border-hairline);
  background: transparent;
  font-family: var(--font-body);
  font-size: 1.125rem;
  padding: var(--space-3) 0;
}
.field-luxury:focus {
  outline: none;
  border-bottom-color: var(--color-bronze);
}
```

### 1.6 Micro-Interactions

| Interaction | Implementation | Performance note |
|---|---|---|
| Page transitions | Astro View Transitions; cross-fade `800ms`, header `transition:persist` | No slide transitions — feels app-like, not editorial |
| Image reveal on scroll | `opacity` + `translateY(12px)` → `0`; stagger children `80ms` | `will-change` only during animation; disable if `prefers-reduced-motion` |
| Link hover | Bronze underline grow (§1.5) | Pure CSS |
| Nav menu (mobile) | Full-viewport alabaster sheet, display serif links, `translateY` entry | No hamburger morph animations |
| Hero load | LCP image immediate; headline fades in `1000ms` after `requestAnimationFrame` | No skeleton shimmer on hero — reserve space instead |
| Horizontal gallery | CSS scroll-snap; hide scrollbar or style `4px` champagne thumb | No arrow buttons overlaying images |

**Motion budget:** Maximum **one** animated sequence visible per scroll stop. Luxury never competes for attention.

**CLS prevention:** Reserve space for all images via `width`/`height` or `aspect-ratio`. Preload display + body WOFF2. No web fonts for below-fold UI labels.

### 1.7 Photography & Imagery Direction

UI luxury depends on image curation as much as CSS.

| Rule | Specification |
|---|---|
| **Aspect ratios** | Hero `3:2` or `16:10`; details `4:5` or `1:1`; never uniform grids of identical ratios |
| **Colour grade** | Warm, slightly desaturated; apply `--image-warmth` filter in CSS as safety net |
| **Subject matter** | Material close-ups (grain, stone vein, joinery), architectural voids, not wide "showroom" shots |
| **People** | Avoid stock families; if present, candid partial frames, never at camera |
| **Text overlay** | Never place headlines on busy image centres — text beside or below image |
| **Loading** | Solid parchment placeholder matching dominant image tone — no grey pulse skeleton |
| **Minimum resolution** | Hero 2560px wide; retina `srcset` mandatory |

### 1.8 Programmatic Pages — Preserving Premium Feel

Local landing pages (`/private-residences/...`) risk looking SEO-generated. Mandatory UI differentiators:

- [ ] Unique hero photograph per development (not reused sector stock).
- [ ] Custom `h1` in display serif; body opens with **two sentences of editorial prose** before any bullet/FAQ.
- [ ] FAQ styled as `<dl>` with generous spacing — not accordion UI.
- [ ] Single bronze "Private enquiry" link at bottom — no mid-page CTA buttons.
- [ ] Breadcrumbs visually minimal (stone, small caps) or omitted on mobile.
- [ ] NRI block: inset parchment panel with hairline border — not a coloured banner.

### 1.9 Page Inventory (Semantic, LLM-Friendly — Not Generic)

| Route | Replaces (avoid) | Purpose | Layout character |
|---|---|---|---|
| `/` | — | Brand manifesto + featured curated space | Asymmetric hero, horizontal scroll gallery |
| `/the-atelier` | `/about`, `/studio` | Craft philosophy & process | Long-form editorial, interleaved images |
| `/curated-spaces` | `/portfolio`, `/projects`, `/work` | Commission index | Editorial list — not a uniform card grid |
| `/curated-spaces/[slug]` | `/portfolio/[id]` | Case study | Magazine spread, pull quotes, process narrative |
| `/bespoke-craftsmanship` | `/furniture`, `/products`, `/shop` | Custom furniture & millwork line | Staggered product editorial |
| `/bespoke-craftsmanship/[slug]` | `/products/[sku]` | Single piece / collection | Hero + materials + specs + enquiry |
| `/private-residences` | `/services` | Service positioning for homes | Narrative + sector links |
| `/private-residences/[sector]/[development]` | `/locations/pune` | **Programmatic local landing** | Editorial hero + prose-first; FAQ as calm `<dl>` (§1.8) |
| `/the-journal` | `/blog`, `/news` | Thought leadership | Typographic index |
| `/the-journal/[slug]` | `/blog/[post]` | Article | Single column, generous margins |
| `/private-enquiry` | `/contact`, `/get-quote` | Consultation form | Underline fields, invitation copy — no lead-gen chrome (§1.5) |
| `/legal/privacy` | — | Privacy policy | Plain semantic document |

---

## 2. Technical Stack & Architecture

### 2.1 Stack Recommendation: Astro 5 (SSG)

**Why Astro over alternatives:**

| Criterion | Astro 5 | Next.js SSG | Vanilla HTML |
|---|---|---|---|
| Default JS shipped | ~0 KB | 80–120 KB+ | 0 KB |
| Component ergonomics | Excellent (.astro) | Excellent (React) | Poor at scale |
| Image optimization | Built-in `<Image>` + Sharp | Built-in | Manual |
| Content collections | Native Zod-validated MD | MDX via plugins | Manual |
| Client maintenance | Low — no server, no DB | Low but heavier toolchain | Lowest but slowest to build |
| View transitions | First-class | Via third-party | Manual |

**Verdict:** Astro delivers vanilla-level performance with component modularity. Ideal for a business that updates content quarterly, not hourly. No Node server in production — static files on CDN.

### 2.2 Project Structure (Canonical — Astro Primary)

```
/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── public/
│   ├── fonts/
│   ├── favicon.svg
│   ├── robots.txt
│   └── og/
├── src/
│   ├── components/
│   │   ├── layout/          # BaseLayout, Header, Footer, Nav
│   │   ├── editorial/       # HeroEditorial, PullQuote, ImageSpread
│   │   ├── curated-spaces/  # SpaceCard, SpaceHero, ProcessTimeline
│   │   ├── craftsmanship/   # PieceHero, MaterialsList, SpecsTable
│   │   ├── local-landing/   # SectorHero, DevelopmentContext, NRIBanner
│   │   ├── ui/
│   │   └── seo/             # Meta, JsonLd, Breadcrumb
│   ├── content/
│   │   ├── config.ts
│   │   ├── curated-spaces/*.md
│   │   ├── bespoke-craftsmanship/*.md
│   │   ├── the-journal/*.md
│   │   └── site/
│   │       ├── settings.json
│   │       └── placeholder-copy.json   # §5 editorial copy
│   ├── data/
│   │   ├── pune-sectors.ts              # Sector taxonomy
│   │   ├── local-landings.json          # Programmatic landing registry
│   │   └── knows-about-taxonomy.ts      # Schema vocabulary
│   ├── layouts/
│   ├── pages/                           # See §6 for full route tree
│   ├── styles/
│   ├── scripts/
│   └── utils/
│       ├── seo.ts
│       ├── schema/                      # §4 master graph builder
│       │   ├── index.ts
│       │   ├── local-business.ts
│       │   ├── interior-design.ts
│       │   ├── product.ts
│       │   └── graph.ts
│       └── routes/
│           ├── generate-local-paths.ts
│           └── metadata.ts
├── admin/config.yml
└── .github/workflows/deploy.yml
```

> Full dual-stack folder trees (Astro + Next.js 14+) with `metadata` files are in [§6](#6-production-dynamic-route-structure).

### 2.3 Component Hierarchy

```
BaseLayout
├── Meta (SEO head)
├── JsonLd (structured data)
├── SkipLink
├── Header
│   └── Nav
├── <slot />  ← page content
└── Footer

PageLayout extends BaseLayout
├── HeroEditorial (optional)
├── <main><slot /></main>
└── (Footer inherited)

CaseStudyLayout extends PageLayout
├── SpaceHero
├── <article><slot /></article>
└── ProcessTimeline
```

**Rules:**
- Layout components own `<html>`, `<head>`, landmarks (`<header>`, `<main>`, `<footer>`).
- `OptimizedImage.astro` wraps Astro `<Image>` with consistent `sizes`, `loading`, and `decoding` defaults.
- No component imports another layout — pages import layouts, layouts import UI.

### 2.4 Performance Blueprint (Target: 100/100 Lighthouse)

#### Build-time

- [ ] Enable Astro image service with Sharp; output AVIF + WebP with JPEG fallback.
- [ ] Generate responsive `srcset` via `<Image widths={[640,960,1280,1920]} />`.
- [ ] Inline critical CSS for above-fold (Astro `inline` directive on critical `<style>` blocks or build plugin).
- [ ] Self-host fonts; preload only display weight used in hero.
- [ ] Hash filenames; `Cache-Control: immutable` for `/assets/*` (CDN config).

#### Runtime

- [ ] Zero client JS on content pages except enquire form island.
- [ ] `loading="lazy"` + `decoding="async"` on below-fold images.
- [ ] `fetchpriority="high"` on LCP image only.
- [ ] Preconnect to CDN origin; no third-party scripts (no Google Fonts CDN, no analytics unless privacy-friendly and deferred).
- [ ] View Transitions: test that LCP does not regress on navigation.

#### Measurement

```bash
# Local audit after each phase
npx astro build && npx astro preview
npx lighthouse http://localhost:4321 --only-categories=performance,accessibility,best-practices,seo --view
```

**Budgets (enforce in CI):**

| Metric | Budget |
|---|---|
| LCP | < 1.8s |
| CLS | < 0.05 |
| INP | < 100ms |
| Total page weight (home) | < 800 KB |
| JS transferred (content pages) | < 15 KB |

#### Image guidelines for client

- Source: minimum 2400px wide for hero; 1600px for inline.
- Format delivered: AVIF (quality 50–60) + WebP fallback.
- Never embed uncompressed TIFF/PNG in repo — run through build pipeline only.

---

## 3. SEO, AI-SEO IA & Routing Architecture

### 3.1 Design Principles for LLM & Traditional Crawlers

Semantic URL slugs act as **machine-readable intent signals**. Avoid generic SaaS vocabulary (`portfolio`, `services`, `blog`) in favour of editorial, craft-oriented language that models how UHNWI clients and AI assistants describe the work.

| Generic slug (avoid) | Semantic slug (use) | AI-SEO rationale |
|---|---|---|
| `/portfolio` | `/curated-spaces` | Signals curation, not a grid of thumbnails |
| `/furniture` | `/bespoke-craftsmanship` | Implies made-to-order, not e-commerce |
| `/about` | `/the-atelier` | Positions studio as craft atelier |
| `/blog` | `/the-journal` | Editorial authority, not content marketing |
| `/contact` | `/private-enquiry` | Exclusivity framing, reduces spam intent |
| `/locations` | `/private-residences` | Residential commissioning context |

**AI-SEO content rules:**
- Lead every landing page with a declarative `<h1>` answering *who, what, where* in one sentence.
- Use `<section aria-labelledby="...">` with descriptive IDs (`heritage-context`, `material-palette`, `smart-home-integration`).
- Embed plain-text FAQ blocks on local landings (visible, not hidden) — LLMs extract Q&A reliably.
- Cross-link sector pages ↔ curated spaces ↔ craftsmanship pieces with descriptive anchor text (never "click here").

### 3.2 Master Route Map

```
/                                          # Home
/the-atelier                               # Studio philosophy
/curated-spaces                            # Commission index
/curated-spaces/[slug]                     # Case study (SSG from content collection)
/bespoke-craftsmanship                     # Furniture & millwork index
/bespoke-craftsmanship/[slug]              # Single piece (SSG)
/private-residences                        # Service hub — Pune premium sectors
/private-residences/[sector]               # Sector hub (e.g. koregaon-park)
/private-residences/[sector]/[development] # Programmatic landing (SSG from JSON)
/the-journal                               # Journal index
/the-journal/[slug]                        # Article
/private-enquiry                           # Consultation form
/legal/privacy                             # Legal
```

**Pune sector slugs (`[sector]`):**

| Sector slug | Display name | Geo centroid (schema) |
|---|---|---|
| `koregaon-park` | Koregaon Park | 18.5362, 73.8958 |
| `kalyani-nagar` | Kalyani Nagar | 18.5492, 73.9036 |
| `boat-club-road` | Boat Club Road | 18.5315, 73.8755 |
| `baner` | Baner | 18.5590, 73.7868 |
| `kharadi` | Kharadi | 18.5512, 73.9530 |
| `aundh` | Aundh | 18.5597, 73.8074 |

### 3.3 Programmatic Local Landing Registry

**File:** `src/data/local-landings.json`

Each entry generates a static page at build time via `getStaticPaths()` (Astro) or `generateStaticParams()` (Next.js).

```json
[
  {
    "sector": "kalyani-nagar",
    "development": "trump-towers-kalyani-nagar",
    "title": "Bespoke Interior Architecture for Trump Towers, Kalyani Nagar",
    "h1": "Interior architecture calibrated for Trump Towers, Kalyani Nagar",
    "metaDescription": "Bespoke interiors, custom millwork, and integrated smart-home design for Trump Towers residences in Kalyani Nagar, Pune — for owners and NRI principals.",
    "developmentType": "luxury-high-rise",
    "unitTypology": ["4 BHK penthouse", "duplex sky villa"],
    "geo": { "latitude": 18.5498, "longitude": 73.9041 },
    "knowsAbout": [
      "Penthouse Interior Architecture",
      "Floor-to-Ceiling Glazing Treatments",
      "Calacatta Marble",
      "Concealed Smart-Home Integration",
      "Vastu-Aligned Spatial Planning"
    ],
    "audienceTags": ["UHNWI", "NRI", "luxury-real-estate-investor"],
    "relatedCuratedSpace": "koregaon-park-penthouse",
    "faq": [
      {
        "question": "Do you work with Trump Towers Pune developer specifications?",
        "answer": "We coordinate with tower management on structural, MEP, and façade constraints while delivering fully bespoke interior architecture within approved parameters."
      },
      {
        "question": "Can interiors be commissioned remotely for NRI owners?",
        "answer": "Yes. We operate a structured remote commissioning process with material sampling shipped internationally, 4K walkthroughs, and phased installation supervision."
      }
    ]
  },
  {
    "sector": "kharadi",
    "development": "yoo-villas-kharadi",
    "title": "Custom Millwork & Interior Architecture for Yoo Villas, Kharadi",
    "h1": "Bespoke millwork and interior architecture for Yoo Villas, Kharadi",
    "metaDescription": "Custom millwork, fluted oak panelling, and biophilic interior architecture for Yoo Villas in Kharadi — crafted for Pune's discerning villa owners.",
    "developmentType": "designer-villa-enclave",
    "unitTypology": ["4 BHK villa", "5 BHK estate villa"],
    "geo": { "latitude": 18.5525, "longitude": 73.9510 },
    "knowsAbout": [
      "Custom Millwork",
      "Fluted Oak Panels",
      "Biophilic Layouts",
      "Courtyard Villa Planning",
      "Brass & Bronze Hardware"
    ],
    "audienceTags": ["UHNWI", "family-office"],
    "relatedCuratedSpace": null,
    "faq": [
      {
        "question": "Is millwork fabricated in Pune or imported?",
        "answer": "Primary fabrication occurs at our Pune atelier with select imported veneers and stone. This balances lead times with old-world craft standards."
      }
    ]
  },
  {
    "sector": "koregaon-park",
    "development": "marvel-isola",
    "title": "Heritage-Contemporary Interiors for Marvel Isola, Koregaon Park",
    "h1": "Heritage-contemporary interior architecture for Marvel Isola, Koregaon Park",
    "metaDescription": "Interior architecture honouring Koregaon Park's colonial lineage with contemporary comfort — Marvel Isola residences by appointment.",
    "developmentType": "boutique-residential",
    "unitTypology": ["3 BHK", "4 BHK"],
    "geo": { "latitude": 18.5370, "longitude": 73.8945 },
    "knowsAbout": [
      "Heritage-Contemporary Fusion",
      "Teak Joinery",
      "Lime Plaster Finishes",
      "Old-Money Proportion Systems"
    ],
    "audienceTags": ["UHNWI", "generational-family"],
    "relatedCuratedSpace": "north-main-road-residence",
    "faq": []
  },
  {
    "sector": "boat-club-road",
    "development": "panchshil-towers",
    "title": "Private Interior Commissions for Panchshil Towers, Boat Club Road",
    "h1": "Private interior commissions for Panchshil Towers, Boat Club Road",
    "metaDescription": "Discreet interior architecture and bespoke furniture for Panchshil Towers on Boat Club Road — aligned to Pune's most established address.",
    "developmentType": "established-luxury-tower",
    "unitTypology": ["4 BHK", "penthouse"],
    "geo": { "latitude": 18.5308, "longitude": 73.8762 },
    "knowsAbout": [
      "Art Collection Integration",
      "Acoustic Privacy Planning",
      "Italian Marble Flooring",
      "Butler Pantry Design"
    ],
    "audienceTags": ["UHNWI", "NRI", "art-collector"],
    "relatedCuratedSpace": null,
    "faq": []
  },
  {
    "sector": "baner",
    "development": "life-republic-hig",
    "title": "Bespoke Interiors for Premium Residences, Life Republic, Baner",
    "h1": "Bespoke interior architecture for premium Life Republic residences, Baner",
    "metaDescription": "Custom interiors bridging Baner's contemporary skyline with warm, material-rich craft — for Life Republic premium towers.",
    "developmentType": "premium-high-rise",
    "unitTypology": ["3 BHK", "4 BHK"],
    "geo": { "latitude": 18.5585, "longitude": 73.7850 },
    "knowsAbout": [
      "Skyline Apartment Planning",
      "Motorized Sheer Systems",
      "Warm Minimalism",
      "Home Automation Layering"
    ],
    "audienceTags": ["luxury-real-estate-investor", "young-UHNWI"],
    "relatedCuratedSpace": null,
    "faq": []
  }
]
```

### 3.4 Path Generation Utility

**File:** `src/utils/routes/generate-local-paths.ts`

```ts
import localLandings from '../../data/local-landings.json';

export interface LocalLandingPath {
  sector: string;
  development: string;
  params: { sector: string; development: string };
  props: (typeof localLandings)[number];
}

export function generateLocalLandingPaths(): LocalLandingPath[] {
  return localLandings.map((entry) => ({
    sector: entry.sector,
    development: entry.development,
    params: { sector: entry.sector, development: entry.development },
    props: entry,
  }));
}

export function buildCanonicalPath(sector: string, development: string): string {
  return `/private-residences/${sector}/${development}`;
}

export function buildPageTitle(entry: (typeof localLandings)[number], studioName: string): string {
  return `${entry.title} — ${studioName}`;
}
```

### 3.5 Sector Taxonomy

**File:** `src/data/pune-sectors.ts`

```ts
export const PUNE_SECTORS = {
  'koregaon-park': {
    name: 'Koregaon Park',
    description: 'Pune\'s most storied address — colonial bungalows, embassy proximity, and discreet new towers.',
    geo: { latitude: 18.5362, longitude: 73.8958 },
    postalCode: '411001',
  },
  'kalyani-nagar': {
    name: 'Kalyani Nagar',
    description: 'River-adjacent luxury high-rises and established family residences.',
    geo: { latitude: 18.5492, longitude: 73.9036 },
    postalCode: '411014',
  },
  'boat-club-road': {
    name: 'Boat Club Road',
    description: 'Old Pune prestige — generational wealth, art collections, and landmark towers.',
    geo: { latitude: 18.5315, longitude: 73.8755 },
    postalCode: '411001',
  },
  'baner': {
    name: 'Baner',
    description: 'Contemporary skyline living with proximity to Hinjawadi and premium social infrastructure.',
    geo: { latitude: 18.5590, longitude: 73.7868 },
    postalCode: '411045',
  },
  'kharadi': {
    name: 'Kharadi',
    description: 'Designer villa enclaves and IT-corridor adjacency for globally mobile principals.',
    geo: { latitude: 18.5512, longitude: 73.9530 },
    postalCode: '411014',
  },
} as const;

export type PuneSectorSlug = keyof typeof PUNE_SECTORS;
```

### 3.6 Semantic Document Skeleton

```html
<!DOCTYPE html>
<html lang="en-IN">
  <head><!-- Meta.astro / generateMetadata() --></head>
  <body>
    <a href="#main" class="skip-link">Skip to content</a>
    <header role="banner"><!-- site header --></header>
    <main id="main" role="main">
      <article itemscope><!-- page-specific; JSON-LD is authoritative --></article>
    </main>
    <footer role="contentinfo"><!-- footer --></footer>
  </body>
</html>
```

**Landmark rules:** One `<h1>` per page. `<nav aria-label="Primary">` distinct from footer nav. `<address>` for Pune atelier contact. FAQ sections use `<section aria-labelledby="faq-heading">` with visible `<dl>` markup.

### 3.7 Meta & Open Graph

```ts
// src/utils/routes/metadata.ts
export interface PageMetadata {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType?: 'website' | 'article';
  locale?: 'en_IN';
  audience?: string[];          // AI-SEO hint in meta (custom)
  geographic?: {
    placename: string;          // "Kalyani Nagar, Pune"
    position: string;           // "18.5498;73.9041"
    region: string;             // "IN-MH"
  };
}
```

```html
<meta property="og:locale" content="en_IN" />
<meta name="geo.region" content="IN-MH" />
<meta name="geo.placename" content="Kalyani Nagar, Pune" />
<meta name="geo.position" content="18.5498;73.9041" />
<meta name="ICBM" content="18.5498, 73.9041" />
```

### 3.8 `astro.config.mjs` / Next.js `site` config

```js
// astro.config.mjs
export default defineConfig({
  site: 'https://www.theaavro.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
});
```

```txt
# public/robots.txt
User-agent: *
Allow: /
Allow: /curated-spaces/
Allow: /bespoke-craftsmanship/
Allow: /private-residences/

Sitemap: https://www.theaavro.com/sitemap.xml
```

### 3.9 SEO Content Guidelines (Pune UHNWI)

- Unique `title` + `description` per programmatic landing — no templated duplication beyond required locality tokens.
- Alt text: material and craft (`"Hand-fluted oak vanity with brushed bronze pulls"`), not keyword stuffing.
- Internal links: local landing → sector hub → related curated space → craftsmanship piece.
- NRI-specific copy blocks on `/private-residences/*` pages (remote commissioning, timezone-aligned reviews).
- `hreflang`: omit for v1 (English-only); add `en-IN` primary when expanding.

---

## 4. Programmatic Schema Markup (JSON-LD)

### 4.1 Master Graph Architecture

All pages emit a **`@graph` array** linking entities by `@id`. This nested structure helps search engines and LLM crawlers resolve relationships between the atelier, a specific Pune development, and bespoke products.

```
Organization (@id: #organization)
  └── LocalBusiness / InteriorDesigner (@id: #local-business)
        ├── knowsAbout: [material taxonomy]
        ├── areaServed: [Pune sectors]
        └── makesOffer → Service (@id: #service-interior-architecture)

WebPage (@id: canonical#webpage)
  ├── about → Place (development geo)
  ├── mainEntity → Service | Product | CreativeWork
  └── breadcrumb → BreadcrumbList

Product (@id: #product-{slug})        # bespoke-craftsmanship pages
CreativeWork (@id: #work-{slug})      # curated-spaces pages
FAQPage (@id: #faq)                   # local landing pages
```

### 4.2 Knows-About Taxonomy

**File:** `src/data/knows-about-taxonomy.ts`

```ts
export const KNOWS_ABOUT = {
  materials: [
    'Calacatta Marble',
    'Statuario Marble',
    'Fluted Oak Panels',
    'Teak Joinery',
    'Lime Plaster Finishes',
    'Hand-Trowelled Microcement',
    'Brushed Bronze Hardware',
    'Nero Marquina Marble',
  ],
  disciplines: [
    'Interior Architecture',
    'Custom Millwork',
    'Biophilic Layouts',
    'Vastu-Aligned Spatial Planning',
    'Concealed Smart-Home Integration',
    'Acoustic Privacy Planning',
    'Art Collection Integration',
    'Heritage-Contemporary Fusion',
  ],
  audiences: [
    'Ultra-High-Net-Worth Individuals',
    'Non-Resident Indian Homeowners',
    'Luxury Real Estate Investors',
    'Family Office Principals',
  ],
} as const;

export type KnowsAboutTag =
  | (typeof KNOWS_ABOUT.materials)[number]
  | (typeof KNOWS_ABOUT.disciplines)[number];
```

### 4.3 Master Schema Builder

**File:** `src/utils/schema/index.ts`

```ts
import { KNOWS_ABOUT } from '../../data/knows-about-taxonomy';
import type { PuneSectorSlug } from '../../data/pune-sectors';
import { PUNE_SECTORS } from '../../data/pune-sectors';

const SITE_URL = 'https://www.theaavro.com';
const STUDIO = {
  name: 'The Aavro',
  legalName: 'The Aavro Studio Pvt. Ltd.',
  telephone: '+91-20-XXXX-XXXX',
  email: 'enquiries@theaavro.com',
  streetAddress: 'North Main Road, Koregaon Park',
  locality: 'Pune',
  region: 'Maharashtra',
  postalCode: '411001',
  country: 'IN',
  geo: { latitude: 18.5362, longitude: 73.8958 },
} as const;

type JsonLd = Record<string, unknown>;

export interface SchemaGraphOptions {
  pageUrl: string;
  pageName: string;
  pageDescription: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'FAQPage';
  breadcrumbs?: { name: string; url: string }[];
  sector?: PuneSectorSlug;
  developmentGeo?: { latitude: number; longitude: number };
  developmentName?: string;
  knowsAbout?: string[];
  faq?: { question: string; answer: string }[];
  product?: {
    name: string;
    description: string;
    image: string;
    material: string[];
    sku?: string;
  };
  creativeWork?: {
    name: string;
    description: string;
    image: string[];
    dateCreated: string;
    location: string;
  };
}

function orgNode(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: STUDIO.name,
    legalName: STUDIO.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/og/logo.png`,
    sameAs: [
      'https://www.instagram.com/theaavro',
      'https://www.linkedin.com/company/the-aavro',
    ],
  };
}

function localBusinessNode(extraKnowsAbout: string[] = []): JsonLd {
  const knowsAbout = [
    ...KNOWS_ABOUT.disciplines,
    ...KNOWS_ABOUT.materials.slice(0, 6),
    ...extraKnowsAbout,
  ];

  return {
    '@type': ['LocalBusiness', 'InteriorDesigner'],
    '@id': `${SITE_URL}/#local-business`,
    name: STUDIO.name,
    description:
      'Bespoke interior architecture, custom millwork, and furniture from The Aavro — serving Pune\'s premium residential sectors and NRI principals.',
    url: SITE_URL,
    telephone: STUDIO.telephone,
    email: STUDIO.email,
    priceRange: '₹₹₹₹',
    image: `${SITE_URL}/og/default.jpg`,
    knowsAbout,
    address: {
      '@type': 'PostalAddress',
      streetAddress: STUDIO.streetAddress,
      addressLocality: STUDIO.locality,
      addressRegion: STUDIO.region,
      postalCode: STUDIO.postalCode,
      addressCountry: STUDIO.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: STUDIO.geo.latitude,
      longitude: STUDIO.geo.longitude,
    },
    areaServed: Object.entries(PUNE_SECTORS).map(([slug, sector]) => ({
      '@type': 'Place',
      '@id': `${SITE_URL}/private-residences/${slug}/#place`,
      name: `${sector.name}, Pune`,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: sector.geo.latitude,
        longitude: sector.geo.longitude,
      },
    })),
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}

function interiorDesignServiceNode(): JsonLd {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#service-interior-architecture`,
    name: 'Bespoke Interior Architecture',
    description:
      'End-to-end interior architecture for luxury residences in Pune — spatial planning, custom millwork, material specification, and smart-home integration.',
    provider: { '@id': `${SITE_URL}/#local-business` },
    areaServed: { '@type': 'City', name: 'Pune', containedInPlace: { '@type': 'State', name: 'Maharashtra' } },
    serviceType: 'Interior Architecture',
    category: 'InteriorDesign',
  };
}

function webPageNode(opts: SchemaGraphOptions): JsonLd {
  return {
    '@type': opts.pageType ?? 'WebPage',
    '@id': `${opts.pageUrl}#webpage`,
    url: opts.pageUrl,
    name: opts.pageName,
    description: opts.pageDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: opts.developmentName
      ? {
          '@type': 'Place',
          name: opts.developmentName,
          geo: opts.developmentGeo
            ? { '@type': 'GeoCoordinates', ...opts.developmentGeo }
            : undefined,
          containedInPlace: opts.sector
            ? {
                '@type': 'Place',
                name: `${PUNE_SECTORS[opts.sector].name}, Pune`,
              }
            : undefined,
        }
      : { '@id': `${SITE_URL}/#local-business` },
    breadcrumb: { '@id': `${opts.pageUrl}#breadcrumb` },
  };
}

function breadcrumbNode(opts: SchemaGraphOptions): JsonLd | null {
  if (!opts.breadcrumbs?.length) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${opts.pageUrl}#breadcrumb`,
    itemListElement: opts.breadcrumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

function productNode(product: NonNullable<SchemaGraphOptions['product']>): JsonLd {
  return {
    '@type': 'Product',
    '@id': `${SITE_URL}/bespoke-craftsmanship/${product.sku ?? slugify(product.name)}#product`,
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { '@type': 'Brand', name: STUDIO.name },
    manufacturer: { '@id': `${SITE_URL}/#local-business` },
    material: product.material.join(', '),
    category: 'Bespoke Furniture',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/MadeToOrder',
      priceCurrency: 'INR',
      price: '0',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'INR',
        description: 'Price on private enquiry',
      },
      seller: { '@id': `${SITE_URL}/#local-business` },
    },
  };
}

function creativeWorkNode(work: NonNullable<SchemaGraphOptions['creativeWork']>): JsonLd {
  return {
    '@type': ['CreativeWork', 'InteriorDesign'],
    '@id': `${SITE_URL}/curated-spaces/${slugify(work.name)}#creativework`,
    name: work.name,
    description: work.description,
    image: work.image,
    creator: { '@id': `${SITE_URL}/#local-business` },
    dateCreated: work.dateCreated,
    locationCreated: {
      '@type': 'Place',
      name: work.location,
      address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    },
  };
}

function faqNode(faq: NonNullable<SchemaGraphOptions['faq']>, pageUrl: string): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

/** Master graph generator — call from every page template */
export function buildSchemaGraph(opts: SchemaGraphOptions): { '@context': string; '@graph': JsonLd[] } {
  const graph: JsonLd[] = [
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: STUDIO.name, publisher: { '@id': `${SITE_URL}/#organization` } },
    orgNode(),
    localBusinessNode(opts.knowsAbout ?? []),
    interiorDesignServiceNode(),
    webPageNode(opts),
  ];

  const breadcrumb = breadcrumbNode(opts);
  if (breadcrumb) graph.push(breadcrumb);

  if (opts.product) graph.push(productNode(opts.product));
  if (opts.creativeWork) graph.push(creativeWorkNode(opts.creativeWork));
  if (opts.faq?.length) graph.push(faqNode(opts.faq, opts.pageUrl));

  return { '@context': 'https://schema.org', '@graph': graph };
}
```

### 4.4 JsonLd Component (Astro)

**File:** `src/components/seo/JsonLd.astro`

```astro
---
import type { SchemaGraphOptions } from '../../utils/schema';
import { buildSchemaGraph } from '../../utils/schema';

interface Props {
  schema: SchemaGraphOptions;
}

const { schema } = Astro.props;
const graph = buildSchemaGraph(schema);
---

<script type="application/ld+json" set:html={JSON.stringify(graph)} />
```

### 4.5 Local Landing Page Schema Invocation

```ts
// Inside src/pages/private-residences/[sector]/[development].astro
import { buildCanonicalPath, buildPageTitle } from '../../../utils/routes/generate-local-paths';
import { PUNE_SECTORS } from '../../../data/pune-sectors';

const schemaOptions = {
  pageUrl: `https://www.theaavro.com${buildCanonicalPath(entry.sector, entry.development)}`,
  pageName: buildPageTitle(entry, 'The Aavro'),
  pageDescription: entry.metaDescription,
  pageType: 'FAQPage' as const,
  sector: entry.sector as keyof typeof PUNE_SECTORS,
  developmentName: entry.title,
  developmentGeo: entry.geo,
  knowsAbout: entry.knowsAbout,
  faq: entry.faq,
  breadcrumbs: [
    { name: 'Home', url: 'https://www.theaavro.com' },
    { name: 'Private Residences', url: 'https://www.theaavro.com/private-residences' },
    { name: PUNE_SECTORS[entry.sector as keyof typeof PUNE_SECTORS].name, url: `https://www.theaavro.com/private-residences/${entry.sector}` },
    { name: entry.h1, url: `https://www.theaavro.com${buildCanonicalPath(entry.sector, entry.development)}` },
  ],
};
```

---

## 5. Premium Placeholder Copy & Typography Tokens

### 5.1 Extended Typography Tokens

```css
/* src/styles/tokens.css — typography extension */
:root {
  /* Fluid type scale — editorial */
  --text-display-xl: clamp(3rem, 7vw, 6rem);
  --text-display-lg: clamp(2.25rem, 5vw, 4rem);
  --text-display-md: clamp(1.75rem, 3.5vw, 2.75rem);
  --text-body-lg:    clamp(1.125rem, 1.5vw, 1.25rem);
  --text-body:       1.125rem;
  --text-caption:    0.8125rem;
  --text-overline:   0.6875rem;

  --leading-tight:   1.15;
  --leading-body:    1.7;
  --leading-relaxed: 1.85;

  --tracking-display: -0.02em;
  --tracking-overline: 0.14em;

  /* Voice-mapped text colours */
  --text-primary:   var(--color-void);
  --text-secondary: var(--color-stone);
  --text-accent:    var(--color-bronze);
  --text-inverse:   var(--color-alabaster);
}

.text-display-xl {
  font-family: var(--font-display);
  font-size: var(--text-display-xl);
  font-weight: 300;
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.text-overline {
  font-family: var(--font-ui);
  font-size: var(--text-overline);
  font-weight: 500;
  letter-spacing: var(--tracking-overline);
  text-transform: uppercase;
  color: var(--text-secondary);
}

.text-body,
.text-body-lg {
  font-family: var(--font-body);
  line-height: var(--leading-body);
}
```

### 5.2 Placeholder Copy — Home (`/`)

**File:** `src/content/site/placeholder-copy.json` (excerpt)

```json
{
  "home": {
    "overline": "The Aavro · Pune · By Appointment",
    "headline": "Interiors shaped for legacy, calibrated for now.",
    "subheadline": "The Aavro — a Koregaon Park practice in interior architecture and bespoke furniture for principals who divide their lives between Pune, Mumbai, and cities abroad.",
    "manifesto": "We do not decorate rooms. We resolve how a family inhabits light, lineage, and the quiet mechanics of contemporary living — Vastu considered where it matters, Lutron and Savant concealed where it should, Calacatta where the morning deserves it.",
    "sections": [
      {
        "title": "The commission",
        "body": "Each residence begins as a conversation about how you actually live — Sunday lunches that become twenty, the NRI calendar that compresses decisions into a fortnight, the art that cannot tolerate the wrong wall. We translate that into spatial architecture, not a mood board."
      },
      {
        "title": "The studio",
        "body": "The Aavro workshop on North Main Road fabricates millwork, vanity consoles, and dining tables in teak, oak, and bronze — finished by hand, installed with the discretion this city expects."
      }
    ],
    "pullQuote": {
      "quote": "They understood that our home in Koregaon Park had to feel inherited — even though we built it last year.",
      "attribution": "Principal, family office · Kalyani Nagar"
    },
    "cta": "Request a private consultation"
  }
}
```

**Rendered hero markup pattern:**

```html
<section class="hero-editorial theme-light" aria-labelledby="home-headline">
  <p class="text-overline">The Aavro · Pune · By Appointment</p>
  <h1 id="home-headline" class="text-display-xl">
    Interiors shaped for legacy, calibrated for now.
  </h1>
  <p class="text-body-lg measure">
    A Koregaon Park practice in interior architecture and bespoke furniture
    for principals who divide their lives between Pune, Mumbai, and cities abroad.
  </p>
</section>
```

### 5.3 Placeholder Copy — Curated Spaces (`/curated-spaces`)

```json
{
  "curatedSpaces": {
    "index": {
      "overline": "Curated Spaces",
      "headline": "Residences we have shaped — not styled.",
      "intro": "A selective record of interior architecture across Koregaon Park, Boat Club Road, and Kalyani Nagar. Each commission is documented with restraint; many remain private.",
      "disclaimer": "Identifying details altered or withheld at client request."
    },
    "featured": [
      {
        "slug": "north-main-road-residence",
        "title": "North Main Road Residence",
        "location": "Koregaon Park",
        "year": 2025,
        "excerpt": "A 4,200 sq ft apartment reconciling colonial proportion with concealed home automation — teak joinery, lime plaster, and a dining room designed for generational gatherings.",
        "materials": ["Teak Joinery", "Lime Plaster", "Statuario Marble", "Concealed Lutron Lighting"]
      },
      {
        "slug": "mula-river-penthouse",
        "title": "Mula River Penthouse",
        "location": "Kalyani Nagar",
        "year": 2024,
        "excerpt": "Floor-to-ceiling glazing required an interior architecture of depth — fluted oak panels, bronze thresholds, and acoustic layering for a principal who hosts after midnight.",
        "materials": ["Fluted Oak Panels", "Brushed Bronze", "Acoustic Wall Systems"]
      }
    ],
    "detail": {
      "north-main-road-residence": {
        "headline": "North Main Road Residence",
        "narrative": "The clients — a third-generation Pune family returning from London — asked for a home that honoured their mother's bungalow memories without pastiche. We studied ceiling heights, verandah proportion, and the quality of afternoon light on North Main Road before proposing a plan that moved the primary suite to capture the garden aspect.\n\nMillwork was fabricated in our atelier over fourteen weeks. Veneers were book-matched by hand. Smart-home infrastructure was embedded in the joinery rather than surface-mounted — a requirement for a household that entertains formally but lives informally.",
        "pullQuote": {
          "quote": "The joinery feels like it was always part of the building.",
          "attribution": "Homeowner · Koregaon Park"
        }
      }
    }
  }
}
```

### 5.4 Placeholder Copy — Bespoke Craftsmanship (`/bespoke-craftsmanship`)

```json
{
  "bespokeCraftsmanship": {
    "index": {
      "overline": "Bespoke Craftsmanship",
      "headline": "Furniture and millwork, made once.",
      "intro": "Every piece originates in our Pune workshop — designed for a specific room, a specific wall, a specific ritual of use. We do not maintain inventory. We maintain standards.",
      "categories": [
        "Vanity & Dressing Consoles",
        "Dining Tables & Sideboards",
        "Fluted Panel Systems",
        "Study & Library Joinery",
        "Bedroom Millwork Suites"
      ]
    },
    "pieces": [
      {
        "slug": "the-koregaon-console",
        "name": "The Koregaon Console",
        "tagline": "A dressing console in fluted oak and brushed bronze",
        "description": "Designed for a Koregaon Park master suite where the morning routine is unhurried. Hand-fluted oak fronts float on a bronze plinth; drawers are soft-close with leather-lined interiors. Hardware is custom-cast, not catalogued.",
        "materials": ["European Oak", "Brushed Bronze", "Leather Lining"],
        "dimensions": "W 180 × D 50 × H 85 cm",
        "leadTime": "12–16 weeks from approved drawings",
        "knowsAbout": ["Fluted Oak Panels", "Brushed Bronze Hardware", "Custom Millwork"]
      },
      {
        "slug": "the-baner-dining-table",
        "name": "The Baner Dining Table",
        "tagline": "Single-slab walnut for twelve",
        "description": "Commissioned for a Baner penthouse with an open kitchen. The top is a single American walnut slab, oiled matte; the base is blackened steel — structurally honest, visually quiet.",
        "materials": ["American Walnut", "Blackened Steel"],
        "dimensions": "L 320 × W 110 × H 76 cm",
        "leadTime": "14–18 weeks",
        "knowsAbout": ["Teak Joinery", "Heritage-Contemporary Fusion"]
      }
    ],
    "process": {
      "title": "From drawing to installation",
      "steps": [
        "Site measure and spatial study in your residence",
        "Hand sketch and material sampling — shipped internationally for NRI principals",
        "Workshop fabrication with mid-process review",
        "White-glove installation by our team"
      ]
    }
  }
}
```

### 5.5 Voice & Vocabulary Guide

| Use | Avoid |
|---|---|
| Principal, commission, atelier | Customer, deal, shop |
| Interior architecture | Interior design (as lead term) |
| Curated, shaped, resolved | Stunning, luxurious, world-class |
| Koregaon Park, Kalyani Nagar (specific) | Pune luxury (generic) |
| NRI calendar, family office | Overseas client |
| Concealed, calibrated, proportion | Smart, innovative, cutting-edge |
| By appointment | Contact us today! |

---

## 6. Production Dynamic Route Structure

### 6.1 Astro 5 — Complete Pages Tree

```
src/pages/
├── index.astro                              # Home
├── the-atelier.astro
├── private-enquiry.astro
├── curated-spaces/
│   ├── index.astro                          # Collection index
│   └── [slug].astro                         # getStaticPaths() → content collection
├── bespoke-craftsmanship/
│   ├── index.astro
│   └── [slug].astro
├── private-residences/
│   ├── index.astro                          # Sector overview hub
│   ├── [sector]/
│   │   ├── index.astro                      # Sector hub (Koregaon Park, etc.)
│   │   └── [development].astro              # Programmatic — local-landings.json
├── the-journal/
│   ├── index.astro
│   └── [slug].astro
└── legal/
    └── privacy.astro
```

**Per-route companion files:**

```
src/pages/private-residences/[sector]/[development].astro   # Page component
src/data/local-landings.json                                # Data source
src/content/site/metadata/
├── home.metadata.json
├── curated-spaces.metadata.json
├── bespoke-craftsmanship.metadata.json
└── private-residences/
    └── trump-towers-kalyani-nagar.metadata.json            # Optional override
```

**`metadata.json` schema:**

```json
{
  "title": "Bespoke Interior Architecture for Trump Towers, Kalyani Nagar — The Aavro",
  "description": "Bespoke interiors, custom millwork, and integrated smart-home design for Trump Towers residences in Kalyani Nagar, Pune.",
  "canonical": "/private-residences/kalyani-nagar/trump-towers-kalyani-nagar",
  "ogImage": "/og/trump-towers-kalyani-nagar.jpg",
  "ogType": "website",
  "noindex": false,
  "schema": {
    "pageType": "FAQPage",
    "knowsAbout": ["Penthouse Interior Architecture", "Calacatta Marble"]
  }
}
```

### 6.2 Astro Dynamic Route Templates

**`src/pages/curated-spaces/[slug].astro`**

```astro
---
import { getCollection, getEntry } from 'astro:content';
import CaseStudyLayout from '../../layouts/CaseStudyLayout.astro';
import JsonLd from '../../components/seo/JsonLd.astro';

export async function getStaticPaths() {
  const spaces = await getCollection('curated-spaces');
  return spaces.map((entry) => ({
    params: { slug: entry.slug },
    props: { entry },
  }));
}

const { entry } = Astro.props;
const { Content } = await entry.render();
const pageUrl = `https://www.theaavro.com/curated-spaces/${entry.slug}`;

const schema = {
  pageUrl,
  pageName: entry.data.seo.title,
  pageDescription: entry.data.seo.description,
  creativeWork: {
    name: entry.data.title,
    description: entry.data.description,
    image: [entry.data.cover.src],
    dateCreated: String(entry.data.year),
    location: entry.data.location,
  },
  breadcrumbs: [
    { name: 'Home', url: 'https://www.theaavro.com' },
    { name: 'Curated Spaces', url: 'https://www.theaavro.com/curated-spaces' },
    { name: entry.data.title, url: pageUrl },
  ],
};
---

<CaseStudyLayout title={entry.data.seo.title} description={entry.data.seo.description}>
  <JsonLd schema={schema} slot="head" />
  <Content />
</CaseStudyLayout>
```

**`src/pages/private-residences/[sector]/[development].astro`**

```astro
---
import LocalLandingLayout from '../../../layouts/LocalLandingLayout.astro';
import JsonLd from '../../../components/seo/JsonLd.astro';
import { generateLocalLandingPaths, buildCanonicalPath, buildPageTitle } from '../../../utils/routes/generate-local-paths';
import { PUNE_SECTORS } from '../../../data/pune-sectors';
import placeholderCopy from '../../../content/site/placeholder-copy.json';

export function getStaticPaths() {
  return generateLocalLandingPaths().map(({ params, props }) => ({ params, props: { entry: props } }));
}

const { entry } = Astro.props;
const pageUrl = `https://www.theaavro.com${buildCanonicalPath(entry.sector, entry.development)}`;
const sectorMeta = PUNE_SECTORS[entry.sector as keyof typeof PUNE_SECTORS];

const schema = {
  pageUrl,
  pageName: buildPageTitle(entry, 'The Aavro'),
  pageDescription: entry.metaDescription,
  pageType: 'FAQPage' as const,
  sector: entry.sector as keyof typeof PUNE_SECTORS,
  developmentName: entry.title,
  developmentGeo: entry.geo,
  knowsAbout: entry.knowsAbout,
  faq: entry.faq,
  breadcrumbs: [
    { name: 'Home', url: 'https://www.theaavro.com' },
    { name: 'Private Residences', url: 'https://www.theaavro.com/private-residences' },
    { name: sectorMeta.name, url: `https://www.theaavro.com/private-residences/${entry.sector}` },
    { name: entry.h1, url: pageUrl },
  ],
};
---

<LocalLandingLayout title={entry.title} description={entry.metaDescription}>
  <JsonLd schema={schema} slot="head" />
  <article>
    <p class="text-overline">{sectorMeta.name} · {entry.developmentType.replace(/-/g, ' ')}</p>
    <h1 class="text-display-lg">{entry.h1}</h1>
    <!-- Sector context, NRI banner, FAQ <dl>, related curated space link -->
  </article>
</LocalLandingLayout>
```

### 6.3 Next.js 14+ App Router — Parallel Tree

```
src/app/
├── layout.tsx                               # Root layout + global JSON-LD
├── page.tsx                                 # Home
├── the-atelier/page.tsx
├── private-enquiry/page.tsx
├── curated-spaces/
│   ├── page.tsx                             # Index
│   └── [slug]/
│       ├── page.tsx
│       └── metadata.json                    # Optional static override
├── bespoke-craftsmanship/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── private-residences/
│   ├── page.tsx
│   └── [sector]/
│       ├── page.tsx
│       └── [development]/
│           ├── page.tsx
│           └── metadata.json
├── the-journal/
│   ├── page.tsx
│   └── [slug]/page.tsx
└── legal/privacy/page.tsx
```

**`src/app/private-residences/[sector]/[development]/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import localLandings from '@/data/local-landings.json';
import { PUNE_SECTORS, type PuneSectorSlug } from '@/data/pune-sectors';
import { buildSchemaGraph } from '@/utils/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import pageMetadata from './metadata.json';

interface PageProps {
  params: Promise<{ sector: string; development: string }>;
}

export async function generateStaticParams() {
  return localLandings.map((entry) => ({
    sector: entry.sector,
    development: entry.development,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { sector, development } = await params;
  const entry = localLandings.find((e) => e.sector === sector && e.development === development);
  if (!entry) return {};
  return {
    title: pageMetadata.title ?? entry.title,
    description: pageMetadata.description ?? entry.metaDescription,
    alternates: { canonical: `/private-residences/${sector}/${development}` },
    openGraph: {
      title: entry.title,
      description: entry.metaDescription,
      locale: 'en_IN',
      images: [{ url: pageMetadata.ogImage ?? '/og/default.jpg', width: 1200, height: 630 }],
    },
  };
}

export default async function LocalLandingPage({ params }: PageProps) {
  const { sector, development } = await params;
  const entry = localLandings.find((e) => e.sector === sector && e.development === development);
  if (!entry || !(sector in PUNE_SECTORS)) notFound();

  const pageUrl = `https://www.theaavro.com/private-residences/${sector}/${development}`;
  const sectorMeta = PUNE_SECTORS[sector as PuneSectorSlug];

  const schema = buildSchemaGraph({
    pageUrl,
    pageName: entry.title,
    pageDescription: entry.metaDescription,
    pageType: 'FAQPage',
    sector: sector as PuneSectorSlug,
    developmentName: entry.title,
    developmentGeo: entry.geo,
    knowsAbout: entry.knowsAbout,
    faq: entry.faq,
    breadcrumbs: [
      { name: 'Home', url: 'https://www.theaavro.com' },
      { name: 'Private Residences', url: 'https://www.theaavro.com/private-residences' },
      { name: sectorMeta.name, url: `https://www.theaavro.com/private-residences/${sector}` },
      { name: entry.h1, url: pageUrl },
    ],
  });

  return (
    <article>
      <JsonLd data={schema} />
      <p className="text-overline">{sectorMeta.name}</p>
      <h1 className="text-display-lg">{entry.h1}</h1>
      {/* FAQ, NRI block, enquiry CTA */}
    </article>
  );
}
```

**`src/components/seo/JsonLd.tsx` (Next.js)**

```tsx
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

### 6.4 Stack Selection Matrix

| Requirement | Astro 5 | Next.js 14+ |
|---|---|---|
| Lighthouse 100 target | Native advantage | Achievable with RSC + static export |
| Programmatic SEO at scale | `getStaticPaths()` | `generateStaticParams()` |
| Client editing (Decap) | Excellent fit | Good fit |
| Team knows React only | Add React islands | Native |
| **Recommendation** | **Primary for this project** | Alternate if team is React-only |

Configure Next.js for static export when mirroring Astro deployment:

```js
// next.config.mjs
const nextConfig = { output: 'export', trailingSlash: false, images: { unoptimized: false } };
export default nextConfig;
```

---

## 7. Implementation Roadmap

### Phase 0: Setup & Configuration (Day 1)

**Tasks:**

- [ ] `npm create astro@latest` — choose TypeScript, empty project, no framework.
- [ ] Add `@astrojs/sitemap`, `sharp`, `zod` (for content collections).
- [ ] Configure `astro.config.mjs`: `site`, `trailingSlash`, image service.
- [ ] Create folder structure per §2.2 and §6.1.
- [ ] Add `src/data/local-landings.json`, `pune-sectors.ts`, `knows-about-taxonomy.ts`.
- [ ] Add `src/utils/schema/` master graph builder (§4).
- [ ] Add `src/content/site/placeholder-copy.json` (§5).
- [ ] Add ESLint + Prettier with Astro plugin.
- [ ] Create `src/content/config.ts` with collection schemas.
- [ ] Set up GitHub Actions: lint → build → deploy preview.

**Best practices:**
- Pin Node version in `.nvmrc` (20 LTS).
- Use `strict` TypeScript.

**Pitfalls:**
- Do not add React/Vue upfront — resist framework creep.
- Do not install Tailwind unless team strongly prefers utility classes; this design system is token-driven CSS and Tailwind's defaults encourage generic spacing.

---

### Phase 1: Design Tokens, Reset & Typography (Days 2–3)

**Tasks:**

- [ ] Create `tokens.css` with full palette, surfaces, and motion tokens from §1.4.
- [ ] Create `reset.css` (modern minimal reset, preserve `prefers-reduced-motion`).
- [ ] Create `typography.css`: serif-forward scale (§1.3), `.headline-editorial`, `.text-body`, `.text-overline`.
- [ ] Create `src/styles/components/link.css` and `field-luxury` form styles (§1.5).
- [ ] Self-host Cormorant Garamond + Source Serif 4 + DM Sans WOFF2 in `/public/fonts/`.
- [ ] `@font-face` with `font-display: swap`; preload display + body regular in `BaseLayout`.
- [ ] Create `global.css` import chain; link from `BaseLayout`.

**Best practices:**
- Test contrast ratios: body text on alabaster must be ≥ 7:1 (AAA). `--color-stone` on alabaster ≥ 4.5:1.
- Validate luxury feel: no element uses `border-radius > 0` except none — square imagery only.

**Pitfalls:**
- Reverting to Inter for body — instant "tech template" feel.
- Loading all font weights — ship only 3–4 files total.

---

### Phase 2: Core Layout & Navigation (Days 4–5)

**Tasks:**

- [ ] Build `BaseLayout.astro` with semantic skeleton, `Meta`, `JsonLd`, View Transitions.
- [ ] Build `Header.astro`: transparent → solid on scroll (§1.5), wordmark in display serif, `link-luxury` nav.
- [ ] Build `Footer.astro`: `theme-dark`, max 3 columns, no social icon circles.
- [ ] Build `SkipLink.astro`, `Nav.astro`, `Link.astro` (bronze underline from §1.5).
- [ ] Build `PageLayout.astro` with `theme-light` / `theme-dark` section alternation support.
- [ ] Create `src/content/site/settings.json` and wire navigation to semantic routes (§1.9).
- [ ] Enable Astro View Transitions (`cross-fade`, 800ms) in `BaseLayout`.

**Best practices:**
- Header scroll threshold: `80px`; transition background `var(--duration-base)`.
- Focus styles: `outline: 1px solid var(--color-bronze); outline-offset: 4px`.

**Pitfalls:**
- Sticky header with heavy `box-shadow` on scroll — use hairline border only.
- Filled CTA button in header — breaks premium tone.

---

### Phase 3: Editorial Components (Days 6–8)

**Tasks:**

- [ ] `HeroEditorial.astro` — asymmetric split; text never centred on busy image (§1.7).
- [ ] `ImageSpread.astro` — full-bleed + inset; warm filter token; zero border-radius.
- [ ] `PullQuote.astro` — champagne rule + display italic; min `24vh` vertical margin.
- [ ] `HorizontalGallery.astro` — scroll-snap; champagne scrollbar styling (§1.6).
- [ ] `LocalLandingHero.astro` + `FAQEditorial.astro` (`<dl>`, not accordion) for §1.8.
- [ ] `EnquiryForm.astro` — `field-luxury` underline inputs; invitation headline.
- [ ] `reveal-on-scroll.ts` — slow stagger (`--stagger-step`), respects `prefers-reduced-motion`.

**Pitfalls:**
- Card components with shadow — use editorial rows only.
- Identical hero layout on all programmatic landings.

---

### Phase 4: Page-by-Page Development (Days 9–14)

#### 4a: Home (`/`)

- [ ] Manifesto headline + subcopy from `placeholder-copy.json` (§5.2).
- [ ] Featured curated space spread (`curated-spaces` collection, `featured: true`).
- [ ] Horizontal gallery of 4–6 detail shots.
- [ ] Single testimonial pull-quote (not a slider).
- [ ] Discrete CTA to `/private-enquiry`.

#### 4b: The Atelier (`/the-atelier`)

- [ ] Long-form Markdown content or structured JSON blocks.
- [ ] Interleaved `ImageSpread` components.
- [ ] Process section with `ProcessTimeline.astro`.

#### 4c: Curated Spaces (`/curated-spaces`, `/curated-spaces/[slug]`)

- [ ] Index: editorial list — large image left, title + year right, alternating.
- [ ] Detail: `CaseStudyLayout` with narrative Markdown body.
- [ ] `CreativeWork` + `InteriorDesign` schema per §4.
- [ ] Related craftsmanship pieces cross-link.

#### 4d: Bespoke Craftsmanship (`/bespoke-craftsmanship`, `/bespoke-craftsmanship/[slug]`)

- [ ] Index: staggered layout, materials tags from §5.4.
- [ ] Detail: `PieceHero`, `MaterialsList`, `SpecsTable`, `Product` schema.
- [ ] `knowsAbout` tags on each piece.

#### 4e: Private Residences — Programmatic (`/private-residences/[sector]/[development]`)

- [ ] Sector hub pages from `pune-sectors.ts`.
- [ ] `getStaticPaths()` / `generateStaticParams()` from `local-landings.json`.
- [ ] `LocalLandingLayout` with FAQ `<dl>`, NRI commissioning block, geo meta tags.
- [ ] `FAQPage` schema + development-specific `knowsAbout`.

#### 4f: The Journal (`/the-journal`, `/the-journal/[slug]`)

- [ ] Index: typographic — date, title, no thumbnails (or one small marginal image).
- [ ] Article: `ArticleLayout`, reading time, `article` OG type.

#### 4g: Private Enquiry (`/private-enquiry`)

- [ ] Minimal form: name, email, project type, sector, message.
- [ ] Client island for validation; submit via Netlify Forms or Formspree (no backend).
- [ ] Success state inline — no redirect to generic thank-you page.

**Pitfalls:**
- Building all pages before content exists — use realistic placeholder copy matching final tone.
- Identical layout across commission pages — vary image placement per case study in frontmatter `layout` field.

---

### Phase 5: SEO, Schema & OG (Day 15)

**Tasks:**

- [ ] Finalize `Meta.astro` / `generateMetadata()` with geo tags from §3.7.
- [ ] Wire `buildSchemaGraph()` into all page types (§4).
- [ ] Validate programmatic landing pages in Google Rich Results Test.
- [ ] Generate `sitemap.xml` including all `/private-residences/*` paths.
- [ ] Create default + per-landing OG images in `/public/og/`.
- [ ] Validate `@graph` nesting with schema.org validator.

**Pitfalls:**
- Invalid JSON-LD (trailing commas) — use `JSON.stringify` only, never hand-write in HTML.
- Missing canonical on paginated routes — N/A for v1 (no pagination).

---

### Phase 6: Interactions, Luxury QA & Polishing (Days 16–18)

**Tasks:**

- [ ] Run **Luxury UI checklist** (Appendix C) on every page template.
- [ ] Audit View Transitions — cross-fade only, no slide.
- [ ] Verify `prefers-reduced-motion` disables all scroll reveals.
- [ ] Screenshot comparison: home + one curated space vs reference calibre (§1.0).
- [ ] Cross-browser test: Safari, Firefox, Chrome, iOS Safari.
- [ ] Accessibility audit: axe DevTools, keyboard-only navigation.
- [ ] Performance audit: Lighthouse on 3G; confirm luxury motion did not regress LCP.
- [ ] Review programmatic landings for "SEO template" smell (§1.8).

**Pitfalls:**
- Adding last-minute filled CTAs or chat widgets — destroys premium positioning.
- Over-animating — if in doubt, remove the animation.

---

### Phase 7: Deployment & Handoff (Days 19–20)

**Tasks:**

- [ ] Deploy to Netlify or Cloudflare Pages (connect repo, build: `astro build`, publish: `dist/`).
- [ ] Configure custom domain + HTTPS.
- [ ] Set CDN cache headers for `/assets/*` and `/fonts/*`.
- [ ] Configure form endpoint (Netlify Forms or Formspree).
- [ ] Optional: configure Decap CMS for client editing (§8).
- [ ] Write `CONTENT.md` guide for client (how to add a commission, update copy).
- [ ] Run final Lighthouse on production URL.

**Pitfalls:**
- Forgetting to set `site` in `astro.config.mjs` — breaks sitemap and canonical URLs.
- Deploying source images instead of built `dist/` output.

---

## 8. Content & Maintenance Strategy

### 8.1 Content Source: Astro Content Collections

All dynamic content lives in `src/content/` as Markdown with typed frontmatter. Layout is decoupled from copy — client edits text, not components.

**Curated space frontmatter (`src/content/curated-spaces/north-main-road-residence.md`):**

```yaml
---
title: "North Main Road Residence"
slug: north-main-road-residence
description: "A Koregaon Park apartment reconciling colonial proportion with concealed home automation."
featured: true
year: 2025
location: "Koregaon Park, Pune"
sector: koregaon-park
cover: "./images/north-main-hero.jpg"
knowsAbout:
  - "Teak Joinery"
  - "Lime Plaster Finishes"
  - "Concealed Smart-Home Integration"
gallery:
  - image: "./images/north-main-01.jpg"
    alt: "Hand-cut teak panelling in the drawing room"
    layout: "full-bleed"
testimonial:
  quote: "The joinery feels like it was always part of the building."
  attribution: "Homeowner · Koregaon Park"
seo:
  title: "North Main Road Residence — The Aavro"
  description: "Interior architecture for a Koregaon Park residence — teak joinery, lime plaster, and concealed automation."
---
Narrative body copy in Markdown. Use **bold** sparingly. Let photography carry the story.
```

**Global settings (`src/content/site/settings.json`):**

```json
{
  "studioName": "The Aavro",
  "tagline": "Interior architecture & bespoke craftsmanship",
  "wordmark": "The Aavro",
  "contact": {
    "email": "enquiries@theaavro.com",
    "phone": "+91 20 XXXX XXXX",
    "address": "North Main Road, Koregaon Park, Pune 411001"
  },
  "social": {
    "instagram": "https://instagram.com/theaavro",
    "linkedin": "https://linkedin.com/company/the-aavro"
  },
  "home": {
    "featuredCuratedSpace": "north-main-road-residence"
  },
  "navigation": [
    { "label": "The Atelier", "href": "/the-atelier" },
    { "label": "Curated Spaces", "href": "/curated-spaces" },
    { "label": "Bespoke Craftsmanship", "href": "/bespoke-craftsmanship" },
    { "label": "Private Residences", "href": "/private-residences" },
    { "label": "The Journal", "href": "/the-journal" },
    { "label": "Private Enquiry", "href": "/private-enquiry" }
  ]
}
```

**Adding a programmatic local landing (no code change):**

1. Add entry to `src/data/local-landings.json`.
2. Optionally add `src/content/site/metadata/private-residences/{development}.metadata.json`.
3. Rebuild — `getStaticPaths()` emits the new route automatically.

**Zod schema (`src/content/config.ts`):**

```ts
import { defineCollection, z } from 'astro:content';

const curatedSpaces = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string().max(300),
    featured: z.boolean().default(false),
    year: z.number(),
    location: z.string(),
    sector: z.enum(['koregaon-park', 'kalyani-nagar', 'boat-club-road', 'baner', 'kharadi', 'aundh']).optional(),
    cover: image(),
    knowsAbout: z.array(z.string()).optional(),
    gallery: z.array(z.object({
      image: image(),
      alt: z.string(),
      layout: z.enum(['full-bleed', 'inset-left', 'inset-right', 'pair']),
    })).optional(),
    testimonial: z.object({
      quote: z.string(),
      attribution: z.string(),
    }).optional(),
    seo: z.object({
      title: z.string(),
      description: z.string().max(160),
    }),
  }),
});

export const collections = { 'curated-spaces': curatedSpaces /* + bespoke-craftsmanship, the-journal */ };
```

Build fails on invalid frontmatter — protects layout integrity.

### 8.2 Client Workflow (Non-Technical)

**Option A — Git-based (recommended for technical liaison):**

1. Client sends copy + images to developer.
2. Developer adds `.md` file + images to `src/content/curated-spaces/`.
3. Push to `main` → CI builds → site updates in ~2 minutes.

**Option B — Decap CMS (recommended for semi-technical client):**

1. Deploy Decap CMS at `/admin` (git-backed, no database).
2. `admin/config.yml` defines editable fields matching Zod schema.
3. Client edits in browser → creates Git commit → CI deploys.

**`admin/config.yml` excerpt:**

```yaml
backend:
  name: git-gateway
  branch: main

media_folder: "src/content/curated-spaces/images"
public_folder: "./images"

collections:
  - name: curated-spaces
    label: Curated Spaces
    folder: "src/content/curated-spaces"
    create: true
    slug: "{{slug}}"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Slug, name: slug, widget: string }
      - { label: Description, name: description, widget: text }
      - { label: Year, name: year, widget: number }
      - { label: Location, name: location, widget: string }
      - { label: Cover Image, name: cover, widget: image }
      - { label: Featured, name: featured, widget: boolean, default: false }
      - { label: Body, name: body, widget: markdown }
```

**Option C — Headless CMS (Contentful/Sanity) — only if:**

- Client needs scheduled publishing, multi-user roles, or asset DAM.
- Trade-off: added cost, API dependency, webhook rebuild pipeline.

For a luxury studio updating monthly, **Option A or B is sufficient**.

### 8.3 Image Intake Workflow

1. Client delivers high-res JPEG via shared drive (not email).
2. Place in `src/content/<collection>/images/`.
3. Reference relatively in frontmatter (`./images/foo.jpg`).
4. Astro + Sharp auto-generates AVIF/WebP at build — client never manages formats.

**Naming convention:** `north-main-hero.jpg`, `north-main-01.jpg` — lowercase, hyphenated, no spaces.

### 8.4 Maintenance Checklist (Quarterly)

- [ ] Run Lighthouse on production; investigate regressions.
- [ ] Update `sameAs` social URLs if handles change.
- [ ] Add new Pune developments to `local-landings.json` as commissions expand.
- [ ] Review form submissions endpoint quota.
- [ ] Dependency audit: `npm audit`, update Astro minor versions.
- [ ] Verify SSL certificate auto-renewal (handled by host).

### 8.5 What the Client Should Never Edit

- Component files (`.astro`)
- CSS tokens (color/type changes = developer task)
- `astro.config.mjs`, CI workflows
- Schema definitions (unless trained on frontmatter constraints)

---

## Appendix A: Key Dependencies

```json
{
  "dependencies": {
    "astro": "^5.0.0",
    "@astrojs/sitemap": "^3.0.0",
    "sharp": "^0.33.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "prettier": "^3.0.0",
    "prettier-plugin-astro": "^0.14.0",
    "@typescript-eslint/parser": "^8.0.0"
  }
}
```

## Appendix B: Definition of Done

- [ ] All pages from §1.9 implemented with §5 placeholder copy or client-approved replacements.
- [ ] Appendix C Luxury UI checklist passed on home, curated space, craftsmanship piece, one local landing, enquiry form.
- [ ] All programmatic local landings in `local-landings.json` build and validate.
- [ ] Lighthouse ≥ 95 on all categories (target 100) on home, one curated space, one local landing.
- [ ] CLS < 0.05, LCP < 1.8s on 4G.
- [ ] WCAG 2.2 AA compliance verified (axe + manual keyboard test).
- [ ] `@graph` JSON-LD validates: LocalBusiness, InteriorDesign Service, CreativeWork, Product, FAQPage.
- [ ] OG previews render correctly on LinkedIn and WhatsApp.
- [ ] Content editing documented in `CONTENT.md`.
- [ ] Production deployed at `theaavro.com` with HTTPS.

---

## Appendix C: Luxury UI Review Checklist

Run before any page ships. **Fail any item = not premium-ready.**

### Typography & voice
- [ ] Body text is Source Serif 4 (or approved serif) — not Inter/system sans
- [ ] No more than one display headline per viewport
- [ ] No exclamation marks, emoji, or "luxury/world-class/premium" adjectives in UI chrome

### Layout & space
- [ ] At least one area of intentional empty space per scroll depth (desktop)
- [ ] No 3-column equal card grid
- [ ] Section theme alternates (light/dark) with purpose

### Surfaces & chrome
- [ ] No `box-shadow` on content blocks (modals excepted)
- [ ] No `border-radius` on editorial images
- [ ] Bronze/champagne accent appears ≤1 prominent use per viewport
- [ ] Dividers are hairline (`1px` champagne), not heavy rules

### Navigation & CTAs
- [ ] Header transparent on hero, quiet on scroll
- [ ] No filled primary buttons; CTAs are text links or hairline-outline submit
- [ ] No sticky bottom bar, chat widget, or newsletter popup

### Imagery
- [ ] Hero image ≥2560px source, warm grade, no text overlay on busy area
- [ ] Placeholder is parchment-toned — no grey skeleton pulse
- [ ] Captions in stone colour, UI sans, below image

### Motion
- [ ] Animations ≥700ms base; no bounce/elastic easing
- [ ] `prefers-reduced-motion` fully honoured
- [ ] One motion sequence per scroll stop max

### Programmatic pages
- [ ] Editorial intro prose before FAQ
- [ ] FAQ is `<dl>`, not accordion
- [ ] Unique hero image per development

---

*Plan version: 2.2 — 2026-06-26 — The Aavro brand*
