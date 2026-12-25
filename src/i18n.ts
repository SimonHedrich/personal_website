/**
 * Languages, UI strings and path helpers.
 *
 * English lives at `/`, German under `/de/`; both use the same path segments, so switching
 * language only adds or removes the `/de` prefix.
 */
export type Lang = 'en' | 'de';
export const langs: Lang[] = ['en', 'de'];

export const ui = {
  en: {
    navProjects: 'Projects',
    navBlog: 'Blog',
    blogIntro: 'Side projects, experiments and whatever caught my interest.',
    contents: 'Contents',
    backToBlog: 'All posts',
    post: 'Post',
    footnotes: 'Footnotes',
    projectLabel: 'Project',
    navCv: 'CV',
    otherLang: 'Deutsch',
    otherLangShort: 'DE',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    kicker: 'Karlsruhe, Germany',
    lede: "Master's student in computer science, focused on machine learning, especially computer vision and LLM agents.",
    featured: 'Featured project',
    latest: 'Latest projects',
    allProjects: 'All projects',
    readMore: 'Read the project',
    publications: 'Publications & talks',
    certificates: 'Certificates',
    copyBibtex: 'BibTeX',
    copied: 'BibTeX copied',
    copyFailed: 'Copy blocked by the browser',
    imprint: 'Imprint',
    privacy: 'Privacy',
    projects: 'Projects',
    projectsIntro: 'Work at inovex, my studies at HKA and things I build in my own time.',
    website: 'Website',
    projectsCount: (n: number) => (n === 1 ? '1 project' : `${n} projects`),
    tech: 'Technologies',
    links: 'Links',
    backToProjects: 'All projects',
    cvTitle: 'Curriculum vitae',
    figure: 'Fig.',
    detLabel: 'binturong · generated image',
  },
  de: {
    navProjects: 'Projekte',
    navBlog: 'Blog',
    blogIntro: 'Nebenprojekte, Experimente und alles, was mich gerade interessiert.',
    contents: 'Inhalt',
    backToBlog: 'Alle Artikel',
    post: 'Artikel',
    footnotes: 'Fußnoten',
    projectLabel: 'Projekt',
    navCv: 'Lebenslauf',
    otherLang: 'English',
    otherLangShort: 'EN',
    themeToLight: 'Zum hellen Design wechseln',
    themeToDark: 'Zum dunklen Design wechseln',
    kicker: 'Karlsruhe',
    lede: 'Masterstudent der Informatik mit Schwerpunkt Machine Learning, vor allem Computer Vision und LLM-Agenten.',
    featured: 'Ausgewähltes Projekt',
    latest: 'Neueste Projekte',
    allProjects: 'Alle Projekte',
    readMore: 'Zum Projekt',
    publications: 'Veröffentlichungen & Vorträge',
    certificates: 'Zertifikate',
    copyBibtex: 'BibTeX',
    copied: 'BibTeX kopiert',
    copyFailed: 'Kopieren vom Browser blockiert',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    projects: 'Projekte',
    projectsIntro: 'Arbeit bei inovex, Studium an der HKA und Eigenes aus meiner Freizeit.',
    website: 'Website',
    projectsCount: (n: number) => (n === 1 ? '1 Projekt' : `${n} Projekte`),
    tech: 'Technologien',
    links: 'Links',
    backToProjects: 'Alle Projekte',
    cvTitle: 'Lebenslauf',
    figure: 'Abb.',
    detLabel: 'Binturong · generiertes Bild',
  },
} as const;

/** Returns the UI strings for a language. */
export const t = (lang: Lang) => ui[lang];

/** Prefixes a site path (starting with `/`) for the given language. */
export const localize = (path: string, lang: Lang) => (lang === 'de' ? `/de${path}` : path);

/** Language of a URL path. */
export const langOf = (pathname: string): Lang => (pathname === '/de' || pathname.startsWith('/de/') ? 'de' : 'en');

/** The same page in the other language. */
export const switchPath = (pathname: string): string => {
  if (langOf(pathname) === 'de') return pathname.replace(/^\/de(?=\/|$)/, '') || '/';
  return `/de${pathname}`;
};
