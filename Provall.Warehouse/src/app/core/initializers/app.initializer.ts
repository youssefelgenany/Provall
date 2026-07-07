import { inject, provideAppInitializer } from '@angular/core';

import { TranslationService } from '../i18n/translation.service';
import { AuthService } from '../services/auth.service';

export function provideWarehouseAppInitializer() {
  return provideAppInitializer(async () => {
    const authService = inject(AuthService);
    const i18n = inject(TranslationService);
    await Promise.all([i18n.hydrate(), authService.hydrate()]);
  });
}
