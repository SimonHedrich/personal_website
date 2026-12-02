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
    navWork: 'Work',
    navCv: 'CV',
    navContact: 'Contact',
    otherLang: 'Deutsch',
    otherLangShort: 'DE',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    kicker: 'Karlsruhe, Germany',
    lede: "Master's student in computer science, focused on machine learning, especially computer vision and LLM agents.",
    selectedWork: 'Selected work',
    moreWork: 'More projects',
    allProjects: 'All projects',
    readMore: 'Read the project',
    about: 'About',
    aboutText:
      'Since 2022 I have been at inovex in Karlsruhe, from an internship through both theses to my current role as a working student in Data & AI. Recent work there: compact animal detectors for embedded hardware, synthetic training data from diffusion models, and multi-agent systems with guardrails.',
    publications: 'Publications & talks',
    copyBibtex: 'BibTeX',
    copied: 'BibTeX copied',
    copyFailed: 'Copy blocked by the browser',
    contact: 'Contact',
    imprint: 'Imprint',
    privacy: 'Privacy',
    projects: 'Projects',
    projectsIntro: 'Work from inovex and university, newest first.',
    tech: 'Technologies',
    links: 'Links',
    backToProjects: 'All projects',
    cvTitle: 'Curriculum vitae',
    figure: 'Fig.',
    detLabel: 'binturong · generated image',
    detHint: 'Hover the image',
  },
  de: {
    navWork: 'Projekte',
    navCv: 'Lebenslauf',
    navContact: 'Kontakt',
    otherLang: 'English',
    otherLangShort: 'EN',
    themeToLight: 'Zum hellen Design wechseln',
    themeToDark: 'Zum dunklen Design wechseln',
    kicker: 'Karlsruhe',
    lede: 'Masterstudent der Informatik mit Schwerpunkt Machine Learning, vor allem Computer Vision und LLM-Agenten.',
    selectedWork: 'Ausgewählte Arbeit',
    moreWork: 'Weitere Projekte',
    allProjects: 'Alle Projekte',
    readMore: 'Zum Projekt',
    about: 'Über mich',
    aboutText:
      'Seit 2022 bin ich bei inovex in Karlsruhe: vom Praktikum über Bachelor- und Masterarbeit bis zu meiner aktuellen Stelle als Werkstudent im Bereich Daten & KI. Zuletzt habe ich dort kompakte Tierdetektoren für Embedded-Hardware gebaut, Trainingsdaten mit Diffusionsmodellen erzeugt und Multi-Agenten-Systeme mit Guardrails entwickelt.',
    publications: 'Veröffentlichungen & Vorträge',
    copyBibtex: 'BibTeX',
    copied: 'BibTeX kopiert',
    copyFailed: 'Kopieren vom Browser blockiert',
    contact: 'Kontakt',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    projects: 'Projekte',
    projectsIntro: 'Arbeiten bei inovex und an der Hochschule, die neuesten zuerst.',
    tech: 'Technologien',
    links: 'Links',
    backToProjects: 'Alle Projekte',
    cvTitle: 'Lebenslauf',
    figure: 'Abb.',
    detLabel: 'Binturong · generiertes Bild',
    detHint: 'Maus über das Bild bewegen',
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
