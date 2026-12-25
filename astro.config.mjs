// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

/**
 * URLs the sitemap leaves out: unlisted blog posts (front matter `unlisted: true`; the German
 * URL uses `urlSlug`).
 */
function unlistedPostPaths() {
  const out = [];
  for (const lang of ['en', 'de']) {
    const dir = `./src/content/blog/${lang}`;
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
      const fm = readFileSync(`${dir}/${file}`, 'utf8').split(/^---$/m)[1] ?? '';
      if (!/^unlisted:\s*true\s*$/m.test(fm)) continue;
      const slug = (lang === 'de' && fm.match(/^urlSlug:\s*(\S+)\s*$/m)?.[1]) || file.replace(/\.mdx$/, '');
      out.push(`${lang === 'de' ? '/de' : ''}/blog/${slug}/`);
    }
  }
  return out;
}
const hidden = unlistedPostPaths();

// English at /, German under /de/ (same path segments, so the language switch only adds or
// removes the prefix). Deployed to GitHub Pages with the custom domain from public/CNAME.
export default defineConfig({
  site: 'https://simonhedrich.com',
  trailingSlash: 'always',
  // Code blocks follow the site theme: light colours by default, dark ones via global.css.
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !hidden.includes(new URL(page).pathname),
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
