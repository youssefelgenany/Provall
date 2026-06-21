import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { AuthService } from '../../core/services/auth.service';
import { resolveLoadFailure } from '../../core/utils/network.util';
import { formatDateTime } from '../inventory/utils/inventory-display.util';
import { PageState } from '../../shared/components/page-state/page-state';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';

@Component({
  selector: 'app-profile',
  imports: [PageState, ProvallCard],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly user = signal(this.authService.getCurrentUser());

  ngOnInit(): void {
    this.authService
      .fetchProfile()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => this.user.set(this.authService.getCurrentUser()),
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.user.set(this.authService.getCurrentUser());
        }
      });
  }

  protected retry(): void {
    this.loading.set(true);
    this.failureKind.set(null);
    this.ngOnInit();
  }

  protected lastLogin(): string {
    const lastLoginAt = this.user()?.lastLoginAt;
    return lastLoginAt ? formatDateTime(lastLoginAt) : '—';
  }

  protected async logout(): Promise<void> {
    await this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
