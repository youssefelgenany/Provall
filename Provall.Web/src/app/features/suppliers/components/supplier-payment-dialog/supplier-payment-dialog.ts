import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { resolveApiErrorMessage } from '../../../../core/utils/api-error.util';
import { LanguageService } from '../../../../core/services/language.service';
import { ProvallDatePicker } from '../../../../shared/components/form-dialog/provall-date-picker';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { formatCurrency } from '../../../clients/utils/currency-format.util';
import { Supplier } from '../../models/suppliers.models';
import { SuppliersService } from '../../services/suppliers.service';
import { supplierDisplayName } from '../../utils/suppliers-api.util';

export interface SupplierPaymentDialogData {
  supplier: Supplier;
}

@Component({
  selector: 'app-supplier-payment-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    ProvallDatePicker,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField
  ],
  templateUrl: './supplier-payment-dialog.html',
  styleUrl: './supplier-payment-dialog.scss'
})
export class SupplierPaymentDialog {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<SupplierPaymentDialog, boolean>);
  private readonly suppliersService = inject(SuppliersService);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<SupplierPaymentDialogData>(MAT_DIALOG_DATA);

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly paymentAmount = signal(0);
  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly form = this.fb.nonNullable.group({
    amount: [null as number | null, [Validators.required, Validators.min(0.01)]],
    paymentDate: [new Date().toISOString().slice(0, 10), Validators.required],
    notes: ['']
  });

  protected readonly preview = computed(() => {
    const amount = this.paymentAmount();
    const debt = this.data.supplier.currentDebt;
    const credit = this.data.supplier.currentCredit;

    if (debt > 0) {
      const remainingDebt = Math.max(0, debt - amount);
      const extraCredit = Math.max(0, amount - debt);
      return {
        mode: 'debt' as const,
        currentDebt: debt,
        currentCredit: credit,
        paymentAmount: amount,
        remainingDebt,
        remainingCredit: credit + extraCredit,
        extraCredit,
        hasOverpay: extraCredit > 0
      };
    }

    return {
      mode: 'credit' as const,
      currentDebt: debt,
      currentCredit: credit,
      paymentAmount: amount,
      remainingDebt: 0,
      remainingCredit: credit + amount,
      extraCredit: 0,
      hasOverpay: false
    };
  });

  constructor() {
    this.form.controls.amount.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      this.paymentAmount.set(Number(value) || 0);
    });
  }

  supplierLabel(): string {
    return supplierDisplayName(this.data.supplier, this.currentLanguage());
  }

  formatMoney(amount: number): string {
    return formatCurrency(amount, this.currentLanguage());
  }

  onPaymentDateChange(value: string): void {
    this.form.controls.paymentDate.setValue(value);
    this.form.controls.paymentDate.markAsTouched();
    this.form.controls.paymentDate.updateValueAndValidity();
  }

  hasError(controlName: 'amount' | 'paymentDate'): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  save(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.saving.set(true);
    this.apiError.set(null);

    this.suppliersService
      .recordPayment(this.data.supplier.supplierId, {
        amount: Number(raw.amount),
        paymentMethod: 'Cash',
        notes: raw.notes.trim() || null
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: (error: unknown) =>
          this.apiError.set(
            resolveApiErrorMessage(error, this.translate.instant('SUPPLIERS.PAYMENTS.ERROR'))
          )
      });
  }
}
