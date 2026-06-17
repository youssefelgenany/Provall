import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize, of, switchMap } from 'rxjs';

import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import {
  CatalogFormDialogData,
  CatalogFormDialogResult,
  CatalogStatus
} from '../../models/catalog.models';
import { CatalogService } from '../../services/catalog.service';
import { TagMultiSelect } from '../tag-multi-select/tag-multi-select';

function tagsRequired(control: AbstractControl<number[]>): ValidationErrors | null {
  const value = control.value;
  return Array.isArray(value) && value.length > 0 ? null : { required: true };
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
    TagMultiSelect
  ],
  templateUrl: './catalog-form-dialog.html',
  styleUrl: './catalog-form-dialog.scss'
})
export class CatalogFormDialog {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<CatalogFormDialog, CatalogFormDialogResult>);
  private readonly catalogService = inject(CatalogService);
  private readonly translate = inject(TranslateService);
  protected readonly data = inject<CatalogFormDialogData>(MAT_DIALOG_DATA);

  protected readonly saving = signal(false);
  protected readonly apiError = signal<string | null>(null);
  protected readonly isEditMode = this.data.mode === 'edit';

  protected readonly form = this.fb.nonNullable.group({
    productNameEn: ['', Validators.required],
    productNameAr: ['', Validators.required],
    descriptionEn: ['', Validators.required],
    descriptionAr: ['', Validators.required],
    productionCompanyEn: ['', Validators.required],
    productionCompanyAr: ['', Validators.required],
    productTypeId: [0, [Validators.required, Validators.min(1)]],
    tagIds: [[] as number[], [tagsRequired]],
    status: ['INACTIVE' as CatalogStatus, Validators.required]
  });

  constructor() {
    if (this.isEditMode && this.data.catalog) {
      this.form.patchValue({
        productNameEn: this.data.catalog.productNameEn,
        productNameAr: this.data.catalog.productNameAr,
        descriptionEn: this.data.catalog.descriptionEn ?? '',
        descriptionAr: this.data.catalog.descriptionAr ?? '',
        productionCompanyEn: this.data.catalog.productionCompanyEn ?? '',
        productionCompanyAr: this.data.catalog.productionCompanyAr ?? '',
        productTypeId: this.data.catalog.productTypeId,
        tagIds: this.data.catalog.tags.map((tag) => tag.tagId),
        status: this.data.catalog.isPublished ? 'ACTIVE' : 'INACTIVE'
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload = {
      productNameEn: raw.productNameEn.trim(),
      productNameAr: raw.productNameAr.trim(),
      descriptionEn: raw.descriptionEn.trim(),
      descriptionAr: raw.descriptionAr.trim(),
      productionCompanyEn: raw.productionCompanyEn.trim(),
      productionCompanyAr: raw.productionCompanyAr.trim(),
      productTypeId: raw.productTypeId,
      tagIds: raw.tagIds,
      animalIds: [] as number[]
    };

    this.saving.set(true);
    this.apiError.set(null);

    const save$ = this.isEditMode
      ? this.catalogService.updateCatalog(this.data.catalog!.productCatalogId, payload)
      : this.catalogService.createCatalog(payload);

    save$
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
          this.translate.get(messageKey).subscribe((message) => {
            this.dialogRef.close({ saved: true, message });
          });
        },
        error: (error: unknown) => this.apiError.set(this.resolveErrorMessage(error))
      });
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && control.touched;
  }

  private resolveErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage = error.error?.message;
      if (typeof apiMessage === 'string' && apiMessage.trim()) {
        return apiMessage;
      }
    }

    if (error instanceof Error && error.message) {
      return error.message;
    }

    return this.translate.instant('CATALOG.MODAL.ERRORS.REQUEST_FAILED');
  }
}
