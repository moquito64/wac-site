import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // The day the post goes live. Leave it out on a branch; it must be set
    // before the post reaches master (see src/lib/posts.ts).
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts are never built.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
