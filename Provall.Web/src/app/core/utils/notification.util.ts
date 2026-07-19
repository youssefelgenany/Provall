import { TranslateService } from '@ngx-translate/core';

import { AdminNotification, AdminNotificationType } from '../models/admin-notification.model';

export function formatRelativeTime(
  value: string,
  translate: TranslateService,
  language: 'en' | 'ar'
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);

  if (minutes < 1) {
    return translate.instant('NOTIFICATIONS.TIME.JUST_NOW');
  }

  if (minutes < 60) {
    return translate.instant('NOTIFICATIONS.TIME.MINUTES_AGO', { minutes });
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return translate.instant('NOTIFICATIONS.TIME.HOURS_AGO', { hours });
  }

  const days = Math.floor(hours / 24);
  if (days === 1) {
    return translate.instant('NOTIFICATIONS.TIME.YESTERDAY');
  }

  if (days < 7) {
    return translate.instant('NOTIFICATIONS.TIME.DAYS_AGO', { days });
  }

  return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', {
    month: 'short',
    day: 'numeric'
  }).format(date);
}

export function notificationIcon(type: string): string {
  switch (type) {
    case 'InventoryProductCreated':
      return 'inventory_2';
    case 'BatchCreated':
      return 'layers';
    case 'CatalogProductCreated':
      return 'category';
    case 'ProductPublished':
      return 'publish';
    case 'ProductUnpublished':
      return 'unpublished';
    case 'OrderCreated':
      return 'receipt_long';
    case 'ClientPaymentReceived':
      return 'payments';
    case 'SupplierPaymentMade':
      return 'local_shipping';
    case 'ClientCreated':
      return 'groups';
    case 'SupplierCreated':
      return 'local_shipping';
    case 'SupplierReturnCreated':
      return 'assignment_return';
    case 'SupplierCreditAdded':
      return 'savings';
    case 'BatchQuantityIncreased':
      return 'add_circle';
    case 'BatchQuantityDecreased':
      return 'remove_circle';
    case 'BatchUpdated':
      return 'edit_note';
    default:
      return 'notifications';
  }
}

function extractEntityNameFromNotificationMessage(message: string): string {
  const colonIndex = message.lastIndexOf(': ');
  if (colonIndex >= 0) {
    return message.slice(colonIndex + 2).trim();
  }

  const forIndex = message.lastIndexOf(' for ');
  if (forIndex >= 0) {
    return message.slice(forIndex + 5).trim();
  }

  const toIndex = message.lastIndexOf(' to ');
  if (toIndex >= 0) {
    return message.slice(toIndex + 4).trim();
  }

  const publishedIndex = message.indexOf(' published ');
  if (publishedIndex >= 0) {
    return message.slice(publishedIndex + 11).trim();
  }

  const unpublishedIndex = message.indexOf(' unpublished ');
  if (unpublishedIndex >= 0) {
    return message.slice(unpublishedIndex + 14).trim();
  }

  const addedBatchIndex = message.indexOf(' added a new batch to ');
  if (addedBatchIndex >= 0) {
    return message.slice(addedBatchIndex + 23).trim();
  }

  const quantityForIndex = message.lastIndexOf(' for ');
  if (
    quantityForIndex >= 0 &&
    (message.includes('increased batch quantity') ||
      message.includes('decreased batch quantity') ||
      message.includes('updated batch details'))
  ) {
    return message.slice(quantityForIndex + 5).trim();
  }

  return '';
}

export function localizedAdminNotification(
  notification: AdminNotification,
  translate: TranslateService
): { title: string; message: string } {
  const type = notification.notificationType as AdminNotificationType;
  const actorName = notification.actorName?.trim() || '—';
  const entityName = extractEntityNameFromNotificationMessage(notification.message);

  const titleKey = `NOTIFICATIONS.ADMIN.${type}.TITLE`;
  const messageKey = `NOTIFICATIONS.ADMIN.${type}.MESSAGE`;

  return {
    title: translate.instant(titleKey),
    message: translate.instant(messageKey, { actorName, entityName })
  };
}
