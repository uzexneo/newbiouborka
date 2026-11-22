export interface CleaningRate {
  amount: number;
  isStartingPrice: boolean;
}

const AREA_RATE_PATTERN =
  /^\s*(от\s+)?([1-9]\d{0,2}(?:[\s\u00a0\u202f]\d{3})+|[1-9]\d*)\s*(?:сум|сўм|so['‘’ʻʼ]m)\s*\/\s*[мm]²\s*$/i;

/**
 * Reads only an explicit per-square-metre UZS price from the public service
 * catalogue. Prices per item, ranges and "by agreement" are intentionally
 * not estimated.
 */
export function parseCleaningAreaRate(price: string): CleaningRate | null {
  const match = AREA_RATE_PATTERN.exec(price);
  if (!match) return null;

  const amount = Number(match[2].replace(/[\s\u00a0\u202f]/g, ""));
  if (!Number.isSafeInteger(amount) || amount <= 0) return null;

  return { amount, isStartingPrice: Boolean(match[1]) };
}

export function parseCleaningArea(value: string): number | null {
  const normalized = value.trim();
  if (!/^\d{1,5}(?:[.,]\d{1,2})?$/.test(normalized)) return null;

  const area = Number(normalized.replace(",", "."));
  return Number.isFinite(area) && area > 0 ? area : null;
}

/** A transparent multiplication without a hidden minimum order amount. */
export function estimateCleaningPrice(
  area: number,
  rate: number
): number | null {
  if (!Number.isFinite(area) || area <= 0 || !Number.isSafeInteger(rate)) {
    return null;
  }

  const estimate = Math.ceil(area * rate);
  return Number.isSafeInteger(estimate) && estimate > 0 ? estimate : null;
}
