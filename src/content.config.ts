import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/business';

const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    category: z.enum(categoryIds),
    brand: z.string().optional(),
    description: z.string(),
    image: image(),
    imageAlt: z.string(),
    illustrative: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = { products };
