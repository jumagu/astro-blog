import { defineCollection, reference } from 'astro:content';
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
      // author: z.string(),
      author: reference('authors'),
      image: image(),
      tags: z.array(z.string()),
      isDraft: z.boolean().default(false),
    }),
});

const authors = defineCollection({
  loader: glob({ base: './src/content/authors', pattern: '**/*.yml' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      avatar: image(),
      subtitle: z.string(),
      bio: z.string(),
      twitter: z.string(),
      linkedIn: z.url(),
      github: z.url(),
    }),
});

export const collections = { posts, authors };
