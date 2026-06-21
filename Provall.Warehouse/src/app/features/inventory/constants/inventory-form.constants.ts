export const PRODUCT_TYPE_OTHER_VALUE = -1;

export const PRODUCT_UNIT_TYPES = ['gm', 'kg', 'ton', 'liter', 'ml'] as const;

export type ProductUnitType = (typeof PRODUCT_UNIT_TYPES)[number];
