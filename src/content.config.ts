/**
 * Projects collection: one Markdown/MDX file per project and language,
 * at src/content/projects/<lang>/<slug>.(md|mdx). The id is "<lang>/<slug>".
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { orgIds } from './data/orgs';
import { blogTags } from './data/blogTags';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** Organisations involved (none = a personal project); shown first, each opens a card. */
      orgs: z.array(z.enum(orgIds)).default([]),
      /** Kind of work when it says something, e.g. "Master's thesis", "research project". */
      type: z.string().optional(),
      period: z.string(),
      /** Sort key: end of the project as YYYY-MM. */
      end: z.string(),
      tags: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
      featured: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

/**
 * Blog collection: src/content/blog/<en|de>/<name>.mdx; the same file name links a post with
 * its translation (checked in src/blog.ts). English URL = file name, German URL = `urlSlug`.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Shown in full in the list and as the link-preview text. */
      summary: z.string().max(200, 'summary: at most 200 characters, so it fits the list without cutting'),
      /** Chosen date (not necessarily the exact one); shown as month and year, sorts the list. */
      published: z.coerce.date(),
      tags: z.array(z.string().refine((t) => t in blogTags, 'unknown tag – add it to src/data/blogTags.ts')).default([]),
      /** 3:2 image (checked in src/blog.ts): list row, top of the article, link preview. */
      cover: image(),
      coverAlt: z.string(),
      /** Reachable by its link, but in no list, not in the sitemap, noindex. */
      unlisted: z.boolean().default(false),
      /** Table of contents from the h2/h3 headings at the top. */
      toc: z.boolean().default(false),
      /** German files only: the URL slug (defaults to the file name). */
      urlSlug: z.string().optional(),
      /** German files only: fingerprint of the English source (`pnpm blog:hash <name>`). */
      sourceHash: z.string().optional(),
    }),
});

export const collections = { projects, blog };
