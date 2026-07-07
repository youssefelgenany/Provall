import { inject, provideAppInitializer } from '@angular/core';

import { AuthService } from '../services/auth.service';
import { LanguageService } from '../services/language.service';

export function provideWebAppInitializer() {
  return provideAppInitializer(() => {
    const authService = inject(AuthService);
    const languageService = inject(LanguageService);

    authService.ensureSession();
    languageService.init();
  });
}
