import { Direction } from '@angular/cdk/bidi';
import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import { ProvallDirectionality } from './app-directionality';

export type AppLanguage = 'en' | 'ar';

const STORAGE_KEY = 'provall_lang';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly directionality = inject(ProvallDirectionality);

  readonly currentLanguage = signal<AppLanguage>('en');
  readonly direction = computed<Direction>(() =>
    this.currentLanguage() === 'ar' ? 'rtl' : 'ltr'
  );

  init(): void {
    const saved = localStorage.getItem(STORAGE_KEY) as AppLanguage | null;
    const language = saved === 'ar' || saved === 'en' ? saved : 'en';
    this.setLanguage(language, false);
  }

  setLanguage(language: AppLanguage, persist = true): void {
    this.translate.use(language);
    this.currentLanguage.set(language);

    if (persist) {
      localStorage.setItem(STORAGE_KEY, language);
    }

    const html = this.document.documentElement;
    const isRtl = language === 'ar';

    const dir: Direction = isRtl ? 'rtl' : 'ltr';

    html.lang = language;
    html.dir = dir;
    this.document.body.dir = dir;
    this.directionality.setDirection(dir);
  }

  toggleLanguage(): void {
    const nextLanguage: AppLanguage = this.currentLanguage() === 'en' ? 'ar' : 'en';
    this.setLanguage(nextLanguage);
  }
}
