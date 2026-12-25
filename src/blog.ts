/**
 * Blog queries and URL helpers shared by the pages and components. A post exists as
 * src/content/blog/en/<name>.mdx and de/<name>.mdx; the English URL is /blog/<name>/, the
 * German one /de/blog/<urlSlug or name>/.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { localize, type Lang } from './i18n';
import { sourceHash } from './blogHash.mjs';

export type Post = CollectionEntry<'blog'>;

/** File name of a post entry ("de/macbook-server" → "macbook-server"). */
export const nameOf = (id: string) => id.split('/')[1];

/** URL slug of a post in its own language. */
export const slugOfPost = (p: Post) => (p.id.startsWith('de/') && p.data.urlSlug) || nameOf(p.id);

/** Site path of a post, e.g. /blog/macbook-server/ or /de/blog/macbook-als-server/. */
export const postPath = (p: Post) => localize(`/blog/${slugOfPost(p)}/`, p.id.startsWith('de/') ? 'de' : 'en');

let checked = false;
/**
 * All posts of a language, newest first; `all` includes unlisted ones (for routes and cards).
 * The first call checks that every post exists in both languages and has a 3:2 cover (throws
 * otherwise), and warns when a German translation is older than its English source.
 */
export async function postsFor(lang: Lang, all = false) {
  const posts = await getCollection('blog');
  if (!checked) {
    checked = true;
    const en = new Set(posts.filter((p) => p.id.startsWith('en/')).map((p) => nameOf(p.id)));
    const de = posts.filter((p) => p.id.startsWith('de/'));
    const deNames = new Set(de.map((p) => nameOf(p.id)));
    const missing = [...[...en].filter((n) => !deNames.has(n)).map((n) => `de/${n}`), ...[...deNames].filter((n) => !en.has(n)).map((n) => `en/${n}`)];
    if (missing.length) throw new Error(`blog: missing translation(s): ${missing.join(', ')}.mdx`);
    const notThreeTwo = posts.filter((p) => Math.abs(p.data.cover.width / p.data.cover.height - 1.5) > 0.02);
    if (notThreeTwo.length) throw new Error(`blog: cover must be 3:2 in ${notThreeTwo.map((p) => p.id).join(', ')}`);
    for (const p of de) {
      const hash = sourceHash(nameOf(p.id));
      if (p.data.sourceHash !== hash) console.warn(`[blog] de/${nameOf(p.id)}.mdx may be stale: sourceHash ${p.data.sourceHash ?? '(none)'} ≠ ${hash}. Update the translation, then \`pnpm blog:hash ${nameOf(p.id)}\`.`);
    }
  }
  return posts
    .filter((p) => p.id.startsWith(`${lang}/`) && (all || !p.data.unlisted))
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** The same post in the other language. */
export async function translationOf(p: Post) {
  const other: Lang = p.id.startsWith('de/') ? 'en' : 'de';
  return (await postsFor(other, true)).find((q) => nameOf(q.id) === nameOf(p.id))!;
}

/** Month and year of a date in the page language, e.g. "December 2026" / "Dezember 2026". */
export const monthYear = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
