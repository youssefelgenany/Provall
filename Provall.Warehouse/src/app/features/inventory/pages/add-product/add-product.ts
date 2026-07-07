import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { TranslationService } from '../../../../core/i18n/translation.service';
import { resolveLoadFailure } from '../../../../core/utils/network.util';
import { PageState } from '../../../../shared/components/page-state/page-state';
import { ProvallInput } from '../../../../shared/components/provall-input/provall-input';
import { TranslatePipe } from '../../../../shared/pipes/translate.pipe';
import { ProductType } from '../../models/inventory.models';
import { InventoryService } from '../../services/inventory-data.service';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule, PageState, ProvallInput, TranslatePipe],
  templateUrl: './add-product.html',
  styleUrl: '../add-batch/batch-form.scss'
})
export class AddProduct implements OnInit {
  private readonly router = inject(Router);
  private readonly inventoryService = inject(InventoryService);
  private readonly fb = inject(FormBuilder);
  private readonly i18n = inject(TranslationService);

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly failureKind = signal<'error' | 'offline' | null>(null);
  protected readonly saveError = signal<string | null>(null);
  protected readonly productTypes = signal<ProductType[]>([]);

  protected readonly form = this.fb.group({
    productNameEn: ['', Validators.required],
    productNameAr: ['', Validators.required],
    productionCompanyEn: ['', Validators.required],
    productionCompanyAr: ['', Validators.required],
    unit: ['', Validators.required],
    productTypeId: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadProductTypes();
  }

  protected retry(): void {
    this.loadProductTypes();
  }

  protected goBack(): void {
    void this.router.navigate(['/inventory']);
  }

  protected save(): void {
    this.saveError.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.saving.set(true);

    this.inventoryService
      .createProduct({
        productNameEn: raw.productNameEn!.trim(),
        productNameAr: raw.productNameAr!.trim(),
        productionCompanyEn: raw.productionCompanyEn!.trim(),
        productionCompanyAr: raw.productionCompanyAr!.trim(),
        unit: raw.unit!.trim(),
        productTypeId: Number(raw.productTypeId)
      })
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: (product) => {
          void this.router.navigate(['/inventory', product.productInventoryId, 'add-batch']);
        },
        error: (error) => {
          this.saveError.set(
            error instanceof Error ? error.message : this.i18n.t('inventory.product.saveError')
          );
        }
      });
  }

  private loadProductTypes(): void {
    this.loading.set(true);
    this.failureKind.set(null);

    this.inventoryService
      .getProductTypes()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (types) => this.productTypes.set(types),
        error: (error) => {
          this.failureKind.set(resolveLoadFailure(error));
          this.productTypes.set([]);
        }
      });
  }
}
