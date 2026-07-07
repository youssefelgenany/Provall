import { Pipe, PipeTransform, inject } from '@angular/core';

import { formatLocalizedNumber } from '../../core/i18n/arabic-numeric.util';
import { TranslationService } from '../../core/i18n/translation.service';

@Pipe({
  name: 'localizeCurrency',
  pure: false,
  standalone: true
})
export class LocalizeCurrencyPipe implements PipeTransform {
  private readonly i18n = inject(TranslationService);

  transform(value: number | null | undefined, currencyCode = 'EGP'): string {
    const language = this.i18n.language();

    if (value === null || value === undefined || Number.isNaN(value)) {
      return '';
    }

    const roundedCents = Math.round(value * 100);
    const hasFraction = roundedCents % 100 !== 0;
    const amount = formatLocalizedNumber(value, language, {
      minimumFractionDigits: hasFraction ? 2 : 0,
      maximumFractionDigits: 2
    });

    if (language === 'ar') {
      return `${amount} ج.م`;
    }

    const symbol = currencyCode === 'EGP' ? 'EGP' : currencyCode;
    return `${amount} ${symbol}`;
  }
}
