export const AUDIT_ACTION_TYPES = [
  'CREATE',
  'UPDATE',
  'DELETE',
  'PAYMENT',
  'REFUND',
  'PURCHASE',
  'ORDER',
  'LOGIN',
  'LOGOUT'
] as const;

export const AUDIT_ENTITY_TYPES = [
  'Product',
  'Batch',
  'Order',
  'OrderItem',
  'Payment',
  'Refund',
  'Client',
  'Supplier',
  'SupplierPayment',
  'SupplierReturn',
  'TreasuryTransaction',
  'InventoryTransaction',
  'User',
  'Settings'
] as const;

export type AuditActionType = (typeof AUDIT_ACTION_TYPES)[number];
export type AuditEntityType = (typeof AUDIT_ENTITY_TYPES)[number];

export interface AuditLogListItem {
  auditLogId: number;
  createdAt: string;
  userId: number;
  userName: string;
  actionType: string;
  entityType: string;
  entityId: string;
  description: string;
}

export interface AuditFieldChange {
  field: string;
  oldValue?: string | null;
  newValue?: string | null;
}

export interface AuditLogDetail extends AuditLogListItem {
  ipAddress?: string | null;
  oldValues?: string | null;
  newValues?: string | null;
  changes: AuditFieldChange[];
}

export interface AuditLogFilter {
  fromDate?: string;
  toDate?: string;
  userId?: number;
  entityType?: string;
  actionType?: string;
  search?: string;
}

export interface ActivityLogDetailDialogData {
  auditLogId: number;
}
