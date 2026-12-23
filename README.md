# PrepAlp – prepalp.ch

Outdoor guides for Switzerland in German, French and Italian. Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Run it on your computer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds the site into dist/
```

## Put it online (GitHub + Cloudflare Pages)

1. Create an empty **private** repository on GitHub, e.g. `prepalp-site`, then from this folder:
   ```bash
   git init && git add . && git commit -m "PrepAlp: first version"
   git branch -M main
   git remote add origin https://github.com/<your-account>/prepalp-site.git
   git push -u origin main
   ```
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → choose the repository.
   - Framework preset: **Astro** · Build command: `npm run build` · Output directory: `dist`
   - Environment variable `NODE_VERSION` = `22`
3. **Custom domain**: add `prepalp.ch` (and `www.prepalp.ch` redirecting to it). Cloudflare shows the DNS records to set at Infomaniak, or move the domain's nameservers to Cloudflare.
4. Every `git push` publishes the site again automatically.

## Before going live (checklist)

- [ ] Fill the placeholders `[Prénom Nom]`, `[Rue]`, `[NPA Localité]` in `src/content/pages/*/` (about + legal pages, 3 languages). Have the legal page reviewed.
- [ ] Check that `contact@prepalp.ch` receives e-mails.
- [ ] Read the snowshoe guide in the 3 languages and add your own opinion (E-E-A-T).
- [ ] Confirm each product's weaknesses with customer reviews (`consSource` in `src/data/products.json`).
- [ ] Google Search Console: add the domain, submit `https://prepalp.ch/sitemap-index.xml`.
- [ ] Umami: create the site in Umami, then set `PUBLIC_UMAMI_WEBSITE_ID` in Cloudflare Pages (Settings → Environment variables). Without it, no script is loaded.

## How the site is organised

| What | Where |
| --- | --- |
| Languages, theme hubs, fixed pages, URL rules | `src/data/site.mjs` |
| Interface texts (buttons, labels) in DE/FR/IT | `src/data/ui.ts` |
| Hub and home page texts | `src/data/hubs.ts` |
| Products, CHF price ranges, pros/cons, merchant links | `src/data/products.json` |
| Guides (one file per language) | `src/content/guides/<de|fr|it>/` |
| Fixed pages (about, affiliate, legal, contact) | `src/content/pages/<de|fr|it>/` |
| `<head>`: canonical, hreflang, Open Graph, Umami | `src/layouts/Base.astro` |
| JSON-LD (Article, BreadcrumbList, FAQPage…) | `src/components/SchemaOrg.astro` |
| robots.txt (AI bots allowed), llms.txt | `public/` |

### URLs

- `/` → redirect (302) to `/de/`, `/fr/` or `/it/`: browser language, then canton, then German (`worker/index.js`) · `x-default` points to the German version
- `/de/`, `/fr/`, `/it/` → home pages
- `/fr/hiver/` → theme hub · `/fr/hiver/raquettes-a-neige/` → guide (3 clicks max from home)
- A hub with no guide yet is `noindex` and left out of the sitemap, so Google never sees thin pages.

### Add a guide

1. Create the 3 files, e.g. `src/content/guides/fr/lampe-frontale.mdx`, `de/stirnlampe.mdx`, `it/lampada-frontale.mdx`, with the **same `key`** in the front matter (that is what links the translations and the hreflang tags).
2. Front matter: `theme` (`winter`, `hiking`, `camping`, `prep`), `slug`, `title`, `description` (≤ 170 characters), `answer` (2–3 lines), `products` (ids from `products.json`), `sources`, `hero`, dates.
3. Write the questions as `## Headings ending with ?`: they become the FAQPage JSON-LD automatically, with the paragraph below as the answer.
4. Add new products to `src/data/products.json` (texts in de/fr/it, CHF range, `checked` date, merchant links).
5. Add the guide to `public/llms.txt`.

### Affiliate links

When a programme accepts you, put the tracked link in `affiliateUrl` of the right offer in `products.json`. Buttons use it automatically, with `rel="nofollow sponsored noopener"`. Update the `checked` date when you re-check prices.
