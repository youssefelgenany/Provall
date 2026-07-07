import {
  Component,
  DestroyRef,
  OnInit,
  computed,
  effect,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { BottomSheet } from '../../../../shared/components/bottom-sheet/bottom-sheet';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { ProvallFormField } from '../../../../shared/components/provall-form-field/provall-form-field';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import {
  ProductInventory,
  WarehouseProductBatch,
  WarehouseSupplier
} from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { formatProductName, formatSupplierLabel } from '../../utils/inventory-display.util';
import { generateBatchNumber } from '../../utils/batch-number.util';
import { parseMonthYear } from '../../utils/inventory-status.util';

type SupplierMode = 'existing' | 'new';

@Component({
  selector: 'app-add-batch-sheet',
  imports: [ReactiveFormsModule, BottomSheet, ProvallFormField, TranslatePipe],
  templateUrl: './add-batch-sheet.html'
})
export class AddBatchSheet implements OnInit {
  private readonly inventoryService = inject(InventoryService);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(TranslationService);

  readonly open = input(false);
  readonly preselectedProductId = input<number | null>(null);

  readonly closed = output<void>();
  readonly created = output<void>();

  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly saveError = signal<string | null>(null);
  protected readonly products = signal<ProductInventory[]>([]);
  protected readonly batches = signal<WarehouseProductBatch[]>([]);
  protected readonly suppliers = signal<WarehouseSupplier[]>([]);
  protected readonly supplierSearchQuery = signal('');
  protected readonly supplierSearchControl = new FormControl('', { nonNullable: true });

  protected readonly form = this.fb.group({
    productInventoryId: ['', Validators.required],
    supplierMode: ['existing' as SupplierMode],
    supplierId: [0],
    newSupplierNameEn: [''],
    newSupplierNameAr: [''],
    newSupplierPhone: [''],
    newSupplierAddress: [''],
    quantity: ['', [Validators.required, Validators.min(0.01)]],
    productionDate: ['', Validators.required],
    expiryDate: ['', Validators.required],
    notes: ['']
  });

  protected readonly showProductSelector = computed(() => this.preselectedProductId() === null);

  protected readonly selectedProduct = computed(() => {
    const id = this.preselectedProductId() ?? Number(this.form.controls.productInventoryId.value);
    return this.products().find((product) => product.productInventoryId === id) ?? null;
  });

  protected readonly isNewSupplierMode = computed(
    () => this.form.controls.supplierMode.value === 'new'
  );

  protected readonly filteredSuppliers = computed(() => {
    const query = this.supplierSearchQuery().trim().toLowerCase();

    return this.suppliers().filter((supplier) => {
      if (!query) {
        return true;
      }

      const label = formatSupplierLabel(supplier).toLowerCase();
      const phone = supplier.phoneNumber?.toLowerCase() ?? '';
      const address = supplier.address?.toLowerCase() ?? '';

      return label.includes(query) || phone.includes(query) || address.includes(query);
    });
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        this.resetForm();
        this.loadData();
      }
    });
  }

  ngOnInit(): void {
    this.form.controls.productInventoryId.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.saveError.set(null));

    this.form.controls.supplierMode.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.syncSupplierMode());

    this.supplierSearchControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.supplierSearchQuery.set(value));
  }

  protected productLabel(product: ProductInventory): string {
    return formatProductName(product);
  }

  protected supplierLabel(supplier: WarehouseSupplier): string {
    return formatSupplierLabel(supplier);
  }

  protected fieldError(name: string): string | null {
    const control = this.form.get(name);
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    return control.invalid ? this.i18n.t('inventory.validation.fieldRequired') : null;
  }

  protected supplierError(): string | null {
    if (!this.submitted()) {
      return null;
    }

    return this.validateSupplierFields();
  }

  protected close(): void {
    this.closed.emit();
  }

  protected save(): void {
    this.submitted.set(true);
    this.saveError.set(null);

    const supplierError = this.validateSupplierFields();
    if (supplierError) {
      this.saveError.set(supplierError);
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const productId = this.preselectedProductId() ?? Number(raw.productInventoryId);
    const product = this.products().find((item) => item.productInventoryId === productId);

    if (!product) {
      this.saveError.set(this.i18n.t('inventory.batch.selectProductRequired'));
      return;
    }

    const production = parseMonthYear(raw.productionDate ?? '');
    const expiry = parseMonthYear(raw.expiryDate ?? '');

    if (!production || !expiry) {
      this.saveError.set(this.i18n.t('inventory.batch.dateFormatError'));
      return;
    }

    if (expiry.year < production.year || (expiry.year === production.year && expiry.month <= production.month)) {
      this.saveError.set(this.i18n.t('inventory.batch.expiryAfterProduction'));
      return;
    }

    const productBatches = this.batches().filter((batch) => batch.productInventoryId === productId);
    const batchNumber = generateBatchNumber(product.productCode, productBatches);
    const useNewSupplier = raw.supplierMode === 'new';

    this.saving.set(true);

    this.inventoryService
      .createBatch({
        productInventoryId: productId,
        supplierId: useNewSupplier ? null : Number(raw.supplierId),
        batchNumber,
        quantity: Number(raw.quantity),
        purchasePrice: 0,
        sellingPrice: 0,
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
        next: () => {
          this.created.emit();
          this.close();
        },
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.batch.saveError')
          );
        }
      });
  }

  private loadData(): void {
    this.loading.set(true);

    forkJoin({
      products: this.inventoryService.getProducts(),
      batches: this.inventoryService.getBatches(),
      suppliers: this.inventoryService.getSuppliers()
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ products, batches, suppliers }) => {
          this.products.set(products);
          this.batches.set(batches);
          this.suppliers.set(suppliers);

          const preselected = this.preselectedProductId();
          if (preselected) {
            this.form.controls.productInventoryId.setValue(String(preselected));
            this.form.controls.productInventoryId.disable({ emitEvent: false });
          } else {
            this.form.controls.productInventoryId.enable({ emitEvent: false });
          }
        },
        error: () => {
          this.products.set([]);
          this.batches.set([]);
          this.suppliers.set([]);
          this.saveError.set(this.i18n.t('inventory.batch.loadFormError'));
        }
      });
  }

  private resetForm(): void {
    this.submitted.set(false);
    this.saveError.set(null);
    this.supplierSearchQuery.set('');
    this.supplierSearchControl.setValue('');
    this.form.reset({
      productInventoryId: '',
      supplierMode: 'existing',
      supplierId: 0,
      newSupplierNameEn: '',
      newSupplierNameAr: '',
      newSupplierPhone: '',
      newSupplierAddress: '',
      quantity: '',
      productionDate: '',
      expiryDate: '',
      notes: ''
    });
    this.form.controls.productInventoryId.enable({ emitEvent: false });
    this.syncSupplierMode();
  }

  private syncSupplierMode(): void {
    const isNew = this.form.controls.supplierMode.value === 'new';

    if (isNew) {
      this.form.controls.supplierId.setValue(0, { emitEvent: false });
      this.supplierSearchControl.setValue('', { emitEvent: false });
    } else {
      this.form.controls.newSupplierNameEn.setValue('', { emitEvent: false });
      this.form.controls.newSupplierNameAr.setValue('', { emitEvent: false });
      this.form.controls.newSupplierPhone.setValue('', { emitEvent: false });
      this.form.controls.newSupplierAddress.setValue('', { emitEvent: false });
    }
  }

  private validateSupplierFields(): string | null {
    const raw = this.form.getRawValue();

    if (raw.supplierMode === 'existing') {
      if (Number(raw.supplierId) <= 0) {
        return this.i18n.t('inventory.batch.selectSupplierRequired');
      }

      return null;
    }

    if (!raw.newSupplierNameEn?.trim() || !raw.newSupplierNameAr?.trim()) {
      return this.i18n.t('inventory.batch.supplierNamesRequired');
    }

    return null;
  }
}
