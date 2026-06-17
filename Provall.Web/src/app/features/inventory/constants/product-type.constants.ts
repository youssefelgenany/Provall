/** Sentinel value for the "Other" option in the product type dropdown. */
export const PRODUCT_TYPE_OTHER_VALUE = -1;

/** HTML selects may emit string values; normalize before comparing. */
export function normalizeProductTypeId(value: unknown): number {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function normalizeProductInventoryId(value: unknown): number {
  return normalizeProductTypeId(value);
}

export function isOtherProductType(value: unknown): boolean {
  return normalizeProductTypeId(value) === PRODUCT_TYPE_OTHER_VALUE;
}
