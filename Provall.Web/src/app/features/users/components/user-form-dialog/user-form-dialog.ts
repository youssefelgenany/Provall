import { HttpErrorResponse } from '@angular/common/http';
import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { AppRoles, MANAGEABLE_ROLES, AppRole } from '../../../../core/constants/app-roles';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import {
  UserFormDialogData,
  UserFormDialogResult
} from '../../models/users.models';
import { UsersService } from '../../services/users.service';
import { userRoleKey } from '../../utils/users-api.util';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-user-form-dialog',
  imports: [
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField
  ],
  templateUrl: './user-form-dialog.html',
  styleUrl: './user-form-dialog.scss'
})
export class UserFormDialog {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<UserFormDialog, UserFormDialogResult>);
  private readonly usersService = inject(UsersService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<UserFormDialogData>(MAT_DIALOG_DATA);

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly isEditMode = this.data.mode === 'edit';
  protected readonly roles = MANAGEABLE_ROLES;
  protected readonly AppRoles = AppRoles;

  protected readonly form = this.fb.nonNullable.group(
    {
      username: ['', Validators.required],
      email: [''],
      password: [''],
      confirmPassword: [''],
      role: [MANAGEABLE_ROLES[0], Validators.required],
      isActive: [true]
    },
    { validators: passwordsMatch }
  );

  constructor() {
    if (this.isEditMode && this.data.user) {
      this.form.patchValue({
        username: this.data.user.username,
        email: this.data.user.email ?? '',
        role: this.data.user.role as AppRole,
        isActive: this.data.user.isActive
      });
      this.form.controls.password.clearValidators();
      this.form.controls.confirmPassword.clearValidators();
      this.form.controls.password.updateValueAndValidity();
      this.form.controls.confirmPassword.updateValueAndValidity();
    } else {
      this.form.controls.password.setValidators([Validators.required, Validators.minLength(8)]);
      this.form.controls.confirmPassword.setValidators([Validators.required, Validators.minLength(8)]);
    }

    this.configureEmailForRole(this.form.controls.role.value as AppRole);
    this.form.controls.role.valueChanges.subscribe((role) => {
      this.configureEmailForRole(role as AppRole);
    });
  }

  isWarehouseManager(): boolean {
    return this.form.controls.role.value === AppRoles.WarehouseManager;
  }

  roleLabel(role: string): string {
    return userRoleKey(role);
  }

  hasError(controlName: 'username' | 'email' | 'password' | 'confirmPassword' | 'role'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  hasPasswordMismatch(): boolean {
    return this.form.hasError('passwordMismatch') && this.form.controls.confirmPassword.touched;
  }

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const basePayload = {
      username: raw.username.trim(),
      role: raw.role,
      isActive: raw.isActive
    };

    this.saving.set(true);
    this.apiError.set(null);

    const request$ =
      this.isEditMode && this.data.user
        ? this.usersService.updateUser(this.data.user.userId, {
            ...basePayload,
            ...(this.isWarehouseManager() ? {} : { email: raw.email.trim() })
          })
        : this.usersService.createUser({
            ...basePayload,
            ...(this.isWarehouseManager() ? {} : { email: raw.email.trim() }),
            password: raw.password
          });

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => this.dialogRef.close({ saved: true }),
      error: (error: HttpErrorResponse | Error) => {
        this.apiError.set(
          resolveLocalizedApiErrorMessage(error, this.translate, 'USERS.ERRORS.SAVE_FAILED')
        );
      }
    });
  }

  private configureEmailForRole(role: AppRole): void {
    const emailControl = this.form.controls.email;

    if (role === AppRoles.WarehouseManager) {
      emailControl.setValue('');
      emailControl.clearValidators();
    } else {
      emailControl.setValidators([Validators.required, Validators.email]);
    }

    emailControl.updateValueAndValidity();
  }
}
