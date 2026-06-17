import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { ProvallCard } from '../../shared/components/provall-card/provall-card';

@Component({
  selector: 'app-profile',
  imports: [PageHeader, ProvallCard],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly user = this.authService.getCurrentUser();

  protected async logout(): Promise<void> {
    await this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
