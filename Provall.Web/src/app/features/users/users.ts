import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { MANAGEABLE_ROLES } from '../../core/constants/app-roles';
import { AuthService } from '../../core/services/auth.service';
import { LanguageService } from '../../core/services/language.service';
import { formatLocalizedNumber } from '../../shared/utils/arabic-numeric.util';
import { ResetPasswordDialog } from './components/reset-password-dialog/reset-password-dialog';
import { UserFormDialog } from './components/user-form-dialog/user-form-dialog';
import {
  AppUser,
  ResetPasswordDialogData,
  ResetPasswordDialogResult,
  UserFormDialogData,
  UserFormDialogResult,
  UserRoleFilter,
  UserStatusFilter,
  UserSummary
} from './models/users.models';
import { UsersService } from './services/users.service';
import { matchesUserSearch, userRoleKey } from './utils/users-api.util';

interface SummaryCard {
  key: string;
  labelKey: string;
  icon: string;
  value: string;
}

@Component({
  selector: 'app-users',
  imports: [
    DatePipe,
    FormsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatOptionModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTooltipModule,
    TranslatePipe
  ],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class Users {
  private readonly usersService = inject(UsersService);
  private readonly authService = inject(AuthService);
  private readonly languageService = inject(LanguageService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly actionLoadingId = signal<number | null>(null);
  protected readonly users = signal<AppUser[]>([]);
  protected readonly summary = signal<UserSummary | null>(null);
  protected readonly searchQuery = signal('');
  protected readonly roleFilter = signal<UserRoleFilter>('ALL');
  protected readonly statusFilter = signal<UserStatusFilter>('ALL');
  protected readonly expandedUserId = signal<number | null>(null);

  protected readonly roles = MANAGEABLE_ROLES;

  protected readonly filteredUsers = computed(() => {
    const query = this.searchQuery();
    const role = this.roleFilter();
    const status = this.statusFilter();

    return this.users().filter((user) => {
      if (!matchesUserSearch(user, query)) {
        return false;
      }

      if (role !== 'ALL' && user.role !== role) {
        return false;
      }

      if (status === 'ACTIVE' && !user.isActive) {
        return false;
      }

      if (status === 'DISABLED' && user.isActive) {
        return false;
      }

      return true;
    });
  });

  protected readonly summaryCards = computed<SummaryCard[]>(() => {
    const data = this.summary();
    if (!data) {
      return [];
    }

    const lang = this.languageService.currentLanguage();

    return [
      {
        key: 'total',
        labelKey: 'USERS.SUMMARY.TOTAL_USERS',
        icon: 'groups',
        value: formatLocalizedNumber(data.totalUsers, lang)
      },
      {
        key: 'active',
        labelKey: 'USERS.SUMMARY.ACTIVE_USERS',
        icon: 'person_check',
        value: formatLocalizedNumber(data.activeUsers, lang)
      },
      {
        key: 'disabled',
        labelKey: 'USERS.SUMMARY.DISABLED_USERS',
        icon: 'person_off',
        value: formatLocalizedNumber(data.disabledUsers, lang)
      },
      {
        key: 'admins',
        labelKey: 'USERS.SUMMARY.ADMINS',
        icon: 'admin_panel_settings',
        value: formatLocalizedNumber(data.adminUsers, lang)
      }
    ];
  });

  ngOnInit(): void {
    this.loadPageData();
  }

  roleLabel(role: string): string {
    return userRoleKey(role);
  }

  isExpanded(userId: number): boolean {
    return this.expandedUserId() === userId;
  }

  isCurrentUser(user: AppUser): boolean {
    return this.authService.getCurrentUser()?.userId === user.userId;
  }

  hasActiveFilters(): boolean {
    return !!this.searchQuery().trim() || this.roleFilter() !== 'ALL' || this.statusFilter() !== 'ALL';
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  onRoleChange(value: UserRoleFilter): void {
    this.roleFilter.set(value);
  }

  onStatusChange(value: UserStatusFilter): void {
    this.statusFilter.set(value);
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.roleFilter.set('ALL');
    this.statusFilter.set('ALL');
  }

  toggleDetails(user: AppUser): void {
    this.expandedUserId.update((current) => (current === user.userId ? null : user.userId));
  }

  openCreateDialog(): void {
    this.dialog
      .open<UserFormDialog, UserFormDialogData, UserFormDialogResult>(UserFormDialog, {
        width: '640px',
        maxWidth: '95vw',
        maxHeight: '92vh',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { mode: 'create' }
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.loadPageData();
          this.snackBar.open(this.translate.instant('USERS.SUCCESS.CREATED'), 'Close', { duration: 3000 });
        }
      });
  }

  openEditDialog(user: AppUser): void {
    this.dialog
      .open<UserFormDialog, UserFormDialogData, UserFormDialogResult>(UserFormDialog, {
        width: '640px',
        maxWidth: '95vw',
        maxHeight: '92vh',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { mode: 'edit', user }
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.loadPageData();
          this.snackBar.open(this.translate.instant('USERS.SUCCESS.UPDATED'), 'Close', { duration: 3000 });
        }
      });
  }

  openResetPasswordDialog(user: AppUser): void {
    this.dialog
      .open<ResetPasswordDialog, ResetPasswordDialogData, ResetPasswordDialogResult>(ResetPasswordDialog, {
        width: '520px',
        maxWidth: '95vw',
        maxHeight: '92vh',
        autoFocus: false,
        panelClass: 'provall-form-dialog-panel',
        data: { userId: user.userId, username: user.username }
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.saved) {
          this.snackBar.open(this.translate.instant('USERS.SUCCESS.PASSWORD_RESET'), 'Close', { duration: 3000 });
        }
      });
  }

  disableUser(user: AppUser): void {
    if (this.actionLoadingId() !== null) {
      return;
    }

    this.actionLoadingId.set(user.userId);
    this.usersService
      .disableUser(user.userId)
      .pipe(finalize(() => this.actionLoadingId.set(null)))
      .subscribe({
        next: () => {
          this.loadPageData();
          this.snackBar.open(this.translate.instant('USERS.SUCCESS.DISABLED'), 'Close', { duration: 3000 });
        },
        error: (error: Error) => {
          this.snackBar.open(error.message || this.translate.instant('USERS.ERRORS.DISABLE_FAILED'), 'Close', {
            duration: 4000
          });
        }
      });
  }

  enableUser(user: AppUser): void {
    if (this.actionLoadingId() !== null) {
      return;
    }

    this.actionLoadingId.set(user.userId);
    this.usersService
      .enableUser(user.userId)
      .pipe(finalize(() => this.actionLoadingId.set(null)))
      .subscribe({
        next: () => {
          this.loadPageData();
          this.snackBar.open(this.translate.instant('USERS.SUCCESS.ENABLED'), 'Close', { duration: 3000 });
        },
        error: (error: Error) => {
          this.snackBar.open(error.message || this.translate.instant('USERS.ERRORS.ENABLE_FAILED'), 'Close', {
            duration: 4000
          });
        }
      });
  }

  loadPageData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.usersService
      .getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (rows) => this.users.set(rows),
        error: () => this.loadError.set(true)
      });

    this.usersService.getSummary().subscribe({
      next: (data) =>
        this.summary.set({
          totalUsers: Number(data.totalUsers ?? 0),
          activeUsers: Number(data.activeUsers ?? 0),
          disabledUsers: Number(data.disabledUsers ?? 0),
          adminUsers: Number(data.adminUsers ?? 0)
        }),
      error: () => this.summary.set(null)
    });
  }
}
