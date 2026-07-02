# Voice & tone

The Aavro speaks in **quiet luxury** — assured, specific, and honest. Copy should read like a studio conversation, not a brochure or a spec sheet.

## Principles

- **Proportion before decoration.** Lead with how spaces are lived in, not finishes for their own sake.
- **Plain words.** Prefer *woodwork* over *joinery*. Use *millwork* only where it is already established in context.
- **No invented proof.** Do not add client counts, awards, years of experience, or testimonials that are not in the content files.
- **Honest sourcing.** When ready-made or outsourced materials are the right call, say so — the site already does this in the process note.
- **Geography.** Pune first; mention the region where relevant. The studio serves private homes and commercial spaces equally.

## Structure patterns

Most pages follow the same rhythm:

1. **Overline** — short context line (e.g. "Pune · Interior design & bespoke woodwork").
2. **Headline** — one clear idea, often a full sentence.
3. **Intro / body** — one or two paragraphs, measured length (`measure` class in layout).
4. **CTA** — primary action is always **Book a consultation** → `/private-enquiry`.

## Length guidance

| Field | Guideline |
|---|---|
| Headlines | One line; avoid stacking adjectives |
| Intro paragraphs | 1–3 sentences; ~40–80 words |
| Service / pillar bodies | 1–2 sentences each |
| SEO `description` | Max 160 characters (enforced at build) |
| Case study `description` | Max 300 characters |
| Piece `description` | Max 500 characters |

## Words to use

- *on-site*, *built in your space*, *proportion*, *light*, *material*, *studio*
- *private homes*, *commercial spaces*, *workplaces*, *hospitality*

## Words to avoid

- Superlatives without substance (*world-class*, *unparalleled*, *bespoke luxury experience*)
- Fake urgency (*limited slots remaining!*)
- Catalogue language (*shop*, *buy*, *add to cart*)
- Jargon without context (*synergy*, *solutions*, *elevate your lifestyle*)

## Testimonials

Case studies may include an optional `testimonial` in frontmatter. The home page pull quote uses the featured project's testimonial when present; otherwise it falls back to `home.pullQuote` in `placeholder-copy.json`. Only add quotes you can stand behind.
