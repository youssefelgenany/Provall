import { Component, computed, input } from '@angular/core';

import { PrintLang } from '../../../features/clients/utils/print-lang.util';

@Component({
  selector: 'app-print-page-hint',
  template: `<p class="report-print-page__print-hint no-print">{{ message() }}</p>`
})
export class PrintPageHint {
  readonly lang = input<PrintLang | 'en' | 'ar'>('en');

  protected readonly message = computed(() =>
    this.lang() === 'ar'
      ? 'لأفضل مظهر للتقرير، عطّل «الرؤوس والتذييلات» في نافذة طباعة المتصفح.'
      : 'Disable Headers and Footers in the browser print dialog for the best report appearance.'
  );
}
