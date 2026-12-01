import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Both sections share the same fields. Zod validates every post's front
// matter at build time: if you forget a date or misspell a field, the build
// fails with a clear error instead of publishing a broken page.
const postSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  // Drafts are visible in `npm run dev` but never published.
  draft: z.boolean().default(false),
});

// Keep the file name (minus .md) as the id, so `open-letter.es.md`
// becomes `open-letter.es`. src/lib/posts.ts reads the language from it.
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '');

const articles = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/articles', generateId }),
  schema: postSchema,
});

const thoughts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/thoughts', generateId }),
  schema: postSchema,
});

export const collections = { articles, thoughts };
