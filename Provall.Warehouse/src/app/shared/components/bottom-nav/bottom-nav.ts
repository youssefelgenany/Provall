import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { TranslationService } from '../../../core/i18n/translation.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface BottomNavItem {
  labelKey: string;
  route: string;
  icon: 'dashboard' | 'inventory' | 'orders' | 'more';
  linkActiveOptions: { exact: boolean };
}

const TAB_ROOTS = new Set([
  '/dashboard',
  '/inventory',
  '/orders',
  '/more',
  '/clients',
  '/suppliers'
]);
const PRODUCT_DETAIL_PATH = /^\/inventory\/\d+$/;

function shouldShowBottomNav(path: string): boolean {
  return TAB_ROOTS.has(path) || PRODUCT_DETAIL_PATH.test(path);
}

@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.scss'
})
export class BottomNav {
  private readonly router = inject(Router);
  private readonly i18n = inject(TranslationService);

  protected readonly items: BottomNavItem[] = [
    {
      labelKey: 'nav.dashboard',
      route: '/dashboard',
      icon: 'dashboard',
      linkActiveOptions: { exact: true }
    },
    {
      labelKey: 'nav.inventory',
      route: '/inventory',
      icon: 'inventory',
      linkActiveOptions: { exact: false }
    },
    {
      labelKey: 'nav.orders',
      route: '/orders',
      icon: 'orders',
      linkActiveOptions: { exact: true }
    },
    {
      labelKey: 'nav.more',
      route: '/more',
      icon: 'more',
      linkActiveOptions: { exact: true }
    }
  ];

  private readonly currentPath = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.normalizePath(this.router.url))
    ),
    { initialValue: this.normalizePath(this.router.url) }
  );

  protected readonly hidden = computed(() => !shouldShowBottomNav(this.currentPath()));

  protected label(key: string): string {
    this.i18n.language();
    return this.i18n.t(key);
  }

  private normalizePath(url: string): string {
    const path = url.split('?')[0].split('#')[0];
    return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  }
}
