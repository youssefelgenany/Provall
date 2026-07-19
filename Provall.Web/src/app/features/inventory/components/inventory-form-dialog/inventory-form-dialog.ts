import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize, map, Observable, startWith, Subscription, switchMap, throwError } from 'rxjs';

import { ProvallMonthPicker } from '../../../../shared/components/form-dialog/provall-month-picker';
import { ProductCompletenessBadge } from '../../../../shared/components/product-completeness-badge/product-completeness-badge';
import { isInventoryProductComplete } from '../../../../shared/utils/product-completeness.util';
import {
  formatProductUnit,
  parseProductUnit
} from '../../../../shared/utils/product-unit.util';
import { resolveApiErrorMessage, resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { LanguageService } from '../../../../core/services/language.service';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { OrderConfirmDialog } from '../../../orders/components/order-confirm-dialog/order-confirm-dialog';
import {
  OrderConfirmDialogData,
  OrderConfirmDialogResult
} from '../../../orders/models/orders.models';
import {
  isOtherProductType,
  normalizeProductTypeId,
  normalizeProductInventoryId,
  PRODUCT_TYPE_OTHER_VALUE
} from '../../constants/product-type.constants';
import {
  InventoryFormDialogData,
  InventoryFormDialogResult,
  CreatePurchaseBatchRequest,
  ProductBatch,
  ProductInventory,
  ProductType,
  UpdateProductBatchRequest
} from '../../models/inventory.models';
import { Supplier } from '../../../suppliers/models/suppliers.models';
import { formatSupplierBilingualLabel } from '../../../suppliers/utils/suppliers-api.util';
import { InventoryService } from '../../services/inventory.service';
import { generateBatchNumber } from '../../utils/batch-number.util';
import {
  getCodePrefixAvailability,
  isCodePrefixTaken,
  isValidCodePrefixFormat,
  suggestCodePrefix
} from '../../utils/code-prefix.util';
import { formatMonthYearDisplay, parseMonthYear, toMonthYearValue } from '../../utils/month-year.util';
import { InventoryProductFields } from '../inventory-product-fields/inventory-product-fields';

function productTypeRequired(control: AbstractControl): ValidationErrors | null {
  const value = normalizeProductTypeId(control.value);
  return value === 0 ? { required: true } : null;
}

function inventoryProductNameValidator(control: AbstractControl): ValidationErrors | null {
  const en = String(control.get('productNameEn')?.value ?? '').trim();
  const ar = String(control.get('productNameAr')?.value ?? '').trim();
  return en || ar ? null : { productNameRequired: true };
}

@Component({
  selector: 'app-inventory-form-dialog',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    TranslatePipe,
    FormDialogSection,
    FormDialogGrid,
    FormField,
    InventoryProductFields,
    ProvallMonthPicker,
    ProductCompletenessBadge
  ],
  templateUrl: './inventory-form-dialog.html',
  styleUrl: './inventory-form-dialog.scss'
})
export class InventoryFormDialog implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef = inject(MatDialogRef<InventoryFormDialog, InventoryFormDialogResult>);
  private readonly inventoryService = inject(InventoryService);
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);
  protected readonly data = inject<InventoryFormDialogData>(MAT_DIALOG_DATA);

  private typeChangeSub?: Subscription;
  private newTypeNameSub?: Subscription;
  private codePrefixManuallyEdited = false;

  protected readonly saving = signal(false);
  protected readonly selectedTab = signal(this.data.batchToEdit ? 1 : (this.data.initialTab ?? 0));
  protected readonly apiError = signal<string | null>(null);

  protected readonly isEditMode = this.data.mode === 'edit' && !this.data.batchToEdit;
  protected readonly isBatchEditMode = !!this.data.batchToEdit;

  protected readonly productForm = this.fb.nonNullable.group(
    {
      productNameEn: [''],
      productNameAr: [''],
      productTypeId: [0, productTypeRequired],
      newTypeNameEn: [''],
      newTypeNameAr: [''],
      codePrefix: [''],
      productionCompanyAr: [''],
      productionCompanyEn: [''],
      unitValue: [null as number | null],
      unitType: [''],
      quantity: [null as number | null],
      purchasePrice: [null as number | null],
      sellingPrice: [null as number | null],
      productionMonth: [''],
      expiryMonth: [''],
      supplierMode: ['existing' as 'existing' | 'new'],
      supplierId: [0],
      newSupplierNameEn: [''],
      newSupplierNameAr: [''],
      newSupplierPhone: [''],
      newSupplierAddress: [''],
      amountPaidAtCreation: [0, [Validators.min(0)]],
      paymentMethod: ['Cash']
    },
    { validators: [inventoryProductNameValidator] }
  );

  protected readonly batchForm = this.fb.nonNullable.group({
    productInventoryId: [0, [Validators.required, Validators.min(1)]],
    batchNumber: [''],
    quantity: [null as number | null, [Validators.required, Validators.min(0.01)]],
    purchasePrice: [null as number | null, [Validators.required, Validators.min(0)]],
    sellingPrice: [null as number | null, [Validators.required, Validators.min(0)]],
    productionMonth: ['', Validators.required],
    expiryMonth: ['', Validators.required],
    supplierMode: ['existing' as 'existing' | 'new'],
    supplierId: [0],
    newSupplierNameEn: [''],
    newSupplierNameAr: [''],
    newSupplierPhone: [''],
    newSupplierAddress: [''],
    amountPaidAtCreation: [0, [Validators.min(0)]],
    paymentMethod: ['Cash'],
    quantityPaymentMode: ['PayLater' as 'PayNow' | 'PayLater']
  });

  private readonly originalBatchQuantity = this.data.batchToEdit?.quantity ?? 0;
  protected readonly originalBatchWasPayNow = (this.data.batchToEdit?.amountPaidAtCreation ?? 0) > 0;

  private readonly batchQuantityValue = toSignal(
    this.batchForm.controls.quantity.valueChanges.pipe(
      startWith(this.batchForm.controls.quantity.value)
    ),
    { initialValue: this.batchForm.controls.quantity.value }
  );

  private readonly batchPurchasePriceValue = toSignal(
    this.batchForm.controls.purchasePrice.valueChanges.pipe(
      startWith(this.batchForm.controls.purchasePrice.value)
    ),
    { initialValue: this.batchForm.controls.purchasePrice.value }
  );

  protected readonly batchQuantityDelta = computed(() => {
    if (!this.isBatchEditMode) {
      return 0;
    }

    return Number(this.batchQuantityValue() ?? 0) - this.originalBatchQuantity;
  });

  protected readonly showBatchQuantityIncreaseWarning = computed(
    () => this.isBatchEditMode && this.batchQuantityDelta() > 0
  );

  protected readonly showBatchQuantityDecreaseWarning = computed(
    () => this.isBatchEditMode && this.batchQuantityDelta() < 0
  );

  protected readonly additionalBatchCostPreview = computed(() => {
    const delta = this.batchQuantityDelta();
    if (delta <= 0) {
      return 0;
    }

    return delta * Number(this.batchPurchasePriceValue() ?? 0);
  });

  private readonly productTypeId = toSignal(
    this.productForm.controls.productTypeId.valueChanges.pipe(
      startWith(this.productForm.controls.productTypeId.value),
      map((value) => normalizeProductTypeId(value))
    ),
    { initialValue: 0 }
  );

  private readonly codePrefixValue = toSignal(
    this.productForm.controls.codePrefix.valueChanges.pipe(
      startWith(this.productForm.controls.codePrefix.value)
    ),
    { initialValue: '' }
  );

  protected readonly isOtherTypeSelected = computed(() => isOtherProductType(this.productTypeId()));

  protected readonly selectedProductType = computed(() => {
    const typeId = this.productTypeId();
    if (typeId <= 0) {
      return null;
    }

    return this.data.productTypes.find((type) => type.productTypeId === typeId) ?? null;
  });

  protected readonly existingCodePrefixes = computed(() =>
    this.data.productTypes.map((type) => type.codePrefix.toUpperCase())
  );

  protected readonly codePrefixAvailability = computed(() =>
    getCodePrefixAvailability(this.codePrefixValue() ?? '', this.existingCodePrefixes())
  );

  protected readonly previewBatchNumber = computed(() => {
    const typeId = this.productTypeId();
    let prefix = '';

    if (isOtherProductType(typeId)) {
      prefix = (this.codePrefixValue() ?? '').trim().toUpperCase();
    } else {
      prefix = this.selectedProductType()?.codePrefix?.trim().toUpperCase() ?? '';
    }

    if (prefix.length < 3) {
      return '';
    }

    return `${prefix}-001`;
  });

  protected readonly modalTitleKey = computed(() => {
    if (this.isBatchEditMode) {
      return 'INVENTORY.MODAL.TITLE_EDIT_BATCH';
    }

    if (this.isEditMode) {
      return 'INVENTORY.MODAL.TITLE_EDIT';
    }

    return this.selectedTab() === 1
      ? 'INVENTORY.MODAL.TITLE_BATCH'
      : 'INVENTORY.MODAL.TITLE';
  });

  protected readonly modalSubtitleKey = computed(() => {
    if (this.isBatchEditMode) {
      return 'INVENTORY.MODAL.SUBTITLE_EDIT_BATCH';
    }

    if (this.isEditMode) {
      return 'INVENTORY.MODAL.SUBTITLE_EDIT';
    }

    return this.selectedTab() === 1
      ? 'INVENTORY.MODAL.SUBTITLE_BATCH'
      : 'INVENTORY.MODAL.SUBTITLE_CREATE';
  });

  protected readonly currentLanguage = this.languageService.currentLanguage;

  ngOnInit(): void {
    this.updateOtherTypeValidators(
      isOtherProductType(this.productForm.controls.productTypeId.value)
    );

    if (!this.isEditMode) {
      this.setInitialBatchValidators(true);
    }

    this.typeChangeSub = this.productForm.controls.productTypeId.valueChanges.subscribe((typeId) => {
      const isOther = isOtherProductType(typeId);
      this.updateOtherTypeValidators(isOther);
      this.syncCodePrefixForProductType(typeId);
    });

    this.newTypeNameSub = this.productForm.controls.newTypeNameEn.valueChanges.subscribe(() => {
      if (isOtherProductType(this.productForm.controls.productTypeId.value)) {
        this.syncAutoCodePrefix();
      }
    });

    if (this.isEditMode && this.data.product) {
      this.patchProductForm(this.data.product);
    }

    if (this.isBatchEditMode && this.data.batchToEdit) {
      this.patchBatchEditForm(this.data.batchToEdit);
    }

    this.productForm.controls.productNameEn.valueChanges.subscribe(() => {
      this.productForm.updateValueAndValidity({ emitEvent: false });
    });
    this.productForm.controls.productNameAr.valueChanges.subscribe(() => {
      this.productForm.updateValueAndValidity({ emitEvent: false });
    });
  }

  ngOnDestroy(): void {
    this.typeChangeSub?.unsubscribe();
    this.newTypeNameSub?.unsubscribe();
  }

  markCodePrefixManual(): void {
    this.codePrefixManuallyEdited = true;
  }

  protected readonly productTypeLabelFn = (type: { typeNameEn: string; typeNameAr: string }): string =>
    this.currentLanguage() === 'ar' ? type.typeNameAr : type.typeNameEn;

  productLabel(product: ProductInventory): string {
    const en = product.productNameEn?.trim() || product.productCode;
    return `${en} - ${product.productNameAr}`;
  }

  supplierLabel(supplier: Supplier): string {
    return formatSupplierBilingualLabel(supplier);
  }

  batchCostPreview(quantity: number | null, purchasePrice: number | null): number {
    return Number(quantity ?? 0) * Number(purchasePrice ?? 0);
  }

  formatMonthYearHint(value: string): string {
    return formatMonthYearDisplay(value, this.currentLanguage());
  }

  cancel(): void {
    this.dialogRef.close();
  }

  saveCreate(): void {
    if (!this.canSaveProduct() || this.saving()) {
      this.productForm.markAllAsTouched();
      return;
    }

    const raw = this.productForm.getRawValue();
    const isOther = isOtherProductType(raw.productTypeId);

    if (isOther) {
      const typeNameEn = raw.newTypeNameEn.trim();
      const typeNameAr = raw.newTypeNameAr.trim();

      if (!typeNameEn || !typeNameAr) {
        this.productForm.markAllAsTouched();
        return;
      }
    }

    if (!this.applyBatchDateValidation(this.productForm, raw.productionMonth, raw.expiryMonth)) {
      return;
    }

    if (!this.applySupplierValidation(this.productForm, raw)) {
      return;
    }

    this.saving.set(true);
    this.apiError.set(null);

    const saveRequest$ = isOther
      ? this.createProductType(
          raw.newTypeNameEn.trim(),
          raw.newTypeNameAr.trim(),
          raw.codePrefix.trim().toUpperCase()
        ).pipe(switchMap((createdType) => this.persistProduct(raw, createdType.productTypeId)))
      : this.persistProduct(raw, normalizeProductTypeId(raw.productTypeId));

    saveRequest$
      .pipe(
        switchMap((product) => this.createInitialBatch(product, raw)),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: () => {
          this.dialogRef.close({
            saved: true,
            messageKey: 'INVENTORY.MODAL.SUCCESS.PRODUCT_AND_BATCH_CREATED'
          });
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  saveProductEdit(): void {
    if (!this.canSaveProduct() || this.saving()) {
      this.productForm.markAllAsTouched();
      return;
    }

    const raw = this.productForm.getRawValue();
    const isOther = isOtherProductType(raw.productTypeId);

    if (isOther) {
      this.apiError.set(this.translate.instant('INVENTORY.MODAL.ERRORS.INVALID_PRODUCT_TYPE'));
      return;
    }

    this.saving.set(true);
    this.apiError.set(null);

    this.persistProduct(raw, normalizeProductTypeId(raw.productTypeId))
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.dialogRef.close({
            saved: true,
            messageKey: 'INVENTORY.MODAL.SUCCESS.PRODUCT_UPDATED'
          });
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  saveBatch(): void {
    if (this.isBatchEditMode) {
      this.saveBatchEdit();
      return;
    }

    if (this.batchForm.invalid || this.saving()) {
      this.batchForm.markAllAsTouched();
      return;
    }

    const raw = this.batchForm.getRawValue();
    const productInventoryId = normalizeProductInventoryId(raw.productInventoryId);

    const batchError = this.applyBatchDateValidation(
      this.batchForm,
      raw.productionMonth,
      raw.expiryMonth
    );

    if (!batchError) {
      this.batchForm.markAllAsTouched();
      return;
    }

    if (!this.applySupplierValidation(this.batchForm, raw)) {
      this.batchForm.markAllAsTouched();
      return;
    }

    const product = this.data.products.find(
      (item) => item.productInventoryId === productInventoryId
    );

    if (!product) {
      this.apiError.set(this.translate.instant('INVENTORY.MODAL.ERRORS.PRODUCT_REQUIRED'));
      return;
    }

    const productBatches = this.data.batches.filter(
      (batch) => batch.productInventoryId === product.productInventoryId
    );
    const batchNumber = generateBatchNumber(product.productCode, productBatches);
    const production = parseMonthYear(raw.productionMonth)!;
    const expiry = parseMonthYear(raw.expiryMonth)!;

    const payload = this.buildPurchaseRequest(
      {
        productInventoryId,
        batchNumber,
        quantity: Number(raw.quantity),
        purchasePrice: Number(raw.purchasePrice),
        sellingPrice: Number(raw.sellingPrice),
        productionMonthNumber: production.month,
        productionYear: production.year,
        expiryMonthNumber: expiry.month,
        expiryYear: expiry.year
      },
      raw
    );

    this.saving.set(true);
    this.apiError.set(null);

    this.inventoryService
      .createBatchViaPurchase(payload)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.dialogRef.close({
            saved: true,
            messageKey: 'INVENTORY.MODAL.SUCCESS.BATCH_CREATED'
          });
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  saveBatchEdit(): void {
    const batch = this.data.batchToEdit;
    if (!batch || this.saving()) {
      return;
    }

    const raw = this.batchForm.getRawValue();

    if (!raw.batchNumber.trim()) {
      this.batchForm.controls.batchNumber.setErrors({ required: true });
      this.batchForm.controls.batchNumber.markAsTouched();
      return;
    }

    if (!this.applyBatchDateValidation(this.batchForm, raw.productionMonth, raw.expiryMonth)) {
      this.batchForm.markAllAsTouched();
      return;
    }

    if (normalizeProductInventoryId(raw.supplierId) <= 0) {
      this.batchForm.controls.supplierId.setErrors({ required: true });
      this.batchForm.controls.supplierId.markAsTouched();
      return;
    }

    if (
      this.batchForm.controls.quantity.invalid ||
      this.batchForm.controls.purchasePrice.invalid ||
      this.batchForm.controls.sellingPrice.invalid
    ) {
      this.batchForm.markAllAsTouched();
      return;
    }

    const quantity = Number(raw.quantity);
    const quantityDelta = quantity - batch.quantity;

    if (quantityDelta > 0 && !raw.quantityPaymentMode) {
      this.batchForm.controls.quantityPaymentMode.setErrors({ required: true });
      this.batchForm.controls.quantityPaymentMode.markAsTouched();
      return;
    }

    const production = parseMonthYear(raw.productionMonth)!;
    const expiry = parseMonthYear(raw.expiryMonth)!;

    const payload: UpdateProductBatchRequest = {
      batchNumber: raw.batchNumber.trim(),
      quantity,
      supplierId: normalizeProductInventoryId(raw.supplierId),
      purchasePrice: Number(raw.purchasePrice),
      sellingPrice: Number(raw.sellingPrice),
      productionMonthNumber: production.month,
      productionYear: production.year,
      expiryMonthNumber: expiry.month,
      expiryYear: expiry.year
    };

    if (quantityDelta > 0) {
      payload.quantityPaymentMode = raw.quantityPaymentMode;
      payload.paymentMethod =
        raw.quantityPaymentMode === 'PayNow' ? raw.paymentMethod || 'Cash' : null;
    }

    const confirmAndSave = (): void => {
      this.saving.set(true);
      this.apiError.set(null);

      this.inventoryService
        .updateBatch(batch.productBatchId, payload)
        .pipe(finalize(() => this.saving.set(false)))
        .subscribe({
          next: () => {
            this.dialogRef.close({
              saved: true,
              messageKey: 'INVENTORY.MODAL.SUCCESS.BATCH_UPDATED'
            });
          },
          error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
        });
    };

    if (quantityDelta === 0) {
      confirmAndSave();
      return;
    }

    const confirmData: OrderConfirmDialogData = {
      titleKey: 'INVENTORY.MODAL.BATCH.QUANTITY_CONFIRM_TITLE',
      messageKey:
        quantityDelta > 0
          ? 'INVENTORY.MODAL.BATCH.QUANTITY_INCREASE_CONFIRM'
          : 'INVENTORY.MODAL.BATCH.QUANTITY_DECREASE_CONFIRM',
      confirmKey: 'INVENTORY.MODAL.SAVE_UPDATE_BATCH',
      cancelKey: 'INVENTORY.MODAL.CANCEL'
    };

    this.dialog
      .open<OrderConfirmDialog, OrderConfirmDialogData, OrderConfirmDialogResult>(OrderConfirmDialog, {
        width: '420px',
        autoFocus: false,
        data: confirmData
      })
      .afterClosed()
      .subscribe((result) => {
        if (result?.confirmed) {
          confirmAndSave();
        }
      });
  }

  hasProductError(controlName: string): boolean {
    const control = this.productForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  hasProductNameError(): boolean {
    const en = this.productForm.controls.productNameEn;
    const ar = this.productForm.controls.productNameAr;
    return (en.touched || ar.touched) && !!this.productForm.errors?.['productNameRequired'];
  }

  canSaveProduct(): boolean {
    if (this.productForm.errors?.['productNameRequired']) {
      return false;
    }

    const raw = this.productForm.getRawValue();

    if (isOtherProductType(raw.productTypeId)) {
      return (
        !!raw.newTypeNameEn.trim() &&
        !!raw.newTypeNameAr.trim() &&
        this.productForm.controls.codePrefix.valid
      );
    }

    return normalizeProductTypeId(raw.productTypeId) > 0;
  }

  productCompleteness(): boolean {
    const raw = this.productForm.getRawValue();
    return isInventoryProductComplete({
      productNameEn: raw.productNameEn,
      productNameAr: raw.productNameAr,
      productionCompanyEn: raw.productionCompanyEn,
      productionCompanyAr: raw.productionCompanyAr,
      unit: formatProductUnit(raw.unitValue, raw.unitType),
      productTypeId: normalizeProductTypeId(raw.productTypeId)
    });
  }

  hasBatchError(controlName: keyof typeof this.batchForm.controls): boolean {
    const control = this.batchForm.controls[controlName];
    return control.invalid && control.touched;
  }

  productionMonthError(form: 'product' | 'batch'): string | null {
    const control =
      form === 'product'
        ? this.productForm.controls.productionMonth
        : this.batchForm.controls.productionMonth;

    if (!control.touched || !control.invalid) {
      return null;
    }

    if (control.hasError('required')) {
      return this.translate.instant('INVENTORY.MODAL.ERRORS.PRODUCTION_MONTH_REQUIRED');
    }

    if (control.hasError('invalid')) {
      return this.translate.instant('INVENTORY.MODAL.ERRORS.INVALID_MONTH_YEAR');
    }

    return null;
  }

  expiryMonthError(form: 'product' | 'batch'): string | null {
    const control =
      form === 'product'
        ? this.productForm.controls.expiryMonth
        : this.batchForm.controls.expiryMonth;

    if (!control.touched || !control.invalid) {
      return null;
    }

    if (control.hasError('required')) {
      return this.translate.instant('INVENTORY.MODAL.ERRORS.EXPIRY_MONTH_REQUIRED');
    }

    if (control.hasError('invalid') || control.hasError('expiryBeforeProduction')) {
      return control.hasError('expiryBeforeProduction')
        ? this.translate.instant('INVENTORY.MODAL.ERRORS.EXPIRY_AFTER_PRODUCTION')
        : this.translate.instant('INVENTORY.MODAL.ERRORS.INVALID_MONTH_YEAR');
    }

    return null;
  }

  hasSupplierError(form: 'product' | 'batch', controlName: string): boolean {
    const control =
      form === 'product'
        ? this.productForm.get(controlName)
        : this.batchForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  private setInitialBatchValidators(enabled: boolean): void {
    const controls = [
      this.productForm.controls.quantity,
      this.productForm.controls.purchasePrice,
      this.productForm.controls.sellingPrice,
      this.productForm.controls.productionMonth,
      this.productForm.controls.expiryMonth
    ];

    if (enabled) {
      this.productForm.controls.quantity.setValidators([
        Validators.required,
        Validators.min(0.01)
      ]);
      this.productForm.controls.purchasePrice.setValidators([Validators.min(0)]);
      this.productForm.controls.sellingPrice.setValidators([Validators.min(0)]);
      this.productForm.controls.productionMonth.setValidators(Validators.required);
      this.productForm.controls.expiryMonth.setValidators(Validators.required);
    } else {
      controls.forEach((control) => control.clearValidators());
    }

    controls.forEach((control) => control.updateValueAndValidity({ emitEvent: false }));
  }

  private applyBatchDateValidation(
    form: FormGroup,
    productionMonth: string,
    expiryMonth: string
  ): boolean {
    const productionCtrl = form.get('productionMonth')!;
    const expiryCtrl = form.get('expiryMonth')!;

    productionCtrl.setErrors(null);
    expiryCtrl.setErrors(null);

    let valid = true;

    if (!productionMonth?.trim()) {
      productionCtrl.setErrors({ required: true });
      productionCtrl.markAsTouched();
      valid = false;
    }

    if (!expiryMonth?.trim()) {
      expiryCtrl.setErrors({ required: true });
      expiryCtrl.markAsTouched();
      valid = false;
    }

    if (!valid) {
      return false;
    }

    const production = parseMonthYear(productionMonth);
    const expiry = parseMonthYear(expiryMonth);

    if (!production) {
      productionCtrl.setErrors({ invalid: true });
      productionCtrl.markAsTouched();
      valid = false;
    }

    if (!expiry) {
      expiryCtrl.setErrors({ invalid: true });
      expiryCtrl.markAsTouched();
      valid = false;
    }

    if (!valid) {
      return false;
    }

    if (!production || !expiry) {
      return false;
    }

    if (
      expiry.year < production.year ||
      (expiry.year === production.year && expiry.month <= production.month)
    ) {
      expiryCtrl.setErrors({ expiryBeforeProduction: true });
      expiryCtrl.markAsTouched();
      return false;
    }

    return true;
  }

  private applySupplierValidation(
    form: FormGroup,
    raw: {
      supplierMode: 'existing' | 'new';
      supplierId: number;
      newSupplierNameEn: string;
      newSupplierNameAr: string;
    }
  ): boolean {
    const supplierIdCtrl = form.get('supplierId')!;
    const nameEnCtrl = form.get('newSupplierNameEn')!;
    const nameArCtrl = form.get('newSupplierNameAr')!;

    supplierIdCtrl.setErrors(null);
    nameEnCtrl.setErrors(null);
    nameArCtrl.setErrors(null);

    if (raw.supplierMode === 'existing') {
      if (normalizeProductInventoryId(raw.supplierId) <= 0) {
        supplierIdCtrl.setErrors({ required: true });
        supplierIdCtrl.markAsTouched();
        return false;
      }

      return true;
    }

    let valid = true;

    if (!raw.newSupplierNameEn.trim()) {
      nameEnCtrl.setErrors({ required: true });
      nameEnCtrl.markAsTouched();
      valid = false;
    }

    if (!raw.newSupplierNameAr.trim()) {
      nameArCtrl.setErrors({ required: true });
      nameArCtrl.markAsTouched();
      valid = false;
    }

    return valid;
  }

  private createInitialBatch(
    product: ProductInventory,
    raw: ReturnType<typeof this.productForm.getRawValue>
  ): Observable<unknown> {
    const production = parseMonthYear(raw.productionMonth)!;
    const expiry = parseMonthYear(raw.expiryMonth)!;
    const batchNumber = generateBatchNumber(product.productCode, []);

    return this.inventoryService.createBatchViaPurchase(
      this.buildPurchaseRequest(
        {
          productInventoryId: product.productInventoryId,
          batchNumber,
          quantity: Number(raw.quantity),
          purchasePrice: Number(raw.purchasePrice),
          sellingPrice: Number(raw.sellingPrice),
          productionMonthNumber: production.month,
          productionYear: production.year,
          expiryMonthNumber: expiry.month,
          expiryYear: expiry.year
        },
        raw
      )
    );
  }

  private buildPurchaseRequest(
    base: Omit<
      CreatePurchaseBatchRequest,
      'supplierId' | 'newSupplier' | 'amountPaidAtCreation' | 'paymentMethod'
    >,
    raw: {
      supplierMode: 'existing' | 'new';
      supplierId: number;
      newSupplierNameEn: string;
      newSupplierNameAr: string;
      newSupplierPhone: string;
      newSupplierAddress: string;
      amountPaidAtCreation: number;
      paymentMethod: string;
    }
  ): CreatePurchaseBatchRequest {
    const amountPaid = Number(raw.amountPaidAtCreation ?? 0);

    if (raw.supplierMode === 'existing') {
      return {
        ...base,
        supplierId: normalizeProductInventoryId(raw.supplierId),
        amountPaidAtCreation: amountPaid,
        paymentMethod: amountPaid > 0 ? raw.paymentMethod : null
      };
    }

    return {
      ...base,
      newSupplier: {
        supplierNameEn: raw.newSupplierNameEn.trim(),
        supplierNameAr: raw.newSupplierNameAr.trim(),
        phoneNumber: raw.newSupplierPhone.trim() || null,
        address: raw.newSupplierAddress.trim() || null
      },
      amountPaidAtCreation: amountPaid,
      paymentMethod: amountPaid > 0 ? raw.paymentMethod : null
    };
  }

  private updateOtherTypeValidators(isOther: boolean): void {
    const enControl = this.productForm.controls.newTypeNameEn;
    const arControl = this.productForm.controls.newTypeNameAr;
    const codePrefixControl = this.productForm.controls.codePrefix;

    if (isOther) {
      enControl.setValidators(Validators.required);
      arControl.setValidators(Validators.required);
      codePrefixControl.setValidators([Validators.required, this.codePrefixValidator.bind(this)]);
      codePrefixControl.enable({ emitEvent: false });
    } else {
      enControl.clearValidators();
      arControl.clearValidators();
      codePrefixControl.clearValidators();
      enControl.reset('');
      arControl.reset('');
      codePrefixControl.reset('');
      codePrefixControl.disable({ emitEvent: false });
      this.codePrefixManuallyEdited = false;
    }

    enControl.updateValueAndValidity({ emitEvent: false });
    arControl.updateValueAndValidity({ emitEvent: false });
    codePrefixControl.updateValueAndValidity({ emitEvent: false });
  }

  private codePrefixValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value ?? '').toString().trim().toUpperCase();

    if (!value) {
      return { required: true };
    }

    if (!isValidCodePrefixFormat(value)) {
      return { invalidFormat: true };
    }

    if (isCodePrefixTaken(value, this.existingCodePrefixes())) {
      return { taken: true };
    }

    return null;
  }

  private syncCodePrefixForProductType(typeId: unknown): void {
    if (isOtherProductType(typeId)) {
      this.codePrefixManuallyEdited = false;
      this.syncAutoCodePrefix();
      return;
    }

    this.codePrefixManuallyEdited = false;
    this.productForm.controls.codePrefix.reset('');
  }

  private syncAutoCodePrefix(): void {
    if (this.codePrefixManuallyEdited) {
      return;
    }

    const typeNameEn = this.productForm.controls.newTypeNameEn.value.trim();

    if (!typeNameEn) {
      this.productForm.controls.codePrefix.reset('');
      this.productForm.controls.codePrefix.updateValueAndValidity({ emitEvent: false });
      return;
    }

    const prefix = suggestCodePrefix(typeNameEn, this.existingCodePrefixes());
    this.productForm.controls.codePrefix.setValue(prefix);
    this.productForm.controls.codePrefix.updateValueAndValidity({ emitEvent: false });
  }

  private createProductType(
    typeNameEn: string,
    typeNameAr: string,
    codePrefix: string
  ): Observable<ProductType> {
    return this.inventoryService.createProductType({
      typeNameEn,
      typeNameAr,
      codePrefix: codePrefix.toUpperCase(),
      description: null
    });
  }

  private isCodePrefixUniqueError(error: unknown): boolean {
    if (!(error instanceof HttpErrorResponse)) {
      return false;
    }

    const body = error.error;
    const message =
      typeof body === 'string'
        ? body
        : body && typeof body === 'object'
          ? String((body as Record<string, unknown>)['message'] ?? '')
          : '';

    return message.toLowerCase().includes('codeprefix') && message.toLowerCase().includes('unique');
  }

  private persistProduct(
    raw: ReturnType<typeof this.productForm.getRawValue>,
    productTypeId: number
  ): Observable<ProductInventory> {
    if (productTypeId <= 0) {
      return throwError(
        () => new Error(this.translate.instant('INVENTORY.MODAL.ERRORS.INVALID_PRODUCT_TYPE'))
      );
    }

    const payload = {
      productNameEn: raw.productNameEn.trim(),
      productNameAr: raw.productNameAr.trim(),
      productionCompanyAr: raw.productionCompanyAr.trim(),
      productionCompanyEn: raw.productionCompanyEn.trim(),
      unit: formatProductUnit(raw.unitValue, raw.unitType),
      productTypeId
    };

    return this.isEditMode
      ? this.inventoryService.updateProduct(this.data.product!.productInventoryId, payload)
      : this.inventoryService.createProduct(payload);
  }

  private patchProductForm(product: ProductInventory): void {
    const parsedUnit = parseProductUnit(product.unit);

    this.productForm.patchValue({
      productNameEn: product.productNameEn ?? '',
      productNameAr: product.productNameAr,
      productTypeId: product.productTypeId,
      productionCompanyAr: product.productionCompanyAr,
      productionCompanyEn: product.productionCompanyEn ?? '',
      unitValue: parsedUnit.value,
      unitType: parsedUnit.type
    });
  }

  private patchBatchEditForm(batch: ProductBatch): void {
    this.batchForm.controls.quantity.setValidators([
      Validators.required,
      Validators.min(0)
    ]);
    this.batchForm.controls.quantity.updateValueAndValidity({ emitEvent: false });
    this.batchForm.controls.productInventoryId.disable({ emitEvent: false });
    this.batchForm.controls.batchNumber.setValidators([Validators.required]);

    const defaultPaymentMode: 'PayNow' | 'PayLater' =
      (batch.amountPaidAtCreation ?? 0) > 0 ? 'PayNow' : 'PayLater';

    this.batchForm.patchValue({
      productInventoryId: batch.productInventoryId,
      batchNumber: batch.batchNumber,
      quantity: batch.quantity,
      purchasePrice: batch.purchasePrice,
      sellingPrice: batch.sellingPrice,
      productionMonth: toMonthYearValue(batch.productionMonthNumber, batch.productionYear),
      expiryMonth: toMonthYearValue(batch.expiryMonthNumber, batch.expiryYear),
      supplierMode: 'existing',
      supplierId: batch.supplierId ?? 0,
      quantityPaymentMode: defaultPaymentMode,
      paymentMethod: 'Cash'
    });
  }

  private resolveErrorMessage(error: unknown): string {
    const message = resolveApiErrorMessage(
      error,
      this.translate.instant('INVENTORY.MODAL.ERRORS.REQUEST_FAILED')
    );

    if (this.isCodePrefixUniqueMessage(message)) {
      return this.translate.instant('INVENTORY.MODAL.PRODUCT.CODE_PREFIX_TAKEN');
    }

    return resolveLocalizedApiErrorMessage(error, this.translate, 'INVENTORY.MODAL.ERRORS.REQUEST_FAILED');
  }

  private isCodePrefixUniqueMessage(message: string): boolean {
    const normalized = message.toLowerCase();
    return normalized.includes('codeprefix') && normalized.includes('unique');
  }
}
