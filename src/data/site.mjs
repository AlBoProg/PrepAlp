// Shared site data: used by astro.config.mjs (sitemap) and by the pages.
// Plain JS so the config can import it without a build step.

export const SITE_URL = 'https://prepalp.ch';
export const SITE_NAME = 'PrepAlp';

export const LOCALES = ['de', 'fr', 'it'];
export const DEFAULT_LOCALE = 'de'; // x-default (majority language in Switzerland)
export const HREFLANG = { de: 'de-CH', fr: 'fr-CH', it: 'it-CH' };
export const LANGUAGE_NAMES = { de: 'Deutsch', fr: 'Français', it: 'Italiano' };

/** The 4 theme hubs (silos). Every guide belongs to exactly one theme. */
export const THEMES = [
  {
    key: 'prep',
    slug: { de: 'vorsorge', fr: 'preparation', it: 'preparazione' },
    title: { de: 'Vorsorge & Sicherheit', fr: 'Préparation et sécurité', it: 'Preparazione e sicurezza' },
    icon: 'shield',
  },
  {
    key: 'winter',
    slug: { de: 'winter', fr: 'hiver', it: 'inverno' },
    title: { de: 'Winter & Schnee', fr: 'Hiver et neige', it: 'Inverno e neve' },
    icon: 'snow',
  },
  {
    key: 'hiking',
    slug: { de: 'wandern', fr: 'randonnee', it: 'escursionismo' },
    title: { de: 'Wandern', fr: 'Randonnée', it: 'Escursionismo' },
    icon: 'boot',
  },
  {
    key: 'camping',
    slug: { de: 'camping-biwak', fr: 'camping-bivouac', it: 'campeggio-bivacco' },
    title: { de: 'Camping & Biwak', fr: 'Camping et bivouac', it: 'Campeggio e bivacco' },
    icon: 'tent',
  },
  {
    key: 'destinations',
    slug: { de: 'wohin', fr: 'ou-aller', it: 'dove-andare' },
    title: { de: 'Wohin', fr: 'Où aller', it: 'Dove andare' },
    icon: 'map',
  },
];

/** Fixed pages (E-E-A-T and Swiss legal requirements). */
export const FIXED_PAGES = [
  { key: 'about', slug: { de: 'ueber-uns', fr: 'a-propos', it: 'chi-siamo' } },
  { key: 'affiliate', slug: { de: 'affiliate-hinweis', fr: 'liens-affilies', it: 'link-affiliati' } },
  { key: 'legal', slug: { de: 'impressum-datenschutz', fr: 'mentions-legales', it: 'note-legali' } },
  { key: 'contact', slug: { de: 'kontakt', fr: 'contact', it: 'contatti' } },
];

export const themeByKey = (key) => THEMES.find((t) => t.key === key);
export const fixedPageByKey = (key) => FIXED_PAGES.find((p) => p.key === key);

/* ---------- URL builders (trailing slash everywhere) ---------- */
export const homeUrl = (lang) => `/${lang}/`;
export const themeUrl = (lang, themeKey) => `/${lang}/${themeByKey(themeKey).slug[lang]}/`;
export const guideUrl = (lang, themeKey, slug) => `/${lang}/${themeByKey(themeKey).slug[lang]}/${slug}/`;
export const fixedPageUrl = (lang, key) => `/${lang}/${fixedPageByKey(key).slug[lang]}/`;
export const absolute = (path) => new URL(path, SITE_URL).href;

/** Alternates for a page that exists in every locale. */
export const alternatesFor = (urlForLang) =>
  Object.fromEntries(LOCALES.map((l) => [l, urlForLang(l)]));
