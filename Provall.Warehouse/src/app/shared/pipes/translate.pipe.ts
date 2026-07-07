import { Pipe, PipeTransform, inject } from '@angular/core';

import { TranslationService } from '../../core/i18n/translation.service';

@Pipe({
  name: 'translate',
  pure: false,
  standalone: true
})
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(TranslationService);

  transform(
    key: string,
    params?: Record<string, string | number | null | undefined>
  ): string {
    this.i18n.language();
    return this.i18n.t(key, params);
  }
}
