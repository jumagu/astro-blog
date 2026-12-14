import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // `glob` loader fetches content from directories of Markdown, MDX, etc.
  // See: https://docs.astro.build/en/guides/content-collections/#the-glob-loader
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      author: z.string(),
      image: image(),
      tags: z.array(z.string()),
    }),
});

export const collections = { posts };
