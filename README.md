# simonhedrich.com

Personal website: projects, publications and CV, in English (`/`) and German (`/de/`).
Static [Astro](https://astro.build) site, deployed to GitHub Pages by
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push to `main`.

## Develop

```sh
nvm use            # Node 24 (.nvmrc); Astro needs >= 22.23.4
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # → dist/
```

## Where things are

| Path | What |
|---|---|
| `src/content/projects/<en\|de>/<slug>.md(x)` | One file per project and language; front matter schema in `src/content.config.ts`. `featured: true` puts a project on top of the home page. |
| `src/data/publications.ts` | Publications and talks with BibTeX |
| `src/data/cv.ts` | CV entries and skills, both languages (no personal data beyond name and email) |
| `src/i18n.ts` | UI strings and path helpers |
| `src/views/` | Page bodies, shared by the English and German routes in `src/pages/` |
| `src/components/DetectionFigure.astro` | The hover detection box, the site's one effect |
| `src/styles/global.css` | Design tokens (light, dark, toggle), type roles |
| `src/assets/` | Images; Astro converts them to responsive WebP at build time |
| `public/CNAME` | Custom domain for GitHub Pages |

## Design

Research-paper typography (Source Serif 4, IBM Plex Sans, JetBrains Mono, self-hosted via
Fontsource) with one green accent borrowed from detection overlays. Dark mode follows the
system, a toggle overrides it (stored in `localStorage`). No cookies, no analytics.

## Licence

Code: MIT, see [LICENSE](LICENSE). Text, images and CV content: © Simon Hedrich, all rights
reserved.
