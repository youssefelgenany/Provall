import { HttpErrorResponse } from '@angular/common/http';

/**
 * Extracts a human-readable message from API / HTTP errors.
 * Logs the full error to the console for development debugging.
 */
export function resolveApiErrorMessage(error: unknown, fallback: string): string {
  console.error('[API Error]', error);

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

  return fallback;
}
