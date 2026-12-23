import { getCollection, type CollectionEntry } from 'astro:content';
import { guideUrl, LOCALES } from '../data/site.mjs';
import type { Lang } from '../data/ui';

export type Guide = CollectionEntry<'guides'>;

export async function allGuides(): Promise<Guide[]> {
  const list = await getCollection('guides', (g) => !g.data.draft);
  return list.sort((a, b) => b.data.updated.valueOf() - a.data.updated.valueOf());
}

export const urlOf = (g: Guide) => guideUrl(g.data.lang, g.data.theme, g.data.slug);

/** Same guide in the other languages: { de: url, fr: url, it: url } */
export function guideAlternates(g: Guide, guides: Guide[]): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const l of LOCALES as Lang[]) {
    const tr = guides.find((x) => x.data.key === g.data.key && x.data.lang === l);
    if (tr) out[l] = urlOf(tr);
  }
  return out;
}

/** Up to 4 related guides in the same language: listed `related` keys first, then same theme. */
export function relatedGuides(g: Guide, guides: Guide[], max = 4): Guide[] {
  const sameLang = guides.filter((x) => x.data.lang === g.data.lang && x.data.key !== g.data.key);
  const picked = g.data.related
    .map((k) => sameLang.find((x) => x.data.key === k))
    .filter((x): x is Guide => Boolean(x));
  for (const x of sameLang) {
    if (picked.length >= max) break;
    if (x.data.theme === g.data.theme && !picked.includes(x)) picked.push(x);
  }
  return picked.slice(0, max);
}
