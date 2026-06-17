import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { AuthService } from '../../core/services/auth.service';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';

const REMEMBER_EMAIL_KEY = 'provall_remember_email';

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
    MatSnackBarModule,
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
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);

  protected readonly loading = signal(false);
  protected readonly hidePassword = signal(true);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  ngOnInit(): void {
    const rememberedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);

    if (rememberedEmail) {
      this.form.patchValue({
        email: rememberedEmail,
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

    const { email, password, rememberMe } = this.form.getRawValue();

    this.loading.set(true);

    this.authService.login({ email, password }).subscribe({
      next: () => {
        this.loading.set(false);

        if (rememberMe) {
          localStorage.setItem(REMEMBER_EMAIL_KEY, email);
        } else {
          localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }

        void this.router.navigate(['/dashboard']);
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
    } else if (error.message) {
      this.openSnackBar(error.message);
      return;
    }

    this.translate.get(messageKey).subscribe((message) => {
      this.openSnackBar(message);
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, undefined, {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['login-snackbar']
    });
  }
}
