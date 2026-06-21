import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AppRoles } from '../../../core/constants/app-roles';
import { STORAGE_KEYS } from '../../../core/config/api.config';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatSnackBarModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly loading = signal(false);
  protected readonly adminBlocked = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.adminBlocked.set(this.route.snapshot.queryParamMap.get('adminBlocked') === '1');

    const rememberedEmail = localStorage.getItem(STORAGE_KEYS.rememberEmail);
    if (rememberedEmail) {
      this.form.patchValue({ email: rememberedEmail });
    }
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected emailError(): string | null {
    const control = this.form.controls.email;
    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Email is required';
    }

    if (control.hasError('email')) {
      return 'Enter a valid email';
    }

    return null;
  }

  protected passwordError(): string | null {
    const control = this.form.controls.password;
    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Password is required';
    }

    return null;
  }

  submit(): void {
    if (this.form.invalid || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.adminBlocked.set(false);

    this.authService.login({ email, password }).subscribe({
      next: (response) => {
        if (response.role === AppRoles.Admin) {
          void this.authService.logout().then(() => {
            this.loading.set(false);
            this.adminBlocked.set(true);
            this.openSnackBar('Please use the Admin System.');
          });
          return;
        }

        if (response.role !== AppRoles.WarehouseManager) {
          void this.authService.logout().then(() => {
            this.loading.set(false);
            this.openSnackBar('This account is not authorized for the Warehouse app.');
          });
          return;
        }

        localStorage.setItem(STORAGE_KEYS.rememberEmail, email);

        void this.router.navigateByUrl('/dashboard', { replaceUrl: true }).finally(() => {
          this.loading.set(false);
        });
      },
      error: (error: HttpErrorResponse | Error) => {
        this.loading.set(false);
        const message =
          error instanceof HttpErrorResponse
            ? String(error.error?.message ?? error.error?.Message ?? 'Login failed.')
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
