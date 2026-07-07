import { PdfExportLanguage } from '../../clients/models/pdf-export.models';

export interface InventoryListPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  columns: string[];
  empty: string;
  status: Record<string, string>;
}

export interface InventoryReportPdfLabels {
  brand: string;
  title: string;
  exported: string;
  footer: string;
  page: string;
  of: string;
  sectionProduct: string;
  sectionBatches: string;
  sectionHistory: string;
  productInfo: string[];
  batchColumns: string[];
  historyColumns: string[];
  noBatches: string;
  noHistory: string;
  empty: string;
  status: Record<string, string>;
}

const INVENTORY_LIST_EN: InventoryListPdfLabels = {
  brand: 'Provall',
  title: 'Inventory Report',
  exported: 'Exported',
  footer: 'Provall — Inventory Report',
  page: 'Page',
  of: 'of',
  columns: [
    'Product Code',
    'English Name',
    'Arabic Name',
    'Product Type',
    'Unit',
    'Total Quantity',
    'Batch Count',
    'Nearest Expiry',
    'Status'
  ],
  empty: '—',
  status: {
    IN_STOCK: 'In Stock',
    LOW_STOCK: 'Low Stock',
    OUT_OF_STOCK: 'Out of Stock',
    EXPIRING_SOON: 'Expiring Soon'
  }
};

const INVENTORY_LIST_AR: InventoryListPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير المخزن',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير المخزن',
  page: 'صفحة',
  of: 'من',
  columns: [
    'كود المنتج',
    'الاسم بالإنجليزية',
    'الاسم بالعربية',
    'نوع المنتج',
    'الوحدة',
    'إجمالي الكمية',
    'عدد الدفعات',
    'أقرب انتهاء',
    'الحالة'
  ],
  empty: '—',
  status: {
    IN_STOCK: 'متوفر',
    LOW_STOCK: 'مخزون منخفض',
    OUT_OF_STOCK: 'نفد المخزن',
    EXPIRING_SOON: 'ينتهي قريباً'
  }
};

const INVENTORY_REPORT_EN: InventoryReportPdfLabels = {
  brand: 'Provall',
  title: 'Product Inventory Report',
  exported: 'Exported',
  footer: 'Provall — Product Inventory Report',
  page: 'Page',
  of: 'of',
  sectionProduct: 'Product Information',
  sectionBatches: 'Batches',
  sectionHistory: 'Stock Movement History',
  productInfo: [
    'Product Code',
    'English Name',
    'Arabic Name',
    'Product Type',
    'Unit',
    'Production Company (EN)',
    'Production Company (AR)',
    'Current Stock',
    'Batch Count',
    'Status'
  ],
  batchColumns: [
    'Batch Number',
    'Quantity',
    'Purchase Price',
    'Selling Price',
    'Production Date',
    'Expiry Date',
    'Supplier (EN)',
    'Supplier (AR)',
    'Status'
  ],
  historyColumns: ['Date', 'Type', 'Quantity', 'Batch', 'User', 'Notes'],
  noBatches: 'No batches recorded.',
  noHistory: 'No stock movements recorded.',
  empty: '—',
  status: INVENTORY_LIST_EN.status
};

const INVENTORY_REPORT_AR: InventoryReportPdfLabels = {
  brand: 'بروفال',
  title: 'تقرير منتج المخزن',
  exported: 'تاريخ التصدير',
  footer: 'بروفال — تقرير منتج المخزن',
  page: 'صفحة',
  of: 'من',
  sectionProduct: 'بيانات المنتج',
  sectionBatches: 'الدفعات',
  sectionHistory: 'سجل حركة المخزن',
  productInfo: [
    'كود المنتج',
    'الاسم بالإنجليزية',
    'الاسم بالعربية',
    'نوع المنتج',
    'الوحدة',
    'شركة الإنتاج (إنجليزي)',
    'شركة الإنتاج (عربي)',
    'المخزن الحالي',
    'عدد الدفعات',
    'الحالة'
  ],
  batchColumns: [
    'رقم الدفعة',
    'الكمية',
    'سعر الشراء',
    'سعر البيع',
    'تاريخ الإنتاج',
    'تاريخ الانتهاء',
    'المورد (إنجليزي)',
    'المورد (عربي)',
    'الحالة'
  ],
  historyColumns: ['التاريخ', 'النوع', 'الكمية', 'الدفعة', 'المستخدم', 'ملاحظات'],
  noBatches: 'لا توجد دفعات مسجلة.',
  noHistory: 'لا توجد حركات مسجلة في المخزن.',
  empty: '—',
  status: INVENTORY_LIST_AR.status
};

export function getInventoryListLabels(language: PdfExportLanguage): InventoryListPdfLabels {
  return language === 'AR' ? INVENTORY_LIST_AR : INVENTORY_LIST_EN;
}

export function getInventoryReportLabels(language: PdfExportLanguage): InventoryReportPdfLabels {
  return language === 'AR' ? INVENTORY_REPORT_AR : INVENTORY_REPORT_EN;
}

export function inventoryStatusLabel(
  status: string,
  language: PdfExportLanguage
): string {
  const labels = getInventoryListLabels(language);
  return labels.status[status] ?? status;
}
