/** Project queries shared by the pages. */
import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

/** All projects of a language, newest first. */
export async function projectsFor(lang: Lang) {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  return all.sort((a, b) => b.data.end.localeCompare(a.data.end));
}

/** Slug of a project entry ("en/master-thesis" → "master-thesis"). */
export const slugOf = (id: string) => id.split('/')[1];
