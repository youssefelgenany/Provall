import {
  Component,
  ElementRef,
  HostListener,
  forwardRef,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

export interface SearchableSelectOption<T = number> {
  value: T;
  label: string;
}

@Component({
  selector: 'provall-searchable-select',
  imports: [MatIconModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchableSelect),
      multi: true
    }
  ],
  template: `
    <div class="searchable-select" [class.searchable-select--open]="panelOpen()" [class.searchable-select--error]="hasError()">
      <div class="searchable-select__control">
        <mat-icon class="searchable-select__icon" fontSet="material-symbols-outlined">search</mat-icon>
        <input
          #inputEl
          type="text"
          class="searchable-select__input"
          [id]="controlId()"
          [placeholder]="placeholder()"
          [value]="query()"
          [attr.aria-expanded]="panelOpen()"
          [attr.aria-controls]="listboxId"
          role="combobox"
          autocomplete="off"
          (input)="onQueryInput($event)"
          (focus)="openPanel()"
          (keydown)="onKeydown($event)"
        />
        @if (selectedValue() !== null && selectedValue() !== 0) {
          <button
            type="button"
            class="searchable-select__clear"
            [attr.aria-label]="clearAriaLabel()"
            (click)="clearSelection($event)"
          >
            <mat-icon fontSet="material-symbols-outlined">close</mat-icon>
          </button>
        }
      </div>

      @if (panelOpen()) {
        <ul
          class="searchable-select__panel"
          [id]="listboxId"
          role="listbox"
          [attr.aria-label]="placeholder()"
        >
          @for (option of filteredOptions(); track option.value; let i = $index) {
            <li>
              <button
                type="button"
                class="searchable-select__option"
                [class.searchable-select__option--active]="i === activeIndex()"
                [class.searchable-select__option--selected]="option.value === selectedValue()"
                role="option"
                [attr.aria-selected]="option.value === selectedValue()"
                (mousedown)="selectOption(option, $event)"
              >
                {{ option.label }}
              </button>
            </li>
          } @empty {
            <li class="searchable-select__empty">{{ emptyLabel() }}</li>
          }
        </ul>
      }
    </div>
  `,
  styleUrl: './searchable-select.scss'
})
export class SearchableSelect<T = number> implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly controlId = input('');
  readonly placeholder = input('');
  readonly emptyLabel = input('—');
  readonly clearAriaLabel = input('Clear');
  readonly hasError = input(false);
  readonly options = input.required<SearchableSelectOption<T>[]>();
  readonly selected = output<T>();

  protected readonly listboxId = `searchable-select-${Math.random().toString(36).slice(2, 9)}`;
  protected readonly query = signal('');
  protected readonly panelOpen = signal(false);
  protected readonly selectedValue = signal<T | null>(null);
  protected readonly activeIndex = signal(0);
  protected readonly filteredOptions = signal<SearchableSelectOption<T>[]>([]);

  private onChange: (value: T | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.closePanel();
    }
  }

  writeValue(value: T | null): void {
    const normalized = value ?? null;
    this.selectedValue.set(normalized);

    if (normalized === null || normalized === (0 as T)) {
      this.query.set('');
      return;
    }

    const match = this.options().find((option) => option.value === normalized);
    this.query.set(match?.label ?? '');
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    const input = this.host.nativeElement.querySelector('input') as HTMLInputElement | null;
    if (input) {
      input.disabled = isDisabled;
    }
  }

  onQueryInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.selectedValue.set(null);
    this.onChange(null);
    this.refreshFilteredOptions();
    this.activeIndex.set(0);
    this.panelOpen.set(true);
  }

  openPanel(): void {
    this.refreshFilteredOptions();
    this.panelOpen.set(true);
  }

  closePanel(): void {
    if (this.panelOpen()) {
      this.panelOpen.set(false);
      this.onTouched();

      const selected = this.selectedValue();
      if (selected !== null && selected !== (0 as T)) {
        const match = this.options().find((option) => option.value === selected);
        this.query.set(match?.label ?? '');
      }
    }
  }

  clearSelection(event: Event): void {
    event.stopPropagation();
    this.query.set('');
    this.selectedValue.set(null);
    this.onChange(null);
    this.refreshFilteredOptions();
    this.openPanel();
  }

  selectOption(option: SearchableSelectOption<T>, event: Event): void {
    event.preventDefault();
    this.selectedValue.set(option.value);
    this.query.set(option.label);
    this.onChange(option.value);
    this.selected.emit(option.value);
    this.closePanel();
  }

  onKeydown(event: KeyboardEvent): void {
    const options = this.filteredOptions();

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.openPanel();
      this.activeIndex.update((index) => Math.min(index + 1, Math.max(options.length - 1, 0)));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.update((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === 'Enter' && this.panelOpen() && options.length > 0) {
      event.preventDefault();
      const option = options[this.activeIndex()];
      if (option) {
        this.selectedValue.set(option.value);
        this.query.set(option.label);
        this.onChange(option.value);
        this.selected.emit(option.value);
        this.closePanel();
      }
      return;
    }

    if (event.key === 'Escape') {
      this.closePanel();
    }
  }

  private refreshFilteredOptions(): void {
    const query = this.query().trim().toLowerCase();
    const all = this.options();

    if (!query) {
      this.filteredOptions.set(all);
      return;
    }

    this.filteredOptions.set(all.filter((option) => option.label.toLowerCase().includes(query)));
  }
}
