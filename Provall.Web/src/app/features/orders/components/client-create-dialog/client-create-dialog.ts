import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { ClientsService } from '../../../clients/services/clients.service';
import { ClientOption } from '../../models/orders.models';
import { OrdersService } from '../../services/orders.service';

export interface ClientCreateDialogData {
  mode?: 'create' | 'edit';
  context?: 'orders' | 'clients';
  client?: Pick<ClientOption, 'clientId' | 'clientNameEn' | 'clientNameAr' | 'phoneNumber' | 'address'>;
}

export interface ClientCreateDialogResult {
  saved: boolean;
  created?: boolean;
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
  private readonly clientsService = inject(ClientsService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<ClientCreateDialogData>(MAT_DIALOG_DATA, {
    optional: true
  }) ?? { mode: 'create', context: 'orders' };

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly isEditMode = this.data.mode === 'edit';

  protected readonly form = this.fb.nonNullable.group({
    clientNameEn: ['', Validators.required],
    clientNameAr: ['', Validators.required],
    phoneNumber: ['', Validators.required],
    address: ['']
  });

  constructor() {
    if (this.isEditMode && this.data.client) {
      this.form.patchValue({
        clientNameEn: this.data.client.clientNameEn,
        clientNameAr: this.data.client.clientNameAr,
        phoneNumber: this.data.client.phoneNumber ?? '',
        address: this.data.client.address ?? ''
      });
    }
  }

  protected titleKey(): string {
    if (this.isEditMode) {
      return this.i18nPrefix() + '.TITLE_EDIT';
    }

    return this.i18nPrefix() + '.TITLE';
  }

  protected subtitleKey(): string {
    if (this.isEditMode) {
      return this.i18nPrefix() + '.SUBTITLE_EDIT';
    }

    return this.i18nPrefix() + '.SUBTITLE';
  }

  protected saveKey(): string {
    return this.isEditMode ? this.i18nPrefix() + '.SAVE_CHANGES' : this.i18nPrefix() + '.SAVE';
  }

  protected i18nPrefix(): string {
    return this.data.context === 'clients' || this.isEditMode ? 'CLIENTS.MODAL' : 'ORDERS.CLIENT_MODAL';
  }

  hasError(controlName: 'clientNameEn' | 'clientNameAr' | 'phoneNumber'): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  cancel(): void {
    this.dialogRef.close({ saved: false });
  }

  save(): void {
    this.apiError.set(null);
    this.form.markAllAsTouched();

    if (this.form.invalid || this.saving()) {
      return;
    }

    const payload = {
      clientNameEn: this.form.controls.clientNameEn.value.trim(),
      clientNameAr: this.form.controls.clientNameAr.value.trim(),
      phoneNumber: this.form.controls.phoneNumber.value.trim(),
      address: this.form.controls.address.value.trim() || null
    };

    this.saving.set(true);

    const request$ =
      this.isEditMode && this.data.client
        ? this.clientsService.updateClient(this.data.client.clientId, payload)
        : this.ordersService.createClient({
            ...payload,
            openingBalance: 0
          });

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (client) =>
        this.dialogRef.close({
          saved: true,
          created: !this.isEditMode,
          client
        }),
      error: (error: unknown) => {
        this.apiError.set(
          resolveLocalizedApiErrorMessage(
            error,
            this.translate,
            this.isEditMode
              ? 'CLIENTS.MODAL.ERRORS.UPDATE_FAILED'
              : this.i18nPrefix() + '.ERRORS.REQUEST_FAILED'
          )
        );
      }
    });
  }
}
