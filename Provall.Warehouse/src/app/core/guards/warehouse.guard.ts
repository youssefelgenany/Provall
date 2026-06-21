import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AppRoles } from '../constants/app-roles';
import { AuthService } from '../services/auth.service';

export const warehouseGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  if (authService.getCurrentUser()?.role === AppRoles.WarehouseManager) {
    return true;
  }

  void authService.logout();

  return router.createUrlTree(['/login'], {
    queryParams: { adminBlocked: '1' }
  });
};
