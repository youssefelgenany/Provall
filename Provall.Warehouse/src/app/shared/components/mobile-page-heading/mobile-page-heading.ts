import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { TranslationService } from '../../../core/i18n/translation.service';
import { AuthService } from '../../../core/services/auth.service';
import { MobileHeaderService } from '../../../core/services/mobile-header.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-mobile-page-heading',
  imports: [TranslatePipe],
  templateUrl: './mobile-page-heading.html',
  styleUrl: './mobile-page-heading.scss'
})
export class MobilePageHeading implements OnInit {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly headerService = inject(MobileHeaderService);
  private readonly i18n = inject(TranslationService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly routeTitleKey = signal('app.brand');
  private readonly routeSubtitleKey = signal<string | null>(null);
  private readonly routeShowWelcome = signal(false);

  protected readonly userName = signal('Warehouse User');

  protected readonly title = computed(() => {
    this.i18n.language();
    const override = this.headerService.override();
    if (override?.titleKey) {
      return this.i18n.t(override.titleKey);
    }
    if (override?.title) {
      return override.title;
    }
    return this.i18n.t(this.routeTitleKey());
  });

  protected readonly subtitle = computed(() => {
    this.i18n.language();
    const override = this.headerService.override();
    if (override && 'subtitleKey' in override && override.subtitleKey) {
      return this.i18n.t(override.subtitleKey);
    }
    if (override && 'subtitle' in override) {
      return override.subtitle ?? null;
    }

    if (this.showWelcome()) {
      return null;
    }

    const key = this.routeSubtitleKey();
    return key ? this.i18n.t(key) : null;
  });

  protected readonly showWelcome = computed(
    () => this.headerService.override()?.showWelcome ?? this.routeShowWelcome()
  );

  protected readonly welcomeParams = computed(() => ({
    name: this.userName() || this.i18n.t('header.defaultUser')
  }));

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
    this.routeTitleKey.set((data['headerTitleKey'] as string) ?? 'app.brand');
    this.routeSubtitleKey.set((data['headerSubtitleKey'] as string | null) ?? null);
    this.routeShowWelcome.set(Boolean(data['headerShowWelcome']));
  }

  private loadUser(): void {
    void this.authService.ensureHydrated().then(() => {
      const cached = this.authService.getCurrentUser();
      if (cached?.displayName) {
        this.userName.set(cached.displayName);
      }

      if (!this.authService.isAuthenticated()) {
        return;
      }

      this.authService.fetchProfile().subscribe({
        next: (profile) => this.userName.set(profile.displayName || profile.email || this.i18n.t('header.defaultUser')),
        error: () => {
          if (cached?.email) {
            this.userName.set(cached.displayName || cached.email);
          }
        }
      });
    });
  }
}
