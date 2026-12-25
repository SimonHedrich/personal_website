/**
 * Blog tags: categories, not descriptions. Only tags that a post uses are listed here (the
 * schema rejects any other); candidates are noted in the vault's website TODO. Each tag has
 * an English and a German label.
 */
import type { Lang } from '../i18n';

export const blogTags: Record<string, Record<Lang, string>> = {};

/** Label of a tag in the given language. */
export const tagLabel = (tag: string, lang: Lang) => blogTags[tag][lang];
