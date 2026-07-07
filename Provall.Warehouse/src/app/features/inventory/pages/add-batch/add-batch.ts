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
import { ProductInventory, WarehouseSupplier } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { formatProductName, formatSupplierLabel } from '../../utils/inventory-display.util';
import { parseMonthYear } from '../../utils/inventory-status.util';

@Component({
  selector: 'app-add-batch',
  imports: [ReactiveFormsModule, PageState, ProvallInput, TranslatePipe],
  templateUrl: './add-batch.html',
  styleUrl: './batch-form.scss'
})
export class AddBatch implements OnInit {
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
  protected readonly product = signal<ProductInventory | null>(null);
  protected readonly suppliers = signal<WarehouseSupplier[]>([]);
  protected readonly showNewSupplier = signal(false);

  protected readonly form = this.fb.group({
    batchNumber: ['', Validators.required],
    quantity: ['', [Validators.required, Validators.min(0.01)]],
    sellingPrice: ['', [Validators.required, Validators.min(0)]],
    productionDate: ['', Validators.required],
    expiryDate: ['', Validators.required],
    supplierId: [''],
    newSupplierNameEn: [''],
    newSupplierNameAr: [''],
    newSupplierPhone: [''],
    newSupplierAddress: ['']
  });

  ngOnInit(): void {
    this.loadData();
  }

  protected retry(): void {
    this.loadData();
  }

  protected productTitle(): string {
    const product = this.product();
    return product ? formatProductName(product) : this.i18n.t('inventory.batch.addTitle');
  }

  protected supplierLabel(supplier: WarehouseSupplier): string {
    return formatSupplierLabel(supplier);
  }

  protected toggleNewSupplier(): void {
    this.showNewSupplier.update((value) => !value);
    if (this.showNewSupplier()) {
      this.form.controls.supplierId.setValue('');
    }
  }

  protected goBack(): void {
    const product = this.product();
    if (product) {
      void this.router.navigate(['/inventory', product.productInventoryId]);
      return;
    }

    void this.router.navigate(['/inventory']);
  }

  protected save(): void {
    this.saveError.set(null);

    if (this.form.invalid || !this.product()) {
      this.form.markAllAsTouched();
      return;
    }

    const product = this.product()!;
    const raw = this.form.getRawValue();
    const production = parseMonthYear(raw.productionDate ?? '');
    const expiry = parseMonthYear(raw.expiryDate ?? '');

    if (!production || !expiry) {
      this.saveError.set(this.i18n.t('inventory.batch.dateFormatManufacturingError'));
      return;
    }

    const useNewSupplier = this.showNewSupplier();
    if (!useNewSupplier && !raw.supplierId) {
      this.saveError.set(this.i18n.t('inventory.batch.supplierRequired'));
      return;
    }

    if (useNewSupplier && (!raw.newSupplierNameEn?.trim() || !raw.newSupplierNameAr?.trim())) {
      this.saveError.set(this.i18n.t('inventory.batch.supplierNamesRequired'));
      return;
    }

    this.saving.set(true);

    this.inventoryService
      .createBatch({
        productInventoryId: product.productInventoryId,
        supplierId: useNewSupplier ? null : Number(raw.supplierId),
        batchNumber: raw.batchNumber!.trim(),
        quantity: Number(raw.quantity),
        purchasePrice: Number(raw.sellingPrice),
        sellingPrice: Number(raw.sellingPrice),
        productionMonthNumber: production.month,
        productionYear: production.year,
        expiryMonthNumber: expiry.month,
        expiryYear: expiry.year,
        newSupplier: useNewSupplier
          ? {
              supplierNameEn: raw.newSupplierNameEn!.trim(),
              supplierNameAr: raw.newSupplierNameAr!.trim(),
              phoneNumber: raw.newSupplierPhone?.trim() || null,
              address: raw.newSupplierAddress?.trim() || null
            }
          : null
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.goBack(),
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.batch.pageSaveError')
          );
        }
      });
  }

  private loadData(): void {
    const productId = Number(this.route.snapshot.paramMap.get('id'));
    if (!productId) {
      this.loading.set(false);
      this.product.set(null);
      return;
    }

    this.loading.set(true);
    this.failureKind.set(null);

    forkJoin({
      product: this.inventoryService.getProduct(productId),
      suppliers: this.inventoryService.getSuppliers()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ product, suppliers }) => {
          this.product.set(product);
          this.suppliers.set(suppliers);
          this.mobileHeader.setPageHeader({
            title: this.i18n.t('inventory.batch.addTitle'),
            subtitle: formatProductName(product)
          });
        },
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.product.set(null);
          this.suppliers.set([]);
        }
      });
  }
}
