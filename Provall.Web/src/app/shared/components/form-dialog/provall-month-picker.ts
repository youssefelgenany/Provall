import { Component, forwardRef, input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

function parseMonthValue(value: string | null | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}$/.test(value)) {
    return null;
  }

  const [year, month] = value.split('-').map(Number);
  return new Date(year, month - 1, 1);
}

function formatMonthValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${month}`;
}

@Component({
  selector: 'provall-month-picker',
  providers: [
    provideNativeDateAdapter(),
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ProvallMonthPicker),
      multi: true
    }
  ],
  imports: [MatFormFieldModule, MatInputModule, MatDatepickerModule],
  template: `
    <mat-form-field
      class="provall-mat-datepicker-field"
      [class.provall-field__control--error]="hasError()"
    >
      <input
        matInput
        [matDatepicker]="picker"
        [value]="displayLabel"
        [disabled]="isDisabled"
        readonly
        (click)="picker.open()"
      />
      <mat-datepicker-toggle matIconSuffix [for]="picker" />
      <mat-datepicker
        #picker
        startView="multi-year"
        panelClass="provall-datepicker-panel"
        (monthSelected)="onMonthSelected($event, picker)"
      />
    </mat-form-field>
  `
})
export class ProvallMonthPicker implements ControlValueAccessor {
  readonly hasError = input(false);

  @ViewChild('picker') private picker?: MatDatepicker<Date>;

  protected displayDate: Date | null = null;
  protected isDisabled = false;

  protected get displayLabel(): string {
    if (!this.displayDate) {
      return '';
    }

    const month = String(this.displayDate.getMonth() + 1).padStart(2, '0');
    return `${this.displayDate.getFullYear()}-${month}`;
  }

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: string | null): void {
    this.displayDate = parseMonthValue(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onMonthSelected(date: Date, picker: MatDatepicker<Date>): void {
    this.displayDate = date;
    this.onChange(formatMonthValue(date));
    this.onTouched();
    picker.close();
  }
}
