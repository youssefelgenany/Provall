import { Component, computed, input, output } from '@angular/core';

import { TranslatePipe } from '../../pipes/translate.pipe';

export type PageStateKind = 'loading' | 'empty' | 'error' | 'offline';

@Component({
  selector: 'app-page-state',
  imports: [TranslatePipe],
  templateUrl: './page-state.html',
  styleUrl: './page-state.scss'
})
export class PageState {
  readonly kind = input.required<PageStateKind>();
  readonly message = input<string | null>(null);
  readonly messageKey = input<string | null>(null);
  readonly retryLabelKey = input('common.retry');

  readonly retry = output<void>();

  protected readonly displayMessage = computed(() => {
    const key = this.messageKey();
    if (key) {
      return key;
    }

    const custom = this.message();
    if (custom) {
      return custom;
    }

    return 'common.error.generic';
  });

  protected onRetry(): void {
    this.retry.emit();
  }
}
