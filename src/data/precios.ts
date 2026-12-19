/**
 * Wholesale price per litre (MXN) by monthly volume, one table per line.
 * 2026 list + 7.5 % (increase from January 2027), rounded to the peso.
 * Ice cream is sold without IVA, so these are final prices.
 *
 * Each row is [more than … litres a month, price per litre]. A row applies when the
 * monthly volume of that line is MORE than its figure (101 L, not 100 L, reaches the
 * "más de 100" price); the first row is the minimum order and applies from that figure.
 * Volume counts per line, never across lines.
 */
export type LineId = 'premium' | 'comercial' | 'industrial';

const TIERS: Record<LineId, readonly (readonly [number, number])[]> = {
  premium: [
    [50, 171],
    [100, 161],
    [500, 156],
    [1000, 145],
    [1500, 140],
    [2000, 134],
    [5000, 129],
  ],
  comercial: [
    [50, 134],
    [100, 124],
    [500, 118],
    [1000, 113],
    [1500, 108],
    [2000, 102],
    [5000, 97],
  ],
  industrial: [
    [1000, 86],
    [1500, 81],
    [2000, 75],
    [3000, 70],
    [5000, 65],
    [7500, 59],
    [10000, 54],
  ],
};

/** Minimum litres a month for each line. */
export const MIN_LITERS: Record<LineId, number> = {
  premium: TIERS.premium[0][0],
  comercial: TIERS.comercial[0][0],
  industrial: TIERS.industrial[0][0],
};

/** Extra per litre when the order comes in 1 L tubs instead of buckets (fixed, outside the yearly increase). */
export const LITER_TUB_EXTRA = 10;

/** Bucket price per litre for a line at a monthly volume. */
export function pricePerLiter(line: LineId, liters: number) {
  const [first, ...rest] = TIERS[line];
  let price = first[1];
  for (const [over, p] of rest) if (liters > over) price = p;
  return price;
}
