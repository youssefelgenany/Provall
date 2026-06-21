import { Injectable, inject } from '@angular/core';

import { LanguageService } from '../../core/services/language.service';
import {
  AppLanguage,
  formatLocalizedMonthYear,
  formatLocalizedNumber,
  localizeNumericString
} from '../utils/arabic-numeric.util';
import { formatLocalizedProductUnit, getLocalizedUnitTypeLabel } from '../utils/product-unit.util';
import { ProductUnitType } from '../utils/product-unit.util';

@Injectable({
  providedIn: 'root'
})
export class LocalizedFormatService {
  private readonly languageService = inject(LanguageService);

  language(): AppLanguage {
    return this.languageService.currentLanguage();
  }

  number(value: number | null | undefined, digitsInfo?: string): string {
    return formatLocalizedNumber(value, this.language(), digitsInfo ?? {});
  }

  unit(value: string | null | undefined): string {
    return formatLocalizedProductUnit(value, this.language());
  }

  unitTypeLabel(type: ProductUnitType | string): string {
    return getLocalizedUnitTypeLabel(type, this.language());
  }

  monthYear(month: number, year: number): string {
    return formatLocalizedMonthYear(month, year, this.language());
  }

  numericText(value: string | number | null | undefined): string {
    return localizeNumericString(value, this.language());
  }
}
