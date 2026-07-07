import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject, Injector } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, tap, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { systemPath } from '../constants/app-paths';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const injector = inject(Injector);
  const authService = inject(AuthService);
  const isTreasuryRequest = req.url.includes('/treasury/');
  const hadAuthorization = req.headers.has('Authorization');

  if (isTreasuryRequest) {
    console.log('[TREASURY-DEBUG] HTTP request', {
      method: req.method,
      url: req.url
    });
  }

  return next(req).pipe(
    tap((event) => {
      if (isTreasuryRequest && event instanceof HttpResponse) {
        console.log('[TREASURY-DEBUG] HTTP response success', {
          url: req.url,
          status: event.status,
          body: event.body
        });
      }
    }),
    catchError((error: HttpErrorResponse) => {
      if (isTreasuryRequest) {
        console.error('[TREASURY-DEBUG] HTTP response error', {
          url: req.url,
          status: error.status,
          statusText: error.statusText,
          body: error.error,
          message: error.message
        });
      }

      const isLoginRequest = req.url.includes('/auth/login');
      const treasuryPinMessage =
        typeof error.error?.message === 'string' &&
        error.error.message.includes('Treasury PIN verification is required');

      if (isTreasuryRequest) {
        console.log('[TREASURY-DEBUG] errorInterceptor decision', {
          isLoginRequest,
          treasuryPinMessage,
          hadAuthorization,
          willLogout:
            error.status === 401 &&
            hadAuthorization &&
            !isLoginRequest &&
            !treasuryPinMessage &&
            authService.isAuthenticated()
        });
      }

      if (
        error.status === 401 &&
        hadAuthorization &&
        !isLoginRequest &&
        !treasuryPinMessage &&
        authService.isAuthenticated()
      ) {
        console.warn('[TREASURY-DEBUG] errorInterceptor logging out user');
        authService.logout();
        // Resolve Router lazily — injecting Router at interceptor entry creates
        // Router → HttpClient → interceptor → Router during bootstrap (NG0200).
        void injector.get(Router).navigate([systemPath()]);
      }

      return throwError(() => error);
    })
  );
};
