import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChildren
} from '@angular/core';

export const TREASURY_PIN_LENGTH = 6;

const PIN_LENGTH = TREASURY_PIN_LENGTH;

@Component({
  selector: 'app-pin-input',
  templateUrl: './pin-input.html',
  styleUrl: './pin-input.scss'
})
export class PinInput implements AfterViewInit {
  readonly autoFocus = input(true);

  protected readonly digits = signal<string[]>(Array(PIN_LENGTH).fill(''));
  protected readonly shaking = signal(false);
  readonly complete = computed(() => this.getValue().length === PIN_LENGTH);

  private readonly boxes = viewChildren<ElementRef<HTMLInputElement>>('pinBox');

  ngAfterViewInit(): void {
    if (this.autoFocus()) {
      this.focusBox(0);
    }
  }

  getValue(): string {
    return this.digits().join('');
  }

  isComplete(): boolean {
    return this.getValue().length === PIN_LENGTH;
  }

  reset(): void {
    this.digits.set(Array(PIN_LENGTH).fill(''));
    this.focusBox(0);
  }

  shake(): void {
    this.shaking.set(true);
    window.setTimeout(() => this.shaking.set(false), 450);
  }

  focusFirst(): void {
    this.focusBox(0);
  }

  protected onInput(index: number, event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const value = inputEl.value.replace(/\D/g, '');

    if (!value) {
      this.updateDigit(index, '');
      inputEl.value = '';
      return;
    }

    const digit = value.slice(-1);
    this.updateDigit(index, digit);
    inputEl.value = digit;

    if (index < PIN_LENGTH - 1) {
      this.focusBox(index + 1);
    }
  }

  protected onKeydown(index: number, event: KeyboardEvent): void {
    if (event.key !== 'Backspace') {
      return;
    }

    const current = this.digits()[index];

    if (current) {
      this.updateDigit(index, '');
      (event.target as HTMLInputElement).value = '';
      return;
    }

    if (index > 0) {
      event.preventDefault();
      this.updateDigit(index - 1, '');
      const previous = this.boxes()[index - 1]?.nativeElement;
      if (previous) {
        previous.value = '';
        previous.focus();
      }
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const pasted = (event.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, PIN_LENGTH);
    if (!pasted) {
      return;
    }

    const next = Array(PIN_LENGTH).fill('');
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i];
    }

    this.digits.set(next);
    this.syncDomValues();

    const focusIndex = pasted.length >= PIN_LENGTH ? PIN_LENGTH - 1 : pasted.length;
    this.focusBox(focusIndex);
  }

  private updateDigit(index: number, value: string): void {
    const next = [...this.digits()];
    next[index] = value;
    this.digits.set(next);
  }

  private syncDomValues(): void {
    this.boxes().forEach((box, index) => {
      box.nativeElement.value = this.digits()[index] ?? '';
    });
  }

  private focusBox(index: number): void {
    window.setTimeout(() => {
      this.boxes()[index]?.nativeElement.focus();
    });
  }
}
