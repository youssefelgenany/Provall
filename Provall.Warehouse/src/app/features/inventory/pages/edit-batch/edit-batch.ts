import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { MobileHeaderService } from '../../../../core/services/mobile-header.service';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallInput } from '../../../../shared/components/provall-input/provall-input';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { WarehouseProductBatch, WarehouseSupplier } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { formatSupplierLabel } from '../../utils/inventory-display.util';
import { formatMonthYear, parseMonthYear } from '../../utils/inventory-status.util';

@Component({
  selector: 'app-edit-batch',
  imports: [ReactiveFormsModule, PageState, ProvallInput, TranslatePipe],
  templateUrl: './edit-batch.html',
  styleUrl: '../add-batch/batch-form.scss'
})
export class EditBatch implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);
  private readonly mobileHeader = inject(MobileHeaderService);
  private readonly fb = inject(FormBuilder);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly saveError = signal<string | null>(null);
  protected readonly batch = signal<WarehouseProductBatch | null>(null);
  protected readonly suppliers = signal<WarehouseSupplier[]>([]);

  protected readonly form = this.fb.group({
    quantity: ['', [Validators.required, Validators.min(0.01)]],
    expiryDate: ['', Validators.required],
    supplierId: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected supplierLabel(supplier: WarehouseSupplier): string {
    return formatSupplierLabel(supplier);
  }

  protected batchNumber(): string {
    return this.batch()?.batchNumber ?? '—';
  }

  protected goBack(): void {
    const batch = this.batch();
    if (batch) {
      void this.router.navigate(['/inventory', batch.productInventoryId]);
      return;
    }

    void this.router.navigate(['/inventory']);
  }

  protected save(): void {
    this.saveError.set(null);

    const batch = this.batch();
    if (!batch || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const expiry = parseMonthYear(raw.expiryDate ?? '');
    if (!expiry) {
      this.saveError.set(this.i18n.t('inventory.batch.expiryFormatError'));
      return;
    }

    this.saving.set(true);

    this.inventoryService
      .updateBatch(batch.productBatchId, {
        batchNumber: batch.batchNumber,
        quantity: Number(raw.quantity),
        sellingPrice: batch.sellingPrice,
        supplierId: Number(raw.supplierId),
        productionMonthNumber: batch.productionMonthNumber,
        productionYear: batch.productionYear,
        expiryMonthNumber: expiry.month,
        expiryYear: expiry.year
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.goBack(),
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.batch.updateError')
          );
        }
      });
  }

  private loadData(): void {
    const productId = Number(this.route.snapshot.paramMap.get('id'));
    const batchId = Number(this.route.snapshot.paramMap.get('batchId'));
    if (!productId || !batchId) {
      this.loading.set(false);
      this.batch.set(null);
      return;
    }

    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      batch: this.inventoryService.getBatch(batchId),
      suppliers: this.inventoryService.getSuppliers()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ batch, suppliers }) => {
          if (batch.productInventoryId !== productId) {
            this.batch.set(null);
            return;
          }

          this.batch.set(batch);
          this.suppliers.set(suppliers);
          this.form.patchValue({
            quantity: String(batch.quantity),
            expiryDate: formatMonthYear(batch.expiryMonthNumber, batch.expiryYear),
            supplierId: this.findSupplierId(suppliers, batch)
          });
          this.mobileHeader.setPageHeader({
            title: this.i18n.t('inventory.batch.editTitle'),
            subtitle: batch.batchNumber
          });
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.batch.set(null);
          this.suppliers.set([]);
        }
      });
  }

  private findSupplierId(suppliers: WarehouseSupplier[], batch: WarehouseProductBatch): string {
    const match = suppliers.find(
      (supplier) =>
        supplier.supplierNameEn === batch.supplierNameEn && supplier.supplierNameAr === batch.supplierNameAr
    );

    return match ? String(match.supplierId) : '';
  }
}
