import data from '../data/products.json';
import type { Lang } from '../data/ui';

type L = Record<Lang, string>;
type LL = Record<Lang, string[]>;
export interface Offer { merchant: string; url: string; affiliateUrl: string | null; /** Version sold by this merchant, when it differs. */ variant?: L }
export interface Product {
  id: string;
  brand: string;
  model: string;
  category: string;
  price: { min: number; max: number };
  checked: string;
  specs: Record<string, unknown>;
  bestFor: L;
  keyPoints: L;
  pros: LL;
  cons: LL;
  consSource?: string;
  offers: Offer[];
}

const all = data.products as Product[];

export function getProduct(id: string): Product {
  const p = all.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product id "${id}" — add it to src/data/products.json`);
  return p;
}

export const getProducts = (ids: string[]) => ids.map(getProduct);
export const productName = (p: Product) => `${p.brand} ${p.model}`;
export const productAnchor = (p: Product) => `produit-${p.id}`;
export const offerHref = (o: Offer) => o.affiliateUrl || o.url;

/** True when the offer URL opens the product's own page (not a search or a category). */
export const isProductPage = (url: string) =>
  !/[?&](k|q|query)=|\/search|\/shop-sportart|\/s\?/.test(url);

/** True when the offer opens the merchant's search results for this model. */
export const isSearchPage = (url: string) => /[?&](k|q|query)=|\/s\?/.test(url);

/** The single merchant shown in the summary table: the first offer that opens the right product page. */
export const primaryOffer = (p: Product): Offer | undefined => p.offers.find((o) => isProductPage(o.url));
