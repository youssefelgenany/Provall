import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { systemPath } from '../constants/app-paths';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  authService.ensureSession();

  if (authService.isAdmin()) {
    return true;
  }

  return router.createUrlTree([systemPath('/dashboard')]);
};
