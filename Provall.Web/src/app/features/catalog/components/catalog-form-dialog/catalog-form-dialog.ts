import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';
import { Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize, map, Observable, of, startWith, Subscription, switchMap, throwError } from 'rxjs';

import { ProductCompletenessBadge } from '../../../../shared/components/product-completeness-badge/product-completeness-badge';
import {
  catalogCompletenessFromForm,
  isCatalogProductComplete,
  isCatalogPublishable
} from '../../../../shared/utils/product-completeness.util';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import {
  isOtherProductType,
  normalizeProductTypeId,
  PRODUCT_TYPE_OTHER_VALUE
} from '../../../inventory/constants/product-type.constants';
import { ProductType } from '../../../inventory/models/inventory.models';
import {
  getCodePrefixAvailability,
  isCodePrefixTaken,
  isValidCodePrefixFormat,
  suggestCodePrefix
} from '../../../inventory/utils/code-prefix.util';
import {
  CatalogFormDialogData,
  CatalogFormDialogResult,
  CatalogStatus,
  CatalogTag,
  ProductCatalog
} from '../../models/catalog.models';
import { CatalogService } from '../../services/catalog.service';
import { TagMultiSelect } from '../tag-multi-select/tag-multi-select';

function catalogProductNameValidator(control: AbstractControl): ValidationErrors | null {
  const en = String(control.get('productNameEn')?.value ?? '').trim();
  const ar = String(control.get('productNameAr')?.value ?? '').trim();
  return en || ar ? null : { productNameRequired: true };
}

function productTypeRequired(control: AbstractControl): ValidationErrors | null {
  const value = normalizeProductTypeId(control.value);
  return value === 0 ? { required: true } : null;
}

