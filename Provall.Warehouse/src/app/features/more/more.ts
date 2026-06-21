import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-more',
  templateUrl: './more.html',
  styleUrl: './more.scss'
})
export class More {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected navigate(path: string): void {
    void this.router.navigate([path]);
  }

  protected async logout(): Promise<void> {
    await this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
