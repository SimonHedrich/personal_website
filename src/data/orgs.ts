/**
 * Organisations and places (projects, CV). Shown by name as a plain link to the website; a
 * mouse hover opens a card (OrgRef) with the logo and a few words. Logos are masks in
 * public/logos/, made from the ones on the organisations' websites (scripts/make-logo-parts.py):
 * at rest every part is in the text colour (`rest: 'muted'` for a second tone where parts
 * overlap), on hover of the logo each part fades to its original colour; `mark` is a graphic
 * that keeps its own colours (inovex).
 */
import type { Lang } from '../i18n';

export const orgIds = ['hka', 'inovex', 'tec', 'kit', 'humboldt', 'jfbw'] as const;
export type OrgId = (typeof orgIds)[number];

interface Part {
  /** Mask file (SVG or PNG with alpha); all parts of one logo share its size. */
  src: string;
  /** Original colour, shown while the logo is hovered. */
  hover: string;
  /** Colour at rest: text colour (default) or the muted grey for a second tone. */
  rest?: 'fg' | 'muted';
}

interface Org {
  /** Short name used in running text. */
  short: string;
  /** Full name, the card's accessible name (the logos spell it out visually). */
  name: string;
  parts: Part[];
  /** Optional colour graphic laid over the parts unchanged, same size. */
  mark?: string;
  /** Logo size in the card, px; all logos are 50 px tall. */
  size: [number, number];
  /** `row`: text beside the logo (compact logos); `stack`: text below (wide logos). */
  layout: 'row' | 'stack';
  about: Record<Lang, string>;
  url: Record<Lang, string>;
}

export const orgs: Record<OrgId, Org> = {
  hka: {
    short: 'HKA',
    name: 'Hochschule Karlsruhe',
    parts: [{ src: '/logos/hka.svg', hover: '#d72305' }],
    size: [181, 50],
    layout: 'stack',
    about: { en: 'B.Sc. and M.Sc. in computer science', de: 'B.Sc. und M.Sc. in Informatik' },
    url: { en: 'https://www.h-ka.de/en/', de: 'https://www.h-ka.de/' },
  },
  inovex: {
    short: 'inovex',
    name: 'inovex GmbH',
    parts: [{ src: '/logos/inovex-type.svg', hover: '#2d5dff' }],
    mark: '/logos/inovex-mark.svg',
    size: [72, 50],
    layout: 'row',
    about: { en: 'IT project house for digital transformation.', de: 'IT-Projekthaus für digitale Transformation.' },
    url: { en: 'https://www.inovex.de/en/', de: 'https://www.inovex.de/de/' },
  },
  tec: {
    short: 'Tec de Monterrey',
    name: 'Tecnológico de Monterrey',
    parts: [{ src: '/logos/tec.svg', hover: '#0039a6' }],
    size: [188, 50],
    layout: 'stack',
    about: { en: 'Exchange semester at the Guadalajara campus', de: 'Auslandssemester am Campus Guadalajara' },
    url: { en: 'https://tec.mx/en/guadalajara-campus', de: 'https://tec.mx/en/guadalajara-campus' },
  },
  kit: {
    short: 'KIT',
    name: 'Karlsruher Institut für Technologie',
    parts: [{ src: '/logos/kit-letters.svg', hover: 'var(--fg)' }, { src: '/logos/kit-rays.svg', hover: '#009682' }],
    size: [109, 50],
    layout: 'row',
    about: { en: 'Started computer science here', de: 'Hier mit Informatik angefangen' },
    url: { en: 'https://www.kit.edu/english/', de: 'https://www.kit.edu/' },
  },
  humboldt: {
    short: 'Humboldt-Gymnasium',
    name: 'Humboldt-Gymnasium Karlsruhe',
    parts: [{ src: '/logos/hgk-grey.png', hover: '#afc2c4', rest: 'muted' }, { src: '/logos/hgk-red.png', hover: '#f50012' }],
    size: [106, 50],
    layout: 'row',
    about: { en: 'Grammar school, Abitur 2018', de: 'Gymnasium, Abitur 2018' },
    url: { en: 'https://www.humboldt-ka.de/', de: 'https://www.humboldt-ka.de/' },
  },
  jfbw: {
    short: 'jfbw',
    name: 'Jugendfreizeit- und Bildungswerk Karlsruhe',
    parts: [{ src: '/logos/jfbw.png', hover: '#2783c5' }],
    size: [137, 50],
    layout: 'row',
    about: { en: 'Holiday camps for children and teenagers', de: 'Ferienfreizeiten für Kinder und Jugendliche' },
    url: { en: 'https://www.jfbw.de/', de: 'https://www.jfbw.de/' },
  },
};
