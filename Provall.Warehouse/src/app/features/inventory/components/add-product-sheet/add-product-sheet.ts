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
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { finalize, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import { BottomSheet } from '../../../../shared/components/bottom-sheet/bottom-sheet';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { PRODUCT_TYPE_OTHER_VALUE } from '../../constants/inventory-form.constants';
import { ProductType } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';
import { InventoryProductForm } from '../inventory-product-form/inventory-product-form';
import {
  getCodePrefixAvailability,
  isValidCodePrefixFormat,
  suggestCodePrefix
} from '../../utils/code-prefix.util';
import { formatProductUnit } from '../../utils/product-unit.util';

function productTypeRequired(control: AbstractControl): ValidationErrors | null {
  const value = Number(control.value);
  return value === 0 ? { required: true } : null;
}

function inventoryProductNameValidator(control: AbstractControl): ValidationErrors | null {
  const en = String(control.get('productNameEn')?.value ?? '').trim();
  const ar = String(control.get('productNameAr')?.value ?? '').trim();
  return en || ar ? null : { productNameRequired: true };
}

@Component({
  selector: 'app-add-product-sheet',
  imports: [ReactiveFormsModule, BottomSheet, InventoryProductForm, TranslatePipe],
  templateUrl: './add-product-sheet.html'
})
export class AddProductSheet implements OnInit {
  private readonly inventoryService = inject(InventoryService);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(TranslationService);

  readonly open = input(false);

  readonly closed = output<void>();
  readonly created = output<void>();

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly saveError = signal<string | null>(null);
  protected readonly productTypes = signal<ProductType[]>([]);
  private codePrefixManuallyEdited = false;

  protected readonly form = this.fb.group(
    {
      productNameEn: [''],
      productNameAr: [''],
      productionCompanyEn: [''],
      productionCompanyAr: [''],
      productTypeId: [0, productTypeRequired],
      newTypeNameEn: [''],
      newTypeNameAr: [''],
      codePrefix: [''],
      unitValue: [''],
      unitType: ['']
    },
    { validators: inventoryProductNameValidator }
  );

  protected readonly existingCodePrefixes = computed(() =>
    this.productTypes().map((type) => type.codePrefix.toUpperCase())
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.resetForm();
        this.loadProductTypes();
      }
    });
  }

  ngOnInit(): void {
    this.form.controls.productTypeId.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.syncOtherTypeValidators());

    this.form.controls.newTypeNameEn.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.syncSuggestedCodePrefix());
  }

  protected close(): void {
    this.closed.emit();
  }

  protected markCodePrefixManual(): void {
    this.codePrefixManuallyEdited = true;
  }

  protected save(): void {
    this.submitted.set(true);
    this.saveError.set(null);
    this.syncOtherTypeValidators();

    if (this.form.invalid || !this.canSaveProduct()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const unit = formatProductUnit(
      raw.unitValue ? Number(raw.unitValue) : null,
      raw.unitType ?? ''
    );

    this.saving.set(true);

  const create$ =
      Number(raw.productTypeId) === PRODUCT_TYPE_OTHER_VALUE
        ? this.inventoryService.createProductType({
            typeNameEn: raw.newTypeNameEn!.trim(),
            typeNameAr: raw.newTypeNameAr!.trim(),
            codePrefix: raw.codePrefix!.trim().toUpperCase()
          })
        : of(this.productTypes().find((type) => type.productTypeId === Number(raw.productTypeId))!);

    create$
      .pipe(
        switchMap((productType) =>
          this.inventoryService.createProduct({
            productNameEn: raw.productNameEn?.trim() || null,
            productNameAr: raw.productNameAr?.trim() || raw.productNameEn?.trim() || '',
            productionCompanyEn: raw.productionCompanyEn?.trim() || null,
            productionCompanyAr: raw.productionCompanyAr?.trim() || '',
            unit,
            productTypeId: productType.productTypeId
          })
        ),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: () => {
          this.created.emit();
          this.close();
        },
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.product.saveError')
          );
        }
      });
  }

  private canSaveProduct(): boolean {
    const raw = this.form.getRawValue();
    const hasName = Boolean(raw.productNameEn?.trim() || raw.productNameAr?.trim());
    const typeId = Number(raw.productTypeId);

    if (!hasName || typeId === 0) {
      return false;
    }

    if (typeId === PRODUCT_TYPE_OTHER_VALUE) {
      const prefix = raw.codePrefix?.trim().toUpperCase() ?? '';
      return (
        Boolean(raw.newTypeNameEn?.trim() && raw.newTypeNameAr?.trim()) &&
        isValidCodePrefixFormat(prefix) &&
        getCodePrefixAvailability(prefix, this.existingCodePrefixes()) === 'available'
      );
    }

    return true;
  }

  private loadProductTypes(): void {
    this.loading.set(true);

    this.inventoryService
      .getProductTypes()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (types) => this.productTypes.set(types),
        error: () => this.productTypes.set([])
      });
  }

  private resetForm(): void {
    this.submitted.set(false);
    this.saveError.set(null);
    this.codePrefixManuallyEdited = false;
    this.form.reset({
      productNameEn: '',
      productNameAr: '',
      productionCompanyEn: '',
      productionCompanyAr: '',
      productTypeId: 0,
      newTypeNameEn: '',
      newTypeNameAr: '',
      codePrefix: '',
      unitValue: '',
      unitType: ''
    });
    this.syncOtherTypeValidators();
  }

  private syncOtherTypeValidators(): void {
    const isOther = Number(this.form.controls.productTypeId.value) === PRODUCT_TYPE_OTHER_VALUE;
    const newTypeEn = this.form.controls.newTypeNameEn;
    const newTypeAr = this.form.controls.newTypeNameAr;
    const codePrefix = this.form.controls.codePrefix;

    if (isOther) {
      newTypeEn.setValidators([Validators.required]);
      newTypeAr.setValidators([Validators.required]);
      codePrefix.setValidators([Validators.required]);
      codePrefix.enable({ emitEvent: false });
    } else {
      newTypeEn.clearValidators();
      newTypeAr.clearValidators();
      codePrefix.clearValidators();
      codePrefix.reset('');
      codePrefix.disable({ emitEvent: false });
      this.codePrefixManuallyEdited = false;
    }

    newTypeEn.updateValueAndValidity({ emitEvent: false });
    newTypeAr.updateValueAndValidity({ emitEvent: false });
    codePrefix.updateValueAndValidity({ emitEvent: false });
  }

  private syncSuggestedCodePrefix(): void {
    if (
      Number(this.form.controls.productTypeId.value) !== PRODUCT_TYPE_OTHER_VALUE ||
      this.codePrefixManuallyEdited
    ) {
      return;
    }

    const typeName = this.form.controls.newTypeNameEn.value?.trim() ?? '';
    if (!typeName) {
      return;
    }

    const prefix = suggestCodePrefix(typeName, this.existingCodePrefixes());
    this.form.controls.codePrefix.setValue(prefix, { emitEvent: false });
  }
}
