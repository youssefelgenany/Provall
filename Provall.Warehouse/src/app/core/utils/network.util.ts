import { HttpErrorResponse } from '@angular/common/http';

export type LoadFailureKind = 'error' | 'offline';

export function resolveLoadFailure(error: unknown): LoadFailureKind {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return 'offline';
  }

  if (error instanceof HttpErrorResponse && error.status === 0) {
    return 'offline';
  }

  return 'error';
}