@Component({
  selector: 'app-catalog-form-dialog',
  imports: [
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    TranslatePipe,
    FormDialogShell,
    FormDialogSection,
    FormDialogGrid,
    FormField,
    TagMultiSelect,
    ProductCompletenessBadge
  ],
  templateUrl: './catalog-form-dialog.html',
  styleUrl: './catalog-form-dialog.scss'
})
export class CatalogFormDialog implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CatalogFormDialog, CatalogFormDialogResult>);
  private readonly catalogService = inject(CatalogService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<CatalogFormDialogData>(MAT_DIALOG_DATA);

  private typeChangeSub?: Subscription;
  private newTypeNameSub?: Subscription;
  private codePrefixManuallyEdited = false;

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly isEditMode = this.data.mode === 'edit';
  protected readonly productTypes = signal<ProductType[]>(this.data.productTypes);
  protected readonly availableTags = signal<CatalogTag[]>(this.data.tags);
  protected readonly productTypeOtherValue = PRODUCT_TYPE_OTHER_VALUE;

  protected readonly form = this.fb.nonNullable.group(
    {
      productNameEn: [''],
      productNameAr: [''],
      descriptionEn: [''],
      descriptionAr: [''],
      productionCompanyEn: [''],
      productionCompanyAr: [''],
      productTypeId: [0, productTypeRequired],
      newTypeNameEn: [''],
      newTypeNameAr: [''],
      codePrefix: [''],
      tagIds: [[] as number[]],
      status: ['INACTIVE' as CatalogStatus]
    },
    { validators: [catalogProductNameValidator] }
  );

  private readonly formRevision = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue())),
    { initialValue: this.form.getRawValue() }
  );

  private readonly productTypeId = toSignal(
    this.form.controls.productTypeId.valueChanges.pipe(
      startWith(this.form.controls.productTypeId.value),
      map((value) => normalizeProductTypeId(value))
    ),
    { initialValue: 0 }
  );

  private readonly codePrefixValue = toSignal(
    this.form.controls.codePrefix.valueChanges.pipe(startWith(this.form.controls.codePrefix.value)),
    { initialValue: '' }
  );

  protected readonly isOtherTypeSelected = computed(() => isOtherProductType(this.productTypeId()));

  protected readonly existingCodePrefixes = computed(() =>
    this.productTypes().map((type) => type.codePrefix.toUpperCase())
  );

  protected readonly codePrefixAvailability = computed(() =>
    getCodePrefixAvailability(this.codePrefixValue() ?? '', this.existingCodePrefixes())
  );

  protected readonly formCompleteness = computed(() => {
    this.formRevision();
    const raw = this.form.getRawValue();
    const imagesCount = this.isEditMode ? (this.data.catalog?.images.length ?? 0) : 0;
    return isCatalogProductComplete(catalogCompletenessFromForm(raw, imagesCount));
  });

  protected readonly canPublish = computed(() => {
    this.formRevision();
    const raw = this.form.getRawValue();
    const imagesCount = this.isEditMode ? (this.data.catalog?.images.length ?? 0) : 0;
    return isCatalogPublishable(catalogCompletenessFromForm(raw, imagesCount));
  });

  ngOnInit(): void {
    this.form.controls.codePrefix.disable({ emitEvent: false });
    this.updateOtherTypeValidators(isOtherProductType(this.form.controls.productTypeId.value));

    if (this.isEditMode && this.data.catalog) {
      this.patchForm(this.data.catalog);
    }

    this.typeChangeSub = this.form.controls.productTypeId.valueChanges.subscribe((typeId) => {
      const isOther = isOtherProductType(typeId);
      this.updateOtherTypeValidators(isOther);
      this.syncCodePrefixForProductType(typeId);
    });

    this.newTypeNameSub = this.form.controls.newTypeNameEn.valueChanges.subscribe(() => {
      if (isOtherProductType(this.form.controls.productTypeId.value)) {
        this.syncAutoCodePrefix();
      }
    });

    this.form.controls.productNameEn.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity({ emitEvent: false });
    });
    this.form.controls.productNameAr.valueChanges.subscribe(() => {
      this.form.updateValueAndValidity({ emitEvent: false });
    });
  }

  ngOnDestroy(): void {
    this.typeChangeSub?.unsubscribe();
    this.newTypeNameSub?.unsubscribe();
  }

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (!this.canSaveProduct() || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const isOther = isOtherProductType(raw.productTypeId);

    if (isOther) {
      const typeNameEn = raw.newTypeNameEn.trim();
      const typeNameAr = raw.newTypeNameAr.trim();

      if (!typeNameEn || !typeNameAr) {
        this.form.markAllAsTouched();
        this.apiError.set(
          this.translate.instant('INVENTORY.MODAL.ERRORS.NEW_TYPE_NAMES_REQUIRED')
        );
        return;
      }
    }

    if (raw.status === 'ACTIVE' && !this.canPublish()) {
      this.apiError.set(this.translate.instant('CATALOG.MODAL.ERRORS.PUBLISH_INCOMPLETE'));
      return;
    }

    this.saving.set(true);
    this.apiError.set(null);

    const saveRequest$ = isOther
      ? this.createProductType(
          raw.newTypeNameEn.trim(),
          raw.newTypeNameAr.trim(),
          raw.codePrefix.trim().toUpperCase()
        ).pipe(
          switchMap((createdType) => {
            this.productTypes.update((types) => [...types, createdType]);
            return this.persistCatalog(raw, createdType.productTypeId);
          })
        )
      : this.persistCatalog(raw, normalizeProductTypeId(raw.productTypeId));

    saveRequest$
      .pipe(
        switchMap((catalog) => {
          const shouldPublish = raw.status === 'ACTIVE';
          if (shouldPublish && !catalog.isPublished) {
            return this.catalogService.publishCatalog(catalog.productCatalogId);
          }

          if (!shouldPublish && catalog.isPublished) {
            return this.catalogService.unpublishCatalog(catalog.productCatalogId);
          }

          return of(catalog);
        }),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: () => {
          const messageKey = this.isEditMode
            ? 'CATALOG.MODAL.SUCCESS.UPDATED'
            : 'CATALOG.MODAL.SUCCESS.CREATED';
          this.dialogRef.close({ saved: true, messageKey });
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  onTagCreated(tag: CatalogTag): void {
    this.availableTags.update((tags) => {
      if (tags.some((existing) => existing.tagId === tag.tagId)) {
        return tags;
      }

      return [...tags, tag];
    });
  }

  onCodePrefixInput(): void {
    this.codePrefixManuallyEdited = true;
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && control.touched;
  }

  codePrefixError(): string | null {
    if (this.codePrefixAvailability() === 'taken') {
      return this.translate.instant('INVENTORY.MODAL.PRODUCT.CODE_PREFIX_TAKEN');
    }

    if (this.hasError('codePrefix')) {
      const control = this.form.controls.codePrefix;

      if (this.codePrefixAvailability() === 'invalid' || control.hasError('invalid')) {
        return this.translate.instant('INVENTORY.MODAL.ERRORS.CODE_PREFIX_INVALID');
      }

      if (control.hasError('required')) {
        return this.translate.instant('INVENTORY.MODAL.ERRORS.CODE_PREFIX_REQUIRED');
      }
    }

    return null;
  }

  codePrefixHint(): string | null {
    if (this.codePrefixError()) {
      return null;
    }

    if (this.codePrefixAvailability() === 'available') {
      return this.translate.instant('INVENTORY.MODAL.PRODUCT.CODE_PREFIX_AVAILABLE');
    }

    return null;
  }

  hasNameError(): boolean {
    const en = this.form.controls.productNameEn;
    const ar = this.form.controls.productNameAr;
    return (en.touched || ar.touched) && !!this.form.errors?.['productNameRequired'];
  }

  canSaveProduct(): boolean {
    if (this.form.errors?.['productNameRequired']) {
      return false;
    }

    const raw = this.form.getRawValue();

    if (isOtherProductType(raw.productTypeId)) {
      return (
        !!raw.newTypeNameEn.trim() &&
        !!raw.newTypeNameAr.trim() &&
        this.form.controls.codePrefix.valid
      );
    }

    return normalizeProductTypeId(raw.productTypeId) > 0;
  }

  private patchForm(catalog: NonNullable<CatalogFormDialogData['catalog']>): void {
    this.form.patchValue({
      productNameEn: catalog.productNameEn,
      productNameAr: catalog.productNameAr,
      descriptionEn: catalog.descriptionEn ?? '',
      descriptionAr: catalog.descriptionAr ?? '',
      productionCompanyEn: catalog.productionCompanyEn ?? '',
      productionCompanyAr: catalog.productionCompanyAr ?? '',
      productTypeId: catalog.productTypeId,
      tagIds: catalog.tags.map((tag) => tag.tagId),
      status: catalog.isPublished ? 'ACTIVE' : 'INACTIVE'
    });
  }

  private persistCatalog(
    raw: ReturnType<typeof this.form.getRawValue>,
    productTypeId: number
  ): Observable<ProductCatalog> {
    if (productTypeId <= 0) {
      return throwError(
        () => new Error(this.translate.instant('CATALOG.MODAL.ERRORS.PRODUCT_TYPE_REQUIRED'))
      );
    }

    const payload = {
      productNameEn: raw.productNameEn.trim(),
      productNameAr: raw.productNameAr.trim(),
      descriptionEn: raw.descriptionEn.trim(),
      descriptionAr: raw.descriptionAr.trim(),
      productionCompanyEn: raw.productionCompanyEn.trim(),
      productionCompanyAr: raw.productionCompanyAr.trim(),
      productTypeId,
      unit: '',
      tagIds: raw.tagIds,
      animalIds: [] as number[]
    };

    return this.isEditMode
      ? this.catalogService.updateCatalog(this.data.catalog!.productCatalogId, payload)
      : this.catalogService.createCatalog(payload);
  }

  private createProductType(
    typeNameEn: string,
    typeNameAr: string,
    codePrefix: string
  ): Observable<ProductType> {
    return this.catalogService.createProductType({
      typeNameEn,
      typeNameAr,
      codePrefix: codePrefix.toUpperCase(),
      description: null
    });
  }

  private updateOtherTypeValidators(isOther: boolean): void {
    const enControl = this.form.controls.newTypeNameEn;
    const arControl = this.form.controls.newTypeNameAr;
    const codePrefixControl = this.form.controls.codePrefix;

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
    this.form.controls.codePrefix.reset('');
  }

  private syncAutoCodePrefix(): void {
    if (this.codePrefixManuallyEdited) {
      return;
    }

    const typeNameEn = this.form.controls.newTypeNameEn.value.trim();

    if (!typeNameEn) {
      this.form.controls.codePrefix.reset('');
      this.form.controls.codePrefix.updateValueAndValidity({ emitEvent: false });
      return;
    }

    const prefix = suggestCodePrefix(typeNameEn, this.existingCodePrefixes());
    this.form.controls.codePrefix.setValue(prefix);
    this.form.controls.codePrefix.updateValueAndValidity({ emitEvent: false });
  }

  private resolveErrorMessage(error: unknown): string {
    return resolveLocalizedApiErrorMessage(error, this.translate, 'CATALOG.MODAL.ERRORS.REQUEST_FAILED');
  }
}
