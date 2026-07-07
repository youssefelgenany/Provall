import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { AuthService } from '../../core/services/auth.service';
import { SnackbarService } from '../../core/services/snackbar.service';
import { systemPath } from '../../core/constants/app-paths';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';

const REMEMBER_IDENTIFIER_KEY = 'provall_remember_identifier';
const LEGACY_REMEMBER_EMAIL_KEY = 'provall_remember_email';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    LanguageSwitcher
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackbar = inject(SnackbarService);

  protected readonly loading = signal(false);
  protected readonly hidePassword = signal(true);

  protected readonly form = this.fb.nonNullable.group({
    identifier: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  ngOnInit(): void {
    const rememberedIdentifier =
      localStorage.getItem(REMEMBER_IDENTIFIER_KEY) ??
      localStorage.getItem(LEGACY_REMEMBER_EMAIL_KEY);

    if (rememberedIdentifier) {
      this.form.patchValue({
        identifier: rememberedIdentifier,
        rememberMe: true
      });
    }
  }

  togglePasswordVisibility(): void {
    this.hidePassword.update((hidden) => !hidden);
  }

  submit(): void {
    if (this.form.invalid || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    const { identifier, password, rememberMe } = this.form.getRawValue();

    this.loading.set(true);

    this.authService.login({ identifier, email: identifier, password }).subscribe({
      next: () => {
        this.loading.set(false);

        if (rememberMe) {
          localStorage.setItem(REMEMBER_IDENTIFIER_KEY, identifier);
        } else {
          localStorage.removeItem(REMEMBER_IDENTIFIER_KEY);
        }

        void this.router.navigate([systemPath('/dashboard')]);
      },
      error: (error: HttpErrorResponse | Error) => {
        this.loading.set(false);
        this.showLoginError(error);
      }
    });
  }

  private showLoginError(error: HttpErrorResponse | Error): void {
    let messageKey = 'LOGIN.ERRORS.LOGIN_FAILED';

    if (error instanceof HttpErrorResponse) {
      const apiMessage = String(error.error?.message ?? error.error?.Message ?? '').trim();

      if (apiMessage.toLowerCase().includes('disabled')) {
        messageKey = 'LOGIN.ERRORS.ACCOUNT_DISABLED';
      } else if (error.status === 401) {
        messageKey = 'LOGIN.ERRORS.INVALID_CREDENTIALS';
      }
    } else {
      this.snackbar.showError(error, 'LOGIN.ERRORS.LOGIN_FAILED', {
        duration: 5000,
        panelClass: ['login-snackbar']
      });
      return;
    }

    this.snackbar.show(messageKey, undefined, {
      duration: 5000,
      panelClass: ['login-snackbar']
    });
  }
}
