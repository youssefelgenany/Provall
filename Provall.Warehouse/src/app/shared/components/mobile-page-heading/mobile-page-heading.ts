import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { AuthService } from '../../../core/services/auth.service';
import { MobileHeaderService } from '../../../core/services/mobile-header.service';

@Component({
  selector: 'app-mobile-page-heading',
  imports: [],
  templateUrl: './mobile-page-heading.html',
  styleUrl: './mobile-page-heading.scss'
})
export class MobilePageHeading implements OnInit {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly headerService = inject(MobileHeaderService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly routeTitle = signal('Provall');
  private readonly routeSubtitle = signal<string | null>(null);
  private readonly routeShowWelcome = signal(false);

  protected readonly userName = signal('Warehouse User');

  protected readonly title = computed(
    () => this.headerService.override()?.title ?? this.routeTitle()
  );

  protected readonly subtitle = computed(() => {
    const override = this.headerService.override();
    if (override && 'subtitle' in override) {
      return override.subtitle ?? null;
    }

    if (this.showWelcome()) {
      return null;
    }

    return this.routeSubtitle();
  });

  protected readonly showWelcome = computed(
    () => this.headerService.override()?.showWelcome ?? this.routeShowWelcome()
  );

  ngOnInit(): void {
    this.syncRouteData();
    this.loadUser();

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.headerService.clearPageHeader();
        this.syncRouteData();
      });
  }

  private syncRouteData(): void {
    let route = this.router.routerState.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const data = route.snapshot.data;
    this.routeTitle.set((data['headerTitle'] as string) ?? 'Provall');
    this.routeSubtitle.set((data['headerSubtitle'] as string | null) ?? null);
    this.routeShowWelcome.set(Boolean(data['headerShowWelcome']));
  }

  private loadUser(): void {
    const cached = this.authService.getCurrentUser();
    if (cached?.displayName) {
      this.userName.set(cached.displayName);
    }

    this.authService.fetchProfile().subscribe({
      next: (profile) => this.userName.set(profile.displayName || profile.email),
      error: () => {
        if (cached?.email) {
          this.userName.set(cached.displayName || cached.email);
        }
      }
    });
  }
}
