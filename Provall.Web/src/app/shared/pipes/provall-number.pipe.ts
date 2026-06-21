import { Pipe, PipeTransform, inject } from '@angular/core';

import { LanguageService } from '../../core/services/language.service';
import { formatLocalizedNumber } from '../utils/arabic-numeric.util';

@Pipe({
  name: 'provallNumber',
  pure: false
})
export class ProvallNumberPipe implements PipeTransform {
  private readonly languageService = inject(LanguageService);

  transform(
    value: number | null | undefined,
    digitsInfo?: string
  ): string {
    return formatLocalizedNumber(value, this.languageService.currentLanguage(), digitsInfo ?? {});
  }
}
