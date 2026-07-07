import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AppRoles } from '../../../core/constants/app-roles';
import { STORAGE_KEYS } from '../../../core/config/api.config';
import { TranslationService } from '../../../core/i18n/translation.service';
import { AuthService } from '../../../core/services/auth.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatSnackBarModule, TranslatePipe],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(false);
  protected readonly adminBlocked = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    identifier: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.adminBlocked.set(this.route.snapshot.queryParamMap.get('adminBlocked') === '1');

    const rememberedIdentifier =
      localStorage.getItem(STORAGE_KEYS.rememberIdentifier) ??
      localStorage.getItem(STORAGE_KEYS.rememberEmail);
    if (rememberedIdentifier) {
      this.form.patchValue({ identifier: rememberedIdentifier });
    }
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected identifierError(): string | null {
    const control = this.form.controls.identifier;
    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return this.i18n.t('login.error.identifierRequired');
    }

    return null;
  }

  protected passwordError(): string | null {
    const control = this.form.controls.password;
    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return this.i18n.t('login.error.passwordRequired');
    }

    return null;
  }

  submit(): void {
    if (this.form.invalid || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    const { identifier, password } = this.form.getRawValue();
    this.loading.set(true);
    this.adminBlocked.set(false);

    this.authService.login({ identifier, email: identifier, password }).subscribe({
      next: (response) => {
        if (response.role === AppRoles.Admin) {
          void this.authService.logout().then(() => {
            this.loading.set(false);
            this.adminBlocked.set(true);
            this.openSnackBar(this.i18n.t('login.adminBlocked'));
          });
          return;
        }

        if (response.role !== AppRoles.WarehouseManager) {
          void this.authService.logout().then(() => {
            this.loading.set(false);
            this.openSnackBar(this.i18n.t('login.error.unauthorizedWarehouse'));
          });
          return;
        }

        localStorage.setItem(STORAGE_KEYS.rememberIdentifier, identifier);

        void this.router.navigateByUrl('/dashboard', { replaceUrl: true }).finally(() => {
          this.loading.set(false);
        });
      },
      error: (error: HttpErrorResponse | Error) => {
        this.loading.set(false);
        const message =
          error instanceof HttpErrorResponse
            ? String(error.error?.message ?? error.error?.Message ?? this.i18n.t('login.error.failed'))
            : error.message;
        this.openSnackBar(message);
      }
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, undefined, {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }
}
