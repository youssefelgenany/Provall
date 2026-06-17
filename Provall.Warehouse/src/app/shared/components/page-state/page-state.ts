import { Component, input, output } from '@angular/core';

export type PageStateKind = 'loading' | 'empty' | 'error' | 'offline';

@Component({
  selector: 'app-page-state',
  templateUrl: './page-state.html',
  styleUrl: './page-state.scss'
})
export class PageState {
  readonly kind = input.required<PageStateKind>();
  readonly message = input('Something went wrong. Please try again.');
  readonly retryLabel = input('Retry');

  readonly retry = output<void>();

  protected onRetry(): void {
    this.retry.emit();
  }
}
