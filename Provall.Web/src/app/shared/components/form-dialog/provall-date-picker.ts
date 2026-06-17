import { Component, ViewChild, effect, input, output } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

function parseDateValue(value: string | null | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDateValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

@Component({
  selector: 'provall-date-picker',
  providers: [provideNativeDateAdapter()],
  imports: [MatFormFieldModule, MatInputModule, MatDatepickerModule],
  template: `
    <mat-form-field
      class="provall-mat-datepicker-field"
      [class.provall-field__control--error]="hasError()"
    >
      <input
        matInput
        [matDatepicker]="picker"
        [value]="displayDate"
        [placeholder]="placeholder()"
        readonly
        (click)="picker.open()"
        (dateChange)="onDateChange($event.value)"
      />
      <mat-datepicker-toggle matIconSuffix [for]="picker" />
      <mat-datepicker #picker panelClass="provall-datepicker-panel" />
    </mat-form-field>
  `
})
export class ProvallDatePicker {
  readonly value = input('');
  readonly placeholder = input('');
  readonly hasError = input(false);
  readonly valueChange = output<string>();

  @ViewChild('picker') private picker?: MatDatepicker<Date>;

  protected displayDate: Date | null = null;

  constructor() {
    effect(() => {
      this.displayDate = parseDateValue(this.value());
    });
  }

  onDateChange(date: Date | null): void {
    if (!date) {
      return;
    }

    this.displayDate = date;
    this.valueChange.emit(formatDateValue(date));
    this.picker?.close();
  }
}
