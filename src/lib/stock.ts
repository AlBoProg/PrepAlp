/**
 * Shopping list for the emergency supply guide.
 * Shelf prices read on migros.ch on 24 Dec 2026, promotions ignored. Everything can be eaten cold.
 */
export const STOCK_CHECKED = '2026-12-24';
/** kcal per adult and day, the value used by the German civil protection office (BBK). */
export const NEED = 2200;
/** One six-pack of 1.5-litre bottles. */
export const WATER = { litres: 9, chf: 1.5 };

/** n = packs for one person and seven days; kcal = per pack, rounded from usual food values. */
export const STOCK = [
  { k: 'oats', n: 1, chf: 1.4, kcal: 3700 },
  { k: 'rusk', n: 1, chf: 1.8, kcal: 1800 },
  { k: 'crisp', n: 1, chf: 2.3, kcal: 870 },
  { k: 'chick', n: 3, chf: 0.95, kcal: 275 },
  { k: 'beans', n: 2, chf: 0.95, kcal: 310 },
  { k: 'corn', n: 2, chf: 0.95, kcal: 250 },
  { k: 'tuna', n: 3, chf: 1.3, kcal: 165 },
  { k: 'milk', n: 7, chf: 0.65, kcal: 160 },
  { k: 'cheese', n: 2, chf: 2.5, kcal: 430 },
  { k: 'apple', n: 1, chf: 0.95, kcal: 540 },
  { k: 'dried', n: 1, chf: 3.1, kcal: 490 },
  { k: 'nuts', n: 2, chf: 1.8, kcal: 1200 },
  { k: 'choc', n: 1, chf: 2.05, kcal: 1620 },
  { k: 'jam', n: 1, chf: 1.2, kcal: 1125 },
  { k: 'oil', n: 0.25, chf: 2.7, kcal: 0 },
] as const;
export type StockKey = (typeof STOCK)[number]['k'];

export function stock(persons: number, days: number) {
  const weeks = (persons * days) / 7;
  const rows = STOCK.map((x) => ({ ...x, q: Math.max(1, Math.ceil(x.n * weeks - 1e-9)) }));
  const litres = 3 * persons * days;
  const packs = Math.ceil(litres / WATER.litres);
  const food = rows.reduce((a, r) => a + r.q * r.chf, 0);
  // Oil: a good spoon a day counts, not the whole bottle.
  const kcal = rows.reduce((a, r) => a + r.q * r.kcal, 0) + 117 * persons * days;
  return { rows, litres, packs, food, total: food + packs * WATER.chf, kcal, need: NEED * persons * days };
}
