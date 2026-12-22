// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, HREFLANG } from './src/data/site.mjs';
import { buildAlternatesMap, emptyHubPaths, lastmodMap } from './src/lib/scan-guides.mjs';

const alternates = buildAlternatesMap();
const noindex = new Set(emptyHubPaths());
const lastmod = lastmodMap();

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    mdx(),
    sitemap({
      // Language selector at the root and empty hubs stay out of the sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== '/' && !noindex.has(path);
      },
      // hreflang alternates (de-CH, fr-CH, it-CH + x-default) for every page,
      // including guides whose slugs differ between languages.
      serialize(item) {
        const path = new URL(item.url).pathname;
        const mod = lastmod.get(path);
        if (mod) item.lastmod = new Date(mod + 'T12:00:00Z').toISOString();
        const group = alternates.get(path);
        if (group) {
          item.links = [
            ...Object.entries(group).map(([lang, p]) => ({ lang: HREFLANG[lang], url: SITE_URL + p })),
            ...(group.de ? [{ lang: 'x-default', url: SITE_URL + group.de }] : []),
          ];
        }
        return item;
      },
    }),
  ],
  image: {
    // Images are processed at build time (sharp) and served as WebP.
    responsiveStyles: true,
  },
});
