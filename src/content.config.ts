import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workSchema = z.object({
  title: z.string(),
  summary: z.string(),
  year: z.string(),
  role: z.string(),
  stack: z.array(z.string()),
  status: z.string(),
  cover: z.string(),
  featured: z.boolean().default(true),
  order: z.number().default(99),
  links: z
    .array(z.object({ label: z.string(), url: z.string() }))
    .default([]),
  note: z.string().optional(),
  /** Слайд: надзаголовок, короткий слоган, чипы и подпись под скриншотом */
  kicker: z.string().optional(),
  tagline: z.string().optional(),
  chips: z.array(z.string()).default([]),
  caption: z.string().optional(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: workSchema,
});

const workEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work-en' }),
  schema: workSchema,
});

export const collections = { work, workEn };
