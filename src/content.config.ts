import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), summary: z.string(),
    kind: z.enum(['case study', 'experiment']), published: z.boolean().default(false),
    selectionOrder: z.number().int().nonnegative().optional(),
    technologies: z.array(z.string()).default([]),
    code: z.string().url().optional(), demo: z.string().url().optional(),
    image: z.object({src: z.string(), alt: z.string(), width: z.number(), height: z.number(), mobile: z.object({src: z.string(), width: z.number(), height: z.number()}).optional()}).optional(),
    related: z.array(z.string()).default([]),
  }),
});
export const collections = { work };
