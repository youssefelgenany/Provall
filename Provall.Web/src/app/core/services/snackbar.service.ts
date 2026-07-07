import { inject, Injectable } from '@angular/core';
import {
  MatSnackBar,
  MatSnackBarConfig,
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition
} from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { resolveApiErrorTranslationKey, translateApiError } from '../utils/api-error.util';

export interface AppSnackbarConfig {
  duration?: number;
  withCloseAction?: boolean;
  panelClass?: string | string[];
  horizontalPosition?: MatSnackBarHorizontalPosition;
  verticalPosition?: MatSnackBarVerticalPosition;
}

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);

  show(
    key: string,
    params?: Record<string, unknown>,
    config?: AppSnackbarConfig
  ): void {
    this.translateMessage(key, params).subscribe((message) => {
      this.openSnackBar(message, config);
    });
  }

  showSuccess(
    key: string,
    params?: Record<string, unknown>,
    config?: AppSnackbarConfig
  ): void {
    this.show(key, params, { duration: 3000, ...config });
  }

  showError(
    error: unknown,
    fallbackKey = 'COMMON.ERRORS.REQUEST_FAILED',
    config?: AppSnackbarConfig
  ): void {
    const translationKey = resolveApiErrorTranslationKey(error);
    if (translationKey) {
      this.show(translationKey, undefined, {
        duration: 5000,
        withCloseAction: true,
        ...config
      });
      return;
    }

    translateApiError(error, this.translate, fallbackKey).subscribe((message) => {
      this.openSnackBar(message, {
        duration: 5000,
        withCloseAction: true,
        ...config
      });
    });
  }

  private translateMessage(
    key: string,
    params?: Record<string, unknown>
  ): Observable<string> {
    return this.translate.get(key, params);
  }

  private openSnackBar(message: string, config?: AppSnackbarConfig): void {
    const duration = config?.duration ?? 3000;
    const withCloseAction = config?.withCloseAction ?? false;

    if (!withCloseAction) {
      this.snackBar.open(message, undefined, this.buildMatConfig(duration, config));
      return;
    }

    this.translate.get('COMMON.ACTIONS.CLOSE').subscribe((actionLabel) => {
      this.snackBar.open(message, actionLabel, this.buildMatConfig(duration, config));
    });
  }

  private buildMatConfig(
    duration: number,
    config?: AppSnackbarConfig
  ): MatSnackBarConfig {
    return {
      duration,
      horizontalPosition: config?.horizontalPosition ?? 'center',
      verticalPosition: config?.verticalPosition ?? 'bottom',
      panelClass: config?.panelClass
    };
  }
}
