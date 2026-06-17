import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AppRoles } from '../../../core/constants/app-roles';
import { STORAGE_KEYS } from '../../../core/config/api.config';
import { AuthService } from '../../../core/services/auth.service';
import { ProvallInput } from '../../../shared/components/provall-input/provall-input';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ProvallInput, MatSnackBarModule],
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

  submit(): void {
    if (this.form.invalid || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.adminBlocked.set(false);

    this.authService.login({ email, password }).subscribe({
      next: async (response) => {
        this.loading.set(false);

        if (response.role === AppRoles.Admin) {
          await this.authService.logout();
          this.adminBlocked.set(true);
          this.openSnackBar('Please use the Admin System.');
          return;
        }

        if (response.role !== AppRoles.WarehouseManager) {
          await this.authService.logout();
          this.openSnackBar('This account is not authorized for the Warehouse app.');
          return;
        }

        localStorage.setItem(STORAGE_KEYS.rememberEmail, email);
        void this.router.navigate(['/dashboard']);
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
