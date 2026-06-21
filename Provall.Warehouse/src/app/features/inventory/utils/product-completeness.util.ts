import { ProductInventory } from '../models/inventory.models';

function hasText(value: string | null | undefined): boolean {
  return !!value?.trim();
}

export function isInventoryProductComplete(
  product: Pick<
    ProductInventory,
    'productNameEn' | 'productNameAr' | 'productionCompanyEn' | 'productionCompanyAr' | 'unit' | 'productTypeId'
  >
): boolean {
  return (
    hasText(product.productNameEn) &&
    hasText(product.productNameAr) &&
    hasText(product.productionCompanyEn) &&
    hasText(product.productionCompanyAr) &&
    hasText(product.unit) &&
    product.productTypeId > 0
  );
}
