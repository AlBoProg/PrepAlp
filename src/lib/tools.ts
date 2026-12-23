/** Data for the interactive tools, read from the guides themselves: one place to correct a rule or a sector. */
import GithubSlugger from 'github-slugger';
import areasData from '../data/areas.json';
import type { Lang } from '../data/ui';
import { allGuides, urlOf } from './content';

/** Cantons covered by the snowshoe guides: guide key -> canton code. */
export const SNOW: [string, string][] = [
  ['snowshoe-fribourg', 'FR'], ['snowshoe-vaud', 'VD'], ['snowshoe-bern', 'BE'], ['snowshoe-valais', 'VS'], ['snowshoe-graubunden', 'GR'],
  ['snowshoe-uri', 'UR'], ['snowshoe-schwyz', 'SZ'], ['snowshoe-obwalden', 'OW'], ['snowshoe-nidwalden', 'NW'],
];
const CODES: Record<string, string> = Object.fromEntries(
  `AG Aargau|Argovie|Argovia;AR Appenzell A.Rh.|Appenzell Rh.-Ext.|Appenzello Esterno;AI Appenzell I.Rh.|Appenzell Rh.-Int.|Appenzello Interno;BL Basel-Landschaft|Bâle-Campagne|Basilea Campagna;BS Basel-Stadt|Bâle-Ville|Basilea Città;BE Bern|Berne|Berna;FR Freiburg|Fribourg|Friburgo;GE Genf|Genève|Ginevra;GL Glarus|Glaris|Glarona;GR Graubünden|Grisons|Grigioni;JU Jura|Giura;LU Luzern|Lucerne|Lucerna;NE Neuenburg|Neuchâtel;NW Nidwalden|Nidwald|Nidvaldo;OW Obwalden|Obwald|Obvaldo;SG St. Gallen|Saint-Gall|San Gallo;SH Schaffhausen|Schaffhouse|Sciaffusa;SZ Schwyz|Schwytz|Svitto;SO Solothurn|Soleure|Soletta;TI Tessin|Ticino;TG Thurgau|Thurgovie|Turgovia;UR Uri;VD Waadt|Vaud;VS Wallis|Valais|Vallese;ZG Zug|Zoug|Zugo;ZH Zürich|Zurich|Zurigo`
    .split(';').flatMap((x) => x.slice(3).split('|').map((n) => [n, x.slice(0, 2)])),
);
/** Cantons with a general rule of their own (see the answer of the guide). */
const GENERAL = ['TI', 'OW', 'VD', 'GE', 'NE'];

export interface Rule { code: string; name: string; level: 0 | 1 | 2; text: string; links: { label: string; url: string }[] }

export async function bivouacRules(lang: Lang): Promise<{ rules: Rule[]; url: string }> {
  const g = (await allGuides()).find((x) => x.data.key === 'wild-camping-rules' && x.data.lang === lang)!;
  const rules: Rule[] = [];
  for (const line of (g.body ?? '').split('\n')) {
    if (!line.startsWith('|')) continue;
    const [name, text, src = ''] = line.slice(1).split('|').map((c) => c.trim());
    const code = CODES[name];
    if (!code) continue;
    const links = [...src.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => ({ label: m[1], url: m[2] }));
    rules.push({ code, name, level: GENERAL.includes(code) ? 2 : links.length ? 1 : 0, text, links });
  }
  if (rules.length !== 26) throw new Error(`Bivouac table (${lang}): ${rules.length} cantons read instead of 26`);
  return { rules, url: urlOf(g) };
}

export interface Sector { code: string; name: string; start: string; routes: number; selection: boolean; km: [number, number]; min: number; max: number; href: string; external: boolean }

export async function snowSectors(lang: Lang): Promise<Sector[]> {
  const guides = await allGuides();
  const out: Sector[] = [];
  for (const [key, code] of SNOW) {
    const g = guides.find((x) => x.data.key === key && x.data.lang === lang);
    const slugger = new GithubSlugger();
    const ids = new Map([...(g?.body ?? '').matchAll(/^#{2,3} (.+)$/gm)].map((m) => [m[1].replace(/[’‘`]/g, "'").trim(), slugger.slug(m[1].trim())]));
    for (const a of (areasData.cantons as any)[key]) {
      const name = a.name[lang].replace(/'/g, '’');
      const id = ids.get(name.replace(/’/g, "'"));
      out.push({ code, name, start: a.start, routes: a.routes, selection: a.selection, km: a.length, min: a.time[0] ?? a.time[1], max: a.time[1], 
        // Vaud (de, it) and Fribourg (it) have no guide in every language yet: link to the official source instead.
        href: g ? urlOf(g) + (id ? `#${id}` : '') : a.sources[0], external: !g });
    }
  }
  return out.sort((a, b) => a.min - b.min);
}
