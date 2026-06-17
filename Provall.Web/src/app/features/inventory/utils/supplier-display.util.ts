import { Supplier } from '../../suppliers/models/suppliers.models';

export function formatSupplierBilingualLabel(
  supplier: Pick<Supplier, 'supplierNameEn' | 'supplierNameAr'>
): string {
  const en = supplier.supplierNameEn?.trim() || '';
  const ar = supplier.supplierNameAr?.trim() || '';

  if (en && ar) {
    return `${en} - ${ar}`;
  }

  return en || ar || '—';
}
