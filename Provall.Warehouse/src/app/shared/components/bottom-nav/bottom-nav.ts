import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface BottomNavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.scss'
})
export class BottomNav {
  private readonly router = inject(Router);

  protected readonly items: BottomNavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: '◫' },
    { label: 'Inventory', route: '/inventory', icon: '▦' },
    { label: 'Orders', route: '/orders', icon: '☰' },
    { label: 'More', route: '/more', icon: '⋯' }
  ];

  protected readonly hidden = computed(() => {
    const url = this.router.url.split('?')[0];
    const tabRoots = ['/dashboard', '/inventory', '/orders', '/more'];
    return !tabRoots.includes(url);
  });
}
