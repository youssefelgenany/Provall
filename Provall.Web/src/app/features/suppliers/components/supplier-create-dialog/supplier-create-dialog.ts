import { Component, inject, signal } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { resolveLocalizedApiErrorMessage } from '../../../../core/utils/api-error.util';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { finalize } from 'rxjs';



import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';

import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';

import { FormDialogShell } from '../../../../shared/components/form-dialog/form-dialog-shell';

import { FormField } from '../../../../shared/components/form-dialog/form-field';

import { Supplier } from '../../models/suppliers.models';

import { SuppliersService } from '../../services/suppliers.service';



export interface SupplierCreateDialogData {

  mode?: 'create' | 'edit';

  supplier?: Pick<Supplier, 'supplierId' | 'supplierNameEn' | 'supplierNameAr' | 'phoneNumber' | 'address'>;

}



export interface SupplierCreateDialogResult {

  saved: boolean;

  created?: boolean;

  supplier?: Supplier;

}



@Component({

  selector: 'app-supplier-create-dialog',

  imports: [

    ReactiveFormsModule,

    MatProgressSpinnerModule,

    TranslatePipe,

    FormDialogShell,

    FormDialogSection,

    FormDialogGrid,

    FormField

  ],

  templateUrl: './supplier-create-dialog.html',

  styleUrl: './supplier-create-dialog.scss'

})

export class SupplierCreateDialog {

  private readonly fb = inject(FormBuilder);

  private readonly dialogRef = inject(MatDialogRef<SupplierCreateDialog, SupplierCreateDialogResult>);

  private readonly suppliersService = inject(SuppliersService);

  private readonly translate = inject(TranslateService);

  protected readonly data = inject<SupplierCreateDialogData>(MAT_DIALOG_DATA, {

    optional: true

  }) ?? { mode: 'create' };



  protected readonly saving = signal(false);

  protected readonly apiError = signal<string | null>(null);

  protected readonly isEditMode = this.data.mode === 'edit';



  protected readonly form = this.fb.nonNullable.group({

    supplierNameEn: ['', Validators.required],

    supplierNameAr: ['', Validators.required],

    phoneNumber: [''],

    address: ['']

  });



  constructor() {

    if (this.isEditMode && this.data.supplier) {

      this.form.patchValue({

        supplierNameEn: this.data.supplier.supplierNameEn,

        supplierNameAr: this.data.supplier.supplierNameAr,

        phoneNumber: this.data.supplier.phoneNumber ?? '',

        address: this.data.supplier.address ?? ''

      });

    }

  }



  hasError(controlName: 'supplierNameEn' | 'supplierNameAr'): boolean {

    const control = this.form.get(controlName);

    return !!control && control.invalid && (control.dirty || control.touched);

  }



  cancel(): void {

    this.dialogRef.close({ saved: false });

  }



  save(): void {

    this.apiError.set(null);

    this.form.markAllAsTouched();



    if (this.form.invalid || this.saving()) {

      return;

    }



    const payload = {

      supplierNameEn: this.form.controls.supplierNameEn.value.trim(),

      supplierNameAr: this.form.controls.supplierNameAr.value.trim(),

      phoneNumber: this.form.controls.phoneNumber.value.trim() || null,

      address: this.form.controls.address.value.trim() || null

    };



    this.saving.set(true);



    const request$ =

      this.isEditMode && this.data.supplier

        ? this.suppliersService.updateSupplier(this.data.supplier.supplierId, payload)

        : this.suppliersService.createSupplier({

            ...payload,

            openingBalance: 0

          });



    request$.pipe(finalize(() => this.saving.set(false))).subscribe({

      next: (supplier) =>

        this.dialogRef.close({

          saved: true,

          created: !this.isEditMode,

          supplier

        }),

      error: (error: unknown) => {

        this.apiError.set(

          resolveLocalizedApiErrorMessage(

            error,

            this.translate,

            this.isEditMode

              ? 'SUPPLIERS.MODAL.ERRORS.UPDATE_FAILED'

              : 'SUPPLIERS.MODAL.ERRORS.REQUEST_FAILED'

          )

        );

      }

    });

  }

}


