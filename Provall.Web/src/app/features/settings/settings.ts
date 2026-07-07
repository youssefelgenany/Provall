import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

import { environment } from '../../../environments/environment';
import { systemPath } from '../../core/constants/app-paths';
import { AppRoles } from '../../core/constants/app-roles';
import { LanguageService } from '../../core/services/language.service';
import { UsersService } from '../users/services/users.service';

@Component({
  selector: 'app-settings',
  imports: [RouterLink, MatButtonModule, MatIconModule, TranslatePipe],
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {
  private readonly usersService = inject(UsersService);
  private readonly languageService = inject(LanguageService);

  protected readonly loadingUsers = signal(true);
  protected readonly usersSummary = signal({ totalUsers: 0, activeUsers: 0, adminUsers: 0 });
  readonly systemUsersPath = systemPath('/users');

  protected readonly companyNameEn = signal('Provall');
  protected readonly companyNameAr = signal('??????');
  protected readonly companyEmail = signal('info@provall.com');
  protected readonly companyPhone = signal('+20 10 0000 0000');
  protected readonly companyAddress = signal('Cairo, Egypt');
  protected readonly companyLogo = signal('assets/branding/provall-logo.png');
  protected readonly website = signal('https://provall.com');
  protected readonly taxNumber = signal('');

  protected readonly defaultCurrency = signal('EGP');
  protected readonly defaultLanguage = signal('en');
  protected readonly dateFormat = signal('dd/MM/yyyy');
  protected readonly timeZone = signal('Africa/Cairo');

  protected readonly requireTreasuryPinEveryVisit = signal(true);
  protected readonly autoLogoutMinutes = signal(30);

  protected readonly pdfLanguageDefault = signal('Both');
  protected readonly theme = signal('Light');

  protected readonly appVersion = signal('v1.0.0');
  protected readonly dbVersion = signal('SQL Server 2022');
  protected readonly environmentName = signal(environment.production ? 'Production' : 'Development');
  protected readonly buildDate = signal(new Date().toISOString().slice(0, 10));

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly currencies = ['EGP'];
  protected readonly languages = [
    { value: 'en', labelKey: 'SETTINGS_PAGE.OPTIONS.ENGLISH' },
    { value: 'ar', labelKey: 'SETTINGS_PAGE.OPTIONS.ARABIC' }
  ];
  protected readonly dateFormats = ['dd/MM/yyyy', 'MM/dd/yyyy', 'yyyy-MM-dd'];
  protected readonly timeZones = ['Africa/Cairo', 'UTC'];
  protected readonly pdfLanguageOptions = ['English', 'Arabic', 'Both'];
  protected readonly themeOptions = ['Light', 'Dark'];

  protected readonly adminAccounts = computed(() => this.usersSummary().adminUsers);

  constructor() {
    this.usersService.getSummary().subscribe({
      next: (summary) => {
        this.usersSummary.set({
          totalUsers: Number(summary.totalUsers ?? 0),
          activeUsers: Number(summary.activeUsers ?? 0),
          adminUsers: Number(summary.adminUsers ?? 0)
        });
        this.loadingUsers.set(false);
      },
      error: () => this.loadingUsers.set(false)
    });
  }

  onLanguageChange(value: string): void {
    if (value === 'en' || value === 'ar') {
      this.defaultLanguage.set(value);
      this.languageService.setLanguage(value);
    }
  }

  changeTreasuryPin(): void {}
  exportBackup(): void {}
  importBackup(): void {}

  isAdminOnlySection(): boolean {
    return true;
  }

  hasAdminRole(role: string): boolean {
    return role === AppRoles.Admin;
  }
}
