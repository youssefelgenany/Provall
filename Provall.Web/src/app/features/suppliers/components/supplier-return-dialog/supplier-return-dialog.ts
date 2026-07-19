import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { AuthService } from '../../../../core/services/auth.service';
import { LanguageService } from '../../../../core/services/language.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { ProvallNumberPipe } from '../../../../shared/pipes/provall-number.pipe';
import { formatSupplierBilingualLabel, supplierDisplayName } from '../../utils/suppliers-api.util';
import {
  CreateSupplierReturnRequest,
  SupplierReturnDialogData,
  SupplierReturnDialogResult,
  SupplierReturnMethod
} from '../../models/suppliers.models';
import { SupplierReturnsService } from '../../services/supplier-returns.service';

@Component({
  selector: 'app-supplier-return-dialog',
  imports: [
    ProvallNumberPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    TranslatePipe,
    FormDialogShell
  ],
  templateUrl: './supplier-return-dialog.html',
  styleUrl: './supplier-return-dialog.scss'
})
export class SupplierReturnDialog {
  private readonly dialogRef = inject(MatDialogRef<SupplierReturnDialog, SupplierReturnDialogResult>);
  private readonly returnsService = inject(SupplierReturnsService);
  private readonly fb = inject(FormBuilder);
  private readonly snackbar = inject(SnackbarService);
  private readonly authService = inject(AuthService);
  private readonly languageService = inject(LanguageService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly data = inject<SupplierReturnDialogData>(MAT_DIALOG_DATA);

  protected readonly submitting = signal(false);
  protected readonly currentLanguage = this.languageService.currentLanguage;
  protected readonly canOverrideAmount = this.authService.isAdmin();

  protected readonly remainingQuantity = this.data.batch.quantity;
  protected readonly purchasePrice = this.data.batch.purchasePrice;

  protected readonly form = this.fb.nonNullable.group({
    returnType: ['full' as 'full' | 'partial', Validators.required],
    returnedQuantity: [this.data.batch.quantity, [Validators.required, Validators.min(0.01)]],
    returnAmount: [this.roundMoney(this.data.batch.quantity * this.data.batch.purchasePrice), [Validators.min(0)]],
    returnMethod: ['RefundNow' as SupplierReturnMethod, Validators.required],
    notes: ['']
  });

  protected readonly calculatedAmount = computed(() => {
    const qty = Number(this.form.controls.returnedQuantity.value) || 0;
    return this.roundMoney(qty * this.purchasePrice);
  });

  constructor() {
    this.form.controls.returnType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => {
        if (type === 'full') {
          this.form.controls.returnedQuantity.setValue(this.remainingQuantity);
        }
      });

    this.form.controls.returnedQuantity.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((qty) => {
        const capped = Math.min(Math.max(Number(qty) || 0, 0), this.remainingQuantity);
        if (capped !== Number(qty)) {
          this.form.controls.returnedQuantity.setValue(capped, { emitEvent: false });
        }

        const calculated = this.roundMoney(capped * this.purchasePrice);
        if (!this.canOverrideAmount || !this.form.controls.returnAmount.dirty) {
          this.form.controls.returnAmount.setValue(calculated, { emitEvent: false });
        }

        const isFull = capped >= this.remainingQuantity && this.remainingQuantity > 0;
        if (isFull && this.form.controls.returnType.value !== 'full') {
          this.form.controls.returnType.setValue('full', { emitEvent: false });
        } else if (!isFull && this.form.controls.returnType.value !== 'partial') {
          this.form.controls.returnType.setValue('partial', { emitEvent: false });
        }
      });
  }

  supplierLabel(): string {
    if (this.data.supplierName?.trim()) {
      return this.data.supplierName.trim();
    }

    const batch = this.data.batch;
    if (batch.supplierNameEn || batch.supplierNameAr) {
      return this.currentLanguage() === 'ar'
        ? supplierDisplayName(
            {
              supplierNameEn: batch.supplierNameEn ?? '',
              supplierNameAr: batch.supplierNameAr ?? ''
            },
            'ar'
          )
        : formatSupplierBilingualLabel({
            supplierNameEn: batch.supplierNameEn ?? '',
            supplierNameAr: batch.supplierNameAr ?? ''
          });
    }

    return '—';
  }

  productLabel(): string {
    return this.data.productName?.trim() || '—';
  }

  close(): void {
    this.dialogRef.close({ returned: false });
  }

  canSubmit(): boolean {
    if (this.form.invalid || this.submitting() || this.remainingQuantity <= 0) {
      return false;
    }

    const qty = Number(this.form.controls.returnedQuantity.value);
    return Number.isFinite(qty) && qty > 0 && qty <= this.remainingQuantity;
  }

  submit(): void {
    if (!this.canSubmit()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const returnedQuantity = Number(raw.returnedQuantity);
    const calculated = this.roundMoney(returnedQuantity * this.purchasePrice);
    const enteredAmount = this.roundMoney(Number(raw.returnAmount) || 0);

    const payload: CreateSupplierReturnRequest = {
      productBatchId: this.data.batch.productBatchId,
      returnedQuantity,
      returnMethod: raw.returnMethod,
      notes: raw.notes.trim() || null
    };

    if (this.canOverrideAmount && enteredAmount > 0 && enteredAmount !== calculated) {
      payload.returnAmount = enteredAmount;
    }

    this.submitting.set(true);
    this.returnsService
      .createReturn(payload)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (supplierReturn) => {
          this.dialogRef.close({ returned: true, supplierReturn });
        },
        error: (error: unknown) => {
          this.snackbar.showError(error, 'SUPPLIERS.RETURN.ERRORS.REQUEST_FAILED');
        }
      });
  }

  private roundMoney(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
}
