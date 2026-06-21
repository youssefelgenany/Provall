import { parseProductUnit } from './product-unit.util';

function hasText(value: string | null | undefined): boolean {
  return !!value?.trim();
}

export interface CatalogCompletenessInput {
  productNameEn?: string | null;
  productNameAr?: string | null;
  descriptionEn?: string | null;
  descriptionAr?: string | null;
  productionCompanyEn?: string | null;
  productionCompanyAr?: string | null;
  productTypeId?: number;
  tags?: unknown[] | null;
  images?: unknown[] | null;
}

export interface InventoryCompletenessInput {
  productNameEn?: string | null;
  productNameAr?: string | null;
  productionCompanyEn?: string | null;
  productionCompanyAr?: string | null;
  unit?: string | null;
  productTypeId?: number;
}

function hasValidUnit(unit: string | null | undefined): boolean {
  const parsed = parseProductUnit(unit);
  return parsed.value !== null && !!parsed.type;
}

export function isCatalogProductComplete(item: CatalogCompletenessInput): boolean {
  return (
    hasText(item.productNameEn) &&
    hasText(item.productNameAr) &&
    hasText(item.descriptionEn) &&
    hasText(item.descriptionAr) &&
    hasText(item.productionCompanyEn) &&
    hasText(item.productionCompanyAr) &&
    (item.productTypeId ?? 0) > 0 &&
    (item.tags?.length ?? 0) > 0 &&
    (item.images?.length ?? 0) > 0
  );
}

export function isCatalogPublishable(item: CatalogCompletenessInput): boolean {
  return isCatalogProductComplete(item);
}

export function isInventoryProductComplete(item: InventoryCompletenessInput): boolean {
  return (
    hasText(item.productNameEn) &&
    hasText(item.productNameAr) &&
    hasText(item.productionCompanyEn) &&
    hasText(item.productionCompanyAr) &&
    hasValidUnit(item.unit) &&
    (item.productTypeId ?? 0) > 0
  );
}

export function catalogCompletenessFromForm(
  raw: {
    productNameEn: string;
    productNameAr: string;
    descriptionEn: string;
    descriptionAr: string;
    productionCompanyEn: string;
    productionCompanyAr: string;
    productTypeId: number;
    tagIds: number[];
  },
  imagesCount: number
): CatalogCompletenessInput {
  return {
    productNameEn: raw.productNameEn,
    productNameAr: raw.productNameAr,
    descriptionEn: raw.descriptionEn,
    descriptionAr: raw.descriptionAr,
    productionCompanyEn: raw.productionCompanyEn,
    productionCompanyAr: raw.productionCompanyAr,
    productTypeId: raw.productTypeId,
    tags: raw.tagIds,
    images: Array.from({ length: imagesCount })
  };
}
