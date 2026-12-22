// Reads guide front matter straight from disk. Used by astro.config.mjs,
// which runs before content collections exist.
import fs from 'node:fs';
import path from 'node:path';
import { LOCALES, THEMES, guideUrl, themeUrl, homeUrl, fixedPageUrl, FIXED_PAGES } from '../data/site.mjs';

const GUIDES_DIR = path.resolve('src/content/guides');

function frontMatter(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*['"]?([^'"#]*?)['"]?\s*$/);
    if (kv) data[kv[1]] = kv[2];
  }
  return data;
}

/** Every published guide: { key, lang, theme, slug, url, draft } */
export function scanGuides() {
  const out = [];
  for (const lang of LOCALES) {
    const dir = path.join(GUIDES_DIR, lang);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!/\.mdx?$/.test(f)) continue;
      const fm = frontMatter(path.join(dir, f));
      if (fm.draft === 'true') continue;
      const slug = fm.slug || f.replace(/\.mdx?$/, '');
      out.push({ key: fm.key, lang, theme: fm.theme, slug, url: guideUrl(lang, fm.theme, slug), updated: fm.updated || fm.published });
    }
  }
  return out;
}

/** Map of every path -> { lang: path } alternates, for the sitemap. */
export function buildAlternatesMap() {
  const map = new Map();
  const addGroup = (group) => {
    for (const p of Object.values(group)) map.set(p, group);
  };
  addGroup(Object.fromEntries(LOCALES.map((l) => [l, homeUrl(l)])));
  for (const t of THEMES) addGroup(Object.fromEntries(LOCALES.map((l) => [l, themeUrl(l, t.key)])));
  for (const p of FIXED_PAGES) addGroup(Object.fromEntries(LOCALES.map((l) => [l, fixedPageUrl(l, p.key)])));
  const byKey = {};
  for (const g of scanGuides()) (byKey[g.key] ??= {})[g.lang] = g.url;
  for (const group of Object.values(byKey)) addGroup(group);
  return map;
}

/** Hub paths that have no guide yet: kept out of the index until they do. */
export function emptyHubPaths() {
  const guides = scanGuides();
  const out = [];
  for (const t of THEMES)
    for (const l of LOCALES)
      if (!guides.some((g) => g.theme === t.key && g.lang === l)) out.push(themeUrl(l, t.key));
  return out;
}

/** Map of path -> last modification date (YYYY-MM-DD), for <lastmod> in the sitemap.
 *  Guides use their own `updated`; hubs and home pages take the newest guide they list. */
export function lastmodMap() {
  const map = new Map();
  const guides = scanGuides();
  const newest = (list) => list.map((g) => g.updated).filter(Boolean).sort().pop();
  for (const g of guides) if (g.updated) map.set(g.url, g.updated);
  for (const l of LOCALES) {
    const inLang = guides.filter((g) => g.lang === l);
    const home = newest(inLang);
    if (home) map.set(homeUrl(l), home);
    for (const t of THEMES) {
      const d = newest(inLang.filter((g) => g.theme === t.key));
      if (d) map.set(themeUrl(l, t.key), d);
    }
  }
  const PAGES_DIR = path.resolve('src/content/pages');
  for (const l of LOCALES) {
    const dir = path.join(PAGES_DIR, l);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      const fm = frontMatter(path.join(dir, f));
      if (fm.key && fm.updated) map.set(fixedPageUrl(l, fm.key), fm.updated);
    }
  }
  return map;
}
