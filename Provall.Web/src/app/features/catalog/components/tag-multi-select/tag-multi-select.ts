import { Component, computed, forwardRef, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../../../core/services/language.service';
import { CatalogTag } from '../../models/catalog.models';

@Component({
  selector: 'app-tag-multi-select',
  imports: [
    FormsModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    TranslatePipe
  ],
  templateUrl: './tag-multi-select.html',
  styleUrl: './tag-multi-select.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagMultiSelect),
      multi: true
    }
  ]
})
export class TagMultiSelect implements ControlValueAccessor {
  private readonly languageService = inject(LanguageService);

  readonly tags = input.required<CatalogTag[]>();
  readonly label = input('');
  readonly invalid = input(false);

  protected readonly searchQuery = signal('');
  protected readonly selectedIds = signal<number[]>([]);
  protected readonly dropdownOpen = signal(false);
  protected readonly disabled = signal(false);

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly selectedTags = computed(() => {
    const ids = new Set(this.selectedIds());
    return this.tags().filter((tag) => ids.has(tag.tagId));
  });

  protected readonly filteredTags = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const selected = new Set(this.selectedIds());

    return this.tags().filter((tag) => {
      if (selected.has(tag.tagId)) {
        return false;
      }

      if (!query) {
        return true;
      }

      return tag.tagNameEn.toLowerCase().includes(query) || tag.tagNameAr.includes(query);
    });
  });

  private onChange: (value: number[]) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  tagLabel(tag: CatalogTag): string {
    return this.currentLanguage() === 'en' ? tag.tagNameEn : tag.tagNameAr;
  }

  writeValue(value: number[] | null): void {
    this.selectedIds.set(value ?? []);
  }

  registerOnChange(fn: (value: number[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  toggleDropdown(): void {
    if (this.disabled()) {
      return;
    }

    this.dropdownOpen.update((open) => !open);
    this.onTouched();
  }

  closeDropdown(): void {
    this.dropdownOpen.set(false);
    this.searchQuery.set('');
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
    this.dropdownOpen.set(true);
  }

  addTag(tag: CatalogTag): void {
    const next = [...this.selectedIds(), tag.tagId];
    this.selectedIds.set(next);
    this.onChange(next);
    this.searchQuery.set('');
    this.onTouched();
  }

  removeTag(tagId: number): void {
    const next = this.selectedIds().filter((id) => id !== tagId);
    this.selectedIds.set(next);
    this.onChange(next);
    this.onTouched();
  }
}
