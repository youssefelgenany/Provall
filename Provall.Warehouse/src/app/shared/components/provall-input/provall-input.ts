import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

export type ProvallInputIcon = 'email' | 'lock';
export type ProvallInputSize = 'default' | 'large';

@Component({
  selector: 'app-provall-input',
  imports: [FormsModule],
  templateUrl: './provall-input.html',
  styleUrl: './provall-input.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ProvallInput),
      multi: true
    }
  ]
})
export class ProvallInput implements ControlValueAccessor {
  readonly label = input('');
  readonly type = input<'text' | 'email' | 'password' | 'search' | 'number'>('text');
  readonly placeholder = input('');
  readonly autocomplete = input<string>('off');
  readonly error = input<string | null>(null);
  readonly size = input<ProvallInputSize>('default');
  readonly leadingIcon = input<ProvallInputIcon | null>(null);

  protected readonly value = signal('');
  protected readonly disabled = signal(false);
  protected readonly showPassword = signal(false);

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected onInput(value: string): void {
    this.value.set(value);
    this.onChange(value);
  }

  protected onBlur(): void {
    this.onTouched();
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected inputType(): string {
    if (this.type() !== 'password') {
      return this.type();
    }

    return this.showPassword() ? 'text' : 'password';
  }
}
