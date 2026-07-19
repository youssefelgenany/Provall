import { HttpErrorResponse } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

const API_MESSAGE_TRANSLATION_KEYS: Record<string, string> = {
  'Request failed.': 'COMMON.ERRORS.REQUEST_FAILED',
  'Request failed. Please try again.': 'COMMON.ERRORS.REQUEST_FAILED',
  'Client not found.': 'COMMON.API_ERRORS.CLIENT_NOT_FOUND',
  'Supplier not found.': 'COMMON.API_ERRORS.SUPPLIER_NOT_FOUND',
  'Order not found.': 'COMMON.API_ERRORS.ORDER_NOT_FOUND',
  'User not found.': 'COMMON.API_ERRORS.USER_NOT_FOUND',
  'Payment not found.': 'COMMON.API_ERRORS.PAYMENT_NOT_FOUND',
  'Product catalog not found.': 'COMMON.API_ERRORS.PRODUCT_CATALOG_NOT_FOUND',
  'Product inventory item not found.': 'COMMON.API_ERRORS.PRODUCT_INVENTORY_NOT_FOUND',
  'Product batch not found.': 'COMMON.API_ERRORS.PRODUCT_BATCH_NOT_FOUND',
  'Product image not found.': 'COMMON.API_ERRORS.PRODUCT_IMAGE_NOT_FOUND',
  'Product type not found.': 'COMMON.API_ERRORS.PRODUCT_TYPE_NOT_FOUND',
  'Tag not found.': 'COMMON.API_ERRORS.TAG_NOT_FOUND',
  'Notification not found.': 'COMMON.API_ERRORS.NOTIFICATION_NOT_FOUND',
  'Audit log entry not found.': 'COMMON.API_ERRORS.AUDIT_LOG_NOT_FOUND',
  'Username already exists.': 'USERS.ERRORS.USERNAME_EXISTS',
  'User is already disabled.': 'USERS.ERRORS.ALREADY_DISABLED',
  'User is already active.': 'USERS.ERRORS.ALREADY_ACTIVE',
  'You cannot disable your own account.': 'USERS.ERRORS.CANNOT_DISABLE_SELF',
  'Refunded orders cannot be edited.': 'ORDERS.ERRORS.CANNOT_EDIT_REFUNDED',
  'This order has already been fully refunded.': 'ORDERS.REFUND.ERRORS.ALREADY_FULLY_REFUNDED',
  'Refunded orders cannot receive payments.': 'PAYMENTS.ERRORS.REFUNDED_ORDER',
  'This order is already fully paid.': 'PAYMENTS.ERRORS.ORDER_FULLY_PAID',
  'Payment client does not match the order client.': 'PAYMENTS.ERRORS.CLIENT_MISMATCH',
  'Invalid treasury PIN.': 'TREASURY.ERRORS.INVALID_PIN',
  'Current PIN is incorrect.': 'TREASURY.ERRORS.CURRENT_PIN_INCORRECT',
  'Cannot delete client because it has associated orders.': 'COMMON.API_ERRORS.CLIENT_HAS_ORDERS',
  'Cannot delete client because it has associated payments.': 'COMMON.API_ERRORS.CLIENT_HAS_PAYMENTS',
  'Cannot delete supplier with related inventory batches.': 'COMMON.API_ERRORS.SUPPLIER_HAS_BATCHES',
  'Product catalog is already archived.': 'COMMON.API_ERRORS.CATALOG_ALREADY_ARCHIVED',
  'Product inventory item is already archived.': 'COMMON.API_ERRORS.INVENTORY_ALREADY_ARCHIVED',
  'Supplier is required.': 'INVENTORY.MODAL.ERRORS.SUPPLIER_REQUIRED',
  'One or more tags were not found.': 'COMMON.API_ERRORS.TAGS_NOT_FOUND',
  'One or more animals were not found.': 'COMMON.API_ERRORS.ANIMALS_NOT_FOUND',
  'The requested API endpoint was not found. Restart the API server if endpoints were recently added.':
    'COMMON.API_ERRORS.ENDPOINT_NOT_FOUND',
  'Cannot return stock from an archived product batch.': 'COMMON.API_ERRORS.BATCH_ARCHIVED',
  'Batch has no linked supplier.': 'COMMON.API_ERRORS.BATCH_NO_SUPPLIER',
  'Returned quantity must be greater than 0 and not exceed the remaining batch quantity.':
    'SUPPLIERS.RETURN.ERRORS.QTY_REQUIRED',
  'ReturnMethod must be RefundNow or SupplierCredit.': 'SUPPLIERS.RETURN.ERRORS.METHOD_REQUIRED',
  'Return amount must be greater than 0.': 'SUPPLIERS.RETURN.ERRORS.AMOUNT_REQUIRED'
};

/**
 * Extracts a human-readable message from API / HTTP errors.
 * Logs the full error to the console for development debugging.
 */
export function resolveApiErrorMessage(error: unknown, fallback: string): string {
  console.error('[API Error]', error);

  const extracted = extractRawApiErrorMessage(error);
  if (extracted) {
    return extracted;
  }

  return fallback;
}

export function extractRawApiErrorMessage(error: unknown): string | null {
  if (error instanceof HttpErrorResponse) {
    const body = error.error;

    if (typeof body === 'string' && body.trim()) {
      return body.trim();
    }

    if (body && typeof body === 'object') {
      const record = body as Record<string, unknown>;

      const message = record['message'] ?? record['Message'];
      if (typeof message === 'string' && message.trim()) {
        return message.trim();
      }

      const errors = record['errors'];
      if (errors && typeof errors === 'object') {
        const messages = Object.values(errors as Record<string, unknown>)
          .flatMap((entry) => (Array.isArray(entry) ? entry : [entry]))
          .filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0);

        if (messages.length > 0) {
          return messages.join(' ');
        }
      }

      const detail = record['detail'];
      if (typeof detail === 'string' && detail.trim()) {
        return detail.trim();
      }

      const title = record['title'];
      if (
        typeof title === 'string' &&
        title.trim() &&
        title !== 'One or more validation errors occurred.'
      ) {
        return title.trim();
      }
    }

    if (error.status === 404) {
      return 'The requested API endpoint was not found. Restart the API server if endpoints were recently added.';
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message.trim();
  }

  return null;
}

export function resolveApiErrorTranslationKey(error: unknown): string | null {
  const message = extractRawApiErrorMessage(error);
  if (!message) {
    return null;
  }

  return API_MESSAGE_TRANSLATION_KEYS[message] ?? null;
}

export function translateApiError(
  error: unknown,
  translate: TranslateService,
  fallbackKey = 'COMMON.ERRORS.REQUEST_FAILED'
): Observable<string> {
  const translationKey = resolveApiErrorTranslationKey(error);
  if (translationKey) {
    return translate.get(translationKey);
  }

  return translate.get(fallbackKey);
}

export function mapApiMessageToTranslationKey(message: string): string | null {
  const trimmed = message.trim();
  return API_MESSAGE_TRANSLATION_KEYS[trimmed] ?? null;
}

export function resolveLocalizedApiErrorMessage(
  error: unknown,
  translate: TranslateService,
  fallbackKey = 'COMMON.ERRORS.REQUEST_FAILED'
): string {
  const translationKey = resolveApiErrorTranslationKey(error);
  if (translationKey) {
    return translate.instant(translationKey);
  }

  return translate.instant(fallbackKey);
}
