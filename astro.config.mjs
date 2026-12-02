// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// English at /, German under /de/ (same path segments, so the language switch only adds or
// removes the prefix). Deployed to GitHub Pages with the custom domain from public/CNAME.
export default defineConfig({
  site: 'https://simonhedrich.com',
  trailingSlash: 'always',
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
