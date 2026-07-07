import { Pipe, PipeTransform, inject } from '@angular/core';

import {
  formatLocalizedNumber,
  localizeNumericString
} from '../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../core/i18n/translation.service';

@Pipe({
  name: 'localizeNumber',
  pure: false,
  standalone: true
})
export class LocalizeNumberPipe implements PipeTransform {
  private readonly i18n = inject(TranslationService);

  transform(
    value: number | string | null | undefined,
    digitsInfo = '1.0-3'
  ): string {
    const language = this.i18n.language();

    if (value === null || value === undefined || value === '') {
      return '';
    }

    if (typeof value === 'string' && Number.isNaN(Number(value))) {
      return localizeNumericString(value, language);
    }

    const numeric = typeof value === 'number' ? value : Number(value);
    if (Number.isNaN(numeric)) {
      return localizeNumericString(String(value), language);
    }

    const match = digitsInfo.match(/^(\d+)\.(\d+)-(\d+)$/);
    const options = match
      ? {
          minimumIntegerDigits: Number(match[1]),
          minimumFractionDigits: Number(match[2]),
          maximumFractionDigits: Number(match[3])
        }
      : { maximumFractionDigits: 3 };

    return formatLocalizedNumber(numeric, language, options);
  }
}
