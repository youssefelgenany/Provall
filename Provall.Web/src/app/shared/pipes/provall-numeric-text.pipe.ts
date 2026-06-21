import { Pipe, PipeTransform, inject } from '@angular/core';

import { LanguageService } from '../../core/services/language.service';
import { localizeNumericString } from '../utils/arabic-numeric.util';

@Pipe({
  name: 'provallNumericText',
  pure: false
})
export class ProvallNumericTextPipe implements PipeTransform {
  private readonly languageService = inject(LanguageService);

  transform(value: string | number | null | undefined): string {
    if (value === null || value === undefined || value === '') {
      return '';
    }

    return localizeNumericString(value, this.languageService.currentLanguage());
  }
}
