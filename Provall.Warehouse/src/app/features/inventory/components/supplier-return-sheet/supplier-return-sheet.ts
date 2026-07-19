import {
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { TranslationService } from '../../../../core/i18n/translation.service';
import { BottomSheet } from '../../../../shared/components/bottom-sheet/bottom-sheet';
import { ProvallFormField } from '../../../../shared/components/provall-form-field/provall-form-field';
import { LocalizeNumberPipe } from '../../../../shared/pipes/localize-number.pipe';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import {
  SupplierReturnMethod,
  WarehouseProductBatch
} from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { formatSupplierLabel } from '../../utils/inventory-display.util';

export interface SupplierReturnSheetContext {
  batch: WarehouseProductBatch;
  productName: string;
}

@Component({
  selector: 'app-supplier-return-sheet',
  imports: [ReactiveFormsModule, BottomSheet, ProvallFormField, TranslatePipe, LocalizeNumberPipe],
  templateUrl: './supplier-return-sheet.html',
  styleUrl: './supplier-return-sheet.scss'
})
export class SupplierReturnSheet {
  private readonly inventoryService = inject(InventoryService);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(TranslationService);

  readonly open = input(false);
  readonly context = input<SupplierReturnSheetContext | null>(null);

  readonly closed = output<void>();
  readonly returned = output<void>();

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly saveError = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    returnType: ['full' as 'full' | 'partial', Validators.required],
    returnedQuantity: [0, [Validators.required, Validators.min(0.01)]],
    returnMethod: ['RefundNow' as SupplierReturnMethod, Validators.required],
    notes: ['']
  });

  protected readonly remainingQuantity = computed(() => this.context()?.batch.quantity ?? 0);

  protected readonly batchNumber = computed(() => this.context()?.batch.batchNumber ?? '—');

  protected readonly productName = computed(() => this.context()?.productName ?? '—');

  protected readonly supplierName = computed(() => {
    const batch = this.context()?.batch;
    if (!batch) {
      return '—';
    }

    return formatSupplierLabel({
      supplierNameEn: batch.supplierNameEn ?? '',
      supplierNameAr: batch.supplierNameAr ?? ''
    });
  });

  constructor() {
    effect(() => {
      if (this.open() && this.context()) {
        this.resetForm();
      }
    });

    this.form.controls.returnType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => {
        if (type === 'full') {
          this.form.controls.returnedQuantity.setValue(this.remainingQuantity());
          this.form.controls.returnedQuantity.disable({ emitEvent: false });
        } else {
          this.form.controls.returnedQuantity.enable({ emitEvent: false });
        }
      });

    this.form.controls.returnedQuantity.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((qty) => {
        const remaining = this.remainingQuantity();
        const capped = Math.min(Math.max(Number(qty) || 0, 0), remaining);
        if (capped !== Number(qty)) {
          this.form.controls.returnedQuantity.setValue(capped, { emitEvent: false });
        }

        const isFull = capped >= remaining && remaining > 0;
        if (isFull && this.form.controls.returnType.value !== 'full') {
          this.form.controls.returnType.setValue('full', { emitEvent: false });
          this.form.controls.returnedQuantity.disable({ emitEvent: false });
        } else if (!isFull && this.form.controls.returnType.value !== 'partial') {
          this.form.controls.returnType.setValue('partial', { emitEvent: false });
        }
      });
  }

  protected quantityError(): string | null {
    const control = this.form.controls.returnedQuantity;
    if (!this.submitted() && !control.touched) {
      return null;
    }

    const qty = Number(control.value);
    if (!Number.isFinite(qty) || qty <= 0) {
      return this.i18n.t('inventory.return.errors.qtyRequired');
    }

    if (qty > this.remainingQuantity()) {
      return this.i18n.t('inventory.return.errors.qtyExceeds');
    }

    return null;
  }

  protected close(): void {
    this.closed.emit();
  }

  protected canSubmit(): boolean {
    if (this.submitting() || this.remainingQuantity() <= 0) {
      return false;
    }

    const qty = Number(this.form.getRawValue().returnedQuantity);
    return Number.isFinite(qty) && qty > 0 && qty <= this.remainingQuantity();
  }

  protected submit(): void {
    this.submitted.set(true);
    this.saveError.set(null);

    const batch = this.context()?.batch;
    if (!batch || !this.canSubmit()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    this.submitting.set(true);
    this.inventoryService
      .createSupplierReturn({
        productBatchId: batch.productBatchId,
        returnedQuantity: Number(raw.returnedQuantity),
        returnMethod: raw.returnMethod,
        notes: raw.notes.trim() || null
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          this.returned.emit();
          this.close();
        },
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.return.errors.requestFailed')
          );
        }
      });
  }

  private resetForm(): void {
    const remaining = this.remainingQuantity();
    this.submitted.set(false);
    this.saveError.set(null);
    this.form.reset({
      returnType: 'full',
      returnedQuantity: remaining,
      returnMethod: 'RefundNow',
      notes: ''
    });
    this.form.controls.returnedQuantity.disable({ emitEvent: false });
  }
}
