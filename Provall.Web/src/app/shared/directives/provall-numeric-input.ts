import { Directive, ElementRef, HostListener, inject, OnInit } from '@angular/core';
import { NgControl } from '@angular/forms';

import { normalizeToWesternDigits, parseLocalizedNumber } from '../utils/arabic-numeric.util';

@Directive({
  selector: 'input[provallNumericInput]',
  standalone: true
})
export class ProvallNumericInput implements OnInit {
  private readonly el = inject(ElementRef<HTMLInputElement>);
  private readonly ngControl = inject(NgControl, { optional: true, self: true });

  ngOnInit(): void {
    const input = this.el.nativeElement;

    if (input.type === 'number') {
      input.type = 'text';
    }

    input.setAttribute('inputmode', 'decimal');
  }

  @HostListener('input')
  onInput(): void {
    const input = this.el.nativeElement;
    const normalized = normalizeToWesternDigits(input.value).replace(/[^\d.\-]/g, '');

    if (normalized !== input.value) {
      input.value = normalized;
    }

    const parsed = parseLocalizedNumber(normalized);
    this.ngControl?.control?.setValue(parsed, { emitEvent: true });
  }

  @HostListener('blur')
  onBlur(): void {
    const parsed = parseLocalizedNumber(this.el.nativeElement.value);

    if (parsed === null) {
      this.el.nativeElement.value = '';
      this.ngControl?.control?.setValue(null, { emitEvent: true });
      return;
    }

    this.el.nativeElement.value = String(parsed);
    this.ngControl?.control?.setValue(parsed, { emitEvent: true });
  }
}
