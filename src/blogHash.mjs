/**
 * Fingerprint of an English blog post, stored as `sourceHash` in its German translation so the
 * build can warn when the English text changed after translating. Shared by src/blog.ts (check)
 * and scripts/blog-hash.mjs (write). Plain JS so both Node and Astro can import it.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/** Directory of the blog sources, relative to the repo root. */
export const BLOG_DIR = 'src/content/blog';

/**
 * First 12 hex chars of the SHA-256 of the whole English file (front matter included, so a
 * changed title or summary also counts). `name`: file name without extension; `root`: repo root.
 */
export function sourceHash(name, root = process.cwd()) {
  const text = readFileSync(`${root}/${BLOG_DIR}/en/${name}.mdx`, 'utf8');
  return createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex').slice(0, 12);
}
