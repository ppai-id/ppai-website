import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const CATEGORIES = ['AI AT WORK', 'THE SYSTEM', 'TOOL CLARITY'];

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      category: z.enum(CATEGORIES).default('AI AT WORK'),
      tags: z.array(z.string()).default([]),
      heroImage: z.string().optional(),
      author: z.string().default('Hanif'),
      series: z.string().optional(),
      seriesPart: z.number().optional(),
    })
    .refine((d) => !d.series || typeof d.seriesPart === 'number', {
      message: 'seriesPart wajib kalau series diisi',
    }),
});

export const collections = { blog };
export { CATEGORIES };
