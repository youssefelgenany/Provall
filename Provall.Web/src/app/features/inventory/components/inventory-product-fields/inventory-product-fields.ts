import { Component, inject, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ProvallNumericInput } from '../../../../shared/directives/provall-numeric-input';
import { AppLanguage } from '../../../../shared/utils/arabic-numeric.util';
import { PRODUCT_UNIT_TYPES, getLocalizedUnitTypeLabel, ProductUnitType } from '../../../../shared/utils/product-unit.util';
import { FormDialogGrid } from '../../../../shared/components/form-dialog/form-dialog-grid';
import { FormDialogSection } from '../../../../shared/components/form-dialog/form-dialog-section';
import { FormField } from '../../../../shared/components/form-dialog/form-field';
import { PRODUCT_TYPE_OTHER_VALUE } from '../../constants/product-type.constants';
import { ProductType } from '../../models/inventory.models';
import {
  CodePrefixAvailability,
  normalizeCodePrefixInput
} from '../../utils/code-prefix.util';

@Component({
  selector: 'app-inventory-product-fields',
  imports: [
    ReactiveFormsModule,
    MatOptionModule,
    MatSelectModule,
    TranslatePipe,
    FormDialogSection,
    FormDialogGrid,
    FormField,
    ProvallNumericInput
  ],
  templateUrl: './inventory-product-fields.html',
  styleUrl: './inventory-product-fields.scss'
})
export class InventoryProductFields {
  private readonly translate = inject(TranslateService);

  readonly form = input.required<FormGroup>();
  readonly productTypes = input.required<ProductType[]>();
  readonly isOtherTypeSelected = input(false);
  readonly codePrefixAvailability = input<CodePrefixAvailability>('empty');
  readonly productTypeOtherValue = PRODUCT_TYPE_OTHER_VALUE;
  readonly unitTypes = PRODUCT_UNIT_TYPES;
  readonly hasNameError = input(false);
  readonly language = input<AppLanguage>('en');
  readonly productTypeLabel = input<(type: ProductType) => string>((type) => type.typeNameEn);

  readonly codePrefixEdited = output<void>();

  hasError(controlName: string): boolean {
    const control = this.form().get(controlName);
    return !!control && control.invalid && control.touched;
  }

  codePrefixError(): string | null {
    if (this.codePrefixAvailability() === 'taken') {
      return this.translate.instant('INVENTORY.MODAL.PRODUCT.CODE_PREFIX_TAKEN');
    }

    if (this.hasError('codePrefix')) {
      const control = this.form().get('codePrefix');

      if (this.codePrefixAvailability() === 'invalid' || control?.hasError('invalid')) {
        return this.translate.instant('INVENTORY.MODAL.ERRORS.CODE_PREFIX_INVALID');
      }

      if (control?.hasError('required')) {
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

  unitTypeLabel(type: ProductUnitType): string {
    return getLocalizedUnitTypeLabel(type, this.language());
  }

  onCodePrefixInput(event: Event): void {
    this.codePrefixEdited.emit();

    const input = event.target as HTMLInputElement;
    const normalized = normalizeCodePrefixInput(input.value);
    const control = this.form().get('codePrefix');

    if (!control) {
      return;
    }

    if (normalized !== input.value) {
      input.value = normalized;
    }

    control.setValue(normalized);
    control.markAsDirty();
    control.updateValueAndValidity();
  }
}
