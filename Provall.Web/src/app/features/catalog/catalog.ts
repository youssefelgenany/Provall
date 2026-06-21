import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { LanguageService } from '../../core/services/language.service';
import { ProductCompletenessBadge } from '../../shared/components/product-completeness-badge/product-completeness-badge';
import { isCatalogProductComplete } from '../../shared/utils/product-completeness.util';
import { ProductType } from '../inventory/models/inventory.models';
import { CatalogFormDialog } from './components/catalog-form-dialog/catalog-form-dialog';
import { CatalogImagesDialog } from './components/catalog-images-dialog/catalog-images-dialog';
import {
  CatalogFormDialogData,
  CatalogFormDialogResult,
  CatalogImagesDialogData,
  CatalogImagesDialogResult,
  CatalogTag,
  ProductCatalog
} from './models/catalog.models';
import { CatalogService } from './services/catalog.service';
import { getCatalogImageUrl } from './utils/image-url.util';

@Component({
  selector: 'app-catalog',
  imports: [
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatTooltipModule,
    TranslatePipe,
    ProductCompletenessBadge
  ],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})
export class Catalog implements OnInit {
  private readonly catalogService = inject(CatalogService);
  private readonly languageService = inject(LanguageService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);
  protected readonly catalogs = signal<ProductCatalog[]>([]);
  protected readonly productTypes = signal<ProductType[]>([]);
  protected readonly tags = signal<CatalogTag[]>([]);

  protected readonly currentLanguage = this.languageService.currentLanguage;

  protected readonly activeCatalogs = computed(() =>
    this.catalogs().filter((catalog) => !catalog.isArchived)
  );

  ngOnInit(): void {
    this.loadData();
  }

  productionCompany(catalog: ProductCatalog): string {
    if (this.currentLanguage() === 'en' && catalog.productionCompanyEn?.trim()) {
      return catalog.productionCompanyEn.trim();
    }

    return catalog.productionCompanyAr?.trim() || '—';
  }

  productTypeName(catalog: ProductCatalog): string {
    return this.currentLanguage() === 'en'
      ? catalog.productTypeNameEn
      : catalog.productTypeNameAr;
  }

  tagLabel(tag: CatalogTag): string {
    return this.currentLanguage() === 'en' ? tag.tagNameEn : tag.tagNameAr;
  }

  statusKey(catalog: ProductCatalog): string {
    return catalog.isPublished ? 'CATALOG.STATUS.ACTIVE' : 'CATALOG.STATUS.INACTIVE';
  }

  isComplete(catalog: ProductCatalog): boolean {
    return isCatalogProductComplete(catalog);
  }

  primaryImage(catalog: ProductCatalog): string | null {
    const image = catalog.images[0];
    return image ? getCatalogImageUrl(image.imagePath) : null;
  }

  addProduct(): void {
    this.openFormDialog('create');
  }

  editProduct(catalog: ProductCatalog): void {
    this.openFormDialog('edit', catalog);
  }

  manageImages(catalog: ProductCatalog): void {
    const dialogRef = this.dialog.open<
      CatalogImagesDialog,
      CatalogImagesDialogData,
      CatalogImagesDialogResult
    >(CatalogImagesDialog, {
      width: '900px',
      maxWidth: '95vw',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: { catalog }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.changed) {
        this.loadData();
      }
    });
  }

  private openFormDialog(mode: 'create' | 'edit', catalog?: ProductCatalog): void {
    const dialogRef = this.dialog.open<
      CatalogFormDialog,
      CatalogFormDialogData,
      CatalogFormDialogResult
    >(CatalogFormDialog, {
      width: '900px',
      maxWidth: '95vw',
      autoFocus: false,
      panelClass: 'provall-form-dialog-panel',
      data: {
        mode,
        catalog,
        productTypes: this.productTypes(),
        tags: this.tags()
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.snackBar.open(result.message, undefined, { duration: 3500 });
        this.loadData();
      }
    });
  }

  private loadData(): void {
    this.loading.set(true);
    this.loadError.set(false);

    this.catalogService
      .loadCatalogData()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ catalogs, productTypes, tags }) => {
          this.catalogs.set(catalogs);
          this.productTypes.set(productTypes);
          this.tags.set(tags);
        },
        error: () => {
          this.loadError.set(true);
          this.catalogs.set([]);
          this.productTypes.set([]);
          this.tags.set([]);
        }
      });
  }
}
