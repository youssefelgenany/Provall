export type AdminNotificationType =
  | 'InventoryProductCreated'
  | 'BatchCreated'
  | 'CatalogProductCreated'
  | 'ProductPublished'
  | 'ProductUnpublished'
  | 'OrderCreated'
  | 'ClientPaymentReceived'
  | 'SupplierPaymentMade'
  | 'ClientCreated'
  | 'SupplierCreated';

export interface AdminNotification {
  notificationId: number;
  recipientUserId: number;
  actorUserId: number;
  actorName: string;
  actorRole: string;
  notificationType: AdminNotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
