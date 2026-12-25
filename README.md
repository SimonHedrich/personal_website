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
| `src/content/projects/<en\|de>/<slug>.md(x)` | One file per project and language; front matter schema in `src/content.config.ts`. `orgs` (from `src/data/orgs.ts`, none = personal) and `type` ("Master's thesis", …) form the context line; `featured: true` puts a project on top of the home page, the 3 newest others follow under "Latest projects". |
| `src/content/blog/<en\|de>/<name>.mdx` | Blog posts, one file per language with the same name. Schema in `src/content.config.ts`, queries and checks in `src/blog.ts` (both languages present, 3:2 cover, stale translation warning). English URL `/blog/<name>/`, German `/de/blog/<urlSlug>/`. |
| `src/data/blogTags.ts` | The blog's tags with English/German labels – only tags a post uses |
| `src/components/PostCard.astro`, `ProjectCard.astro` | Inline cards for MDX (`<PostCard slug="…" />`, `<ProjectCard slug="…" />`), available in posts and projects without import |
| `scripts/blog-hash.mjs` | `pnpm blog:hash <name>` writes the English source's fingerprint into the German post after translating |
| `src/data/publications.ts` | Publications and talks with BibTeX; `project` links a title to its project page, `links` adds Zenodo/PDF after the venue |
| `src/data/orgs.ts`, `src/components/OrgRef.astro`, `public/logos/` | Organisations and places (HKA, inovex, Tec de Monterrey, KIT, Humboldt-Gymnasium, jfbw) in project context lines and CV places: the name is a plain link to the website (no underline); hover or keyboard focus shows a card with the logo and a few words. Logo parts are masks in the text colour that fade to their original colours on hover of the logo (`scripts/make-logo-parts.py`, sources listed there); the inovex mark keeps its colours. |
| `src/data/cv.ts` | CV entries and skills, both languages (no personal data beyond name and email). `placeUrl` links the place to its website. Each entry has a fixed `id` (anchor, same in both languages); `cvLinks` turns an entry's title, its note or a line of project titles into `ProjectRef`s (hover card: title linking to the project page, summary). Project pages link back to the first entry naming them. The build fails on unknown ids or slugs. |
| `src/scripts/hovercard.ts` | Shared hover-card behaviour (300 ms hover with warm switching, native `popover`, Floating UI): `ProjectRef` buttons also toggle on click, `OrgRef` links only show the card on hover/focus; trigger and frame styles `.hc-trigger`, `.hovercard` in `global.css` |
| `src/i18n.ts` | UI strings and path helpers |
| `src/views/` | Page bodies, shared by the English and German routes in `src/pages/` |
| `src/components/DetectionFigure.astro` | The hover detection box, the site's one effect |
| `src/styles/global.css` | Design tokens (light, dark, toggle), type roles |
| `src/assets/` | Images; Astro converts them to responsive WebP at build time |
| `public/favicon.svg`, `public/apple-touch-icon.png` | "SH" in Source Serif 4 Bold as outlines; regenerate with `uv run scripts/make-favicon.py` |
| `public/CNAME` | Custom domain for GitHub Pages |

## Writing a blog post

1. `src/content/blog/en/<name>.mdx` with `title`, `summary` (≤ 200 characters), `published`,
   `tags` (from `src/data/blogTags.ts`, add a tag there first), `cover` (3:2, under
   `src/assets/blog/`), `coverAlt`; optional `unlisted: true` (link works, not listed, noindex)
   and `toc: true`.
2. Translate it to `src/content/blog/de/<name>.mdx` (same name, German `urlSlug`), then
   `pnpm blog:hash <name>`. The build fails if one language is missing and warns when the German
   file is older than the English one.
3. In MDX, `<Figure>`, `<PostCard>` and `<ProjectCard>` need no import. Body text runs at ~75
   characters; figures, tables, code and `<div class="wide">` may use the full page width.

## Design

Research-paper typography (Source Serif 4, IBM Plex Sans, JetBrains Mono, self-hosted via
Fontsource) with one teal accent (`--accent`; also the detection box). The menu marks the current section
in teal with an underline (`aria-current`); the name links home and is teal there. Lists draw
lines only between rows – none under a section heading, none after the last row. Dark mode follows the
system, a toggle overrides it (stored in `localStorage`). No cookies, no analytics.

## Licence

Code: MIT, see [LICENSE](LICENSE). Text, images and CV content: © Simon Hedrich, all rights
reserved.
