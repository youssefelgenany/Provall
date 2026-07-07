import { Pipe, PipeTransform, inject } from '@angular/core';

import { formatLocalizedProductUnit } from '../../core/i18n/product-unit-i18n.util';
import { TranslationService } from '../../core/i18n/translation.service';

@Pipe({
  name: 'localizeUnit',
  pure: false,
  standalone: true
})
export class LocalizeUnitPipe implements PipeTransform {
  private readonly i18n = inject(TranslationService);

  transform(unit: string | null | undefined): string {
    return formatLocalizedProductUnit(unit, this.i18n.language());
  }
}
