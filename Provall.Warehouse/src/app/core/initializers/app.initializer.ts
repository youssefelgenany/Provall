import { inject, provideAppInitializer } from '@angular/core';

import { AuthService } from '../services/auth.service';

export function provideWarehouseAppInitializer() {
  return provideAppInitializer(() => {
    const authService = inject(AuthService);
    return authService.hydrate();
  });
}
