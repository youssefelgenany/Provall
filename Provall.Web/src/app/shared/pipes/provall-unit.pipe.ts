import { Pipe, PipeTransform, inject } from '@angular/core';

import { LanguageService } from '../../core/services/language.service';
import { formatLocalizedProductUnit } from '../utils/product-unit.util';

@Pipe({
  name: 'provallUnit',
  pure: false
})
export class ProvallUnitPipe implements PipeTransform {
  private readonly languageService = inject(LanguageService);

  transform(value: string | null | undefined): string {
    return formatLocalizedProductUnit(value, this.languageService.currentLanguage());
  }
}
