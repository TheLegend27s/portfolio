import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    context: z.string(), // e.g. "MEC E 539 · Winter 2026"
    status: z.enum(['complete', 'in-progress']).default('complete'),
    summary: z.string(),
    result: z.string(), // the one-line headline result
    resultPlaceholder: z.boolean().default(false),
    hero: z.string(),
    heroAlt: z.string(),
    heroCaption: z.string().optional(),
    tools: z.array(z.string()),
    team: z.string().optional(),
    role: z.string(),
    date: z.string(),
    report: z.string().optional(),
    reportLabel: z.string().optional(),
    placeholders: z.boolean().default(false),
    specs: z
      .array(z.object({ label: z.string(), value: z.string(), placeholder: z.boolean().default(false) }))
      .default([]),
  }),
});

export const collections = { projects };
