import { Injectable, inject, signal } from '@angular/core';

import { STORAGE_KEYS } from '../config/api.config';
import { StorageService } from '../services/storage.service';
import { AppLanguage, DEFAULT_LANGUAGE, isAppLanguage } from './locale.model';
import { formatLocalizedNumber } from './arabic-numeric.util';
import { AR_TRANSLATIONS } from './translations/ar.translations';
import { EN_TRANSLATIONS } from './translations/en.translations';

const TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  en: EN_TRANSLATIONS,
  ar: AR_TRANSLATIONS
};

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly storage = inject(StorageService);

  private readonly languageSignal = signal<AppLanguage>(DEFAULT_LANGUAGE);
  private hydrated = false;

  readonly language = this.languageSignal.asReadonly();

  async hydrate(): Promise<void> {
    if (this.hydrated) {
      return;
    }

    const stored = await this.storage.get(STORAGE_KEYS.locale);
    if (isAppLanguage(stored)) {
      this.setLanguage(stored, false);
    } else {
      this.applyDocumentLanguage(DEFAULT_LANGUAGE);
    }

    this.hydrated = true;
  }

  t(key: string, params?: Record<string, string | number | null | undefined>): string {
    const dictionary = TRANSLATIONS[this.languageSignal()];
    let text = dictionary[key] ?? TRANSLATIONS.en[key] ?? key;

    if (params) {
      const language = this.languageSignal();
      for (const [name, value] of Object.entries(params)) {
        const replacement =
          value === null || value === undefined
            ? ''
            : typeof value === 'number'
              ? formatLocalizedNumber(value, language)
              : String(value);
        text = text.replaceAll(`{{${name}}}`, replacement);
      }
    }

    return text;
  }

  toggleLanguage(): void {
    const next: AppLanguage = this.languageSignal() === 'en' ? 'ar' : 'en';
    void this.setLanguage(next);
  }

  async setLanguage(language: AppLanguage, persist = true): Promise<void> {
    this.languageSignal.set(language);
    this.applyDocumentLanguage(language);

    if (persist) {
      await this.storage.set(STORAGE_KEYS.locale, language);
    }
  }

  languageLabel(): string {
    return this.languageSignal() === 'en' ? 'AR' : 'EN';
  }

  isRtl(): boolean {
    return this.languageSignal() === 'ar';
  }

  private applyDocumentLanguage(language: AppLanguage): void {
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
  }
}
