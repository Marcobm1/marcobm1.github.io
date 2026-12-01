import { getCollection, type CollectionEntry } from 'astro:content';

export type Section = 'articles' | 'thoughts';
export type Post = CollectionEntry<Section>;
export type Lang = 'en' | 'es';

// Public URL prefix for each collection.
export const SECTION_PATH: Record<Section, string> = {
  articles: 'writing',
  thoughts: 'thinking',
};

export const LANG_NAME: Record<Lang, string> = { en: 'English', es: 'Español' };

const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/**
 * Language comes from the file name:
 *   open-letter.md     -> base "open-letter", lang "en" (default)
 *   open-letter.es.md  -> base "open-letter", lang "es"
 * Files with the same base are translations of each other.
 */
export function parseId(id: string): { base: string; lang: Lang } {
  const m = id.match(/^(.*)\.(en|es)$/);
  return m ? { base: m[1], lang: m[2] as Lang } : { base: id, lang: 'en' };
}

/** English lives at /thinking/foo/, other languages at /thinking/foo/es/. */
export function postUrl(section: Section, id: string): string {
  const { base, lang } = parseId(id);
  return `/${SECTION_PATH[section]}/${base}/${lang === 'en' ? '' : `${lang}/`}`;
}

export function routeSlug(id: string): string {
  const { base, lang } = parseId(id);
  return lang === 'en' ? base : `${base}/${lang}`;
}

export async function getPosts(section: Section): Promise<Post[]> {
  const posts = await getCollection(section, ({ data }) => SHOW_DRAFTS || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * For listings: one row per piece of writing, not per language.
 * Prefer the English version; the others appear as small language links.
 */
export async function getListing(section: Section) {
  const posts = await getPosts(section);
  const groups = new Map<string, Post[]>();
  for (const p of posts) {
    const { base } = parseId(p.id);
    groups.set(base, [...(groups.get(base) ?? []), p]);
  }
  return [...groups.values()]
    .map((versions) => {
      const main = versions.find((v) => parseId(v.id).lang === 'en') ?? versions[0];
      const others = versions.filter((v) => v !== main);
      return { main, others };
    })
    .sort((a, b) => b.main.data.date.valueOf() - a.main.data.date.valueOf());
}

export function formatDate(date: Date, lang: Lang = 'en'): string {
  return date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Rough reading time, useful to tell a short note from a long essay. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
