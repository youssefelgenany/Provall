import { Component, computed, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ProvallFormField } from '../../../../shared/components/provall-form-field/provall-form-field';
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
  imports: [ReactiveFormsModule, ProvallFormField],
  templateUrl: './inventory-product-form.html',
  styleUrl: './inventory-product-form.scss'
})
export class InventoryProductForm {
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

  protected nameError(): string | null {
    if (!this.submitted() && !this.form().touched) {
      return null;
    }

    return this.form().hasError('productNameRequired') ? 'Product name is required.' : null;
  }

  protected typeError(): string | null {
    const control = this.form().get('productTypeId');
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    return control.invalid ? 'Product type is required.' : null;
  }

  protected fieldError(name: string): string | null {
    const control = this.form().get(name);
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    return control.invalid ? 'This field is required.' : null;
  }

  protected codePrefixError(): string | null {
    const control = this.form().get('codePrefix');
    if (!control || (!this.submitted() && !control.touched)) {
      return null;
    }

    if (this.codePrefixAvailability() === 'taken') {
      return 'Prefix is already in use.';
    }

    if (this.codePrefixAvailability() === 'invalid') {
      return 'Enter a valid 3-letter prefix.';
    }

    return control.invalid ? 'Code prefix is required.' : null;
  }

  protected onCodePrefixInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = normalizeCodePrefixInput(input.value);
    this.form().get('codePrefix')?.setValue(input.value);
    this.codePrefixEdited.emit();
  }
}
