import { Component, input } from '@angular/core';

@Component({
  selector: 'provall-form-field',
  template: `
    <div
      class="provall-field"
      [class.provall-form-grid__full]="fullWidth()"
      [class.provall-field--full]="fullWidth()"
    >
      @if (label()) {
        <label class="provall-field__label" [attr.for]="controlId()">{{ label() }}</label>
      }
      <ng-content />
      @if (error()) {
        <p class="provall-field__error">{{ error() }}</p>
      } @else if (hint()) {
        <p class="provall-field__hint">{{ hint() }}</p>
      }
    </div>
  `
})
export class FormField {
  readonly label = input('');
  readonly controlId = input('');
  readonly error = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly fullWidth = input(false);
}
