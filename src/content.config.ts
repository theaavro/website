import { defineCollection, z } from 'astro:content';

const sectorSlug = z.enum([
  'heritage-enclave',
  'river-adjacent',
  'established-prestige',
  'contemporary-skyline',
  'villa-enclaves',
  'premium-residential',
]);

const diagramKind = z.enum(['plan', 'elevation', 'section']);

const seoSchema = z.object({
  title: z.string(),
  description: z.string().max(160),
});

const curatedSpaces = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(300),
    featured: z.boolean().default(false),
    year: z.number(),
    location: z.string(),
    sector: sectorSlug.optional(),
    diagram: diagramKind.default('plan'),
    knowsAbout: z.array(z.string()).optional(),
    testimonial: z
      .object({
        quote: z.string(),
        attribution: z.string(),
      })
      .optional(),
    seo: seoSchema,
  }),
});

const bespokeCraftsmanship = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string().max(500),
    materials: z.array(z.string()),
    dimensions: z.string(),
    leadTime: z.string(),
    knowsAbout: z.array(z.string()).optional(),
    diagram: z.enum(['piece', 'section']).default('piece'),
    seo: seoSchema,
  }),
});

const theJournal = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(300),
    publishDate: z.coerce.date(),
    seo: seoSchema,
  }),
});

export const collections = {
  'curated-spaces': curatedSpaces,
  'bespoke-craftsmanship': bespokeCraftsmanship,
  'the-journal': theJournal,
};
