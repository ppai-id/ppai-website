import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const CATEGORIES = ['AI AT WORK', 'THE SYSTEM', 'TOOL CLARITY'];

const jurnal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jurnal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    category: z.enum(CATEGORIES).default('AI AT WORK'),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    author: z.string().default('Hanif'),
  }),
});

export const collections = { jurnal };
export { CATEGORIES };
