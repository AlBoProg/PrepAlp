// prepalp.ch/ has no page of its own: it sends each visitor straight to a home page.
// Only "/" is redirected. Every other URL stays in the language that was asked for,
// so Google can crawl the three versions and the DE/FR/IT switch in the header always works.
import { LOCALES, DEFAULT_LOCALE, homeUrl } from '../src/data/site.mjs';

const CANTONS = { GE: 'fr', VD: 'fr', NE: 'fr', JU: 'fr', FR: 'fr', VS: 'fr', TI: 'it' };
const COUNTRIES = { FR: 'fr', IT: 'it' };

/** First supported language of the browser, by preference (Accept-Language). */
function fromBrowser(header) {
  return (header ?? '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return { lang: tag.split('-')[0], q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter(({ lang, q }) => q > 0 && LOCALES.includes(lang))
    .sort((a, b) => b.q - a.q)[0]?.lang;
}

/** Browser in another language (English, Portuguese…): use the canton or country. */
const fromPlace = (cf = {}) => (cf.country === 'CH' ? CANTONS[cf.regionCode] : COUNTRIES[cf.country]);

export const pickLang = (request) =>
  fromBrowser(request.headers.get('Accept-Language')) ?? fromPlace(request.cf) ?? DEFAULT_LOCALE;

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/') return env.ASSETS.fetch(request);
    return new Response(null, {
      status: 302, // not 301: the target depends on the visitor
      headers: {
        Location: homeUrl(pickLang(request)) + url.search,
        'Cache-Control': 'private, no-store',
        Vary: 'Accept-Language',
      },
    });
  },
};
