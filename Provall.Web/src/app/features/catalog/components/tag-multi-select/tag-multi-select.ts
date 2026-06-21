import { Component, computed, forwardRef, inject, input, output, signal } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../../../core/services/language.service';
import { CatalogTag } from '../../models/catalog.models';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-tag-multi-select',
  imports: [
    FormsModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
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
  private readonly catalogService = inject(CatalogService);
  private readonly translate = inject(TranslateService);

  readonly tags = input.required<CatalogTag[]>();
  readonly label = input('');
  readonly invalid = input(false);
  readonly tagCreated = output<CatalogTag>();

  protected readonly searchQuery = signal('');
  protected readonly selectedIds = signal<number[]>([]);
  protected readonly dropdownOpen = signal(false);
  protected readonly disabled = signal(false);
  protected readonly createdTags = signal<CatalogTag[]>([]);
  protected readonly creatingTag = signal(false);
  protected readonly showCreateForm = signal(false);
  protected readonly createError = signal<string | null>(null);
  protected readonly newTagNameEn = signal('');
  protected readonly newTagNameAr = signal('');
  protected readonly savingTag = signal(false);

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly allTags = computed(() => {
    const byId = new Map<number, CatalogTag>();

    for (const tag of [...this.tags(), ...this.createdTags()]) {
      byId.set(tag.tagId, tag);
    }

    return Array.from(byId.values());
  });

  protected readonly selectedTags = computed(() => {
    const ids = new Set(this.selectedIds());
    return this.allTags().filter((tag) => ids.has(tag.tagId));
  });

  protected readonly filteredTags = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const selected = new Set(this.selectedIds());

    return this.allTags().filter((tag) => {
      if (selected.has(tag.tagId)) {
        return false;
      }

      if (!query) {
        return true;
      }

      return tag.tagNameEn.toLowerCase().includes(query) || tag.tagNameAr.includes(query);
    });
  });

  protected readonly canCreateTag = computed(() => {
    const query = this.searchQuery().trim();

    if (!query) {
      return false;
    }

    const normalized = query.toLowerCase();
    return !this.allTags().some(
      (tag) =>
        tag.tagNameEn.trim().toLowerCase() === normalized ||
        tag.tagNameAr.trim() === query
    );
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
    this.showCreateForm.set(false);
    this.createError.set(null);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
    this.dropdownOpen.set(true);
    this.showCreateForm.set(false);
    this.createError.set(null);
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

  openCreateForm(): void {
    const query = this.searchQuery().trim();
    this.newTagNameEn.set(query);
    this.newTagNameAr.set('');
    this.showCreateForm.set(true);
    this.createError.set(null);
    this.dropdownOpen.set(true);
    this.onTouched();
  }

  onNewTagNameEnInput(value: string): void {
    this.newTagNameEn.set(value);
  }

  onNewTagNameArInput(value: string): void {
    this.newTagNameAr.set(value);
  }

  saveNewTag(): void {
    const tagNameEn = this.newTagNameEn().trim();
    const tagNameAr = this.newTagNameAr().trim();

    if (!tagNameEn || !tagNameAr) {
      this.createError.set(this.translate.instant('CATALOG.MODAL.ERRORS.NEW_TAG_NAME_EN_REQUIRED'));
      return;
    }

    this.savingTag.set(true);
    this.createError.set(null);

    this.catalogService
      .createTag({ tagNameEn, tagNameAr })
      .pipe(finalize(() => this.savingTag.set(false)))
      .subscribe({
        next: (tag) => {
          this.createdTags.update((tags) => [...tags, tag]);
          this.tagCreated.emit(tag);
          this.addTag(tag);
          this.showCreateForm.set(false);
          this.newTagNameEn.set('');
          this.newTagNameAr.set('');
        },
        error: () => {
          this.createError.set(this.translate.instant('CATALOG.MODAL.ERRORS.REQUEST_FAILED'));
        }
      });
  }
}
