import { Component, computed, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { WarehouseAlertsService } from '../../../core/services/warehouse-alerts.service';

interface BottomNavItem {
  label: string;
  route: string;
  icon: 'dashboard' | 'inventory' | 'orders' | 'notifications' | 'more';
  linkActiveOptions: { exact: boolean };
}

const TAB_ROOTS = new Set(['/dashboard', '/inventory', '/orders', '/notifications', '/more']);
const PRODUCT_DETAIL_PATH = /^\/inventory\/\d+$/;

function shouldShowBottomNav(path: string): boolean {
  return TAB_ROOTS.has(path) || PRODUCT_DETAIL_PATH.test(path);
}

@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.scss'
})
export class BottomNav implements OnInit {
  private readonly router = inject(Router);
  private readonly alertsService = inject(WarehouseAlertsService);

  protected readonly items: BottomNavItem[] = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'dashboard',
      linkActiveOptions: { exact: true }
    },
    {
      label: 'Inventory',
      route: '/inventory',
      icon: 'inventory',
      linkActiveOptions: { exact: false }
    },
    {
      label: 'Orders',
      route: '/orders',
      icon: 'orders',
      linkActiveOptions: { exact: true }
    },
    {
      label: 'Notifications',
      route: '/notifications',
      icon: 'notifications',
      linkActiveOptions: { exact: true }
    },
    {
      label: 'More',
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

  protected readonly notificationCount = computed(() => this.alertsService.totalCount());

  protected readonly hidden = computed(() => !shouldShowBottomNav(this.currentPath()));

  ngOnInit(): void {
    this.alertsService.refresh();
  }

  private normalizePath(url: string): string {
    const path = url.split('?')[0].split('#')[0];
    return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  }
}
