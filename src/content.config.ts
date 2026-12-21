import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  // src/content/guides/<lang>/<file>.mdx  ->  id "<lang>/<file>"
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: ({ image }) =>
    z.object({
      key: z.string(), // same value in every language: links the translations
      lang: z.enum(['de', 'fr', 'it']),
      theme: z.enum(['winter', 'hiking', 'camping', 'prep', 'destinations']),
      slug: z.string(),
      title: z.string(), // H1 on the page
      seoTitle: z.string().max(61).optional(), // full <title> for Google, brand included
      description: z.string().max(170),
      answer: z.string(), // QuickAnswer: 2-3 lines shown first
      products: z.array(z.string()).default([]),
      related: z.array(z.string()).default([]), // keys of related guides
      sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
      hero: image(),
      heroAlt: z.string(),
      heroCaption: z.string().optional(),
      published: z.coerce.date(),
      updated: z.coerce.date(),
      draft: z.boolean().default(false),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    key: z.enum(['about', 'affiliate', 'legal', 'contact']),
    lang: z.enum(['de', 'fr', 'it']),
    title: z.string(),
    description: z.string().max(170),
    updated: z.coerce.date(),
  }),
});

export const collections = { guides, pages };
