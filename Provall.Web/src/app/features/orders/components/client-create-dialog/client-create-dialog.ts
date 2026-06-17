import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { ClientOption } from '../../models/orders.models';
import { OrdersService } from '../../services/orders.service';

export interface ClientCreateDialogResult {
  created: boolean;
  client?: ClientOption;
}

@Component({
  selector: 'app-client-create-dialog',
  imports: [
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField
  ],
  templateUrl: './client-create-dialog.html',
  styleUrl: './client-create-dialog.scss'
})
export class ClientCreateDialog {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<ClientCreateDialog, ClientCreateDialogResult>);
  private readonly ordersService = inject(OrdersService);
  private readonly translate = inject(TranslateService);

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    clientNameEn: ['', Validators.required],
    clientNameAr: ['', Validators.required],
    phoneNumber: ['', Validators.required],
    address: ['']
  });

  hasError(controlName: 'clientNameEn' | 'clientNameAr' | 'phoneNumber'): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  cancel(): void {
    this.dialogRef.close({ created: false });
  }

  save(): void {
    this.apiError.set(null);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    this.saving.set(true);

    this.ordersService
      .createClient({
        clientNameEn: this.form.controls.clientNameEn.value.trim(),
        clientNameAr: this.form.controls.clientNameAr.value.trim(),
        phoneNumber: this.form.controls.phoneNumber.value.trim(),
        address: this.form.controls.address.value.trim() || null,
        openingBalance: 0
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (client) => this.dialogRef.close({ created: true, client }),
        error: (error: unknown) => {
          const message =
            error instanceof HttpErrorResponse
              ? (error.error?.message as string | undefined)
              : error instanceof Error
                ? error.message
                : null;

          this.apiError.set(
            message?.trim() || this.translate.instant('ORDERS.CLIENT_MODAL.ERRORS.REQUEST_FAILED')
          );
        }
      });
  }
}
