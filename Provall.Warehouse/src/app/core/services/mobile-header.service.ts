import { Injectable, signal } from '@angular/core';

export interface MobileHeaderConfig {
  title?: string;
  titleKey?: string;
  subtitle?: string | null;
  subtitleKey?: string | null;
  showWelcome?: boolean;
}

@Injectable({ providedIn: 'root' })
export class MobileHeaderService {
  readonly override = signal<MobileHeaderConfig | null>(null);

  setPageHeader(config: MobileHeaderConfig): void {
    this.override.set(config);
  }

  clearPageHeader(): void {
    this.override.set(null);
  }
}
