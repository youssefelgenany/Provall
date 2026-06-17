import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';

import { AppRoles } from '../../core/constants/app-roles';
import { AuthService } from '../../core/services/auth.service';
import { LanguageService } from '../../core/services/language.service';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';
import { SidebarPanelIcon } from '../../shared/components/sidebar-panel-icon/sidebar-panel-icon';

interface NavItem {
  labelKey: string;
  route: string;
  icon: string;
  roles: string[];
}

interface NavSection {
  labelKey: string;
  items: NavItem[];
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatTooltipModule,
    TranslatePipe,
    LanguageSwitcher,
    SidebarPanelIcon
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss'
})
export class DashboardLayout implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly languageService = inject(LanguageService);

  private readonly navSections: NavSection[] = [
    {
      labelKey: 'NAV.SECTIONS.OPERATIONS',
      items: [
        {
          labelKey: 'NAV.DASHBOARD',
          route: '/dashboard',
          icon: 'space_dashboard',
          roles: [AppRoles.Admin, AppRoles.WarehouseManager]
        },
        {
          labelKey: 'NAV.INVENTORY',
          route: '/inventory',
          icon: 'inventory_2',
          roles: [AppRoles.Admin, AppRoles.WarehouseManager]
        },
        {
          labelKey: 'NAV.CATALOG',
          route: '/catalog',
          icon: 'category',
          roles: [AppRoles.Admin]
        }
      ]
    },
    {
      labelKey: 'NAV.SECTIONS.SALES',
      items: [
        {
          labelKey: 'NAV.ORDERS',
          route: '/orders',
          icon: 'receipt_long',
          roles: [AppRoles.Admin, AppRoles.WarehouseManager]
        },
        {
          labelKey: 'NAV.PAYMENTS',
          route: '/payments',
          icon: 'payments',
          roles: [AppRoles.Admin, AppRoles.WarehouseManager]
        },
        {
          labelKey: 'NAV.CLIENTS',
          route: '/clients',
          icon: 'groups',
          roles: [AppRoles.Admin]
        },
        {
          labelKey: 'NAV.SUPPLIERS',
          route: '/suppliers',
          icon: 'local_shipping',
          roles: [AppRoles.Admin, AppRoles.WarehouseManager]
        }
      ]
    },
    {
      labelKey: 'NAV.SECTIONS.FINANCE',
      items: [
        {
          labelKey: 'NAV.TREASURY',
          route: '/treasury',
          icon: 'account_balance',
          roles: [AppRoles.Admin]
        }
      ]
    },
    {
      labelKey: 'NAV.SECTIONS.ADMINISTRATION',
      items: [
        {
          labelKey: 'NAV.USERS_ROLES',
          route: '/users',
          icon: 'manage_accounts',
          roles: [AppRoles.Admin]
        },
        {
          labelKey: 'NAV.SETTINGS',
          route: '/settings',
          icon: 'settings',
          roles: [AppRoles.Admin]
        }
      ]
    }
  ];

  private readonly isMobileLayout = toSignal(
    this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(map((r) => r.matches)),
    { initialValue: false }
  );

  protected readonly sidebarExpanded = signal(true);
  protected readonly currentUser = this.authService.currentUser;
  protected readonly direction = this.languageService.direction;
  protected readonly isOverlayMode = computed(() => this.isMobileLayout());
  protected readonly showOverlayBackdrop = computed(
    () => this.isOverlayMode() && this.sidebarExpanded()
  );
  protected readonly visibleSections = computed(() => {
    const role = this.currentUser()?.role;
    if (!role) {
      return [];
    }

    return this.navSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => item.roles.includes(role))
      }))
      .filter((section) => section.items.length > 0);
  });

  ngOnInit(): void {
    if (this.isMobileLayout()) {
      this.sidebarExpanded.set(false);
    }
  }

  toggleSidebar(): void {
    this.sidebarExpanded.update((expanded) => !expanded);
  }

  closeOverlaySidebar(): void {
    if (this.isOverlayMode()) {
      this.sidebarExpanded.set(false);
    }
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }

  getUserInitials(email: string): string {
    const localPart = email.split('@')[0] ?? email;
    return localPart.slice(0, 2).toUpperCase();
  }
}
