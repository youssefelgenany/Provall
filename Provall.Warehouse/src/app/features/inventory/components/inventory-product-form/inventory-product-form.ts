import { Component, computed, inject, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { localizedUnitTypeLabel } from '../../../../core/i18n/product-unit-i18n.util';
import { TranslationService } from '../../../../core/i18n/translation.service';
import { ProvallFormField } from '../../../../shared/components/provall-form-field/provall-form-field';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import {
  PRODUCT_TYPE_OTHER_VALUE,
  PRODUCT_UNIT_TYPES
} from '../../constants/inventory-form.constants';
import { ProductType } from '../../models/inventory.models';
import {
  CodePrefixAvailability,
  getCodePrefixAvailability,
  normalizeCodePrefixInput
} from '../../utils/code-prefix.util';

@Component({
  selector: 'app-inventory-product-form',
  imports: [ReactiveFormsModule, ProvallFormField, TranslatePipe],
  templateUrl: './inventory-product-form.html',
  styleUrl: './inventory-product-form.scss'
})
export class InventoryProductForm {
  private readonly i18n = inject(TranslationService);

  readonly form = input.required<FormGroup>();
  readonly productTypes = input.required<ProductType[]>();
  readonly existingCodePrefixes = input<string[]>([]);
  readonly submitted = input(false);

  readonly codePrefixEdited = output<void>();

  protected readonly otherTypeValue = PRODUCT_TYPE_OTHER_VALUE;
  protected readonly unitTypes = PRODUCT_UNIT_TYPES;

  protected readonly isOtherTypeSelected = computed(
    () => Number(this.form().get('productTypeId')?.value) === PRODUCT_TYPE_OTHER_VALUE
  );

  protected readonly codePrefixAvailability = computed((): CodePrefixAvailability => {
    const prefix = String(this.form().get('codePrefix')?.value ?? '');
    return getCodePrefixAvailability(prefix, this.existingCodePrefixes());
  });

  protected typeLabel(type: ProductType): string {
    return type.typeNameEn || type.typeNameAr;
  }

  protected unitTypeLabel(type: string): string {
    return localizedUnitTypeLabel(type, this.i18n.language());
  }

  protected nameError(): string | null {
    if (!this.submitted() && !this.form().touched) {
      return null;
    }

    return this.form().hasError('productNameRequired')
      ? this.i18n.t('inventory.validation.productNameRequired')
      : null;
  }

  protected typeError(): string | null {
    const control = this.form().get('productTypeId');
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    return control.invalid ? this.i18n.t('inventory.validation.productTypeRequired') : null;
  }

  protected fieldError(name: string): string | null {
    const control = this.form().get(name);
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    return control.invalid ? this.i18n.t('inventory.validation.fieldRequired') : null;
  }

  protected codePrefixError(): string | null {
    const control = this.form().get('codePrefix');
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    if (this.codePrefixAvailability() === 'taken') {
      return this.i18n.t('inventory.validation.codePrefixTaken');
    }

    if (this.codePrefixAvailability() === 'invalid') {
      return this.i18n.t('inventory.validation.codePrefixInvalid');
    }

    return control.invalid ? this.i18n.t('inventory.validation.codePrefixRequired') : null;
  }

  protected onCodePrefixInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = normalizeCodePrefixInput(input.value);
    this.form().get('codePrefix')?.setValue(input.value);
    this.codePrefixEdited.emit();
  }
}
