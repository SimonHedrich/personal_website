/**
 * Projects collection: one Markdown/MDX file per project and language,
 * at src/content/projects/<lang>/<slug>.(md|mdx). The id is "<lang>/<slug>".
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      context: z.string(),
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

export const collections = { projects };
